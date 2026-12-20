'use strict';
// Stream Deck native Node runtime, WebSocket protocol. No global keyboard hooks.
const args=process.argv.slice(2);
const arg=k=>args[args.indexOf(k)+1];
const ws=new WebSocket('ws://127.0.0.1:'+arg('-port'));
const contexts=new Map();
const send=m=>{if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(m));};
const title=(context,text)=>send({event:'setTitle',context,payload:{title:text,target:0}});
ws.onopen=()=>send({event:arg('-registerEvent'),uuid:arg('-pluginUUID')});
ws.onmessage=async e=>{
 try{
  const m=JSON.parse(e.data),{context,event,payload}=m;
  if(event==='willAppear'||event==='didReceiveSettings'){contexts.set(context,payload.settings||{});title(context,payload.settings?.label||'OMS');}
  if(event==='willDisappear')contexts.delete(context);
  if(event==='sendToPlugin'){
    const settings=payload;
    try{const r=await fetch('http://127.0.0.1:47638/actions',{headers:{authorization:'Bearer '+settings.token},signal:AbortSignal.timeout(2000)});if(!r.ok)throw Error();const data=await r.json();send({event:'sendToPropertyInspector',action:m.action,context,payload:{actions:data.actions}});}catch{send({event:'sendToPropertyInspector',action:m.action,context,payload:{error:'Pont inactif ou jeton incorrect'}});}
  }
  if(event==='keyDown'){
    const s=payload.settings||contexts.get(context)||{};
    if(!s.token||!s.action){send({event:'showAlert',context});return;}
    try{const r=await fetch('http://127.0.0.1:47638/action',{method:'POST',headers:{authorization:'Bearer '+s.token,'content-type':'application/json'},body:JSON.stringify({action:s.action}),signal:AbortSignal.timeout(3000)});if(!r.ok)throw Error();send({event:'showOk',context});}catch{send({event:'showAlert',context});}
  }
 }catch{}
};
