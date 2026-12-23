const {test}=require('node:test');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {createOBSSession}=require('../obs-session.cjs');
const clone=v=>JSON.parse(JSON.stringify(v));
const old={filterName:'OMS - Limiteur',filterKind:'limiter_filter',filterSettings:{threshold:-4},filterEnabled:false,filterIndex:0};
const unrelated={filterName:'Utilisateur',filterKind:'custom_filter',filterSettings:{a:1},filterEnabled:true,filterIndex:1};
const newFilter={filterName:'OMS - Noise Gate',filterKind:'noise_gate_filter',filterSettings:{close_threshold:-40}};
const update={...old,filterSettings:{threshold:-1}};
class Fake extends EventEmitter{
 constructor(){super();this.filters=clone([old,unrelated]);this.failOnce=null;this.calls=[];}
 async connect(){} async disconnect(){this.emit('ConnectionClosed');}
 async call(type,p={}){
  this.calls.push([type,p]);if(this.failOnce?.(type,p)){this.failOnce=null;throw Error('échec simulé');}
  const index=this.filters.findIndex(f=>f.filterName===p.filterName);
  switch(type){
   case 'GetVersion':return {obsVersion:'test'};
   case 'GetInputList':return {inputs:[]};
   case 'GetSourceFilterList':return {filters:clone(this.filters)};
   case 'CreateSourceFilter':this.filters.push({...p,filterEnabled:true,filterIndex:this.filters.length});break;
   case 'SetSourceFilterEnabled':this.filters[index].filterEnabled=p.filterEnabled;break;
   case 'SetSourceFilterSettings':this.filters[index].filterSettings=clone(p.filterSettings);break;
   case 'RemoveSourceFilter':this.filters.splice(index,1);break;
   case 'SetSourceFilterIndex':this.filters[index].filterIndex=p.filterIndex;break;
   default:throw Error(type);
  }return {};
 }
}
async function setup(){const f=new Fake(),events=[],s=createOBSSession(()=>f,x=>events.push(x));assert.equal((await s.connect({})).ok,true);return {f,s,events};}
test('unexpected OBS close updates state and refuses further operations',async()=>{const {f,s,events}=await setup();f.emit('ConnectionClosed');assert.equal(events.at(-1).ok,false);assert.equal((await s.backup('Mic')).ok,false);});
test('apply rolls back touched filters only when a later operation fails',async()=>{const {s,f}=await setup();f.failOnce=(type,p)=>type==='SetSourceFilterEnabled'&&p.filterName===newFilter.filterName;const r=await s.apply({inputName:'Mic',filters:[update,newFilter]});assert.equal(r.ok,false);assert.match(r.error,/annulées/);assert.deepEqual(f.filters,[old,unrelated]);});
test('invalid inputs or mismatched existing kind rejected before mutation',async()=>{const {s,f}=await setup();assert.equal((await s.apply({inputName:'Mic',filters:[{...old,filterKind:'noise_gate_filter'}]})).ok,false);assert.equal((await s.apply({inputName:'Mic',filters:[{...newFilter,filterSettings:[]}]})).ok,false);assert.deepEqual(f.filters,[old,unrelated]);});
test('overlapping OBS operations refused and a successful apply preserves unrelated filters',async()=>{const {s,f}=await setup();const p=s.apply({inputName:'Mic',filters:[update]});assert.match((await s.restore({sourceName:'Mic',filters:[]})).error,/cours/);assert.equal((await p).ok,true);assert.equal(f.filters[0].filterSettings.threshold,-1);assert.deepEqual(f.filters[1],unrelated);});
test('restore validates before mutation and attempts rollback',async()=>{const {s,f}=await setup();assert.equal((await s.restore({sourceName:'Mic',filters:[null]})).ok,false);f.failOnce=(type,p)=>type==='CreateSourceFilter'&&p.filterName===newFilter.filterName;const r=await s.restore({sourceName:'Mic',filters:[newFilter]});assert.match(r.error,/restauré/);assert.deepEqual(f.filters.map(({sourceName,...rest})=>rest),[old,unrelated]);});
