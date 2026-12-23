const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createAudioSession}=require('../audio-session.js');
function stream(){
 let ended;const track={stops:0,readyState:'live',stop(){this.stops++;},addEventListener(_,fn){ended=fn;}};
 return {track,getTracks:()=>[track],end:()=>ended?.()};
}
test('stop while permission pending releases late stream and leaves next session intact',()=>{
 const notices=[],s=createAudioSession(m=>notices.push(m)),first=s.begin();
 s.stop();const second=s.begin(),late=stream(),current=stream();
 assert.throws(()=>s.attach(first,'streams',late),/annulée/);
 assert.equal(late.track.stops,1);s.attach(second,'streams',current);
 assert.equal(s.isCurrent(second),true);assert.equal(current.track.stops,0);
 s.fail(first,'ancienne erreur');assert.equal(s.isCurrent(second),true);s.stop();
 assert.equal(current.track.stops,1);
});
test('track ended releases audio, context and tracks; next start requires explicit begin',()=>{
 const messages=[],s=createAudioSession(m=>messages.push(m)),r=s.begin(),media=stream();
 const ctx={closed:0,close(){this.closed++;return Promise.resolve();}};
 const audio={paused:0,srcObject:media,pause(){this.paused++;}};
 s.attach(r,'streams',media);s.attach(r,'contexts',ctx);s.attach(r,'audio',audio);
 media.end();assert.equal(ctx.closed,1);assert.equal(audio.paused,1);assert.equal(audio.srcObject,null);assert.equal(media.track.stops,1);assert.equal(s.hasSession(),false);assert.match(messages[0],/déconnecté/);
});
test('failure cleans all resources and concurrent begin is refused',()=>{
 const s=createAudioSession(),r=s.begin(),media=stream();assert.equal(s.begin(),null);
 s.attach(r,'streams',media);s.fail(r,'error');assert.equal(media.track.stops,1);assert.equal(s.hasSession(),false);
});
