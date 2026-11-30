import assert from 'node:assert/strict';
import {createRoundMarker} from '../../module/meliaz-bridge-lab/round-marker.js';
class Collection extends Map { [Symbol.iterator](){return this.values();} }
const users=new Collection(),messages=new Collection(),combats=new Collection(),docs=new Map();
const GM={id:'gm',active:true,isGM:true},P={id:'p',active:true,isGM:false},Q={id:'q',active:true,isGM:false};
for(const u of [GM,P,Q])users.set(u.id,u);
let epoch=0;
globalThis.foundry={utils:{randomID:()=>`epoch${++epoch}`}};
globalThis.game={users,messages,combats,user:GM,combat:null};
globalThis.fromUuid=async uuid=>docs.get(uuid);
globalThis.ui={notifications:{warn(){},error(){}}};
function actor(uuid,owner,picardia){
  const a={uuid,id:uuid.split('.').at(-1),name:uuid,type:'character',documentName:'Actor',system:{props:{oficio:'Sabio',temple:3,sentir:2,picardia,neque:2,aguante:2,newen:3,manifestacion_activa:0}},testUserPermission:u=>u.id===owner,async update(change){Object.assign(this.system.props,{manifestacion_activa:change['system.props.manifestacion_activa']});}};
  docs.set(uuid,a);return a;
}
function combat(actors){const flags={};const c={uuid:'Combat.LAB622',documentName:'Combat',started:true,combatants:actors.map((a,i)=>({id:`c${i}`,actor:a,defeated:false})),getFlag:(_m,k)=>flags[k],async setFlag(_m,k,v){flags[k]=structuredClone(v)}};docs.set(c.uuid,c);combats.set(c.uuid,c);game.combat=c;return c;}
const A=actor('Actor.A','p',4),B=actor('Actor.B','q',2),c=combat([A,B]);
const marker=createRoundMarker({moduleId:'meliaz-bridge-lab',socket:()=>null,getActorName:a=>a.name});
await marker.reconcile(c);
const state=()=>c.getFlag('meliaz-bridge-lab','roundMarkerV1');
const req=(kind,data={})=>marker.requestGM({combatUuid:c.uuid,epoch:state().epoch,round:state().round,kind,...data});
async function reserve(a,id,user){return req('reserve',{actorUuid:a.uuid,actionId:id,userId:user,initiator:'kona'});}
function resolved(id,a,user,ctx){const action={actionId:id,actorUuid:a.uuid,ownerUserId:user.id,state:'resolved',roundMarker:ctx};const m={id:`m-${id}`,author:user,getFlag:(_m,k)=>k==='action'?action:undefined};messages.set(m.id,m);return m;}
async function finish(id,a,user,ctx){const m=resolved(id,a,user,ctx);return req('finish',{messageId:m.id});}
let a1=await reserve(A,'a1','p');assert(a1.ok);assert((await finish('a1',A,P,a1.context)).ok);
let b1=await reserve(B,'b1','q');assert(b1.ok);
let sameRound=await req('helper',{actionId:'b1',actorUuid:A.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'});assert.equal(sameRound.ok,false,'same-round used Kona cannot help again');
assert((await finish('b1',B,Q,b1.context)).ok);assert.equal(state().round,2);assert.equal(state().used.length,0,'round advance resets participation');
let a2=await reserve(A,'a2','p');assert(a2.ok);
let nextRound=await req('helper',{actionId:'a2',actorUuid:B.uuid,userId:'q',leadUuid:A.uuid,leadUserId:'p'});assert(nextRound.ok,'Kona who acted in previous round may help in the next round');
console.log('LAB.6.22 round-marker: 5 PASS');
