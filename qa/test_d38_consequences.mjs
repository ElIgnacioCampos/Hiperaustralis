import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const b=await readFile(new URL('../module/meliaz-bridge-lab/bridge.js',import.meta.url),'utf8');
const part=(a,z)=>{const i=b.indexOf(a),j=b.indexOf(z,i);assert.ok(i>=0&&j>i);return b.slice(i,j)};
let locked=true,starts=[];
const g={combat:null},a={uuid:'Actor.kona'};
const route=vm.createContext({game:g,roundMarker:{locked:()=>locked},getHiperaNequeLoadoutItem:()=>null,hiperaIntercambioWeapon:i=>i?{name:i.name}:null,startAction:async(...p)=>{starts.push(p);return true},ui:{notifications:{warn(){}}}});
vm.runInContext(part('function konaContiendaContext','async function chooseKonaReaction'),route);
const choose=vm.runInContext('chooseKonaResolution',route);
await choose(a,'neque');assert.equal(starts[0].length,2);
g.combat={started:true};await choose(a,'neque');assert.equal(starts[1][2].initiator,'kona');
await choose(a,'neque',{name:'Arma'});assert.equal(starts[2][2].weapon.name,'Arma');
locked=false;assert.equal(await choose(a,'neque'),false);assert.equal(starts.length,3);
const docs=new Map(),messages=new Map(),scene={id:'S'};
const actor={uuid:'Scene.S.Token.R.Actor.R',id:'R',documentName:'Actor',name:'Rival exacto',system:{props:{peso:3}}};
const token={uuid:'Scene.S.Token.R',id:'R',documentName:'Token',parent:scene,actor,actorId:actor.id};
const kona={uuid:'Actor.K',documentName:'Actor',name:'Kona exacto',system:{props:{aguante:2}}};
const marker={epoch:'epoch',round:1,ended:false,pending:[]};
const combat={uuid:'Combat.C',started:true,scene,combatants:[],marker,async createEmbeddedDocuments(kind,rows){
  assert.equal(kind,'Combatant');assert.equal(rows.length,1);const data=rows[0];
  assert.equal(data.tokenId,token.id);assert.equal(data.sceneId,scene.id);
  const c={...data,async update(ch){Object.assign(this,ch)}};this.combatants.push(c);return [c];
}};
for(const d of [actor,token,kona,combat])docs.set(d.uuid,d);
let choice,dialogCount=0,lossCount=0,refreshCount=0,defenses=[];
const game={user:{id:'gm',isGM:true},messages};
const ctx=vm.createContext({game,MODULE_ID:'test',fromUuid:async uuid=>docs.get(uuid),
  readFlag:(doc,scope,key)=>key==='roundMarkerV1'?doc?.marker:key==='action'?doc?.state:doc?.[key],
  updateAction:async(m,scope,changes)=>{for(const [k,v] of Object.entries(changes)){if(k.startsWith('flags.test.action.'))m.state[k.split('.').at(-1)]=v;}},
  foundry:{applications:{api:{DialogV2:{wait:async cfg=>{dialogCount++;assert.ok(cfg.window.title.includes(actor.name));if(choice)assert.ok(cfg.buttons.some(b=>b.action===choice.kind));return choice;},confirm:async cfg=>{assert.ok(cfg.window.title.includes(kona.name));assert.ok(cfg.content.includes(kona.name));assert.ok(cfg.content.includes(actor.name));return true;}}}}},
  queueKonaActorMutation:async(a,fn)=>fn(),getActorDisplayName:a=>a.name,escapeHiperaHtml:String,
  hiperaRivalDefenses:()=>defenses,
  applyRivalDefenseBreakLocal:async(uuid,itemId)=>{assert.equal(uuid,actor.uuid);const item=defenses.find(i=>i.id===itemId);item.rivalDefenseBroken=true;return {ok:true,itemName:item.name};},
  applyPesoLossLocal:async(uuid,n)=>{assert.equal(uuid,actor.uuid);assert.equal(n,1);const before=actor.system.props.peso;const after=Math.max(0,before-1);actor.system.props.peso=after;lossCount++;return {ok:true,before,after};},
  roundMarker:{refresh(){refreshCount++}},console});
vm.runInContext(part('function hiperaRivalCombatant','function hiperaIntercambioLine'),ctx);
vm.runInContext(part('async function hiperaConfirmKonaWearGM','async function hiperaConfirmKonaWear(message)'),ctx);
const resolve=vm.runInContext('resolveRivalQuiebreGM',ctx),confirmWear=vm.runInContext('hiperaConfirmKonaWearGM',ctx);
let n=0;
function card(face,override={}){
  const id='m'+(++n),actionId='a'+n;
  marker.pending.push({id:actionId,actorUuid:kona.uuid,userId:'p'});
  const m={id,author:{id:'p'},state:{state:'rival-pending',intercambio:{initiator:'kona'},rollTotal:face,ownerUserId:'p',actorUuid:kona.uuid,targetActorUuid:actor.uuid,targetTokenUuid:token.uuid,actionId,roundMarker:{combatUuid:combat.uuid,epoch:'epoch',round:1},...override}};messages.set(id,m);return m;
}
choice={kind:'wear'};let m=card(3);let v=await resolve(m.id);assert.equal(v.after,2);assert.equal(lossCount,1);assert.equal(actor.system.props.peso,2);assert.equal(m.state.rivalClaimed,true);assert.equal((await resolve(m.id)).ok,false);assert.equal(lossCount,1);
choice={kind:'protected'};v=await resolve(card(3).id);assert.equal(v.kind,'protected');assert.equal(lossCount,1);
choice={kind:'none'};v=await resolve(card(3).id);assert.equal(v.kind,'none');assert.equal(lossCount,1);
choice={kind:'break',itemId:'armor'};defenses=[{id:'armor',name:'Armadura'}];v=await resolve(card(4).id);assert.equal(v.brokenDefense,'Armadura');assert.equal(actor.system.props.peso,2);assert.equal(combat.combatants.length,0);
defenses=[];choice={kind:'unbreakable'};v=await resolve(card(4).id);assert.equal(v.after,1);assert.equal(v.incapacitated,false);
choice={kind:'wear'};v=await resolve(card(3).id);assert.equal(v.after,0);assert.equal(v.incapacitated,true);assert.equal(combat.combatants[0].defeated,true);
actor.system.props.peso=3;combat.combatants[0].defeated=false;choice={kind:'wound'};v=await resolve(card(4).id);assert.equal(v.wound,true);assert.equal(v.incapacitated,true);assert.equal(actor.system.props.peso,3);assert.equal(combat.combatants[0].defeated,true);
assert.equal((await resolve(card(4).id)).ok,false);
combat.combatants[0].defeated=false;choice={kind:'wear'};const prior=dialogCount;
assert.equal((await resolve(card(3,{targetTokenUuid:'Scene.WRONG.Token.R'}).id)).ok,false);assert.equal(dialogCount,prior);
assert.equal((await resolve(card(3,{roundMarker:{combatUuid:combat.uuid,epoch:'wrong',round:1}}).id)).ok,false);
m=card(1,{state:'wear-pending'});assert.equal(await confirmWear(m.id),true);m.state.aguanteClaimed=true;assert.equal(await confirmWear(m.id),false);
assert.doesNotMatch(b,/¿Qué clase de acción declara|Declara la intención: PA no bélica/);
assert.match(b,/meliazSocket\.register\("confirmKonaWear", hiperaConfirmKonaWearGM\)/);
assert.match(b,/exchangeResult=\{\.\.\.hiperaIntercambioOutcome\(rollTotal\),loss:0/);
assert.doesNotMatch(b,/const targetAguanteControl/);
console.log('PASS D3.8 automatic mode, named GM wear, exact token, one claim, conditional Peso, armor, Inquebrantable and native incapacity; simulated documents only.');
