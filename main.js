const { app, BrowserWindow, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const {pathToFileURL}=require('node:url');
const {trustedFrame}=require('./security.cjs');
const pageURL=pathToFileURL(path.join(__dirname,'index.html')).href;
let mainWindow;
function trusted(event){return trustedFrame(event, mainWindow, pageURL);}
function handle(channel,fn){ipcMain.handle(channel,(event,...args)=>{if(!trusted(event))throw Error('Émetteur IPC refusé');return fn(event,...args);});}
function on(channel,fn){ipcMain.on(channel,(event,...args)=>{if(trusted(event))fn(event,...args);});}
const {createBridge}=require('./bridge.cjs');
const {installUpdates}=require('./updates.cjs');
const OBSWebSocket = require('obs-websocket-js').default;
const {createOBSSession}=require('./obs-session.cjs');
const obsSession=createOBSSession(()=>new OBSWebSocket(),data=>{if(mainWindow&&!mainWindow.isDestroyed())mainWindow.webContents.send('obs:status',data);});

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
handle('obs:connect',(_,payload)=>obsSession.connect(payload));
handle('obs:disconnect',()=>obsSession.disconnect());
handle('obs:inputs',()=>obsSession.inputs());
handle('obs:backup',(_,sourceName)=>obsSession.backup(sourceName));
handle('obs:apply',(_,payload)=>obsSession.apply(payload));
handle('obs:restore',(_,payload)=>obsSession.restore(payload));
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => {
  void obsSession.close();
  if (process.platform !== 'darwin') app.quit();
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
