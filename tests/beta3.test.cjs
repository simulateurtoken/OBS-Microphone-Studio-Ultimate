const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('beta CI compiles but does not publish unsigned installers',()=>{
 const yaml=read('.github/workflows/ci.yml');
 assert.match(yaml,/signpath-build\.cjs installer/);
 assert.doesNotMatch(yaml,/upload-artifact|gh release create/);
});
test('beta version is consistent and runtime helpers are bundled',()=>{
 const pkg=JSON.parse(read('package.json')),lock=JSON.parse(read('package-lock.json'));
 assert.equal(pkg.version,'2.0.0-beta.3');assert.equal(lock.version,pkg.version);assert.equal(lock.packages[''].version,pkg.version);
 assert(read('preload.js').includes(pkg.version));assert.match(read('index.html'),/v2\.0 beta\.3/);
 assert(pkg.build.files.includes('*.cjs'));assert(pkg.build.files.includes('*.js'));assert(pkg.build.files.includes('LICENSE'));assert(pkg.build.files.includes('THIRD_PARTY.md'));
 assert.match(read('index.html'),/audio-session\.js.*app\.js.*voicefx\.js/);
});
