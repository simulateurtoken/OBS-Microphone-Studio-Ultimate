const initialMics=[
["Shure","SM7B","XLR","Dynamique"],["Shure","MV7","USB/XLR","Dynamique"],["Shure","MV7+","USB/XLR","Dynamique"],["Elgato","Wave:3","USB","Condensateur"],["HyperX","QuadCast S","USB","Condensateur"],["HyperX","SoloCast","USB","Condensateur"],["Audio-Technica","AT2020","XLR","Condensateur"],["Audio-Technica","AT2020USB-X","USB","Condensateur"],["RØDE","PodMic","XLR","Dynamique"],["RØDE","NT-USB+","USB","Condensateur"],["Logitech","Blue Yeti","USB","Condensateur"],["FIFINE","AM8","USB/XLR","Dynamique"]
].map((x,i)=>({id:"base"+i,brand:x[0],model:x[1],type:x[2],capsule:x[3]}));
initialMics.push(...[
['Shure','SM58','XLR','Dynamique'],['Shure','SM57','XLR','Dynamique'],['RØDE','NT1','XLR','Condensateur'],['RØDE','PodMic USB','USB/XLR','Dynamique'],['RØDE','Procaster','XLR','Dynamique'],['Elgato','Wave DX','XLR','Dynamique'],['Elgato','Wave:1','USB','Condensateur'],['HyperX','QuadCast','USB','Condensateur'],['HyperX','DuoCast','USB','Condensateur'],['Audio-Technica','AT2040','XLR','Dynamique'],['Audio-Technica','AT2035','XLR','Condensateur'],['Sennheiser','e 835','XLR','Dynamique'],['Sennheiser','MD 421-II','XLR','Dynamique'],['Electro-Voice','RE20','XLR','Dynamique'],['FIFINE','K688','USB/XLR','Dynamique'],['FIFINE','K669B','USB','Condensateur'],['Blue','Snowball iCE','USB','Condensateur'],['Blue','Yeti Nano','USB','Condensateur'],['Samson','Q2U','USB/XLR','Dynamique'],['Samson','C01U Pro','USB','Condensateur'],['Razer','Seiren Mini','USB','Condensateur'],['Razer','Seiren V3 Mini','USB','Condensateur'],['SteelSeries','Alias','USB','Condensateur'],['SteelSeries','Alias Pro','XLR','Condensateur'],['AKG','P120','XLR','Condensateur'],['AKG','P220','XLR','Condensateur'],['Neumann','TLM 103','XLR','Condensateur'],['Neumann','TLM 102','XLR','Condensateur']].map((x,i)=>({id:'base'+(i+12),brand:x[0],model:x[1],type:x[2],capsule:x[3]})));
initialMics.push(...[["Shure", "SM7dB", "XLR", "Dynamique"], ["Shure", "MV7X", "XLR", "Dynamique"], ["Shure", "Beta 58A", "XLR", "Dynamique"], ["Shure", "Beta 57A", "XLR", "Dynamique"], ["Shure", "SM48", "XLR", "Dynamique"], ["Shure", "KSM32", "XLR", "Condensateur"], ["Shure", "PGA58", "XLR", "Dynamique"], ["RØDE", "NT1-A", "XLR", "Condensateur"], ["RØDE", "NT2-A", "XLR", "Condensateur"], ["RØDE", "NT-USB Mini", "USB", "Condensateur"], ["RØDE", "Broadcaster", "XLR", "Condensateur"], ["RØDE", "M1", "XLR", "Dynamique"], ["Audio-Technica", "AT4040", "XLR", "Condensateur"], ["Audio-Technica", "AT4050", "XLR", "Condensateur"], ["Audio-Technica", "AT2050", "XLR", "Condensateur"], ["Audio-Technica", "ATR2100x-USB", "USB/XLR", "Dynamique"], ["Audio-Technica", "AT2040USB", "USB", "Dynamique"], ["Audio-Technica", "BP40", "XLR", "Dynamique"], ["Sennheiser", "e 845", "XLR", "Dynamique"], ["Sennheiser", "e 935", "XLR", "Dynamique"], ["Sennheiser", "e 945", "XLR", "Dynamique"], ["Sennheiser", "MD 441-U", "XLR", "Dynamique"], ["Sennheiser", "MK 4", "XLR", "Condensateur"], ["Electro-Voice", "RE27N/D", "XLR", "Dynamique"], ["Electro-Voice", "RE320", "XLR", "Dynamique"], ["Electro-Voice", "ND76", "XLR", "Dynamique"], ["AKG", "P420", "XLR", "Condensateur"], ["AKG", "C214", "XLR", "Condensateur"], ["AKG", "C414 XLS", "XLR", "Condensateur"], ["AKG", "D5", "XLR", "Dynamique"], ["AKG", "D7", "XLR", "Dynamique"], ["Neumann", "U 87 Ai", "XLR", "Condensateur"], ["Neumann", "TLM 49", "XLR", "Condensateur"], ["Neumann", "TLM 107", "XLR", "Condensateur"], ["Beyerdynamic", "M 70 PRO X", "XLR", "Dynamique"], ["Beyerdynamic", "M 90 PRO X", "XLR", "Condensateur"], ["Beyerdynamic", "M 88 TG", "XLR", "Dynamique"], ["Beyerdynamic", "M 201 TG", "XLR", "Dynamique"], ["FIFINE", "K690", "USB", "Condensateur"], ["FIFINE", "A6T", "USB", "Condensateur"], ["FIFINE", "K670", "USB", "Condensateur"], ["FIFINE", "K658", "USB", "Dynamique"], ["Maono", "PD200X", "USB/XLR", "Dynamique"], ["Maono", "PD400X", "USB/XLR", "Dynamique"], ["Maono", "AU-PM421", "USB", "Condensateur"], ["Maono", "AU-A04", "USB", "Condensateur"], ["Samson", "Q9U", "USB/XLR", "Dynamique"], ["Samson", "Q7x", "XLR", "Dynamique"], ["Samson", "C01", "XLR", "Condensateur"], ["Samson", "Meteor Mic", "USB", "Condensateur"], ["Razer", "Seiren V2 Pro", "USB", "Dynamique"], ["Razer", "Seiren V2 X", "USB", "Condensateur"], ["Razer", "Seiren V3 Chroma", "USB", "Condensateur"], ["Logitech", "Yeti X", "USB", "Condensateur"], ["Logitech", "Yeti GX", "USB", "Dynamique"], ["Logitech", "Yeti Orb", "USB", "Condensateur"], ["Blue", "Baby Bottle SL", "XLR", "Condensateur"], ["Blue", "Bluebird SL", "XLR", "Condensateur"], ["HyperX", "QuadCast 2", "USB", "Condensateur"], ["HyperX", "QuadCast 2 S", "USB", "Condensateur"], ["Lewitt", "LCT 240 PRO", "XLR", "Condensateur"], ["Lewitt", "LCT 440 PURE", "XLR", "Condensateur"], ["Lewitt", "LCT 540 S", "XLR", "Condensateur"], ["Lewitt", "MTP 550 DM", "XLR", "Dynamique"], ["sE Electronics", "V7", "XLR", "Dynamique"], ["sE Electronics", "V7 X", "XLR", "Dynamique"], ["sE Electronics", "X1 S", "XLR", "Condensateur"], ["sE Electronics", "2200", "XLR", "Condensateur"], ["Aston", "Origin", "XLR", "Condensateur"], ["Aston", "Spirit", "XLR", "Condensateur"], ["Aston", "Stealth", "XLR", "Dynamique"], ["PreSonus", "PD-70", "XLR", "Dynamique"], ["PreSonus", "M7", "XLR", "Condensateur"], ["Mackie", "EM-91C", "XLR", "Condensateur"], ["Mackie", "EM-89D", "XLR", "Dynamique"], ["Mackie", "EM-USB", "USB", "Condensateur"], ["MXL", "990", "XLR", "Condensateur"], ["MXL", "770", "XLR", "Condensateur"], ["Tascam", "TM-80", "XLR", "Condensateur"], ["Zoom", "ZDM-1", "XLR", "Dynamique"], ["Universal Audio", "SD-1", "XLR", "Dynamique"], ["Universal Audio", "SP-1", "XLR", "Condensateur"], ["Earthworks", "ETHOS", "XLR", "Condensateur"], ["Earthworks", "ICON", "USB", "Condensateur"], ["Earthworks", "ICON PRO", "XLR", "Condensateur"], ["Antlion", "ModMic USB", "USB", "Électret"], ["Antlion", "ModMic Uni", "Casque", "Électret"], ["Trust", "GXT 252 Emita", "USB", "Condensateur"], ["Trust", "GXT 232 Mantis", "USB", "Condensateur"], ["Corsair", "HS80 RGB USB", "Casque", "Inconnu"], ["HyperX", "Cloud II", "Casque", "Inconnu"], ["Logitech", "G Pro X", "Casque", "Inconnu"], ["SteelSeries", "Arctis Nova Pro", "Casque", "Inconnu"]].map((x,i)=>({id:"base"+(40+i),brand:x[0],model:x[1],type:x[2],capsule:x[3]})));
const normalize = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/[^a-z0-9]/g,'');
const keyMic = m => normalize(m.brand)+':'+normalize(m.model);
const known = new Set(initialMics.map(keyMic));
for(const [brand,model,type,capsule] of EXTRA_MICS){const m={brand,model,type,capsule};if(!known.has(keyMic(m))){known.add(keyMic(m));initialMics.push({...m,id:'base-ext-'+keyMic(m)});}}
initialMics.unshift({id:'base-universal',brand:'Universel',model:'Micro non référencé / entrée audio',type:'Inconnu',capsule:'Inconnu'});
function readList(key,validate){try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))return raw.filter(validate);}catch{}return [];}
const validMic=m=>m&&['id','brand','model','type','capsule'].every(k=>typeof m[k]==='string');
const validProfile=p=>p&&typeof p.name==='string'&&typeof p.date==='string'&&Number.isFinite(p.id)&&p.data&&Array.isArray(p.data.list);
let mics=[...initialMics,...readList('customMics',validMic)], profiles=readList('obsProfiles',validProfile), latest=null;
const $=id=>document.getElementById(id);
function page(name){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('show',p.id===name));document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===name));$('pageTitle').textContent=({dashboard:'Tableau de bord',assistant:'Assistant de réglage',devices:'Micros connectés',obs:'Connexion OBS',chain:'Chaîne de filtres OBS',profiles:'Mes profils',eq:'Égaliseur et diagnostic',voicefx:'Voice FX Studio',soundalerts:'Sound Alerts',streamer:'Stream Deck et commandes'})[name];closeMicPickers();if(name==='profiles')renderProfiles();if(name==='devices')detectDevices();if(name==='eq')drawEQ();}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>page(b.dataset.goto));
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('addMicBtn').onclick=()=>$('micForm').classList.toggle('hidden');
$('saveMic').onclick=()=>{let brand=$('newBrand').value.trim(),model=$('newModel').value.trim();if(!brand||!model)return alert('Renseignez la marque et le modèle.');let arr=readList('customMics',validMic);arr.push({id:'custom'+Date.now(),brand,model,type:$('newType').value,capsule:$('newCapsule').value});localStorage.setItem('customMics',JSON.stringify(arr));mics=[...initialMics,...arr];$('newBrand').value=$('newModel').value='';$('micForm').classList.add('hidden');refreshMicCount();};
// Keep the full database; only render up to five relevant suggestions.
function findMicSuggestions(query, source=mics){
  const q=normalize(query);
  if(!q)return [];
  return source.map(m=>{
    const brand=normalize(m.brand), model=normalize(m.model), name=brand+model;
    const rank=name===q||model===q?0:name.startsWith(q)||model.startsWith(q)?1:name.includes(q)?2:normalize(m.brand+' '+m.model+' '+m.type+' '+m.capsule).includes(q)?3:Infinity;
    return {m,rank};
  }).filter(x=>Number.isFinite(x.rank)).sort((a,b)=>a.rank-b.rank).slice(0,5).map(x=>x.m);
}
function refreshMicCount(){$('micCount').textContent=mics.length;}
const micPickers=[];
function closeMicPickers(){micPickers.forEach(p=>p.close());}
function initMicPicker(id, universal=false){
  const input=$(id+'Search'), value=$(id), list=$(id+'Suggestions'), status=$(id+'Status'), root=$(id+'Picker');
  let suggestions=[], active=-1;
  const emptyHint=universal?'Sans sélection, le profil universel est utilisé.':'Recherchez puis sélectionnez un microphone.';
  function close(){
    list.hidden=true;list.replaceChildren();active=-1;
    input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');
  }
  function select(m){
    value.value=m.id;input.value=m.brand+' '+m.model;status.textContent=m.type+' · '+m.capsule;close();
  }
  function highlight(index){
    active=index;
    Array.from(list.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)));
    if(active>=0)input.setAttribute('aria-activedescendant',list.children[active].id);
    else input.removeAttribute('aria-activedescendant');
  }
  function show(){
    close();
    if(value.value)return;
    const q=input.value;
    suggestions=findMicSuggestions(q);
    if(!normalize(q)){status.textContent=q.trim()?'Saisissez une marque ou un modèle.':emptyHint;return;}
    status.textContent=suggestions.length?'Sélectionnez un microphone proposé.':'Aucun microphone trouvé. Affinez la recherche ou ajoutez votre micro.';
    for(const [i,m] of suggestions.entries()){
      const option=document.createElement('div');
      option.id=id+'Option'+i;option.className='mic-option';option.setAttribute('role','option');option.setAttribute('aria-selected','false');
      option.textContent=m.brand+' '+m.model+' ('+m.type+')';
      option.addEventListener('mousedown',e=>e.preventDefault());
      option.addEventListener('click',()=>select(m));
      list.append(option);
    }
    if(suggestions.length){list.hidden=false;input.setAttribute('aria-expanded','true');}
  }
  input.addEventListener('input',()=>{value.value='';if(id==='chosenMic')$('recommendation').classList.add('hidden');show();});
  input.addEventListener('focus',show);
  input.addEventListener('blur',close);
  input.addEventListener('keydown',e=>{
    if(e.key==='Escape'){close();return;}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      if(list.hidden)show();
      if(list.hidden)return;
      e.preventDefault();
      highlight(active<0?(e.key==='ArrowDown'?0:suggestions.length-1):(active+(e.key==='ArrowDown'?1:-1)+suggestions.length)%suggestions.length);
    }else if(e.key==='Enter'&&!list.hidden&&suggestions.length){
      e.preventDefault();select(suggestions[active<0?0:active]);
    }
  });
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close();});
  micPickers.push({close,select});
  status.textContent=emptyHint;
}
function requireMicSelection(id, universal=false){
  if($(id).value|| (universal&&!$(id+'Search').value.trim()))return true;
  $(id+'Status').textContent='Sélectionnez un microphone parmi les suggestions.';
  $(id+'Search').focus();
  return false;
}
initMicPicker('chosenMic',true);
initMicPicker('compareA');initMicPicker('compareB');
function settings(){let mic=mics.find(m=>m.id===$('chosenMic').value)||mics[0],room=$('room').value,dist=$('distance').value,voice=$('voice').value,noise=$('noise').value;
let gate=room==='noisy'?-38:room==='quiet'?-48:-43, close=gate-6, threshold=dist==='far'?-24:dist==='close'?-18:-21;
if(calibration){gate=calibration.open;close=calibration.close;threshold=calibration.threshold;}
let eq=voice==='warm'?'+2 dB à 120 Hz ; -1 dB à 300 Hz ; +1 dB à 4 kHz':voice==='bright'?'-2 dB à 120 Hz ; +2 dB à 4 kHz ; +1 dB à 8 kHz':'filtrage doux : -2 dB vers 250 Hz ; +1 dB vers 3,5 kHz';
let nr=noise==='strong'?'RNNoise (si disponible), sinon Speex avec prudence':noise==='light'?'RNNoise léger ou désactivé si la pièce est calme':'RNNoise (recommandé pour commencer)';
let advice=mic.type==='Casque'?'Placez la perche sur le côté de la bouche, à quelques centimètres.':mic.type==='Webcam'?'Rapprochez la webcam si possible et réduisez les bruits de la pièce.':mic.type==='Sans fil'?'Vérifiez le niveau du récepteur et évitez le double traitement.':mic.capsule==='Dynamique'?'Commencez à 5–15 cm, avec un filtre anti-pop si nécessaire.':mic.capsule==='Ruban'?'Vérifiez les consignes du fabricant avant toute alimentation fantôme.':mic.capsule==='Condensateur'?'Commencez à 10–20 cm, vérifiez la face active et le gain.':'Utilisez la calibration pour déterminer les seuils.';
let list=[
['1','Suppression du bruit',nr,'Évitez de cumuler plusieurs traitements agressifs.'],
['2','Noise Gate','Ouverture : '+gate+' dB · Fermeture : '+close+' dB','Ajustez pour que la voix s’ouvre naturellement sans couper les fins de mots.'],
['3','Égaliseur (EQ)',eq,'Filtre passe-haut : environ 80 Hz (voix grave) à 100 Hz (voix plus aiguë), à ajuster à l’écoute.'],
['4','Compresseur','Seuil : '+threshold+' dB · Ratio : 3:1 · Attaque : 6 ms · Relâchement : 100 ms · Gain sortie : +2 dB','Visez une réduction de gain modérée sur les passages forts.'],
['5','Limiteur','Seuil : -1 dB · Relâchement : 60 ms','Dernière sécurité contre les crêtes trop fortes.']];
list.push(['6','Placement et gain',advice,'Réglez le gain matériel pour éviter la saturation ; les filtres ne réparent pas un signal déjà saturé.']);return {mic,room,dist,voice,noise,list,gate,close,threshold};}
$('generate').onclick=()=>{if(!requireMicSelection('chosenMic',true))return;latest=settings();let {mic,list}=latest;$('recommendation').classList.remove('hidden');$('recommendation').innerHTML=`<h3>Configuration proposée · ${esc(mic.brand)} ${esc(mic.model)}</h3><p style="color:#aeb7c0">Profil de départ pour ${$('use').value}. Testez en parlant normalement puis plus fort, et écoutez un enregistrement.</p>${list.map(([n,t,v,d])=>`<div class="settingrow"><span>${n}. ${t}<br><small>${d}</small></span><b>${v}</b></div>`).join('')}<p><button class="primary" id="saveCurrent">Enregistrer ce profil</button> <button class="secondary" id="showChain">Voir la chaîne OBS</button></p>`;$('saveCurrent').onclick=saveProfile;$('showChain').onclick=()=>{renderChain(latest);page('chain');};renderChain(latest);};
function renderChain(data){let d=data||latest||settings();$('filterList').innerHTML=d.list.map(([n,t,v,desc])=>`<div class="filteritem"><div class="number">${esc(n)}</div><div><b>${esc(t)}</b><p>${esc(v)}</p><p>${esc(desc)}</p></div></div>`).join('');}
function saveProfile(){if(!latest)return;let p={id:Date.now(),name:latest.mic.brand+' '+latest.mic.model+' · '+$('use').value,date:new Date().toLocaleDateString('fr-FR'),data:latest};profiles.push(p);localStorage.setItem('obsProfiles',JSON.stringify(profiles));renderProfiles();alert('Profil enregistré sur cet ordinateur.');}
function renderProfiles(){$('profileCount').textContent=profiles.length;$('profilesList').innerHTML=profiles.map(p=>`<div class="profile"><div><b>${esc(p.name)}</b><br><small>Créé le ${esc(p.date)}</small></div><button class="danger" data-del="${esc(p.id)}">Supprimer</button></div>`).join('')||'<div class="panel">Aucun profil enregistré pour le moment.</div>';document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{profiles=profiles.filter(p=>p.id!=b.dataset.del);localStorage.setItem('obsProfiles',JSON.stringify(profiles));renderProfiles();});}
$('copyChain').onclick=()=>{let d=latest||settings(),txt=d.list.map(([n,t,v,desc])=>`${n}. ${t}\n${v}\n${desc}`).join('\n\n');navigator.clipboard.writeText(txt).then(()=>alert('Réglages copiés.')).catch(()=>alert(txt));};
$('exportProfiles').onclick=()=>{let blob=new Blob([JSON.stringify(profiles,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='obs-microphone-studio-profils.json';a.click();URL.revokeObjectURL(a.href);};
$('importFile').onchange=async e=>{try{const file=e.target.files[0];if(!file||file.size>5000000)throw Error();let data=JSON.parse(await file.text());if(!Array.isArray(data)||data.length>5000||!data.every(p=>p&&typeof p.name==='string'&&typeof p.date==='string'&&Number.isFinite(p.id)&&p.data&&Array.isArray(p.data.list)))throw Error();profiles.push(...data);localStorage.setItem('obsProfiles',JSON.stringify(profiles));renderProfiles();alert('Import terminé.');}catch{alert('Fichier JSON non valide.');}};
let calibration=null;
refreshMicCount();renderChain();renderProfiles();
// Détection des périphériques et analyse locale du signal audio
let voiceCollect=null, measuredVoice=null, measuredNoise=null;
let activeStream=null, audioCtx=null, analyser=null, raf=null, noiseSamples=[], calibrating=false, selectedMicDevice=null;
let monitorSession,noiseTimer=null,voiceTimer=null;
function getMonitorSession(){return monitorSession??=createAudioSession(message=>{clearTimeout(noiseTimer);clearTimeout(voiceTimer);noiseTimer=voiceTimer=null;calibrating=false;voiceCollect=null;if(raf)cancelAnimationFrame(raf);raf=null;analyser=activeStream=audioCtx=null;$('analysisStatus').textContent=message;});}
async function detectDevices(){
  if(!navigator.mediaDevices?.enumerateDevices){$('deviceList').textContent='API audio indisponible sur cette plateforme.';return;}
  try{
    const devices=await navigator.mediaDevices.enumerateDevices();
    const inputs=devices.filter(d=>d.kind==='audioinput');
    $('deviceList').innerHTML=inputs.map(d=>`<div class="device"><span>🎙 ${esc(d.label||'Microphone (autorisation requise)')}</span><small>${esc(d.deviceId.slice(0,12))}…</small></div>`).join('')||'<p>Aucune entrée microphone détectée.</p>';
    $('analysisDevice').innerHTML=inputs.map((d,i)=>`<option value="${esc(d.deviceId)}">${esc(d.label||'Microphone '+(i+1))}</option>`).join('');
    if(!inputs.length)$('analysisDevice').innerHTML='<option value="">Aucun microphone détecté</option>';
  }catch(e){$('deviceList').textContent='Erreur : '+e.message;}
}
$('allowMic').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());await detectDevices();$('analysisStatus').textContent='Autorisation accordée. Sélectionnez une entrée.';}catch(e){$('analysisStatus').textContent='Accès refusé ou indisponible : '+e.message;}};
$('refreshDevices').onclick=detectDevices;
async function startAudio(){
 const session=getMonitorSession(),run=session.begin();if(!run)return;
 $('analysisStatus').textContent='Ouverture du microphone…';
 try{
  const id=$('analysisDevice').value;
  activeStream=session.attach(run,'streams',await navigator.mediaDevices.getUserMedia({audio:{deviceId:id?{exact:id}:undefined,echoCancellation:false,noiseSuppression:false,autoGainControl:false}}));
  audioCtx=session.attach(run,'contexts',new AudioContext());const source=audioCtx.createMediaStreamSource(activeStream);
  analyser=audioCtx.createAnalyser();analyser.fftSize=2048;source.connect(analyser);
  $('analysisStatus').textContent='Analyse active. Parlez à votre distance habituelle.';drawAudio();
 }catch(e){session.fail(run,'Impossible d’ouvrir le microphone : '+e.message);}
}
function drawAudio(){
  const data=new Float32Array(analyser.fftSize),canvas=$('audioCanvas'),ctx=canvas.getContext('2d');
  const tick=()=>{if(!analyser)return;analyser.getFloatTimeDomainData(data);let sum=0,peak=0;for(const x of data){sum+=x*x;peak=Math.max(peak,Math.abs(x));}
    const rms=Math.sqrt(sum/data.length),db=20*Math.log10(Math.max(rms,1e-7)),pdb=20*Math.log10(Math.max(peak,1e-7));
    $('rmsValue').textContent=db.toFixed(1)+' dB';$('peakValue').textContent=pdb.toFixed(1)+' dBFS';
    if(calibrating)noiseSamples.push(db);
    if(voiceCollect)voiceCollect.push({db,peak:pdb});
    const spec=new Float32Array(analyser.frequencyBinCount);analyser.getFloatFrequencyData(spec);const sc=$('spectrum'),sx=sc.getContext('2d');sx.clearRect(0,0,sc.width,sc.height);sx.fillStyle='#80c342';for(let j=0;j<90;j++){const k=Math.min(spec.length-1,Math.floor(Math.pow(spec.length,j/89)));const h=Math.max(0,Math.min(1,(spec[k]+100)/80))*sc.height;sx.fillRect(j*10,sc.height-h,8,h);}
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#80c342';ctx.lineWidth=2;ctx.beginPath();
    for(let i=0;i<data.length;i++){let x=i/(data.length-1)*canvas.width,y=canvas.height/2-data[i]*canvas.height*.42;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();
    raf=requestAnimationFrame(tick);
  };tick();
}
function stopAudio(){monitorSession?.stop('Analyse arrêtée.');}
$('startMonitor').onclick=startAudio;$('stopMonitor').onclick=async()=>{await stopAudio();$('analysisStatus').textContent='Analyse arrêtée.';};
$('calibrate').onclick=async()=>{if(!analyser){await startAudio();if(!analyser)return;}clearTimeout(noiseTimer);noiseSamples=[];calibrating=true;$('analysisStatus').textContent='Calibration : restez silencieux pendant quelques secondes…';let ms=Number($('calibrationTime').value)*1000;noiseTimer=setTimeout(()=>{noiseTimer=null;calibrating=false;if(noiseSamples.length){let sorted=[...noiseSamples].sort((a,b)=>a-b),mid=sorted[Math.floor(sorted.length*.5)];measuredNoise=mid;$('noiseValue').textContent=mid.toFixed(1)+' dBFS';$('analysisStatus').textContent='Bruit de fond estimé. Parlez maintenant pour vérifier le contraste voix/bruit.';}},ms);};

// OBS WebSocket : demande confirmation explicite avant modification
let obsIsConnected=false;
function setObsStatus(ok){obsIsConnected=ok;$('obsStatus').innerHTML=`<i style="background:${ok?'#80c342':'#777'}"></i> ${ok?'CONNECTÉ':'DÉCONNECTÉ'}`;}
if(typeof window!=='undefined')window.studio?.onOBSStatus?.(r=>{setObsStatus(r.ok);$('obsMessage').textContent=r.message;if(!r.ok)$('obsInput').innerHTML='';});
$('connectOBS').onclick=async()=>{let r=await window.studio.connectOBS({address:$('obsAddress').value,password:$('obsPassword').value});setObsStatus(r.ok);$('obsMessage').textContent=r.ok?`Connexion réussie · OBS ${r.obsVersion}`:'Connexion impossible : '+r.error; if(r.ok)loadObsInputs();};
$('disconnectOBS').onclick=async()=>{await window.studio.disconnectOBS();setObsStatus(false);$('obsMessage').textContent='Connexion fermée.';};
async function loadObsInputs(){let r=await window.studio.getOBSInputs();if(!r.ok){$('obsMessage').textContent=r.error;return;}$('obsInput').innerHTML=r.inputs.map(x=>`<option value="${esc(x.inputName)}">${esc(x.inputName)}</option>`).join('')||'<option value="">Aucune source micro trouvée</option>';$('obsMessage').textContent=`${r.inputs.length} source(s) audio potentielle(s) trouvée(s).`;}
$('loadOBSInputs').onclick=loadObsInputs;
$('applyOBS').onclick=async()=>{
  if(!latest){latest=settings();renderChain(latest);}
  const inputName=$('obsInput').value;if(!inputName)return alert('Sélectionnez une source microphone OBS.');
  if(!confirm('Appliquer ou mettre à jour les filtres sur « '+inputName+' » ?'))return;
  const {noise,gate,close,threshold}=latest;
  const filters=[
    {filterName:'OMS - Suppression du bruit',filterKind:'noise_suppress_filter',filterSettings:{method:"rnnoise"}},
    {filterName:'OMS - Noise Gate',filterKind:'noise_gate_filter',filterSettings:{close_threshold:close,open_threshold:gate,attack_time:25,hold_time:200,release_time:150}},
    {filterName:'OMS - Compresseur',filterKind:' compressor_filter'.trim(),filterSettings:{ratio:3,threshold:threshold,attack_time:6,release_time:100,output_gain:2,sidechain_source:''}},
    {filterName:'OMS - Limiteur',filterKind:'limiter_filter',filterSettings:{threshold:-1,release_time:60}}
  ];
  if(noise==='light')filters[0].filterSettings={method:"speex",suppression_level:-10};
  if(noise==='strong')filters[0].filterSettings={method:"rnnoise"};
  const r=await window.studio.applyOBSFilters({inputName,filters});
  $('obsMessage').textContent=r.ok?`${r.count} filtres appliqués ou actualisés sur ${inputName}. Vérifiez les niveaux et écoutez un enregistrement.`:'Échec : '+r.error;
};

$('voiceTest').onclick=async()=>{if(!analyser)await startAudio();if(!analyser||voiceCollect)return;voiceCollect=[];$('voiceResult').textContent='Parlez normalement pendant 8 secondes.';voiceTimer=setTimeout(()=>{voiceTimer=null;const a=voiceCollect;voiceCollect=null;if(!a||a.length<30)return;const sorted=a.map(x=>x.db).sort((a,b)=>a-b);measuredVoice=sorted[Math.floor(sorted.length*.8)];const peak=Math.max(...a.map(x=>x.peak));$('voiceResult').textContent=`Voix (80e percentile RMS) : ${measuredVoice.toFixed(1)} dBFS ; crête : ${peak.toFixed(1)} dBFS. ${peak>-.5?'Risque de saturation : baissez le gain matériel.':''}`;},8000);};
$('useCalibration').onclick=()=>{if(measuredVoice===null||measuredNoise===null)return alert('Mesurez le bruit et la voix avant de continuer.');if(measuredVoice-measuredNoise<15)return alert('Contraste voix/bruit insuffisant : rapprochez le micro ou réduisez le bruit.');const open=Math.max(-60,Math.min(-15,Math.round(measuredNoise+10)));calibration={open,close:open-5,threshold:Math.max(-40,Math.min(-6,Math.round(measuredVoice+6)))};page('assistant');$('generate').click();};
$('backupOBS').onclick=async()=>{const inputName=$('obsInput').value;if(!inputName)return;const r=await window.studio.backup(inputName);if(!r.ok)return alert(r.error);const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));a.download='obs-filtres-sauvegarde.json';a.click();URL.revokeObjectURL(a.href);};

// Égaliseur de prévisualisation : écoute uniquement sur demande, au casque.
const bands=[{f:120,q:.8,g:0},{f:300,q:1,g:-2},{f:1000,q:1,g:0},{f:3500,q:1,g:1},{f:8000,q:.8,g:0}];
let eqNodes=[], eqStream=null, eqCtx=null;
function drawEQ(){const c=$('eqCanvas'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.strokeStyle='#424950';for(let d=-12;d<=12;d+=6){let y=h/2-d*h/30;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();x.fillStyle='#aab1b9';x.fillText(d+' dB',5,y-3);}const ac=new OfflineAudioContext(1,128,48000);const f=Float32Array.from({length:w},(_,i)=>20*Math.pow(1000,i/(w-1)));const total=new Float32Array(w).fill(1);for(const b of bands){const n=ac.createBiquadFilter();n.type='peaking';n.frequency.value=b.f;n.Q.value=b.q;n.gain.value=b.g;const m=new Float32Array(w),ph=new Float32Array(w);n.getFrequencyResponse(f,m,ph);for(let i=0;i<w;i++)total[i]*=m[i];}x.strokeStyle='#80c342';x.lineWidth=3;x.beginPath();for(let i=0;i<w;i++){let y=h/2-20*Math.log10(total[i])*h/30;i?x.lineTo(i,y):x.moveTo(i,y);}x.stroke();$('eqText').textContent=bands.map(b=>`${b.f} Hz : ${b.g} dB, Q ${b.q}`).join(' | ');eqNodes.forEach((n,i)=>n.gain.value=bands[i].g);}
$('eqControls').innerHTML=bands.map((b,i)=>`<label>${b.f} Hz <input type="range" min="-9" max="9" step="0.5" value="${b.g}" data-band="${i}"><span id="band${i}">${b.g} dB</span></label>`).join('');document.querySelectorAll('[data-band]').forEach(e=>e.oninput=()=>{const i=+e.dataset.band;bands[i].g=+e.value;$('band'+i).textContent=e.value+' dB';drawEQ();});
$('eqReset').onclick=()=>{bands.forEach((b,i)=>{b.g=0;document.querySelector(`[data-band="${i}"]`).value=0;$('band'+i).textContent='0 dB';});drawEQ();};
$('eqCopy').onclick=()=>navigator.clipboard.writeText($('eqText').textContent).catch(()=>alert($('eqText').textContent));
let eqSession;
function getEQSession(){return eqSession??=createAudioSession(message=>{eqStream=eqCtx=null;eqNodes=[];$('eqStatus').textContent=message;});}
function stopEQ(){eqSession?.stop('Retour arrêté.');}
$('eqListen').onclick=async()=>{
 const session=getEQSession();if(session.hasSession())return;
 if(!confirm('Utilisez un casque, pas des enceintes, pour éviter le larsen. Activer le retour audio ?'))return;
 const run=session.begin();try{
  eqStream=session.attach(run,'streams',await navigator.mediaDevices.getUserMedia({audio:{deviceId:$('analysisDevice').value?{exact:$('analysisDevice').value}:undefined,echoCancellation:false,noiseSuppression:false}}));
  eqCtx=session.attach(run,'contexts',new AudioContext());let n=eqCtx.createMediaStreamSource(eqStream);
  for(const b of bands){const f=eqCtx.createBiquadFilter();f.type='peaking';f.frequency.value=b.f;f.Q.value=b.q;f.gain.value=b.g;n.connect(f);n=f;eqNodes.push(f);}
  const g=eqCtx.createGain();g.gain.value=.2;n.connect(g);g.connect(eqCtx.destination);$('eqStatus').textContent='Retour audio actif, volume réduit.';
 }catch(e){session.fail(run,e.message);}
};
$('eqStop').onclick=stopEQ;
if(typeof window!=='undefined')window.addEventListener?.('pagehide',()=>{stopAudio();stopEQ();});
if(typeof navigator!=='undefined')navigator.mediaDevices?.addEventListener?.('devicechange',()=>{if(monitorSession?.hasSession())monitorSession.stop('Périphériques modifiés. Redémarrez manuellement.');if(eqSession?.hasSession())eqSession.stop('Périphériques modifiés. Redémarrez manuellement.');});
$('diagnose').onclick=()=>{if(measuredVoice===null||measuredNoise===null){$('diagnostic').textContent='Effectuez les tests de bruit et de voix dans Micros connectés.';return;}const contrast=measuredVoice-measuredNoise;$('diagnostic').textContent=`Contraste voix/bruit : ${contrast.toFixed(1)} dB. ${contrast<15?'Rapprochez le micro et réduisez les bruits de la pièce.':'Contraste exploitable.'} ${measuredVoice<-35?'Niveau vocal faible : vérifiez le gain matériel.':measuredVoice>-12?'Niveau vocal élevé : vérifiez les crêtes.':'Niveau vocal intermédiaire.'} Diagnostic statistique local, sans IA générative.`;};
$('restoreFile').onchange=async e=>{try{const file=e.target.files[0];if(!file||file.size>5000000)throw Error('Sauvegarde absente ou trop volumineuse.');const backup=JSON.parse(await file.text());const sourceName=$('obsInput').value;if(!sourceName||backup.sourceName!==sourceName)throw Error('Sélectionnez la source originale de la sauvegarde.');if(!confirm('Remplacer les filtres de cette source par la sauvegarde ? Une copie de secours sera conservée en mémoire.'))return;const r=await window.studio.restore({sourceName,filters:backup.filters});$('obsMessage').textContent=r.ok?'Restauration terminée.':'Restauration : '+r.error;}catch(err){alert(err.message);}finally{e.target.value='';}};
$('compare').onclick=()=>{if(!requireMicSelection('compareA')||!requireMicSelection('compareB'))return;const a=mics.find(m=>m.id===$('compareA').value),b=mics.find(m=>m.id===$('compareB').value);$('comparison').textContent=[a,b].map(m=>`${m.brand} ${m.model} — ${m.type}, ${m.capsule}. ${m.capsule==='Dynamique'?'Commencer près du micro, vérifier le gain.':'Vérifier le bruit ambiant et la distance.'}`).join('\n');};

$('catalogImport').onchange=async e=>{try{const file=e.target.files[0];if(!file||file.size>5000000)throw Error('Fichier trop volumineux');const data=JSON.parse(await file.text());if(!Array.isArray(data)||data.length>10000)throw Error('Tableau attendu');const custom=readList('customMics',validMic);const seen=new Set(mics.map(keyMic));let n=0;for(const m of data){if(!m||!['brand','model','type','capsule'].every(k=>typeof m[k]==='string'&&m[k].trim()&&m[k].length<=120))continue;if(seen.has(keyMic(m)))continue;seen.add(keyMic(m));custom.push({brand:m.brand,model:m.model,type:m.type,capsule:m.capsule,id:'custom-import-'+Date.now()+'-'+n++});}localStorage.setItem('customMics',JSON.stringify(custom));mics=[...initialMics,...custom];refreshMicCount();alert(n+' nouvelles références importées.');}catch(e){alert('Import impossible : '+e.message);}finally{e.target.value='';}};
$('catalogExport').onclick=()=>{const a=document.createElement('a');const u=URL.createObjectURL(new Blob([JSON.stringify(mics.map(({brand,model,type,capsule})=>({brand,model,type,capsule})),null,2)],{type:'application/json'}));a.href=u;a.download='catalogue-microphones.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
