const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {identity,manifest,stage}=require('../store/prepare-msix.cjs');
const {installUpdates}=require('../updates.cjs');
test('Store requires real identity and correct package version',()=>{
 assert.throws(()=>identity('submission',{}));
 assert.throws(()=>identity('other',{}));
 const fixture={STORE_IDENTITY_NAME:'Owner.RealApp',STORE_PUBLISHER:'CN=00000000-0000-0000-0000-000000000001',STORE_DISPLAY_NAME:'App & test',STORE_PUBLISHER_DISPLAY_NAME:'Test <éditeur>',STORE_PACKAGE_VERSION:'2.0.0.0'};
 const m=manifest(identity('submission',fixture));assert(m.includes('App &amp; test'));assert(m.includes('Test &lt;éditeur&gt;'));assert(m.includes('runFullTrust'));assert(m.includes('microphone'));
 assert.throws(()=>identity('submission',{...fixture,STORE_PACKAGE_VERSION:'2.0.0.1'}));assert.throws(()=>identity('submission',{...fixture,STORE_IDENTITY_NAME:'OMS.Ultimate.Test'}));
});
test('Store stage excludes external updater configuration',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'oms-msix-'));try{
 const source=path.join(tmp,'source'),out=path.join(tmp,'out');fs.mkdirSync(path.join(source,'resources'),{recursive:true});fs.writeFileSync(path.join(source,'OBS Microphone Studio.exe'),'fixture');fs.writeFileSync(path.join(source,'resources','app.asar'),'fixture');fs.writeFileSync(path.join(source,'resources','app-update.yml'),'not allowed');
 const c=stage('test',source,out);assert.equal(c.name,'OMS.Ultimate.Test');assert(!fs.existsSync(path.join(out,'App','resources','app-update.yml')));assert(fs.existsSync(path.join(out,'StoreAssets','StoreLogo.png')));assert(fs.readFileSync(path.join(out,'AppxManifest.xml'),'utf8').includes('CN=OMS-TEST-ONLY'));assert.throws(()=>stage('test',source,out));
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
test('Store update IPC cannot install a separate EXE',async()=>{
 const original=Object.getOwnPropertyDescriptor(process,'windowsStore');
 try{Object.defineProperty(process,'windowsStore',{value:true,configurable:true});const handlers={};installUpdates({app:{},ipcMain:{handle:(k,h)=>handlers[k]=h},send:()=>{}});assert.equal(await handlers['updates:install'](),false);assert.match((await handlers['updates:check']()).message,/Microsoft Store/);}
 finally{if(original)Object.defineProperty(process,'windowsStore',original);else delete process.windowsStore;}
});
