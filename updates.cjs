const config=require('./release-config.json');
const fs=require('node:fs'),path=require('node:path');
const {verifyFile}=require('./update-signature.cjs');
function validConfig(c){return !!c&&typeof c.owner==='string'&&typeof c.repo==='string'&&!['.','..'].includes(c.repo)&&/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(c.owner)&&/^[A-Za-z0-9_.-]+$/.test(c.repo)&&typeof c.publisherName==='string'&&c.publisherName.trim().length>0;}
function feedMatches(feed,c){return validConfig(c)&&c.publisherName.includes('CN=')&&feed?.provider==='github'&&feed.owner===c.owner&&feed.repo===c.repo&&Array.isArray(feed.publisherName)&&feed.publisherName.length===1&&feed.publisherName[0]===c.publisherName;}
function installUpdates({app,ipcMain,send}){
 // Packaged Store apps are serviced by Microsoft Store, never by an external NSIS updater.
 if(process.windowsStore===true){
  ipcMain.handle('updates:check',async()=>({ok:true,message:'Les mises à jour sont gérées par le Microsoft Store.'}));
  ipcMain.handle('updates:install',async()=>false);
  send({message:'Mises à jour gérées par le Microsoft Store.',downloaded:false});
  return;
 }

 let updater,readyFile=null,checking=false;
 let enabled=false;
 if(app.isPackaged&&process.platform==='win32'&&validConfig(config)){
  try{enabled=feedMatches(JSON.parse(fs.readFileSync(path.join(process.resourcesPath,'app-update.yml'),'utf8')),config);}catch{}
 }
 function emit(message,downloaded=false){send({message,downloaded});}
 async function check(){if(!enabled)return {ok:false,message:'Mises à jour indisponibles : publication signée non configurée.'};if(checking)return {ok:false,message:'Vérification en cours.'};try{checking=true;await get().checkForUpdates();return {ok:true};}catch(e){emit('Vérification impossible.');return {ok:false,message:e.message};}finally{checking=false;}}
 ipcMain.handle('updates:check',check);
 function get(){
  if(updater)return updater;
  updater=require('electron-updater').autoUpdater;
  updater.autoDownload=true;updater.autoInstallOnAppQuit=false;updater.allowPrerelease=false;updater.allowDowngrade=false;updater.disableDifferentialDownload=true;updater.disableWebInstaller=true;
  updater.verifyUpdateCodeSignature=async (_names,file)=>await verifyFile(file,config.publisherName)?null:'Signature Authenticode invalide ou éditeur non reconnu';
  updater.on('checking-for-update',()=>emit('Recherche de mises à jour…'));
  updater.on('update-not-available',()=>emit('Version à jour.'));
  updater.on('update-available',()=>{readyFile=null;emit('Téléchargement de la mise à jour…');});
  updater.on('download-progress',p=>emit('Téléchargement : '+Math.round(p.percent)+' %'));
  updater.on('update-downloaded',async info=>{readyFile=null;if(typeof info.downloadedFile==='string'&&await verifyFile(info.downloadedFile,config.publisherName)){readyFile=info.downloadedFile;emit('Mise à jour vérifiée, prête à installer.',true);}else emit('Mise à jour refusée : signature invalide.');});
  updater.on('error',()=>{readyFile=null;emit('Échec de la mise à jour.');});
  return updater;
 }
 ipcMain.handle('updates:install',async()=>{if(!readyFile||!await verifyFile(readyFile,config.publisherName)){readyFile=null;emit('Installation refusée : signature non vérifiée.');return false;}get().quitAndInstall(false,true);return true;});
 if(enabled){app.whenReady().then(()=>{setTimeout(check,15000);const timer=setInterval(check,6*3600000);timer.unref();});}
}
module.exports={validConfig,feedMatches,installUpdates};
