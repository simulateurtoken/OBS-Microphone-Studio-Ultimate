const { app, BrowserWindow, ipcMain, globalShortcut, shell } = require('electron');
const path = require('path');
const {pathToFileURL}=require('node:url');
const {trustedFrame,localOBSAddress}=require('./security.cjs');
const pageURL=pathToFileURL(path.join(__dirname,'index.html')).href;
let mainWindow;
function trusted(event){return trustedFrame(event, mainWindow, pageURL);}
function handle(channel,fn){ipcMain.handle(channel,(event,...args)=>{if(!trusted(event))throw Error('Émetteur IPC refusé');return fn(event,...args);});}
function on(channel,fn){ipcMain.on(channel,(event,...args)=>{if(trusted(event))fn(event,...args);});}
const {createBridge}=require('./bridge.cjs');
const {installUpdates}=require('./updates.cjs');
const OBSWebSocket = require('obs-websocket-js').default;
let obs = null;
let obsConnected = false;

function createWindow() {
  const win = new BrowserWindow({
    width: 1480, height: 960, minWidth: 1080, minHeight: 720,
    backgroundColor: '#17191c',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox:true, webSecurity:true
    }
  });
  mainWindow=win;
  win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
  win.webContents.on('will-navigate',e=>e.preventDefault());
  const own=(wc,details)=>wc===win.webContents&&details.isMainFrame!==false&&(!details.requestingUrl||details.requestingUrl===pageURL);
  const allowed=(permission,details)=>permission==='media'? (details.mediaTypes?details.mediaTypes.length>0&&details.mediaTypes.every(t=>t==='audio'):details.mediaType==='audio'||details.mediaType==='unknown'):['clipboard-sanitized-write','speaker-selection'].includes(permission);
  win.webContents.session.setPermissionRequestHandler((wc,permission,callback,details)=>callback(own(wc,details)&&allowed(permission,details)));
  win.webContents.session.setPermissionCheckHandler((wc,permission,_origin,details)=>own(wc,details)&&allowed(permission,details));
  win.loadFile(path.join(__dirname,'index.html'));
}
// Only the fixed official VB-AUDIO download page can be opened from Voice FX.
handle('voicefx:cable-download',async()=>{await shell.openExternal('https://vb-audio.com/Cable/');return true;});
handle('obs:connect', async (_event, { address, password }) => {
  try {
    if (obs) { try { await obs.disconnect(); } catch {} }
    obs = new OBSWebSocket();
    await obs.connect(localOBSAddress(address), typeof password==='string'?password:'');
    obsConnected = true;
    const v = await obs.call('GetVersion');
    return { ok: true, obsVersion: v.obsVersion, websocketVersion: v.obsWebSocketVersion };
  } catch (e) {
    obsConnected = false;
    return { ok: false, error: e.message };
  }
});
handle('obs:disconnect', async () => {
  try { if (obs) await obs.disconnect(); } catch {}
  obsConnected = false; return { ok: true };
});
handle('obs:inputs', async () => {
  if (!obsConnected || !obs) return { ok:false, error:'OBS n’est pas connecté.' };
  try {
    const r = await obs.call('GetInputList');
    return { ok:true, inputs:r.inputs.filter(x => ['wasapi_input_capture','coreaudio_input_capture','pulse_input_capture','jack_input_capture'].includes(x.inputKind) || /mic|micro|audio|wave/i.test(x.inputName)) };
  } catch(e) { return {ok:false,error:e.message}; }
});
handle('obs:backup', async (_, sourceName)=>{try{return {ok:true,sourceName,...await obs.call('GetSourceFilterList',{sourceName})};}catch(e){return {ok:false,error:e.message};}});
handle('obs:apply', async (_event, { inputName, filters }) => {
  if (!obsConnected || !obs) return {ok:false,error:'OBS n’est pas connecté.'};
  try {
    const existing = await obs.call('GetSourceFilterList', {sourceName:inputName});
    const names = new Set(existing.filters.map(f => f.filterName));
    for (const f of filters) {
      if (!names.has(f.filterName)) {
        await obs.call('CreateSourceFilter', {
          sourceName:inputName, filterName:f.filterName,
          filterKind:f.filterKind, filterSettings:f.filterSettings
        });
      } else {
        await obs.call('SetSourceFilterSettings', {
          sourceName:inputName, filterName:f.filterName, filterSettings:f.filterSettings, overlay:false
        });
        await obs.call('SetSourceFilterEnabled', {sourceName:inputName,filterName:f.filterName,filterEnabled:true});
      }
    }
    return {ok:true, count:filters.length};
  } catch(e) { return {ok:false,error:e.message}; }
});
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => {
  if (obsConnected && obs) { try { obs.disconnect(); } catch {} }
  if (process.platform !== 'darwin') app.quit();
});
// Restore with rollback attempt. Never operate on another source implicitly.
handle('obs:restore',async (_, {sourceName,filters})=>{
 if(!obsConnected||!obs)return {ok:false,error:'OBS déconnecté'};
 if(typeof sourceName!=='string'||!Array.isArray(filters)||filters.length>100||!filters.every(f=>f&&typeof f.filterName==='string'&&typeof f.filterKind==='string'&&f.filterSettings&&typeof f.filterSettings==='object'))return {ok:false,error:'Sauvegarde invalide'};
 let previous;
 async function replace(list){const current=await obs.call('GetSourceFilterList',{sourceName});for(const f of current.filters)await obs.call('RemoveSourceFilter',{sourceName,filterName:f.filterName});for(const f of [...list].sort((a,b)=>(a.filterIndex??0)-(b.filterIndex??0))){await obs.call('CreateSourceFilter',{sourceName,filterName:f.filterName,filterKind:f.filterKind,filterSettings:f.filterSettings});await obs.call('SetSourceFilterEnabled',{sourceName,filterName:f.filterName,filterEnabled:f.filterEnabled!==false});}for(const f of list)if(Number.isInteger(f.filterIndex))await obs.call('SetSourceFilterIndex',{sourceName,filterName:f.filterName,filterIndex:f.filterIndex});}
 try{previous=(await obs.call('GetSourceFilterList',{sourceName})).filters;await replace(filters);return {ok:true};}catch(e){let rollback='';if(previous)try{await replace(previous);rollback=' — état précédent restauré.';}catch(r){rollback=' — restauration de secours échouée : '+r.message;}return {ok:false,error:e.message+rollback};}
});

// Only explicit user assignments are registered.
handle('shortcuts:set',(event, config)=>{
 globalShortcut.unregisterAll(); const failed=[];
 if(!config?.enabled)return {failed};
 for(const [action,key] of Object.entries(config.bindings||{}).slice(0,200)){
 if(typeof key!=='string'||key.length>80||!key)continue;
 try{if(!globalShortcut.register(key,()=>{if(!event.sender.isDestroyed())event.sender.send('shortcuts:action',action);}))failed.push(action);}catch{failed.push(action);}
 }return {failed};
});
app.on('will-quit',()=>globalShortcut.unregisterAll());

let deckActions=[], pending=new Map(),seq=0;
const bridge=createBridge(action=>new Promise((resolve,reject)=>{
  if(!mainWindow||mainWindow.isDestroyed())return reject(Error('Application indisponible'));
  const id=++seq,timer=setTimeout(()=>{pending.delete(id);reject(Error('Délai dépassé'));},2000);
  pending.set(id,(ok)=>{clearTimeout(timer);pending.delete(id);ok?resolve():reject(Error('Action indisponible'));});
  mainWindow.webContents.send('deck:action',{id,action});
}),()=>deckActions);
handle('deck:start',async()=>{try{return {ok:true,...await bridge.start()};}catch(e){return {ok:false,error:e.message};}});
handle('deck:stop',()=>{bridge.stop();return true;});
on('deck:list',(_,list)=>{if(Array.isArray(list))deckActions=list.filter(a=>typeof a.id==='string'&&typeof a.name==='string').slice(0,2000);});
on('deck:ack',(_,id,ok)=>pending.get(id)?.(ok===true));
app.on('will-quit',()=>bridge.stop());
installUpdates({app,ipcMain:{handle},send:data=>{if(mainWindow&&!mainWindow.isDestroyed())mainWindow.webContents.send('updates:status',data);}});
