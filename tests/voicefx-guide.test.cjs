const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
test('Voice FX guide is local, with correct endpoint directions and explicit button',()=>{
 const html=read('index.html').split('<section id="voicefx"')[1].split('</section>')[0];
 assert.match(html,/sortie <b>CABLE Input/);
 assert.match(html,/<b>CABLE Output[^<]*<\/b> comme microphone/);
 assert.match(html,/id="fxCableDownload"/);
 assert.match(html,/id="fxCableStatus" role="status"/);
 assert.match(html,/id="fxStart"/);
});
test('download uses a fixed official destination through trusted IPC without accepting a URL',async()=>{
 const line=read('main.js').split('\n').find(l=>l.startsWith("handle('voicefx:cable-download'"));
 const calls=[];
 let callback;
 vm.runInNewContext(line,{handle:(name,fn)=>{assert.equal(name,'voicefx:cable-download');callback=fn;},shell:{openExternal:async url=>calls.push(url)}});
 assert.equal(await callback({},'https://example.com'),true);
 assert.deepEqual(calls,['https://vb-audio.com/Cable/']);
 const preload=read('preload.js').split('\n').find(l=>l.includes('openCableDownload:')).trim();
 const exposed=vm.runInNewContext('({'+preload+'})',{ipcRenderer:{invoke:(...args)=>args}});
 assert.deepEqual(Array.from(exposed.openCableDownload('https://example.com')),['voicefx:cable-download']);
});
test('download button reports success or manual fallback and opens only on click',async()=>{
 const line=read('voicefx.js').split('\n').find(l=>l.startsWith("el('fxCableDownload').onclick"));
 const button={},status={textContent:''};
 let calls=0;
 const window={studio:{openCableDownload:async()=>{calls++;}}};
 vm.runInNewContext(line,{el:id=>id==='fxCableDownload'?button:status,window});
 assert.equal(calls,0);
 await button.onclick();
 assert.equal(calls,1);
 assert.match(status.textContent,/Page officielle ouverte/);
 window.studio.openCableDownload=async()=>{throw Error('offline');};
 await button.onclick();
 assert.match(status.textContent,/https:\/\/vb-audio\.com\/Cable\//);
});
