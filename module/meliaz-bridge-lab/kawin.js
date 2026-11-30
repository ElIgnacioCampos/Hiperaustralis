import {readFlag} from "./flag-compat.js";
/* LAB.6.1 — phase controlled by LVDM, not a sheet button. */
export const KAWIN_TEXT = `<h3>Kawín</h3><p>Los Kona se reúnen para reponer fuerzas y compartir experiencias.</p><p>Cuenta qué perdiste y qué hallaste. Habla de los Cariños que cultivaste o se quebraron, de tu Arraigo y de si alguna proeza aumentó tu Porte heroico.</p><p>Revisa tu Kizuamün, aquello que íntimamente aspiras a realizar. Las aventuras depuran el capricho para revelar la voluntad verdadera. ¿Persigues aún lo mismo?</p><p>Tus compañeros preguntan, contradicen y completan tu relato. La Voz del Mundo valida los cambios que entre todos reconocen.</p><p>Al concluir el Kawín, recuperas todo tu Newén y Aguante.</p><p><em>El Kawín cosecha lo aprendido.</em></p>`;
const CARI_KEYS = [1,2,3,4].map(i=>`carino_${i}`);
const PROTECTED = ['kizuamun','porte','arraigo','arraigo_1','arraigo_2','arraigo_3'];
const text = v => String(v??'').trim();
const equivalent = (a,b) => a===b || String(a??'')===String(b??'');
export function kawinIsKona(a,users){
  const p=a?.system?.props, num=v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v));
  return a?.type==='character' && !!text(p?.oficio) && ['temple','picardia','neque'].every(k=>num(p[k])) && num(p.sentir??p.onda) &&
    !['HipRivalTpl00001','HipAnimalTpl00001','HipCriatTpl00001','HipObstTpl00001','HipCreatureTpl01','HipObstacTpl0001'].includes(String(a.system?.template??'')) &&
    Array.from(users??[]).some(u=>!u.isGM&&a.testUserPermission?.(u,'OWNER'));
}
export function kawinRecovery(p){
  const n=Number(p?.neque), a=p?.aguante, e=p?.newen;
  if(typeof p?.neque==='boolean'||typeof a==='boolean'||typeof e==='boolean'||!Number.isInteger(n)||n<1||n>4||a==null||a===''||e==null||e===''||!Number.isInteger(Number(a))||Number(a)<0||Number(a)>n||!Number.isInteger(Number(e))||Number(e)<0||Number(e)>4)return null;
  return {'system.props.newen':4,'system.props.aguante':n};
}
function changedProps(changes,p){
  const delta={...(changes.system?.props??{}),...(changes['system.props']??{})};
  for(const [k,v] of Object.entries(changes))if(k.startsWith('system.props.'))delta[k.slice(13)]=v;
  for(const k of Object.keys(delta))if(k.startsWith('-=')){delta[k.slice(2)]=null;delete delta[k];}
  return Object.fromEntries(Object.entries(delta).filter(([k,v])=>!equivalent(v,p[k])));
}
// Guard normal actor updates (including full CSB form submissions). GM can still administer documents outside the sheet.
export function kawinEditError(actor,changes,{locked,active,gm=false}){
  if(!locked||gm)return null;
  const p=actor.system?.props??{}, d=changedProps(changes,p);
  const changed=Object.keys(d);
  if(!active && changed.some(k=>PROTECTED.includes(k)))return 'Este cambio se reconoce durante el Kawín.';
  if(changed.includes('porte')&&![1,2,3].includes(Number(d.porte)))return 'Porte debe estar entre I y III.';
  if(changed.includes('arraigo')&&(!Number.isInteger(Number(d.arraigo))||Number(d.arraigo)<0||Number(d.arraigo)>3))return 'Arraigo debe estar entre 0 y 3.';
  if(changed.some(k=>CARI_KEYS.includes(k))){
    if(!active&&CARI_KEYS.some(k=>Object.hasOwn(d,k)&&text(p[k])))return 'Los Cariños existentes sólo se modifican o retiran durante el Kawín.';
    const cap=Number(p.sentir??p.onda), before=CARI_KEYS.filter(k=>text(p[k])).length, after=CARI_KEYS.filter(k=>text(Object.hasOwn(d,k)?d[k]:p[k])).length;
    if(!Number.isInteger(cap)||cap<1||cap>4||after>cap&&after>before)return 'No hay cupo de Cariños disponible.';
  }
  return null;
}
export function createKawin({moduleId,settingsNamespace=moduleId,busy,queueActor,escapeHtml,restPlan,roundMarker}){
  const KEY='kawinSessionV1', RECEIPT='kawinRecoveryV1';
  const REST_KEY='restSessionV1', REST_RECEIPT='restRecoveryV1';
  let running=false;
  const state=()=>game.settings.get(settingsNamespace,KEY)??{phase:'closed'};
  const restState=()=>game.settings.get(settingsNamespace,REST_KEY)??{phase:'closed',participants:[]};
  const restPending=()=>restState().phase!=='closed';
  const restLocked=a=>restPending()&&restState().participants?.includes(a?.uuid);
  const gm=()=>Array.from(game.users??[]).filter(u=>u.active&&u.isGM).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0];
  const authority=()=>game.user?.isGM&&gm()?.id===game.user.id;
  const isKona=a=>kawinIsKona(a,game.users);
  const active=a=>{const s=state();return s.phase==='open'&&s.participants?.includes(a?.uuid)&&isKona(a);};
  function roster(){
    const map=new Map(), synthetic=new Set();
    for(const t of Array.from(globalThis.canvas?.scene?.tokens??[]))if(isKona(t.actor)&&t.actor.uuid){map.set(t.actor.uuid,{actor:t.actor,selected:true});if(!t.actorLink&&t.actorId)synthetic.add(t.actorId);}
    const assigned=new Set(Array.from(game.users??[]).filter(u=>!u.isGM&&u.active&&u.character).map(u=>u.character.id));
    for(const a of Array.from(game.actors??[]))if(isKona(a)&&a.uuid&&!map.has(a.uuid)&&!synthetic.has(a.id))map.set(a.uuid,{actor:a,selected:assigned.has(a.id)});
    return [...map.values()].sort((a,b)=>a.actor.name.localeCompare(b.actor.name,'es'));
  }
  function refresh(){
    // Rerender only already-open Kona sheets; persistent phase is shared on all clients.
    const docs=new Map();
    for(const a of Array.from(game.actors??[]))if(a?.uuid)docs.set(a.uuid,a);
    for(const t of Array.from(globalThis.canvas?.scene?.tokens??[]))if(t.actor?.uuid)docs.set(t.actor.uuid,t.actor);
    for(const a of docs.values())if(isKona(a)&&a.sheet?.rendered)a.sheet.render(false);
    const tools=ui.controls?.controls?.hiperaLvdm?.tools;
    if(tools?.combate) tools.combate.title=game.combat?.started?'Cerrar contienda':'Iniciar contienda';
    if(tools?.descanso)tools.descanso.title=restPending()?'Completar Descanso pendiente':'Descanso';
    const tool=tools?.kawin;
    if(tool){const s=state();tool.title=s.phase==='open'?'Cerrar Kawín':s.phase==='closing'?'Completar cierre de Kawín':'Abrir Kawín';tool.icon=s.phase==='closed'?'fa-solid fa-fire':'fa-solid fa-lock-open';ui.controls.render({force:true});}
  }
  function register(){game.settings.register(settingsNamespace,KEY,{name:'Kawín · estado colectivo',scope:'world',config:false,type:Object,default:{phase:'closed',participants:[]},onChange:refresh});game.settings.register(settingsNamespace,REST_KEY,{name:'Descanso · estado colectivo',scope:'world',config:false,type:Object,default:{phase:'closed',participants:[]},onChange:refresh});}
  function controls(controls){
    if(!game.user?.isGM)return;
    const s=state();
    controls.hiperaLvdm={name:'hiperaLvdm',title:'Voz del Mundo',icon:'fa-solid fa-globe',order:Object.keys(controls).length+1,visible:true,tools:{
      combate:{name:'combate',title:game.combat?.started?'Cerrar contienda':'Iniciar contienda',icon:'fa-solid fa-khanda',order:0,button:true,visible:true,onChange:()=>void combat()},
      descanso:{name:'descanso',title:restPending()?'Completar Descanso pendiente':'Descanso',icon:'fa-solid fa-moon',order:1,button:true,visible:true,onChange:()=>void rest()},
      kawin:{name:'kawin',title:s.phase==='open'?'Cerrar Kawín':s.phase==='closing'?'Completar cierre de Kawín':'Abrir Kawín',icon:s.phase==='closed'?'fa-solid fa-fire':'fa-solid fa-lock-open',order:2,button:true,visible:true,onChange:()=>void toggle()}}};
  }
  async function chooseParticipants(title,label){
    const choices=roster();if(!choices.length){ui.notifications.warn('No hay Kona PJ disponibles.');return null;}
    return foundry.applications.api.DialogV2.prompt({window:{title},content:choices.map(({actor,selected},i)=>`<label style="display:block"><input type="checkbox" name="kona${i}" ${selected?'checked':''}> ${escapeHtml(actor.name)}</label>`).join(''),ok:{label,callback:(_e,b)=>choices.filter((_,i)=>b.form.elements[`kona${i}`].checked).map(({actor})=>actor.uuid)},rejectClose:false,modal:true});
  }
  // Persist the confirmed roster before changing any Actor. Recovery and receipt
  // share one Actor update. Retry the same session even after a reload or chat failure.
  async function rest(){
    if(!authority()||running)return;
    if(state().phase!=='closed'){ui.notifications.warn('Concluye el Kawín antes del Descanso.');return;}
    running=true;
    try{
      let s=restState();
      if(s.phase==='closed'){
        const ids=await chooseParticipants('Descanso · Kona participantes','Continuar');if(!Array.isArray(ids)||!ids.length)return;
        const participants=[...new Set(ids)];
        const actors=await Promise.all(participants.map(u=>fromUuid(u)));
        if(actors.some(a=>!isKona(a)||busy(a)||!restPlan?.(a.system?.props))){ui.notifications.warn('Descanso: revisa participantes, combate y recursos.');return;}
        if(!await foundry.applications.api.DialogV2.confirm({window:{title:'Descanso'},content:'<p>¿Ha transcurrido al menos una noche de descanso real?</p><p>Aguante completo y Newén según Arraigo.</p>',yes:{label:'Descansar'},no:{label:'Cancelar'},rejectClose:false,modal:true}))return;
        if(!authority()||state().phase!=='closed'||restPending()||actors.some(a=>busy(a)||!restPlan(a.system?.props)))return;
        s={phase:'applying',id:foundry.utils.randomID(),participants};
        await game.settings.set(settingsNamespace,REST_KEY,s);
      }
      if(s.phase!=='applying'||!s.id||!Array.isArray(s.participants)||!s.participants.length)throw Error('Registro de Descanso inválido');
      const current=()=>authority()&&state().phase==='closed'&&restState().id===s.id&&restState().phase==='applying';
      const results=[];
      for(const uuid of s.participants){
        if(!current())throw Error('Descanso interrumpido');
        const a=await fromUuid(uuid);
        if(!isKona(a))throw Error('Kona no disponible: '+uuid);
        const result=await queueActor(a,async()=>{
          if(!current())throw Error('Descanso interrumpido');
          const receipt=readFlag(a, moduleId, REST_RECEIPT);
          if(receipt?.id===s.id)return receipt.plan;
          const plan=restPlan(a.system?.props);
          if(busy(a)||!plan)throw Error('Descanso interrumpido: '+uuid);
          await a.update({'system.props.newen':plan.newenAfter,'system.props.aguante':plan.aguanteAfter,[`flags.${moduleId}.${REST_RECEIPT}`]:{id:s.id,plan}});
          return plan;
        });
        results.push(`<p>${escapeHtml(a.name)} · Newén ${result.newenBefore} → ${result.newenAfter} · Aguante ${result.aguanteBefore} → ${result.aguanteAfter}</p>`);
      }
      if(!current())throw Error('Descanso interrumpido');
      // If the chat write committed but the session close failed, do not repeat the message.
      if(!Array.from(game.messages??[]).some(m=>readFlag(m, moduleId, 'restSessionId')===s.id))
        await ChatMessage.create({content:'<h3>Descanso</h3>'+results.join(''),flags:{[moduleId]:{restSessionId:s.id}}});
      if(!current())throw Error('Descanso interrumpido');
      await game.settings.set(settingsNamespace,REST_KEY,{phase:'closed',participants:[],last:s.id});
    }catch(e){console.error('MELIAZ: Descanso colectivo',e);ui.notifications.error('Descanso interrumpido. Pulsa Descanso para completar la misma sesión sin duplicar recuperaciones.');}finally{running=false;refresh();}
  }
  async function combat(startOnly=false){
    if(!authority()||running)return;
    if(restPending()){ui.notifications.warn('Completa el Descanso pendiente antes del combate.');return;}
    if(state().phase!=='closed'){ui.notifications.warn('Concluye el Kawín antes del combate.');return;}
    running=true;
    try{
      const scene=globalThis.canvas?.scene;if(!scene){ui.notifications.warn('Abre una escena.');return;}
      const current=game.combat;
      const sceneId=c=>typeof c?.scene==='string'?c.scene:c?.scene?.id;
      if(current?.started){
        if(sceneId(current)&&sceneId(current)!==scene.id){ui.notifications.warn('Hay un combate activo en otra escena.');return;}
        if(startOnly){await roundMarker.reconcile(current);roundMarker.show?.();return;}
        if(!await foundry.applications.api.DialogV2.confirm({window:{title:'Cerrar contienda'},content:'<p>Concluir el combate y sus Manifestaciones activas.</p>',yes:{label:'Cerrar contienda'},no:{label:'Cancelar'},rejectClose:false,modal:true}))return;
        if(!authority()||game.combat?.uuid!==current.uuid||state().phase!=='closed')return;
        await roundMarker.reconcile(current);await roundMarker.manual(current,'end');
        const marker=readFlag(current, moduleId, 'roundMarkerV1');
        if(!marker?.ended||marker.cleanupPending?.length){ui.notifications.warn('El combate sigue abierto: revisa las acciones o Manifestaciones pendientes.');return;}
        await current.delete();return;
      }
      const tokens=[],seen=new Set();for(const t of Array.from(scene.tokens??[])){if(!isKona(t.actor)||seen.has(t.actor.uuid))continue;seen.add(t.actor.uuid);tokens.push(t);}
      if(!tokens.length){ui.notifications.warn('No hay Kona PJ en la escena.');return;}
      if(tokens.some(t=>busy(t.actor))){ui.notifications.warn('Resuelve las acciones pendientes.');return;}
      if(current&&sceneId(current)&&sceneId(current)!==scene.id){ui.notifications.warn('Hay un encuentro preparado en otra escena.');return;}
      if(!authority()||state().phase!=='closed'||globalThis.canvas?.scene?.id!==scene.id||game.combat?.uuid!==current?.uuid||tokens.some(t=>busy(t.actor)))return;
      let c=current;
      if(!c)c=await CONFIG.Combat.documentClass.create({scene:scene.id,active:true});
      if(!c||c.started)return;
      const valid=()=>authority()&&state().phase==='closed'&&globalThis.canvas?.scene?.id===scene.id&&!c.started&&tokens.every(t=>scene.tokens.get(t.id)?.actor?.uuid===t.actor.uuid&&!busy(t.actor));
      if(!valid())return;
      const existing=new Set(Array.from(c.combatants??[]).map(b=>b.actor?.uuid));
      const missing=tokens.filter(t=>!existing.has(t.actor.uuid)&&scene.tokens.get(t.id));
      if(missing.length)await c.createEmbeddedDocuments('Combatant',missing.map(t=>({tokenId:t.id,sceneId:scene.id,actorId:t.actorId??t.actor.id,hidden:!!t.hidden})));
      const enrolled=new Set(roundMarker.rows(c).map(r=>r.uuid??r.actor?.uuid));
      if(!tokens.every(t=>enrolled.has(t.actor.uuid))){ui.notifications.warn('Alta incompleta de Kona. Vuelve a pulsar Contienda para completar el encuentro.');return;}
      if(!valid())return;
      await c.activate();if(!valid()||game.combat?.uuid!==c.uuid)return;
      await c.startCombat();await roundMarker.reconcile(c);roundMarker.show?.();
    }catch(e){console.error('MELIAZ: Combate LVDM',e);ui.notifications.error('Combate: revisa el marcador antes de continuar.');}finally{running=false;refresh();}
  }
  // Route only the native tracker Create Combat action to the common start path.
  // Other document creation (token controls, imports, macros) is left untouched.
  const trackerRoots=new WeakSet();
  function bindTracker(app,html){
    const root=html?.addEventListener?html:html?.[0]?.addEventListener?html[0]:app?.element;
    if(!root?.addEventListener||trackerRoots.has(root))return;
    trackerRoots.add(root);
    root.addEventListener('click',event=>{
      const target=event.target?.closest?.('[data-action]');if(!target||!root.contains(target)||!game.user?.isGM)return;
      const key=target.dataset.action, entry=app?.options?.actions?.[key];
      const handler=typeof entry==='function'?entry:entry?.handler;
      // V14 action handler name (API), plus standard create action keys.
      if(!['_onCombatCreate','bound _onCombatCreate'].includes(handler?.name)&&!['combatCreate','createCombat','create-combat'].includes(key))return;
      event.preventDefault();event.stopImmediatePropagation();
      if(!authority()){ui.notifications.warn('Debe iniciar el combate la Voz del Mundo activa.');return;}
      void combat(true);
    },true);
  }
  async function toggle(){
    if(!authority()||running){if(!authority())ui.notifications.warn('Kawín: debe operar la Voz del Mundo activa.');return;}
    if(restPending()){ui.notifications.warn('Completa el Descanso pendiente antes del Kawín.');return;}
    running=true;
    try{
      let s=state();
      if(s.phase==='closed'){
        const choices=roster();if(!choices.length){ui.notifications.warn('Kawín: no hay Kona PJ disponibles.');return;}
        const ids=await foundry.applications.api.DialogV2.prompt({window:{title:'Kawín · Kona participantes'},content:choices.map(({actor,selected},i)=>`<label style="display:block"><input type="checkbox" name="kona${i}" ${selected?'checked':''}> ${escapeHtml(actor.name)}</label>`).join(''),ok:{label:'Abrir Kawín',callback:(_e,b)=>choices.filter((_,i)=>b.form.elements[`kona${i}`].checked).map(({actor})=>actor.uuid)},rejectClose:false,modal:true});
        if(!Array.isArray(ids)||!ids.length||!authority()||state().phase!=='closed')return;
        const actors=await Promise.all(ids.map(u=>fromUuid(u)));
        if(actors.some(a=>!isKona(a)||busy(a)||!kawinRecovery(a.system?.props))){ui.notifications.warn('Kawín: revisa los participantes, combate, acciones pendientes y recursos.');return;}
        await game.settings.set(settingsNamespace,KEY,{phase:'open',id:foundry.utils.randomID(),participants:[...new Set(ids)]});
        await ChatMessage.create({content:KAWIN_TEXT});return;
      }
      if(!['open','closing'].includes(s.phase)||!s.id)return;
      const actors=await Promise.all(s.participants.map(u=>fromUuid(u)));
      if(actors.some(a=>!isKona(a)||busy(a)||!kawinRecovery(a.system?.props))){ui.notifications.warn('Kawín: cierre pendiente; revisa los participantes, combate y recursos.');return;}
      if(s.phase==='open'){
        if(!await foundry.applications.api.DialogV2.confirm({window:{title:'Cerrar Kawín'},content:'<p>Cerrar Kawín y recuperar todo el Newén y Aguante de los Kona participantes.</p>',yes:{label:'Cerrar Kawín'},no:{label:'Continuar Kawín'},rejectClose:false,modal:true}))return;
        if(!authority()||state().id!==s.id||state().phase!=='open')return;
        await game.settings.set(settingsNamespace,KEY,{...s,phase:'closing'});
      }
      for(const a of actors)await queueActor(a,async()=>{
        if(readFlag(a, moduleId, RECEIPT)===s.id)return;
        const plan=kawinRecovery(a.system?.props);
        if(!authority()||state().id!==s.id||state().phase!=='closing'||busy(a)||!plan)throw Error('Cierre de Kawín interrumpido');
        await a.update({...plan,[`flags.${moduleId}.${RECEIPT}`]:s.id});
      });
      await game.settings.set(settingsNamespace,KEY,{phase:'closed',participants:[],last:s.id});
      await ChatMessage.create({content:'<p><strong>Kawín concluido.</strong> Los Kona participantes recuperan todo su Newén y Aguante.</p>'});
    }catch(e){console.error('MELIAZ: Kawín',e);ui.notifications.error('Kawín: operación incompleta. Revisa el estado antes de continuar.');}
    finally{running=false;refresh();}
  }
  function guard(actor,changes){if(!isKona(actor))return;const err=kawinEditError(actor,changes,{locked:!!readFlag(actor, moduleId, 'capacidadesLocked'),active:active(actor),gm:!!game.user?.isGM});if(err){ui.notifications.warn(err);return false;}}
  return {register,controls,active,isKona,guard,toggle,state,refresh,rest,restLocked,restState,combat,bindTracker};
}
