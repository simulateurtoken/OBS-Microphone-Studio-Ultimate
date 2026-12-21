// Device detection only: never installs software or changes Windows/Discord settings.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OMSVirtualAudio=api;})(typeof globalThis==='object'?globalThis:this,()=>{
'use strict';
const families=[
{key:'oms',out:/^(?:microphone studio virtual (?:audio input|speakers)(?:\s*\([^)]*\))?|[^()]+\(microphone studio virtual (?:audio input|speakers)\))$/i,inp:/^(?:microphone studio virtual mic(?:\s*\([^)]*\))?|[^()]+\(microphone studio virtual mic\))$/i},
{key:'vb',out:/^cable input\s*\(vb-audio virtual cable\)/i,inp:/^cable output\s*\(vb-audio virtual cable\)/i}];
function actual(d){return d&&d.deviceId&&d.deviceId!=='default'&&d.deviceId!=='communications';}
function routes(devices){const ds=Array.from(devices||[]).filter(actual);return families.flatMap(f=>{const outs=ds.filter(d=>d.kind==='audiooutput'&&f.out.test(d.label||''));const ins=ds.filter(d=>d.kind==='audioinput'&&f.inp.test(d.label||''));return outs.length===1&&ins.length===1?[{key:f.key,output:outs[0],input:ins[0]}]:[];});}
function virtualInput(d){return families.some(f=>f.inp.test((d?.label||'').replace(/^(default|communications|par défaut|communication)\s*[-–:]\s*/i,'')));}
function chooseMicrophone(devices,selected){const ds=Array.from(devices||[]);if(selected){const d=ds.find(x=>x.kind==='audioinput'&&x.deviceId===selected);return actual(d)&&d.label&&!virtualInput(d)?d:null;}const def=ds.find(x=>x.kind==='audioinput'&&x.deviceId==='default');if(!def||virtualInput(def)||!def.groupId)return null;const matches=ds.filter(d=>actual(d)&&d.kind==='audioinput'&&d.groupId===def.groupId&&d.label&&!virtualInput(d));return matches.length===1?matches[0]:null;}
function routeStillAvailable(devices,route,micId){
  return !!route && routes(devices).some(r=>r.key===route.key&&r.input.deviceId===route.input.deviceId&&r.output.deviceId===route.output.deviceId)
    && !!chooseMicrophone(devices,micId);
}
return {routes,chooseMicrophone,routeStillAvailable};
});
