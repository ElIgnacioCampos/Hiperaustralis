import assert from 'node:assert/strict';
import {createRoundMarker} from '../module/meliaz-bridge-lab/round-marker.js';
const L='meliaz-bridge-lab',M='meliaz-bridge-lab-d3',F='roundMarkerV1';
class Collection extends Map { [Symbol.iterator](){return this.values();} }
const docs=new Map(),users=new Collection(),messages=new Collection(),combats=new Collection();
const GM={id:'gm',active:true,isGM:true},P={id:'p',active:true,isGM:false},Q={id:'q',active:true,isGM:false};
for(const u of [GM,P,Q])users.set(u.id,u);
let id=0;globalThis.foundry={utils:{randomID:()=>`epoch${++id}`},applications:{api:{DialogV2:{wait:async()=>false}}}};
globalThis.game={users,messages,combats,user:GM,combat:null};globalThis.fromUuid=async u=>docs.get(u);globalThis.ui={notifications:{warn:()=>{}}};
function actor(uuid,picardia,owner,extra={}){
  const a={uuid,name:uuid,type:'character',documentName:'Actor',system:{props:{oficio:'Sabio',temple:4,sentir:2,picardia,neque:1,aguante:2,newen:3,manifestacion_activa:0,...extra}},testUserPermission:u=>u.id===owner,async update(change){for(const [k,v] of Object.entries(change)){assert.equal(k,'system.props.manifestacion_activa');this.system.props.manifestacion_activa=v}}};docs.set(uuid,a);return a;
}
function combat(name,actors){const flags={};const c={uuid:'Combat.'+name,documentName:'Combat',started:true,combatants:actors.map((a,i)=>({id:`c${i}`,actor:a,defeated:false})),flags:{[M]:flags},getFlag:(m,k)=>{assert.equal(m,M);return flags[k]},async setFlag(m,k,v){assert.equal(m,M);flags[k]=structuredClone(v)}};docs.set(c.uuid,c);combats.set(c.uuid,c);game.combat=c;return c;}
const A=actor('Actor.A',4,'p',{manifestacion_activa:2}),B=actor('Actor.B',1,'q'),C=actor('Scene.S.Token.C.Actor.C',3,'p');
const rival={type:'character',documentName:'Actor',uuid:'Actor.R',name:'Rival',system:{props:{peso:4}}};docs.set(rival.uuid,rival);
const c=combat('test',[A,B,C,rival,A]);const marker=createRoundMarker({moduleId:M,socket:()=>null,getActorName:a=>a.name});
const state=()=>c.getFlag(M,F);const req=(kind,data={})=>marker.requestGM({combatUuid:c.uuid,epoch:state().epoch,round:state().round,kind,...data});
const reserve=(a,actionId,userId,initiator='kona')=>req('reserve',{actorUuid:a.uuid,actionId,userId,initiator,rivalUuid:initiator==='rival'?rival.uuid:null});
function finalCard(actionId,a,u,ctx,helper=null){const reservation=docs.get(ctx.combatUuid)?.getFlag(M,F)?.pending?.find(p=>p.id===actionId)??docs.get(ctx.combatUuid)?.flags?.[M]?.[F]?.pending?.find(p=>p.id===actionId);const flags={action:{...(reservation?.reactive?{intercambio:{initiator:'rival'},targetActorUuid:reservation.rivalUuid,targetTokenUuid:reservation.rivalTokenUuid}:{}),actionId,actorUuid:a.uuid,ownerUserId:u.id,state:'resolved',roundMarker:ctx,intervention:helper?'prestarRopa':null,helperActorUuid:helper?.uuid??null}};const m={id:'m-'+actionId,author:u,flags:{[L]:flags},getFlag:(m,k)=>{assert.equal(m,M);return undefined}};messages.set(m.id,m);return m;}
async function resolve(actionId,a,u,ctx,helper){const m=finalCard(actionId,a,u,ctx,helper);return req('finish',{messageId:m.id});}
const passed=[];function pass(s){passed.push(s);console.log('PASS',s)}
await marker.reconcile(c);assert.equal(state().round,1);assert.deepEqual(marker.rows(c).map(r=>r.uuid),[A.uuid,C.uuid,B.uuid]);pass('order Picardía; excludes rivals; deduplicates linked UUID; keeps synthetic actor');
assert.equal((await reserve(A,'bad','q')).ok,false);pass('ownership validation');
let x=await reserve(B,'b1','q');assert(x.ok);assert.equal(state().used.length,0);assert.equal((await reserve(B,'b2','q')).ok,false);assert.equal(state().round,1);pass('out-of-order action reserves without spending; duplicate pending blocked');
assert((await req('helper',{actionId:'b1',actorUuid:A.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})).ok);assert.equal((await reserve(A,'a1','p')).ok,false);assert.equal((await req('helper',{actionId:'b1',actorUuid:C.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})).ok,false);pass('one collaborator; helper cannot spend twice');
assert((await resolve('b1',B,Q,x.context,A)).ok);assert.deepEqual(new Set(state().used),new Set([A.uuid,B.uuid]));assert.equal(state().round,1);assert.equal((await req('finish',{messageId:'m-b1'})).ok,false);pass('resolved chat registers both exactly once');
assert.equal((await reserve(A,'extra','p')).ok,false);x=await reserve(A,'def','p','rival');assert(x.ok);assert((await resolve('def',A,P,x.context)).ok);assert.equal(state().used.length,2);pass('defense allowed after acting, no renewed action');
x=await reserve(C,'cancel','p');assert(x.ok);assert((await req('release',{actionId:'cancel',actorUuid:C.uuid,userId:'p'})).ok);assert.equal(state().used.length,2);pass('cancel does not mark used');
x=await reserve(C,'c1','p');assert(x.ok);const late=x.context;finalCard('c1',C,P,x.context);const reload=createRoundMarker({moduleId:M,socket:()=>null,getActorName:a=>a.name});await reload.reconcile(c);assert.equal(state().round,2);assert.equal(state().used.length,0);assert.equal(A.system.props.manifestacion_activa,2);assert.equal((await marker.requestGM({...late,kind:'finish',messageId:'m-c1'})).ok,false);pass('reload recovers resolved receipt; automatic next cycle; stale receipt rejected; manifestation sustained');
// Gracia activation is explicit completion if no further opposition. Never counts just from card creation.
const ctx2=marker.context(A);const gm2={id:'g2',author:P,flags:{[L]:{gracia:{actorUuid:A.uuid,roundMarker:ctx2}}},getFlag:(m,k)=>{assert.equal(m,M);return undefined}};messages.set(gm2.id,gm2);assert.equal(state().used.length,0);assert((await req('grace',{actorUuid:A.uuid,userId:'p',messageId:'g2'})).ok);assert.equal((await req('grace',{actorUuid:A.uuid,userId:'p',messageId:'g2'})).ok,false);pass('grace explicit completion; repeated click rejected');
x=await reserve(B,'b2','q','rival');assert(x.ok);assert((await resolve('b2',B,Q,x.context)).ok);assert(!state().used.includes(B.uuid));assert.equal((await reserve(C,'same-rival','p','rival')).ok,false);pass('first reaction preserves ordinary intervention; rival cannot initiate twice');await marker.manual(c,'mark',B.uuid);
await marker.manual(c,'mark',C.uuid);assert.equal(state().round,3);assert.equal(A.system.props.manifestacion_activa,2);
// Join mid-cycle and incapacitated participant.
const D=actor('Actor.D',2,'p');c.combatants.push({id:'d',actor:D,defeated:false});await marker.reconcile(c);C.system.props.aguante=0;await marker.reconcile(c);assert(marker.rows(c).find(r=>r.uuid===C.uuid).out);
for(const a of [A,B,D])await marker.manual(c,'mark',a.uuid);assert.equal(state().round,4);assert.equal(A.system.props.manifestacion_activa,2);pass('join mid-round provisional; incapacitated excluded; no reset manifestation');
// pending reactive must finish before rollover; prevent automatic fifth.
await marker.manual(c,'mark',B.uuid);x=await reserve(B,'late-defense','q','rival');assert(x.ok);await marker.manual(c,'mark',A.uuid);await marker.manual(c,'mark',D.uuid);assert.equal(state().ended,false);assert((await resolve('late-defense',B,Q,x.context)).ok);assert.equal(state().round,4);assert(state().ended);assert.equal(A.system.props.manifestacion_activa,0);assert.equal(A.system.props.newen,3);assert.equal(A.system.props.aguante,2);assert.equal(state().cleanupPending.length,0);assert.equal((await reserve(A,'fifth','p')).ok,false);pass('round 4 closes; waits pending; clears only manifestation; no fifth');
// fresh combat early close; manual correction in current cycle; noncombat flow untouched.
c.started=false;A.system.props.manifestacion_activa=3;const c2=combat('early',[A,B]);await marker.reconcile(c2);await marker.manual(c2,'mark',A.uuid);await marker.manual(c2,'unmark',A.uuid);assert.equal(c2.getFlag(M,F).used.length,0);await marker.manual(c2,'end');assert(c2.getFlag(M,F).ended);assert.equal(A.system.props.manifestacion_activa,0);pass('manual correction and early close');
c2.started=false;
const c3=combat('concurrent',[A,B,D]);await marker.reconcile(c3);
const sc=()=>c3.getFlag(M,F);const ask=(kind,data)=>marker.requestGM({combatUuid:c3.uuid,epoch:sc().epoch,round:sc().round,kind,...data});
const p0=await Promise.all([ask('reserve',{actorUuid:A.uuid,actionId:'rA1',userId:'p',initiator:'kona'}),ask('reserve',{actorUuid:A.uuid,actionId:'rA2',userId:'p',initiator:'kona'})]);assert.equal(p0.filter(r=>r.ok).length,1);const aId=sc().pending[0].id;
const p1=await ask('reserve',{actorUuid:B.uuid,actionId:'rB1',userId:'q',initiator:'kona'});assert(p1.ok);
const p2=await Promise.all([ask('helper',{actionId:aId,actorUuid:D.uuid,userId:'p',leadUuid:A.uuid,leadUserId:'p'}),ask('helper',{actionId:'rB1',actorUuid:D.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})]);assert.equal(p2.filter(r=>r.ok).length,1);pass('simultaneous requests serialized; helper cannot join two actions');
const bad=finalCard(aId,A,Q,p0.find(r=>r.ok).context);assert.equal((await ask('finish',{messageId:bad.id})).ok,false);assert.equal(sc().used.length,0);pass('wrong-author chat cannot consume participation');
// Prestar ropa by a Kona who already acted is accepted only when the helped action closes the current round.
const c4=combat('prestar-next-round',[A,B]);await marker.reconcile(c4);await marker.manual(c4,'mark',A.uuid);
const s4=()=>c4.getFlag(M,F);const ask4=(kind,data)=>marker.requestGM({combatUuid:c4.uuid,epoch:s4().epoch,round:s4().round,kind,...data});
const x4=await ask4('reserve',{actorUuid:B.uuid,actionId:'b-next',userId:'q',initiator:'kona'});assert(x4.ok);
assert.equal((await ask4('helper',{actionId:'b-next',actorUuid:A.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})).ok,true);
const card4=finalCard('b-next',B,Q,x4.context,A);assert((await ask4('finish',{messageId:card4.id})).ok);
assert.equal(s4().round,2);assert.deepEqual(s4().used,[A.uuid]);
assert.equal((await ask4('reserve',{actorUuid:A.uuid,actionId:'a-next-forbidden',userId:'p',initiator:'kona'})).ok,false);
assert((await ask4('reserve',{actorUuid:B.uuid,actionId:'b-next-round',userId:'q',initiator:'kona'})).ok);
pass('used Kona can Prestar ropa on the round-closing action; their first participation is consumed next round');
// An already-used helper cannot borrow the next round if another Kona remains unacted.
const F2=actor('Actor.F',3,'p');const c6=combat('prestar-not-final',[A,B,F2]);await marker.reconcile(c6);await marker.manual(c6,'mark',A.uuid);
const s6=()=>c6.getFlag(M,F);const ask6=(kind,data)=>marker.requestGM({combatUuid:c6.uuid,epoch:s6().epoch,round:s6().round,kind,...data});
const x6=await ask6('reserve',{actorUuid:B.uuid,actionId:'b-not-final',userId:'q',initiator:'kona'});assert(x6.ok);
assert.equal((await ask6('helper',{actionId:'b-not-final',actorUuid:A.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})).ok,false);
await marker.manual(c6,'mark',F2.uuid);
assert.equal((await ask6('helper',{actionId:'b-not-final',actorUuid:A.uuid,userId:'p',leadUuid:B.uuid,leadUserId:'q'})).ok,true);
pass('used helper is rejected until the helped action truly closes the round');
// Newén 0 is incapacitating in the round roster and cannot take even a reactive action.
const E=actor('Actor.E',2,'p',{newen:0});const c5=combat('newen-incap',[E,B]);await marker.reconcile(c5);
assert.equal(marker.rows(c5).find(r=>r.uuid===E.uuid).out,true);
const s5=()=>c5.getFlag(M,F);const ask5=(kind,data)=>marker.requestGM({combatUuid:c5.uuid,epoch:s5().epoch,round:s5().round,kind,...data});
assert.equal((await ask5('reserve',{actorUuid:E.uuid,actionId:'e-react',userId:'p',initiator:'rival'})).ok,false);
pass('Newén 0 marks Kona incapacitated and blocks reactive actions');
game.combat=null;assert.deepEqual(await marker.reserve(A,'outside','kona'),{ok:true,context:null});pass('out-of-combat path untouched');
console.log(`TOTAL ${passed.length} PASS · simulated document/socket authority, not Foundry runtime`);
