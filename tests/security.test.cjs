const {test}=require('node:test');
const assert=require('node:assert/strict');
const {trustedFrame,localOBSAddress}=require('../security.cjs');
const {validConfig}=require('../updates.cjs');
test('OBS only connects to loopback WebSocket',()=>{
 for(const a of ['ws://localhost:4455','ws://127.0.0.1:4455','ws://[::1]:4455'])assert.equal(localOBSAddress(a),a+'/');
 for(const a of ['ws://example.com:4455','http://localhost:4455','ws://localhost@evil.example','ws://user:pass@localhost','ws://localhost/#a'])assert.throws(()=>localOBSAddress(a));
});
test('IPC rejects remote pages, iframes and different renderers',()=>{
 const frame={url:'file:///app/index.html'},wc={mainFrame:frame},win={webContents:wc,isDestroyed:()=>false};
 assert(trustedFrame({sender:wc,senderFrame:frame},win,frame.url));
 assert(!trustedFrame({sender:wc,senderFrame:{url:frame.url}},win,frame.url));
 assert(!trustedFrame({sender:{},senderFrame:frame},win,frame.url));
 assert(!trustedFrame({sender:wc,senderFrame:frame},win,'file:///other'));
});
test('invalid update repository names fail closed',()=>{for(const repo of ['.','..','../bad'])assert(!validConfig({owner:'owner',repo,publisherName:'Publisher'}));assert(!validConfig(null));});
