const {test}=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {metadata}=require('../scripts/release-metadata.cjs');
const {signatureMatches}=require('../update-signature.cjs');
const {feedMatches}=require('../updates.cjs');
test('metadata hashes final signed bytes, rejects beta and unexpected path',()=>{
 const bytes=Buffer.from('test signed bytes fixture');
 const m=metadata('2.0.0','OBS-Microphone-Studio-Setup-2.0.0-x64.exe',bytes,new Date(0));
 assert.equal(m.sha512,crypto.createHash('sha512').update(bytes).digest('base64'));
 assert.equal(m.files[0].size,bytes.length);assert.equal(m.files[0].sha512,m.sha512);
 assert.throws(()=>metadata('2.0.0-beta.2','x.exe',bytes));assert.throws(()=>metadata('2.0.0','../x.exe',bytes));
});
test('signature validation rejects invalid, missing, mismatched and partial subjects',()=>{
 const subject='CN=Test Publisher, O=Test';
 assert(signatureMatches({status:0,subject},subject));
 assert(!signatureMatches({status:1,subject},subject));
 assert(!signatureMatches({status:0,subject:'CN=Other'},subject));
 assert(!signatureMatches({status:0,subject:'Test Publisher'},'Test Publisher'));
 assert(!signatureMatches(null,subject));
});
test('feed must match committed repository and exact signer',()=>{
 const cfg={owner:'owner',repo:'repo',publisherName:'CN=Example, O=Example'};
 const f={provider:'github',owner:'owner',repo:'repo',publisherName:[cfg.publisherName]};
 assert(feedMatches(f,cfg));assert(!feedMatches({...f,owner:'evil'},cfg));assert(!feedMatches({...f,publisherName:[]},cfg));assert(!feedMatches({...f,publisherName:[cfg.publisherName,'CN=evil']},cfg));
});
