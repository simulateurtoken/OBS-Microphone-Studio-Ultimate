const fs=require('node:fs'),path=require('node:path');
const {build,Platform,Arch}=require('electron-builder');
const cfg=require('../release-config.json');
const {validConfig}=require('../updates.cjs');
const dir=path.resolve('dist/win-unpacked');
const step=process.argv[2];
async function main(){
 if(!['app','installer'].includes(step))throw Error('Étape invalide');
 const enabled=validConfig(cfg);
 const options={publish:null,forceCodeSigning:false,win:{signAndEditExecutable:true}};
 // SignPath signs the app executable and then the installer externally.
 if(step==='app'){
  await build({targets:Platform.WINDOWS.createTarget(['dir'],Arch.x64),publish:'never',config:options});
  if(enabled){
   const f={provider:'github',owner:cfg.owner,repo:cfg.repo,publisherName:[cfg.publisherName],updaterCacheDirName:'oms-ultimate-updater'};
   fs.writeFileSync(path.join(dir,'resources','app-update.yml'),JSON.stringify(f,null,2));
  }
 }else{
  if(!fs.existsSync(path.join(dir,'OBS Microphone Studio.exe')))throw Error('Application précompilée absente');
  await build({targets:Platform.WINDOWS.createTarget(['nsis'],Arch.x64),prepackaged:dir,publish:'never',config:options});
 }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
