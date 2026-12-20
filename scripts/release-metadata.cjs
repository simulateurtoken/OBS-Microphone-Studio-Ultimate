const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const pkg=require('../package.json');
function metadata(version,filename,bytes,now=new Date()){
 if(!/^\d+\.\d+\.\d+$/.test(version))throw Error('Version stable requise');
 if(!/^OBS-Microphone-Studio-Setup-[0-9.]+-x64\.exe$/.test(filename)||filename!==`OBS-Microphone-Studio-Setup-${version}-x64.exe`)throw Error('Nom inattendu');
 const sha512=crypto.createHash('sha512').update(bytes).digest('base64');
 return {version,files:[{url:filename,sha512,size:bytes.length}],path:filename,sha512,releaseDate:now.toISOString()};
}
if(require.main===module){
 const input=process.argv[2],output=process.argv[3];
 if(!input||!output)throw Error('Chemin du fichier signé et destination requis');
 const bytes=fs.readFileSync(input),name=path.basename(input);
 const data=metadata(pkg.version,name,bytes);
 fs.mkdirSync(output,{recursive:true});
 fs.copyFileSync(input,path.join(output,name));
 fs.writeFileSync(path.join(output,'latest.yml'),JSON.stringify(data,null,2)+'\n');
 fs.writeFileSync(path.join(output,'SHA256SUMS.txt'),crypto.createHash('sha256').update(bytes).digest('hex')+'  '+name+'\n');
}
module.exports={metadata};
