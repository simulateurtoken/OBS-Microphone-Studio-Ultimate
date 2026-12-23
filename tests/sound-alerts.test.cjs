const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const {presets,wave}=require('../sound-alerts.js');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');

test('30 distinct original PCM WAV effects, bounded volume and duration',()=>{
  assert.equal(presets.length,30);
  assert.equal(new Set(presets.map(s=>s.id)).size,30);
  assert.equal(new Set(presets.map(s=>s.category)).size,5);
  const hashes=new Set();
  for(const s of presets){
    const b=Buffer.from(wave(s.id));
    assert.equal(b.toString('ascii',0,4),'RIFF');
    assert.equal(b.toString('ascii',8,12),'WAVE');
    assert.equal(b.readUInt16LE(20),1);
    assert.equal(b.readUInt16LE(22),1);
    assert.equal(b.readUInt32LE(24),22050);
    assert.equal(b.readUInt32LE(40),b.length-44);
    assert.equal(b.readInt16LE(44),0);
    assert.equal(b.readInt16LE(b.length-2),0);
    let peak=0;for(let i=44;i<b.length;i+=2)peak=Math.max(peak,Math.abs(b.readInt16LE(i)));
    assert(peak>1000&&peak<=Math.ceil(32767*.85),s.name);
    assert.equal(b.length,44+2*Math.ceil(22050*s.duration));
    const hash=crypto.createHash('sha256').update(b).digest('hex');
    assert.equal(hash,crypto.createHash('sha256').update(Buffer.from(wave(s.id))).digest('hex'));
    hashes.add(hash);
  }
  assert.equal(hashes.size,30);
  assert.throws(()=>wave('not-found'));
});
test('Sound Alerts navigation added, previous settings assistant and control section retained',()=>{
  const html=read('index.html');
  assert.match(html,/data-page="soundalerts"/);
  assert.match(html,/<section id="soundalerts"/);
  assert.match(html,/<section id="streamer"/);
  assert.match(html,/<script src="sound-alerts.js"><\/script><script src="streamer.js"/);
  for(const id of ['sbFiles','sbOutput','sbSearch','sbCategory','sbList','hkList','deckStart'])assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
});
test('renderer registers factory and imported sounds, routes to selected sink and stops via Stream Deck',async()=>{
  const html=read('index.html'), elements=new Map(),storage=new Map(), dbRows=new Map();
  const custom={id:'custom-123',name:'Mon son.wav',blob:new Blob([Buffer.from(wave(presets[0].id))],{type:'audio/wav'}),volume:.3};
  dbRows.set(custom.id,custom);
  function node(){return {value:'',children:[],textContent:'',className:'',append(...args){this.children.push(...args);},replaceChildren(...args){this.children=args;},setAttribute(){},addEventListener(){}};}
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g))elements.set(id,node());
  const get=id=>elements.get(id);
  const audio=[],ack=[], actionList=[];let deckAction,shortcut;
  class FakeAudio{
    constructor(url){this.url=url;audio.push(this);}
    async setSinkId(v){this.sink=v;}
    async play(){this.played=true;}
    pause(){this.paused=true;}
  }
  const database={transaction(){
    const tx={objectStore(){return {
      getAll(){const r={result:[...dbRows.values()]};queueMicrotask(()=>tx.oncomplete());return r;},
      put(s){dbRows.set(s.id,s);const r={result:s.id};queueMicrotask(()=>tx.oncomplete());return r;},
      delete(id){dbRows.delete(id);const r={};queueMicrotask(()=>tx.oncomplete());return r;}
    };}};return tx;
  }};
  const context=vm.createContext({
    SoundAlerts:{presets,wave},Blob,URL,Audio:FakeAudio,crypto,
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    indexedDB:{open(){const req={result:database};queueMicrotask(()=>req.onsuccess());return req;}},
    document:{getElementById:get,querySelectorAll:()=>[],createElement:node,addEventListener(){}},
    window:{studio:{deckList:list=>{actionList.splice(0,actionList.length,...list);},setShortcuts:async()=>({failed:[]}),onShortcut:fn=>{shortcut=fn;},onDeckAction:fn=>{deckAction=fn;},deckAck:(id,ok)=>ack.push([id,ok]),onUpdate(){}}},
    navigator:{},console,confirm:()=>false
  });
  vm.runInContext(read('streamer.js'),context);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(actionList.filter(a=>a.id.startsWith('sound:')).length,31);
  assert(actionList.some(a=>a.id==='sound:custom-123'));
  get('sbOutput').value='virtual-cable';
  await deckAction({id:'deck1',action:'sound:'+presets[0].id});
  assert.equal(audio[0].sink,'virtual-cable');assert.equal(audio[0].played,true);
  await deckAction({id:'deck2',action:'sound:custom-123'});
  assert.equal(audio[1].sink,'virtual-cable');
  await deckAction({id:'deck-limit',action:'sound:'+presets[1].id});assert.equal(audio.length,2);assert.equal(audio[1].volume,.15);assert.equal(audio[1].played,true);
  await deckAction({id:'deck3',action:'sounds:stop'});
  assert(audio.every(a=>a.paused));assert.deepEqual(ack,[['deck1',true],['deck2',true],['deck-limit',false],['deck3',true]]);
  get('sbSearch').value='prout';get('sbSearch').oninput();assert.equal(get('sbList').children.length,3);
  assert.equal(typeof shortcut,'function');
  const added=Object.assign(new Blob([Buffer.from(wave(presets[1].id))],{type:'audio/wav'}),{name:'nouveau.wav'});
  await get('sbFiles').onchange({target:{files:[added]}});
  assert(actionList.some(a=>a.name==='nouveau.wav'));assert.equal(dbRows.size,2);
});

test('add sound tile uses native multi-file audio picker',()=>{
  const html=read('index.html');
  assert.match(html,/<label class="sound-add"[^>]*><span class="sound-add-icon" aria-hidden="true">\+<\/span>/);
  assert.match(html,/<input id="sbFiles" type="file"[^>]*accept="audio\/\*[^"]*" multiple>/);
});
