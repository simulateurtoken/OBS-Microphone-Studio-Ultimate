const {build,Platform}=require('electron-builder');
const config=require('../release-config.json');
const {validConfig}=require('../updates.cjs');
const signed=validConfig(config);
if(process.argv.includes('--signed')&&!signed){console.error('Publication refusée : identité éditeur / dépôt GitHub non configurés.');process.exit(1);}
if(signed&&!process.env.CSC_KEY_PASSWORD){console.error('Publication refusée : mot de passe du certificat absent.');process.exit(1);}
if(signed&&!process.env.CSC_LINK){console.error('Publication signée : CSC_LINK et CSC_KEY_PASSWORD nécessaires.');process.exit(1);}
const options=signed?{publish:[{provider:'github',owner:config.owner,repo:config.repo,releaseType:'draft'}],forceCodeSigning:true,win:{publisherName:[config.publisherName],verifyUpdateCodeSignature:true}}:{publish:null};
build({targets:Platform.WINDOWS.createTarget(['nsis'],require('electron-builder').Arch.x64),publish:'never',config:options}).catch(e=>{console.error(e);process.exitCode=1;});
