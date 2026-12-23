'use strict';
const {localOBSAddress}=require('./security.cjs');
const error=e=>e instanceof Error?e.message:String(e);
const name=v=>typeof v==='string'&&v.trim().length>0&&v.length<=256;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const kinds=new Set(['noise_suppress_filter','noise_gate_filter','compressor_filter','limiter_filter']);
function validFilters(list,apply=false){
 if(!Array.isArray(list)||list.length>100||new Set(list.map(f=>f?.filterName)).size!==list.length)return false;
 return list.every(f=>object(f)&&name(f.filterName)&&name(f.filterKind)&&object(f.filterSettings)&&
 (!apply||kinds.has(f.filterKind)&&f.filterName.startsWith('OMS - '))&&
 (f.filterEnabled===undefined||typeof f.filterEnabled==='boolean')&&
 (f.filterIndex===undefined||Number.isInteger(f.filterIndex)&&f.filterIndex>=0&&f.filterIndex<100)&&
 JSON.stringify(f.filterSettings).length<=65536);
}
function createOBSSession(makeClient,notify=()=>{}){
 let client=null,connected=false,busy=false;
 const publish=(ok,message)=>{connected=ok;notify({ok,message});};
 const fail=e=>({ok:false,error:error(e)});
 const guard=fn=>async(...args)=>{
  if(busy)return fail('Une opération OBS est déjà en cours.');
  busy=true;try{return await fn(...args);}catch(e){return fail(e);}finally{busy=false;}
 };
 const requireClient=()=>{if(!client||!connected)throw Error('OBS n’est pas connecté.');return client;};
 const call=(c,type,params)=>{if(c!==client||!connected)throw Error('Connexion OBS interrompue.');return c.call(type,params);};
 const getFilters=async(c,sourceName)=>(await call(c,'GetSourceFilterList',{sourceName})).filters;
 const create=async(c,sourceName,f)=>{
  await call(c,'CreateSourceFilter',{sourceName,filterName:f.filterName,filterKind:f.filterKind,filterSettings:f.filterSettings});
  await call(c,'SetSourceFilterEnabled',{sourceName,filterName:f.filterName,filterEnabled:f.filterEnabled!==false});
 };
 const restoreSettings=async(c,sourceName,f)=>{
  await call(c,'SetSourceFilterSettings',{sourceName,filterName:f.filterName,filterSettings:f.filterSettings,overlay:false});
  await call(c,'SetSourceFilterEnabled',{sourceName,filterName:f.filterName,filterEnabled:f.filterEnabled!==false});
 };
 async function replace(c,sourceName,list){
  for(const f of await getFilters(c,sourceName))await call(c,'RemoveSourceFilter',{sourceName,filterName:f.filterName});
  const sorted=[...list].sort((a,b)=>(a.filterIndex??0)-(b.filterIndex??0));
  for(const f of sorted)await create(c,sourceName,f);
  for(const f of sorted)if(Number.isInteger(f.filterIndex))await call(c,'SetSourceFilterIndex',{sourceName,filterName:f.filterName,filterIndex:f.filterIndex});
 }
 async function disconnect(){
  const old=client;client=null;publish(false,'Connexion fermée.');
  if(old)try{await old.disconnect();}catch{}
  return {ok:true};
 }
 return {
  connect:guard(async(payload)=>{
   if(!object(payload))throw Error('Configuration OBS invalide.');
   const address=localOBSAddress(payload.address);
   await disconnect();
   const c=makeClient();client=c;
   c.on('ConnectionClosed',()=>{if(client===c){client=null;publish(false,'Connexion OBS interrompue. Reconnectez-vous.');}});
   c.on('ConnectionError',()=>{if(client===c)publish(false,'Erreur de connexion OBS.');});
   try{
    await c.connect(address,typeof payload.password==='string'?payload.password:'');
    if(client!==c)throw Error('Connexion interrompue.');
    const v=await c.call('GetVersion');
    if(client!==c)throw Error('Connexion interrompue.');
    publish(true,'Connexion OBS établie.');
    return {ok:true,obsVersion:v.obsVersion,websocketVersion:v.obsWebSocketVersion};
   }catch(e){if(client===c)await disconnect();return fail(e);}
  }),
  disconnect:guard(disconnect),close:disconnect,
  inputs:guard(async()=>{const r=await call(requireClient(),'GetInputList');return {ok:true,inputs:r.inputs.filter(x=>['wasapi_input_capture','coreaudio_input_capture','pulse_input_capture','jack_input_capture'].includes(x.inputKind)||/mic|micro|audio|wave/i.test(x.inputName))};}),
  backup:guard(async(sourceName)=>{if(!name(sourceName))throw Error('Source invalide.');return {ok:true,sourceName,filters:await getFilters(requireClient(),sourceName)};}),
  apply:guard(async(payload)=>{
   if(!object(payload)||!name(payload.inputName)||!validFilters(payload.filters,true))throw Error('Filtres invalides.');
   const {inputName:sourceName,filters}=payload,c=requireClient();
   const previous=await getFilters(c,sourceName),byName=new Map(previous.map(f=>[f.filterName,f]));
   for(const f of filters)if(byName.has(f.filterName)&&byName.get(f.filterName).filterKind!==f.filterKind)throw Error('Un filtre du même nom est d’un autre type. Aucun changement effectué.');
   const touched=[];
   try{
    for(const f of filters){touched.push(f.filterName);if(byName.has(f.filterName))await restoreSettings(c,sourceName,{...f,filterEnabled:true});else await create(c,sourceName,f);}
    return {ok:true,count:filters.length};
   }catch(e){
    try{
     const current=new Set((await getFilters(c,sourceName)).map(f=>f.filterName));
     for(const n of touched.reverse()){if(byName.has(n))await restoreSettings(c,sourceName,byName.get(n));else if(current.has(n))await call(c,'RemoveSourceFilter',{sourceName,filterName:n});}
     return fail(error(e)+' — modifications annulées.');
    }catch(r){return fail(error(e)+' — annulation incomplète : '+error(r)+'. Utilisez votre sauvegarde OBS.');}
   }
  }),
  restore:guard(async(payload)=>{
   if(!object(payload)||!name(payload.sourceName)||!validFilters(payload.filters))throw Error('Sauvegarde invalide.');
   const {sourceName,filters}=payload,c=requireClient(),previous=await getFilters(c,sourceName);
   if(!validFilters(previous))throw Error('Impossible de valider la sauvegarde de secours. Aucun changement effectué.');
   try{await replace(c,sourceName,filters);return {ok:true};}
   catch(e){try{await replace(c,sourceName,previous);return fail(error(e)+' — état précédent restauré.');}catch(r){return fail(error(e)+' — restauration de secours échouée : '+error(r));}}
  })
 };
}
module.exports={createOBSSession,validFilters};
