const {test}=require('node:test'),assert=require('node:assert/strict');
const {routes,chooseMicrophone}=require('../virtual-audio.js');
const d=(kind,deviceId,label,groupId='')=>({kind,deviceId,label,groupId});
const vb=[d('audiooutput','out','CABLE Input (VB-Audio Virtual Cable)'),d('audioinput','in','CABLE Output (VB-Audio Virtual Cable)')];
const oms=[d('audiooutput','oms-out','Microphone Studio Virtual Audio Input'),d('audioinput','oms-in','Microphone Studio Virtual Mic')];
test('pairs complete virtual cables, prefers OMS when available',()=>{assert.equal(routes([...vb,...oms])[0].key,'oms');assert.equal(routes(vb)[0].input.deviceId,'in');assert.equal(routes(vb.slice(0,1)).length,0);assert.equal(routes([...vb,d('audiooutput','other',vb[0].label)]).length,0);});
test('does not silently use speaker or loopback as microphone',()=>{assert.equal(routes([d('audiooutput','sp','Speakers'),d('audioinput','mic','Microphone')]).length,0);assert.equal(chooseMicrophone(vb,'in'),null);assert.equal(chooseMicrophone(vb,''),null);});
test('physical microphone selection respects explicit choice or unambiguous default',()=>{const mic=d('audioinput','physical','PD100X','g');const def=d('audioinput','default','Default - PD100X','g');assert.equal(chooseMicrophone([...vb,mic,def],'physical'),mic);assert.equal(chooseMicrophone([...vb,mic,def],''),mic);assert.equal(chooseMicrophone([...vb,mic],''),null);assert.equal(chooseMicrophone([...vb,mic,d('audioinput','default','Default - CABLE Output (VB-Audio Virtual Cable)','g')],''),null);});

test('active route fails closed when any endpoint or physical microphone disappears',()=>{
  const {routeStillAvailable}=require('../virtual-audio.js');
  const mic=d('audioinput','physical','PD100X');
  const ds=[...oms,mic];
  const route=routes(ds)[0];
  assert.equal(routeStillAvailable(ds,route,'physical'),true);
  assert.equal(routeStillAvailable([oms[0],mic],route,'physical'),false);
  assert.equal(routeStillAvailable(oms,route,'physical'),false);
  assert.equal(routeStillAvailable([...vb,mic],route,'physical'),false);
  assert.equal(routeStillAvailable([...ds,d('audiooutput','duplicate',oms[0].label)],route,'physical'),false);
});
test('Windows endpoint prefix may be localized, adapter name remains exact',()=>{
 const devices=[d('audiooutput','oms-out','Haut-parleurs (Microphone Studio Virtual Audio Input)'), d('audioinput','oms-in','Réseau de microphones (Microphone Studio Virtual Mic)')];
 assert.equal(routes(devices)[0].key,'oms');
 assert.equal(chooseMicrophone(devices,'oms-in'),null);
 assert.equal(routes([devices[0],d('audioinput','other','Microphone Studio Virtual Mic extra')]).length,0);
});
