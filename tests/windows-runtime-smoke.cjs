'use strict';
const {app,BrowserWindow}=require('electron');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
// Use a temporary profile so no developer or user settings are touched.
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'oms-windows-smoke-'));
app.setPath('userData',profile);
const timer=setTimeout(()=>{console.error('Timeout du test de démarrage');app.exit(1);},45000);
require('../main.js');
(async()=>{
 try{
  await app.whenReady();
  let win;
  const deadline=Date.now()+25000;
  while(Date.now()<deadline){
   win=BrowserWindow.getAllWindows()[0];
   if(win&&!win.webContents.isLoading()&&win.webContents.getURL().endsWith('/index.html'))break;
   await new Promise(r=>setTimeout(r,200));
  }
  assert(win,'BrowserWindow absente');
  assert.equal(win.webContents.isLoading(),false);
  const state=await win.webContents.executeJavaScript(`(() => {
    const before=document.getElementById('micCount')?.textContent;
    document.querySelector('[data-page="voicefx"]').click();
    const voice=document.getElementById('voicefx').classList.contains('show');
    document.querySelector('[data-page="soundalerts"]').click();
    const sound=document.getElementById('soundalerts').classList.contains('show');
    document.querySelector('[data-page="dashboard"]').click();
    return {version:window.studio.version,micCount:Number(before),voice,sound,voicePresets:document.querySelectorAll('#fxPresets button').length,isolated:typeof window.require==='undefined',audioStatus:document.getElementById('fxStatus').textContent};
  })()`);
  assert.equal(process.platform,'win32');assert.equal(state.version,'2.0.0-beta.3');
  assert(state.micCount>1000);assert(state.voice&&state.sound);assert.equal(state.voicePresets,14);
  assert(state.isolated);assert.match(state.audioStatus,/Inactif/);
  const prefs=win.webContents.getLastWebPreferences();
  assert.equal(prefs.contextIsolation,true);assert.equal(prefs.nodeIntegration,false);assert.equal(prefs.sandbox,true);
  console.log('WINDOWS_ELECTRON_SMOKE_OK',JSON.stringify(state));
  clearTimeout(timer);app.exit(0);
 }catch(e){console.error(e);clearTimeout(timer);app.exit(1);}
})();
