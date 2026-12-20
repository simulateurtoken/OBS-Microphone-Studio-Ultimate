function trustedFrame(event,win,pageURL){
 if(!win||win.isDestroyed()||event.sender!==win.webContents)return false;
 const frame=event.senderFrame;
 return !!frame&&frame===win.webContents.mainFrame&&frame.url===pageURL;
}
function localOBSAddress(value){
 if(value!==undefined&&value!==''&&typeof value!=='string')throw Error('Adresse OBS invalide');
 const u=new URL(value||'ws://127.0.0.1:4455');
 if(!['ws:','wss:'].includes(u.protocol)||!['127.0.0.1','localhost','[::1]'].includes(u.hostname)||u.username||u.password||u.search||u.hash||u.pathname!=='/')throw Error('Utilisez une adresse WebSocket OBS locale.');
 return u.href;
}
module.exports={trustedFrame,localOBSAddress};
