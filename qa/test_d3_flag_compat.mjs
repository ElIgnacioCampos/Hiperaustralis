import assert from 'node:assert/strict';
import {readFlag,writeFlag,deleteFlag,updateAction,D3_SCOPE as M,LEGACY_SCOPE as L,DELETED} from '../module/meliaz-bridge-lab/flag-compat.js';
const copy=x=>structuredClone(x);
class Doc{
 constructor(legacy={},active={}){this.flags={[L]:copy(legacy),[M]:copy(active)};this.calls=[];}
 getFlag(scope,key){assert.equal(scope,M,'inactive scope');return this.flags[scope]?.[key]}
 async setFlag(scope,key,value){assert.equal(scope,M,'inactive scope');this.calls.push(['set',scope,key]);this.flags[scope][key]=copy(value)}
 async unsetFlag(scope,key){assert.equal(scope,M);delete this.flags[scope][key]}
 async update(changes){this.calls.push(['update',copy(changes)]);for(const [path,v] of Object.entries(changes)){let obj=this;const keys=path.split('.');for(const k of keys.slice(0,-1))obj=obj[k]??={};obj[keys.at(-1)]=copy(v)}}
}
let n=0;const pass=s=>{n++;console.log('PASS',s)};
const d=new Doc({capacidadesLocked:true,descendiente:false,zero:0,empty:'',nullValue:null,mascotaPortrait:{uuid:'old'},codigosV1:[{key:'a'}],action:{actorUuid:'A',state:'pending',roundMarker:{round:2}}});
assert.throws(()=>d.getFlag(L,'capacidadesLocked'));assert.equal(readFlag(d,M,'capacidadesLocked'),true);assert.equal(readFlag(d,M,'descendiente'),false);assert.equal(readFlag(d,M,'zero'),0);assert.equal(readFlag(d,M,'empty'),'');assert.equal(readFlag(d,M,'nullValue'),null);assert.equal(readFlag(d,M,'missing'),undefined);assert.equal(d.calls.length,0);pass('strict inactive Foundry scope, raw legacy reads, falsy/null preserved, no write on read');
await writeFlag(d,M,'capacidadesLocked',false);assert.equal(readFlag(d,M,'capacidadesLocked'),false);assert.equal(d.flags[L].capacidadesLocked,true);pass('active scope false wins; legacy not modified');
await deleteFlag(d,M,'mascotaPortrait');assert.equal(readFlag(d,M,'mascotaPortrait'),undefined);assert.equal(d.flags[M].mascotaPortrait,DELETED);assert.equal(d.flags[L].mascotaPortrait.uuid,'old');pass('deletion masks legacy without touching original');
await writeFlag(d,M,'mascotaPortrait',{uuid:'new'});assert.deepEqual(readFlag(d,M,'mascotaPortrait'),{uuid:'new'});pass('write after delete replaces tombstone');
await writeFlag(d,M,'codigosV1',[]);assert.deepEqual(readFlag(d,M,'codigosV1'),[]);assert.deepEqual(d.flags[L].codigosV1,[{key:'a'}]);pass('active empty array wins; legacy list not merged');
await writeFlag(d,M,'mascotaPortrait',null);assert.equal(readFlag(d,M,'mascotaPortrait'),undefined);pass('set null follows deletion semantics');
await updateAction(d,M,{[`flags.${M}.action.state`]:'resolved',[`flags.${M}.action.result`]:null,content:'new'});assert.deepEqual(readFlag(d,M,'action'),{actorUuid:'A',state:'resolved',roundMarker:{round:2},result:null});assert.equal(d.flags[L].action.state,'pending');assert.equal(d.content,'new');pass('first nested action update copies untouched legacy fields atomically');
await updateAction(d,M,{[`flags.${M}.action.state`]:'closed'});assert.equal(readFlag(d,M,'action').actorUuid,'A');assert.equal(readFlag(d,M,'action').state,'closed');pass('later nested action update preserves active fields');
assert.equal(readFlag({flags:{[L]:{kind:'ritual'}}},M,'kind'),'ritual');assert.equal(readFlag({flags:{[M]:{kind:'arma'},[L]:{kind:'ritual'}}},M,'kind'),'arma');pass('plain compendium index rows read both scopes');
assert.equal(readFlag(null,M,'a'),undefined);assert.equal(readFlag({flags:{}},M,'a'),undefined);pass('missing documents and flags do not throw');
await assert.rejects(async()=>updateAction(new Doc({action:{a:1}}),M,{[`flags.${M}.action.a.b`]:true}),/unsupported action flag path/);pass('unexpected nested paths fail loudly');
console.log(`TOTAL ${n} PASS`);
