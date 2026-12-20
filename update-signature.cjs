const {execFile}=require('node:child_process');
const {promisify}=require('node:util');
const exec=promisify(execFile);
function signatureMatches(result,subject){return !!result&&result.status===0&&typeof subject==='string'&&subject.includes('CN=')&&result.subject===subject;}
async function verifyFile(file,subject){
 if(process.platform!=='win32'||typeof file!=='string'||!subject.includes('CN='))return false;
 // Encode the whole script, and quote the file as a literal, never a shell argument.
 const escaped=file.replace(/'/g,"''");
 const source=`$s=Get-AuthenticodeSignature -LiteralPath '${escaped}'; [pscustomobject]@{status=[int]$s.Status;subject=$s.SignerCertificate.Subject}|ConvertTo-Json -Compress`;
 try{
  const {stdout}=await exec('powershell.exe',['-NoProfile','-NonInteractive','-EncodedCommand',Buffer.from(source,'utf16le').toString('base64')],{timeout:25000,windowsHide:true,maxBuffer:16384});
  return signatureMatches(JSON.parse(stdout.trim()),subject);
 }catch{return false;}
}
module.exports={signatureMatches,verifyFile};
