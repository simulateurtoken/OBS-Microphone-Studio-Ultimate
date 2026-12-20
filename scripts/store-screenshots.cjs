const {app, BrowserWindow} = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'oms-capture-'));
app.setPath('userData', profile);
app.commandLine.appendSwitch('force-device-scale-factor','1');
app.disableHardwareAcceleration();
require('../main.js');

const out = path.resolve('store-screenshots');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const timeout = setTimeout(()=>{console.error('Timeout de capture');app.exit(1);},90000);
async function run(){
  await app.whenReady();
  let win;
  for(let i=0;i<100;i++){
    win=BrowserWindow.getAllWindows()[0];
    if(win && !win.webContents.isLoading() && await win.webContents.executeJavaScript("document.readyState === 'complete'").catch(()=>false))break;
    await delay(200);
  }
  assert(win && !win.isDestroyed(),'Fenêtre introuvable');
  win.setContentSize(1600,900);
  await delay(1500);
  fs.mkdirSync(out,{recursive:true});
  const wc=win.webContents;
  const pages=[
    ['dashboard','01-tableau-de-bord'],
    ['catalogue','02-catalogue-microphones'],
    ['assistant','03-assistant-de-reglage'],
    ['chain','04-filtres-obs'],
    ['voicefx','05-voice-fx'],
    ['streamer','06-soundboard-et-raccourcis']
  ];
  for(const [page,name] of pages){
    const status=await wc.executeJavaScript(`(()=>{const b=document.querySelector('[data-page="${page}"]'); if(!b)throw Error('Navigation introuvable');b.click(); if('${page}'==='assistant') document.querySelector('#generate').click(); window.scrollTo(0,0);return {active:document.querySelector('.page.show')?.id,title:document.querySelector('#pageTitle')?.textContent,count:document.querySelector('#micCount')?.textContent}})()`);
    assert.equal(status.active,page);
    if(page==='catalogue') assert(Number(status.count)>0,'Catalogue vide');
    await delay(800);
    const shot=await wc.capturePage();
    const {width,height}=shot.getSize();
    assert(width>=1366 && height>=768,`Taille insuffisante: ${width}x${height}`);
    const png=shot.toPNG();
    assert(png.length>12000,'Image vide ou uniforme');
    fs.writeFileSync(path.join(out,name+'.png'),png);
    console.log(`CAPTURE ${name} ${width}x${height} ${png.length} octets : ${status.title}`);
    console.log('PREVIEW '+name+' '+shot.resize({width:500}).toPNG().toString('base64'));
  }
  clearTimeout(timeout);
  app.exit(0);
}
run().catch(e=>{console.error(e);clearTimeout(timeout);app.exit(1);});
