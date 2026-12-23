(function(root){
 'use strict';
 function createAudioSession(onStopped=()=>{}){
  let current=null;
  function release(session){
   if(!session)return;
   for(const audio of session.audio){try{audio.pause();audio.srcObject=null;}catch{}}
   for(const stream of session.streams)for(const track of stream.getTracks())try{track.stop();}catch{}
   for(const context of session.contexts)try{Promise.resolve(context.close()).catch(()=>{});}catch{}
   session.audio.clear();session.streams.clear();session.contexts.clear();
  }
  function stop(message='Inactif'){const previous=current;current=null;release(previous);onStopped(message);}
  function begin(){
   if(current)return null;
   const session={audio:new Set(),streams:new Set(),contexts:new Set()};current=session;return session;
  }
  function attach(session,type,value){
   if(!session||!session[type])throw Error('Ressource audio invalide.');
   session[type].add(value);
   if(current!==session){release(session);throw Error('Opération audio annulée.');}
   if(type==='streams'){
    for(const track of value.getTracks()){
     track.addEventListener?.('ended',()=>{if(current===session)stop('Microphone déconnecté. Redémarrez manuellement.');},{once:true});
     if(track.readyState==='ended'){stop('Microphone indisponible.');throw Error('Microphone indisponible.');}
    }
   }
   return value;
  }
  function check(session){if(current!==session)throw Error('Opération audio annulée.');}
  function fail(session,message){if(current===session)stop(message);}
  return {begin,stop,attach,check,fail,isCurrent:s=>s===current&&s!==null,hasSession:()=>current!==null};
 }
 if(typeof module!=='undefined'&&module.exports)module.exports={createAudioSession};
 else root.createAudioSession=createAudioSession;
})(globalThis);
