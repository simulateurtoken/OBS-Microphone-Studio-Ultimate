const fs=require('node:fs'),path=require('node:path');
const TEST={name:'OMS.Ultimate.Test',publisher:'CN=OMS-TEST-ONLY',displayName:'Microphone Studio Ultimate Test',publisherDisplayName:'Test local - non publiable',version:'2.0.2.0'};
const escapeXML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function identity(mode,env=process.env){
 if(mode==='test')return {...TEST};
 if(mode!=='submission')throw Error('Mode obligatoire: test ou submission');
 const c={name:env.STORE_IDENTITY_NAME,publisher:env.STORE_PUBLISHER,displayName:env.STORE_DISPLAY_NAME,publisherDisplayName:env.STORE_PUBLISHER_DISPLAY_NAME,version:env.STORE_PACKAGE_VERSION};
 if(!/^[A-Za-z0-9.-]{3,50}$/.test(c.name||'')||c.name===TEST.name||!/^CN=.{1,190}$/.test(c.publisher||'')||c.publisher===TEST.publisher||![c.displayName,c.publisherDisplayName].every(v=>typeof v==='string'&&v.trim()&&v.length<=256&&!/[\x00-\x1f]/.test(v))||!/^[0-9]+\.[0-9]+\.[0-9]+\.0$/.test(c.version||'')||c.version.split('.').some(v=>Number(v)>65535)||Number(c.version.split('.')[0])===0)throw Error('Identité Partner Center et version à quatre parties valides requises');
 return c;
}
function manifest(c){
 const x=escapeXML;
 return '<?xml version="1.0" encoding="utf-8"?>\n'+
 `<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10" xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10" xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities" IgnorableNamespaces="uap rescap">
 <Identity Name="${x(c.name)}" Publisher="${x(c.publisher)}" Version="${x(c.version)}" ProcessorArchitecture="x64"/>
 <Properties><DisplayName>${x(c.displayName)}</DisplayName><PublisherDisplayName>${x(c.publisherDisplayName)}</PublisherDisplayName><Logo>StoreAssets\\StoreLogo.png</Logo><Description>Assistant indépendant de réglage des microphones pour OBS Studio</Description></Properties>
 <Resources><Resource Language="fr-FR"/></Resources>
 <Dependencies><TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.26100.0"/></Dependencies>
 <Applications><Application Id="MicrophoneStudio" Executable="App\\OBS Microphone Studio.exe" EntryPoint="Windows.FullTrustApplication">
 <uap:VisualElements DisplayName="${x(c.displayName)}" Description="Réglages micro, diagnostic et effets vocaux" BackgroundColor="#17191c" Square150x150Logo="StoreAssets\\Square150x150Logo.png" Square44x44Logo="StoreAssets\\Square44x44Logo.png"/>
 </Application></Applications>
 <Capabilities><rescap:Capability Name="runFullTrust"/><DeviceCapability Name="microphone"/></Capabilities>
 </Package>\n`;
}
function stage(mode,source,output,env=process.env){
 const c=identity(mode,env);
 if(!fs.existsSync(path.join(source,'OBS Microphone Studio.exe'))||!fs.existsSync(path.join(source,'resources','app.asar')))throw Error('Compilation Windows x64 absente');
 if(fs.existsSync(output))throw Error('Le dossier de sortie doit être neuf');
 fs.mkdirSync(output,{recursive:true});
 fs.cpSync(source,path.join(output,'App'),{recursive:true});
 fs.rmSync(path.join(output,'App','resources','app-update.yml'),{force:true});
 fs.cpSync(path.join(__dirname,'assets'),path.join(output,'StoreAssets'),{recursive:true});
 fs.writeFileSync(path.join(output,'AppxManifest.xml'),manifest(c));
 return c;
}
if(require.main===module){
 try{const [mode,source,output]=process.argv.slice(2);if(!mode||!source||!output)throw Error('Usage: prepare-msix.cjs test|submission source output');console.log(stage(mode,source,output));}
 catch(e){console.error(e.message);process.exitCode=1;}
}
module.exports={identity,manifest,stage};
