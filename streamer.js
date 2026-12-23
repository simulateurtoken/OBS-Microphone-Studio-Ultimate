(()=>{'use strict';
const el=id=>document.getElementById(id), status=t=>el('hkStatus').textContent=t;
let bindings={};try{bindings=JSON.parse(localStorage.getItem('omsShortcuts')||'{}')||{};}catch{}
const sounds=new Map(), playing=new Set(), presetBlobs=new Map();let capture=null,importing=false;
const MAX_LIBRARY_BYTES=500*1024*1024,MAX_PLAYING=2;
const libraryBytes=()=>[...sounds.values()].reduce((sum,s)=>sum+(s.preset?0:(s.blob?.size||0)),0);
const soundStatus=t=>el('sbStatus').textContent=t;
let presetVolumes={};try{presetVolumes=JSON.parse(localStorage.getItem('omsSoundAlertVolumes')||'{}')||{};}catch{}
for(const p of SoundAlerts.presets){const v=presetVolumes[p.id];sounds.set(p.id,{...p,volume:Number.isFinite(v)?Math.max(0,Math.min(1,v)):.2});}
const searchKey=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function soundBlob(s){if(!s.preset)return s.blob;if(!presetBlobs.has(s.id))presetBlobs.set(s.id,new Blob([SoundAlerts.wave(s.id)],{type:'audio/wav'}));return presetBlobs.get(s.id);}
const db=new Promise((resolve,reject)=>{const r=indexedDB.open('omsSoundboard',1);r.onupgradeneeded=()=>r.result.createObjectStore('sounds',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
async function store(mode,fn){const d=await db;return new Promise((resolve,reject)=>{const tx=d.transaction('sounds',mode);const req=fn(tx.objectStore('sounds'));tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
const actions=()=>[...Array.from(document.querySelectorAll('#fxPresets button'),b=>['voice:'+b.textContent,b.textContent]),['stop','Arrêter la voix'],['sounds:stop','Arrêter les sons'],...Array.from(sounds.values(),s=>['sound:'+s.id,s.name])];
async function sync(){localStorage.setItem('omsShortcuts',JSON.stringify(bindings));const r=await window.studio.setShortcuts({enabled:el('hkEnable').checked,bindings:Object.fromEntries(actions().filter(([id])=>bindings[id]).map(([id])=>[id,bindings[id]]))});status(r.failed.length?'Raccourcis indisponibles : '+r.failed.map(id=>actions().find(a=>a[0]===id)?.[1]||id).join(', '):el('hkEnable').checked?'Raccourcis activés.':'Raccourcis désactivés.');}
function button(text,fn){const b=document.createElement('button');b.className='secondary';b.textContent=text;b.onclick=fn;return b;}
function render(){window.studio.deckList(actions().map(([id,name])=>({id,name})));const list=el('hkList');list.replaceChildren();for(const [id,name] of actions()){const row=document.createElement('div');row.className='settingrow';const label=document.createElement('span');label.textContent=name;const key=document.createElement('b');key.textContent=bindings[id]||'Non assigné';row.append(label,key,button('Assigner',()=>{capture=id;status('Pressez une touche ou combinaison (Échap pour annuler).');}),button('Supprimer',()=>{delete bindings[id];render();sync();}));list.append(row);}}
document.addEventListener('keydown',e=>{if(!capture)return;e.preventDefault();e.stopImmediatePropagation();if(e.key==='Escape'){capture=null;status('Assignation annulée.');return;}if(['Control','Alt','Shift','Meta'].includes(e.key))return;const map={' ':'Space',ArrowUp:'Up',ArrowDown:'Down',ArrowLeft:'Left',ArrowRight:'Right',Delete:'Delete',Enter:'Enter',Tab:'Tab',Backspace:'Backspace'};const k=map[e.key]||(/^[a-z0-9]$/i.test(e.key)?e.key.toUpperCase():/^F([1-9]|1[0-9]|2[0-4])$/.test(e.key)?e.key:null);if(!k){status('Touche non prise en charge.');return;}const combo=[e.ctrlKey?'Ctrl':'',e.altKey?'Alt':'',e.shiftKey?'Shift':'',e.metaKey?'Super':'',k].filter(Boolean).join('+');if(Object.entries(bindings).some(([id,v])=>id!==capture&&v===combo)){status('Cette combinaison est déjà assignée.');return;}bindings[capture]=combo;capture=null;render();sync();},true);
el('hkEnable').checked=false;el('hkEnable').onchange=sync;
async function play(id){
  const s=sounds.get(id);if(!s)return false;if(playing.size>=MAX_PLAYING){soundStatus('Deux sons sont déjà en lecture.');return false;}
  let url,a;
  try{
    url=URL.createObjectURL(soundBlob(s));a=new Audio(url);a.volume=.5*Math.min(1,Math.max(0,s.volume??.2));
    const cleanup=()=>{if(playing.delete(a))URL.revokeObjectURL(url);};
    a.onended=cleanup;a.onerror=()=>{cleanup();soundStatus('Impossible de lire : '+s.name);};a.cleanup=cleanup;playing.add(a);
    const out=el('sbOutput').value;
    if(out){if(!a.setSinkId)throw Error('Sortie audio non disponible');await a.setSinkId(out);}
    if(!playing.has(a))return false;
    await a.play();if(!playing.has(a)){a.pause();return false;}soundStatus('Lecture : '+s.name);return true;
  }catch(e){if(a?.cleanup)a.cleanup();else if(url)URL.revokeObjectURL(url);soundStatus('Lecture impossible : '+e.message);return false;}
}
function stop(){for(const a of playing){a.pause();a.cleanup();}soundStatus('Tous les sons sont arrêtés.');}
function renderSounds(){
  const list=el('sbList'),query=searchKey(el('sbSearch').value.trim()),category=el('sbCategory').value;
  list.replaceChildren();let visible=0;
  for(const s of sounds.values()){
    const cat=s.preset?s.category:'Personnels';
    if(category&&category!==cat||query&&!searchKey(s.name+' '+cat).includes(query))continue;
    visible++;
    const card=document.createElement('article');card.className='sound-card';
    const name=document.createElement('h4');name.textContent=s.name;
    const meta=document.createElement('span');meta.className='sound-meta';meta.textContent=cat+(s.preset?' · '+s.duration.toFixed(1)+' s':' · Importé');
    const volLabel=document.createElement('label');volLabel.className='sound-volume';volLabel.textContent='Volume';
    const vol=document.createElement('input');vol.type='range';vol.min=0;vol.max=100;vol.value=Math.round((s.volume??.2)*100);vol.setAttribute('aria-label','Volume '+s.name);
    const percent=document.createElement('span');percent.textContent=vol.value+' %';
    vol.oninput=()=>{percent.textContent=vol.value+' %';s.volume=+vol.value/100;};
    vol.onchange=async()=>{try{s.volume=+vol.value/100;if(s.preset){presetVolumes[s.id]=s.volume;localStorage.setItem('omsSoundAlertVolumes',JSON.stringify(presetVolumes));}else await store('readwrite',o=>o.put(s));}catch(e){soundStatus('Volume non sauvegardé : '+e.message);}};
    volLabel.append(vol,percent);
    const controls=document.createElement('div');controls.className='sound-actions';
    const playButton=button('▶ Jouer',()=>play(s.id));playButton.className='primary';controls.append(playButton);
    if(!s.preset)controls.append(button('Supprimer',async()=>{try{await store('readwrite',o=>o.delete(s.id));sounds.delete(s.id);delete bindings['sound:'+s.id];renderSounds();render();await sync();}catch(e){soundStatus(e.message);}}));
    card.append(name,meta,volLabel,controls);list.append(card);
  }
  el('sbCount').textContent=visible+' son(s) • '+sounds.size+' au total';
  if(!visible){const empty=document.createElement('p');empty.textContent='Aucun son trouvé.';list.append(empty);}
}
el('sbFiles').onchange=async e=>{
  if(importing)return;importing=true;let added=0,rejected=0;
  try{
    for(const f of e.target.files){
      if(f.size===0||f.size>30*1024*1024||!(/^audio\//i.test(f.type)||/\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(f.name))){rejected++;continue;}
      // Leave space for the voice actions in the existing Stream Deck bridge limit.
      if(sounds.size>=1900||libraryBytes()+f.size>MAX_LIBRARY_BYTES){rejected++;continue;}
      const s={id:crypto.randomUUID(),name:f.name,blob:f,volume:.2};
      await store('readwrite',o=>o.put(s));sounds.set(s.id,s);added++;
    }
    soundStatus(added+' son(s) ajouté(s).'+(rejected?' '+rejected+' fichier(s) refusé(s) (format, taille maximale 30 Mo ou limite de bibliothèque de 500 Mo).':''));
  }catch(e){soundStatus('Import : '+e.message);}
  finally{importing=false;renderSounds();render();el('sbFiles').value='';}
};
el('sbSearch').oninput=renderSounds;el('sbCategory').onchange=renderSounds;
el('sbStop').onclick=stop;
el('sbScan').onclick=async()=>{try{const selected=el('sbOutput').value,ds=await navigator.mediaDevices.enumerateDevices();el('sbOutput').replaceChildren(new Option('Par défaut',''));for(const d of ds.filter(d=>d.kind==='audiooutput'&&d.deviceId!=='default'))el('sbOutput').add(new Option(d.label||'Sortie audio',d.deviceId));if([...el('sbOutput').options].some(o=>o.value===selected))el('sbOutput').value=selected;soundStatus('Sorties audio actualisées.');}catch(e){soundStatus(e.message);}};
function execute(action){if(action.startsWith('voice:')){const b=[...document.querySelectorAll('#fxPresets button')].find(b=>b.textContent===action.slice(6));if(!b)return false;b.click();return true;}if(action==='stop'){el('fxStop').click();return true;}if(action==='sounds:stop'){stop();return true;}if(action.startsWith('sound:')&&sounds.has(action.slice(6))){return play(action.slice(6));}return false;}
window.studio.onShortcut(action=>{if(el('hkEnable').checked)execute(action);});
window.studio.onDeckAction(async ({id,action})=>{try{window.studio.deckAck(id,!!await execute(action));}catch{window.studio.deckAck(id,false);}});
el('deckStart').onclick=async()=>{const r=await window.studio.deckStart();el('deckStatus').textContent=r.ok?'Pont local actif : port '+r.port:r.error;el('deckToken').value=r.ok?r.token:'';};
el('deckStop').onclick=async()=>{await window.studio.deckStop();el('deckToken').value='';el('deckStatus').textContent='Pont désactivé.';};
el('deckCopy').onclick=()=>navigator.clipboard.writeText(el('deckToken').value);
el('updateCheck').onclick=async()=>{const r=await window.studio.checkUpdate();if(!r.ok)el('updateStatus').textContent=r.message;};
window.studio.onUpdate(d=>{el('updateStatus').textContent=d.message;el('updateInstall').disabled=!d.downloaded;});
el('updateInstall').onclick=()=>{if(confirm('Fermer le logiciel et installer la mise à jour ?'))window.studio.installUpdate();};

(async()=>{try{for(const s of await store('readonly',o=>o.getAll()))if(!sounds.has(s.id)&&s.blob)sounds.set(s.id,s);}catch(e){status(e.message);}renderSounds();render();await sync();})();
})();
