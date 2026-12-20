const {test}=require('node:test'),assert=require('node:assert/strict');
const {createBridge}=require('../bridge.cjs');
const {validConfig}=require('../updates.cjs');
test('bridge denies unauthenticated, browser-origin and unknown actions; accepts explicit action',async()=>{
 const seen=[];const b=createBridge(a=>seen.push(a),()=>[{id:'voice:Robot',name:'Robot'}],0);const {token,port}=await b.start();const base='http://127.0.0.1:'+port;
 const headers={authorization:'Bearer '+token,'content-type':'application/json'};
 try{
 assert.equal((await fetch(base+'/actions')).status,403);
 assert.equal((await fetch(base+'/actions',{headers:{...headers,origin:'https://example.com'}})).status,403);
 assert.equal((await fetch(base+'/actions',{headers})).status,200);
 const post=action=>fetch(base+'/action',{headers,method:'POST',body:JSON.stringify({action})});
 assert.equal((await post('bad')).status,400);
 assert.equal((await post('voice:Robot')).status,200);
 assert.deepEqual(seen,['voice:Robot']);
 }finally{b.stop();}
});
test('unsigned/unconfigured releases fail closed',()=>{assert.equal(validConfig({owner:'',repo:'',publisherName:''}),false);assert.equal(validConfig({owner:'owner',repo:'project',publisherName:'Publisher'}),true);assert.equal(validConfig({owner:'../bad',repo:'project',publisherName:'Publisher'}),false);});
