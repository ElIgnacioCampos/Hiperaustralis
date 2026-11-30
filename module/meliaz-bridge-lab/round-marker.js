import {readFlag, writeFlag} from "./flag-compat.js";
/* MELIAZ LAB.4 — marcador, no motor de resolución. */
export function createRoundMarker({moduleId, socket, getActorName, actions={}}) {
  const FLAG = 'roundMarkerV1';
  const RPC = 'roundMarkerRequestV1';
  const MAX = 4;
  const PHASES = ['','Desafío','Enzarce','Fragor','Remate'];
  const queues = new Map();
  let installed = false, collapsed = false, renderQueued = false, menu=null, nativeList=null, trackerObserved=null, trackerObserver=null, endAdviceDialog=null, autoOpenedKey=null;
  const clone = v => JSON.parse(JSON.stringify(v));
  const number = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v));
  const fail = message => ({ok:false,message});
  const gm = () => Array.from(game.users ?? []).filter(u=>u.active && u.isGM).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0];
  const authority = () => Boolean(game.user?.isGM && gm()?.id===game.user.id);
  const stateOf = c => readFlag(c, moduleId, FLAG) ?? null;
  const isKona = a => {
    const p=a?.system?.props;
    return a?.type==='character' && !!p && !!String(p.oficio??'').trim() &&
      ['temple','picardia','neque'].every(k=>number(p[k])) && number(p.sentir??p.onda) &&
      !['HipRivalTpl00001','HipAnimalTpl00001','HipCriatTpl00001','HipObstTpl00001','HipCreatureTpl01','HipObstacTpl0001'].includes(String(a.system?.template??'')) &&
      Array.from(game.users??[]).some(u=>!u.isGM&&a.testUserPermission?.(u,'OWNER'));
  };
  function rows(c){
    const byUuid=new Map();
    for(const b of Array.from(c?.combatants??[])){
      const a=b.actor;if(!isKona(a)||!a.uuid)continue;
      const p=a.system.props;
      const row={uuid:a.uuid,actor:a,id:b.id,name:getActorName(a),picardia:Number(p.picardia),
        out:Boolean(b.defeated)||(number(p.aguante)&&Number(p.aguante)<=0)||(number(p.newen)&&Number(p.newen)<=0)};
      const previous=byUuid.get(a.uuid);
      if(!previous||previous.out&&!row.out)byUuid.set(a.uuid,row);
    }
    return [...byUuid.values()].sort((a,b)=>b.picardia-a.picardia||a.name.localeCompare(b.name,'es')||a.uuid.localeCompare(b.uuid));
  }
  // One-time enrolment, scoped to the linked scene of this encounter. No NPC turns.
  function sceneFor(c){
    if(c?.scene?.tokens)return c.scene;
    const id=typeof c?.scene==='string'?c.scene:c?.scene?.id;
    if(id)return game.scenes?.get?.(id)??null;
    // Unlinked encounters: infer the scene from their existing token combatants,
    // or the active GM canvas only if this is the current encounter.
    const ids=[...new Set(Array.from(c?.combatants??[]).map(b=>b.sceneId??b.token?.parent?.id??b.token?.document?.parent?.id).filter(Boolean))];
    if(ids.length===1)return game.scenes?.get?.(ids[0])??null;
    if(ids.length>1)return null;
    return game.combat?.uuid===c.uuid ? (globalThis.canvas?.scene??null) : null;
  }
  function enrollmentCandidates(c,scene){
    const seen=new Set(Array.from(c.combatants??[]).map(b=>b.actor?.uuid).filter(Boolean));
    const tokens=[];
    for(const t of Array.from(scene?.tokens??[])){
      const a=t.actor;if(!isKona(a)||!a.uuid||seen.has(a.uuid))continue;
      seen.add(a.uuid);tokens.push(t);
    }
    return tokens;
  }
  async function enroll(c,s,old){
    if(s.ended||s.autoEnrolled===true||!c.started)return;
    // Don't change the roster mid-cycle when upgrading a running LAB.4 combat.
    if(old&&(s.round!==1||s.used.length||s.pending.length||s.events.length)){s.autoEnrolled=true;return;}
    const scene=sceneFor(c);
    if(!scene)return; // Leave manual enrolment usable for unlinked combat.
    const tokens=enrollmentCandidates(c,scene);
    if(tokens.length){
      // Explicit embedded documents avoid dependence on the native toggle path.
      try {
        if(typeof c.createEmbeddedDocuments==='function'){
          await c.createEmbeddedDocuments('Combatant',tokens.map(t=>({tokenId:t.id,sceneId:scene.id,actorId:t.actorId??t.actor?.id,hidden:!!t.hidden})));
        }else await CONFIG.Token.documentClass.createCombatants(tokens,{combat:c});
      }catch(err){console.error('MELIAZ: alta automática de Kona',err);return;}
    }
    if(!enrollmentCandidates(c,scene).length)s.autoEnrolled=true;
    else console.warn('MELIAZ: incorporación incompleta; no se confirma el alta.');
  }
  function context(a){
    const c=game.combat;if(!c?.started||!rows(c).some(r=>r.uuid===a?.uuid))return null;
    const s=stateOf(c);
    return {combatUuid:c.uuid,epoch:s?.epoch??null,round:s?.round??null,ended:s?.ended===true};
  }
  const locked = a => {const x=context(a);return !!x&&!x.ended;};
  function queue(c, task){
    const key=c.uuid;
    const next=(queues.get(key)??Promise.resolve()).catch(()=>{}).then(task);
    queues.set(key,next);
    next.finally(()=>{if(queues.get(key)===next)queues.delete(key)}).catch(()=>{});
    return next;
  }
  function fresh(c){return {version:2,epoch:foundry.utils.randomID(),round:1,ended:false,used:[],nextRoundUsed:[],pending:[],events:[],participants:rows(c).map(r=>r.uuid),cleanupPending:[]};}
  function syncParticipants(s,c){s.participants=[...new Set([...s.participants,...rows(c).map(r=>r.uuid)])];}
  function isCurrent(s,x){return !!s&&!s.ended&&s.epoch===x?.epoch&&s.round===x?.round;}
  function addUsed(s,u){if(!s.used.includes(u))s.used.push(u);}
  const outstanding = (s,u) => s.pending.some(p=>p.actorUuid===u||p.helperUuid===u);
  function close(s,reason){s.ended=true;s.reason=reason;s.cleanupPending=[...s.participants];s.pending=[];s.nextRoundUsed=[];}
  function advance(s,c){
    if(s.ended||s.pending.length)return;
    const all=rows(c);const active=all.filter(r=>!r.out);
    if(!all.length)return;
    if(!active.length){close(s,'Sin Kona habilitados');return;}
    if(!active.every(r=>s.used.includes(r.uuid)))return;
    if(s.round>=MAX){close(s,'Cuarta ronda completada');return;}
    s.round++;
    // Prestar ropa de quien ya actuó en la ronda que acaba de cerrar
    // reserva su primera participación de la ronda entrante.
    s.used=[...new Set(s.nextRoundUsed??[])];
    s.nextRoundUsed=[];
  }
  function actionClosesRound(c,s,p){
    if(!p||s.pending.some(other=>other.id!==p.id))return false;
    const active=rows(c).filter(r=>!r.out);
    return active.length>0&&active.every(r=>s.used.includes(r.uuid)||(!p.reactive&&r.uuid===p.actorUuid));
  }
  async function cleanOne(uuid,c){
    const actor=await fromUuid(uuid);
    if(!actor||actor.documentName!=='Actor')return true;
    // Never clear a manifestation from a different simultaneous active combat.
    const other=Array.from(game.combats??[]).some(o=>o.uuid!==c.uuid&&o.started&&!stateOf(o)?.ended&&rows(o).some(r=>r.uuid===uuid));
    if(other){console.warn('MELIAZ: Manifestación conservada por otro combate activo',uuid);return true;}
    if(Number(actor.system?.props?.manifestacion_activa??0)>0){
      await actor.update({'system.props.manifestacion_activa':0});
      if(actor.sheet?.rendered)actor.sheet.render(false);
    }
    return true;
  }
  // Enrolled rivals, plus hostile Peso-bearing tokens in the linked scene.
  // A scene with no identified rivals is not a victory; neutral bystanders are excluded.
  function rivalRoster(c,s){
    const roster=new Map();
    const add=(a,key,defeated)=>{
      if(!a||!key||isKona(a))return;
      const p=a.system?.props??{};
      if(typeof p.peso==='boolean'||!number(p.peso)||Number(p.peso)<0)return;
      roster.set(key,{out:!!defeated||Number(p.peso)===0});
    };
    const targets=new Set(Array.from(game.messages??[]).map(m=>readFlag(m, moduleId, 'action')).filter(a=>a?.roundMarker?.combatUuid===c.uuid&&a.roundMarker.epoch===s.epoch&&a.targetTokenUuid&&Number(a.pesoBase)>0).map(a=>a.targetTokenUuid));
    for(const t of Array.from(sceneFor(c)?.tokens??[])){
      if(Number(t.disposition)<0||targets.has(t.uuid))add(t.actor,t.id??t.uuid,t.combatant?.defeated);
    }
    for(const b of Array.from(c.combatants??[]))add(b.actor,b.tokenId??b.token?.id??b.actor?.uuid,b.defeated);
    return [...roster.values()];
  }
  function updateEndAdvice(c,s){
    const rivals=rivalRoster(c,s);
    const reason=!c.started||s.pending.length?null:s.ended&&s.reason==='Cuarta ronda completada'?s.reason:!s.ended&&rivals.length&&rivals.every(r=>r.out)?'Todos los rivales identificados están incapacitados':null;
    const changed=!!reason&&s.endAdvice!==reason;
    s.endAdvice=reason;
    return changed;
  }
  async function finishNative(c){
    if(!authority()||game.combat?.uuid!==c.uuid||!c.started)return;
    if(stateOf(c)?.pending?.length){ui.notifications.warn('Resuelve o libera las acciones pendientes antes de cerrar.');return;}
    if(!stateOf(c)?.ended)await manual(c,'end');
    const s=stateOf(c);
    if(!s?.ended||s.cleanupPending?.length){ui.notifications.warn('Revisa las acciones o Manifestaciones pendientes.');return;}
    await c.delete();
  }
  async function showEndAdviceDialog(c,reason){
    if(!authority()||game.combat?.uuid!==c.uuid||!c.started||!reason)return;
    if(endAdviceDialog?.combatUuid===c.uuid)return endAdviceDialog.promise;
    const pending={combatUuid:c.uuid,promise:null};
    endAdviceDialog=pending;
    const message=reason==='Cuarta ronda completada'
      ? 'Han pasado 4 rondas. La Contienda ha concluido. Haz click en aceptar para cerrar el marcador.'
      : `${reason}. La Contienda ha concluido. Haz click en aceptar para cerrar el marcador.`;
    pending.promise=(async()=>{
      try{
        const accepted=await foundry.applications.api.DialogV2.wait({
          window:{title:'Contienda concluida'},
          content:`<p>${message}</p>`,
          buttons:[{action:'accept',label:'Aceptar',callback:()=>true}],
          rejectClose:false,modal:true
        });
        if(accepted===true)await finishNative(c);
      }finally{
        if(endAdviceDialog===pending)endAdviceDialog=null;
      }
    })();
    return pending.promise;
  }
  async function persist(c,s,old){
    updateEndAdvice(c,s);
    if(JSON.stringify(s)!==JSON.stringify(old))await writeFlag(c, moduleId, FLAG,s);
    if(s.ended&&s.cleanupPending.length){
      const remain=[];
      for(const uuid of s.cleanupPending){try{if(!await cleanOne(uuid,c))remain.push(uuid)}catch(e){console.error('MELIAZ: cierre Manifestación',uuid,e);remain.push(uuid)}}
      if(remain.length!==s.cleanupPending.length){s={...s,cleanupPending:remain};await writeFlag(c, moduleId, FLAG,s)}
    }
    scheduleRender();
    // The GM-only notice is automatic. The marker's manual Terminar combate button
    // remains a separate one-click action; neither path opens a second confirmation.
    if(s.endAdvice&&authority())void showEndAdviceDialog(c,s.endAdvice).catch(error=>console.error('MELIAZ: aviso de cierre',error));
    return s;
  }
  function permitted(row,userId){const u=game.users?.get?.(userId);return !!u&&!!row&&Boolean(u.isGM||row.actor.testUserPermission?.(u,'OWNER'));}
  function validActionMessage(message,p,ctx){
    const a=readFlag(message, moduleId, 'action');const x=a?.roundMarker;
    return a?.state==='resolved'&&a.actionId===p.id&&a.actorUuid===p.actorUuid&&a.ownerUserId===p.userId&&
      (message.author?.id??message.user?.id??message.user)===p.userId&&
      x?.combatUuid===ctx.combatUuid&&x.epoch===ctx.epoch&&x.round===ctx.round&&
      (!p.reactive||(a.intercambio?.initiator==='rival'&&a.targetActorUuid===p.rivalUuid&&(p.rivalTokenUuid==null||a.targetTokenUuid===p.rivalTokenUuid)));
  }
  async function resolveMessage(c,s,message){
    const a=readFlag(message, moduleId, 'action');const ctx=a?.roundMarker;
    if(!isCurrent(s,ctx)||ctx.combatUuid!==c.uuid)return false;
    const p=s.pending.find(v=>v.id===a.actionId);if(!p||!validActionMessage(message,p,ctx))return false;
    // Receipt is idempotent: the reservation is consumed only by the persisted final card.
    if(!p.reactive)addUsed(s,p.actorUuid);
    if(p.helperUuid&&a.intervention==='prestarRopa'&&a.helperActorUuid===p.helperUuid){
      if(p.helperNextRound){s.nextRoundUsed??=[];if(!s.nextRoundUsed.includes(p.helperUuid))s.nextRoundUsed.push(p.helperUuid);}
      else addUsed(s,p.helperUuid);
    }
    s.pending=s.pending.filter(v=>v.id!==p.id);
    s.events.push({id:p.id,round:s.round,actor:p.actorUuid,helper:a.helperActorUuid??null,messageId:message.id,reactive:!!p.reactive,rivalKey:p.rivalKey??null});
    return true;
  }
  async function requestGM(payload){
    if(!authority())return fail('No hay autoridad GM disponible para el marcador.');
    const c=await fromUuid(payload.combatUuid);
    if(!c||c.documentName!=='Combat'||!c.started)return fail('El combate ya no está activo.');
    return queue(c,async()=>{
      const old=stateOf(c);const s=old?clone(old):fresh(c);await enroll(c,s,old);syncParticipants(s,c);
      const row=rows(c).find(r=>r.uuid===payload.actorUuid);
      const reply=async(value,doAdvance=true)=>{if(doAdvance)advance(s,c);await persist(c,s,old);return value;};
      const ctx={combatUuid:c.uuid,epoch:s.epoch,round:s.round};
      if(payload.kind==='reserve'){
        if(s.ended)return fail('El marcador ya terminó. Cierra el combate en Foundry.');
        if(payload.epoch!==null&&payload.epoch!==s.epoch||payload.round!==null&&payload.round!==s.round)return fail('La ronda cambió. Vuelve a declarar la acción.');
        if(!permitted(row,payload.userId))return fail('El Kona no está disponible para este usuario.');
        const reactive=payload.initiator==='rival';
        if(row.out)return fail('El Kona está incapacitado o fuera de combate.');
        if(outstanding(s,row.uuid))return fail('El Kona ya participa en una acción pendiente.');
        if(s.used.includes(row.uuid)&&!reactive)return fail('El Kona ya actuó en esta ronda.');
        if(typeof payload.actionId!=='string'||s.pending.some(p=>p.id===payload.actionId)||s.events.some(e=>e.id===payload.actionId))return fail('Acción duplicada.');
        let rivalKey=null,rivalUuid=null,rivalTokenUuid=null;
        if(reactive){
          const rival=await fromUuid(payload.rivalUuid);
          if(!rival||rival.documentName!=='Actor'||isKona(rival)||rival.uuid===row.uuid||!number(rival.system?.props?.peso)||Number(rival.system.props.peso)<=0)return fail('Reacción requiere un Rival activo.');
          rivalUuid=rival.uuid;
          if(payload.rivalTokenUuid){
            const token=await fromUuid(payload.rivalTokenUuid);
            if(!token||token.documentName!=='Token'||token.actor?.uuid!==rivalUuid||token.combatant?.defeated)return fail('No se confirmó el token Rival.');
            const scene=sceneFor(c);if(scene&&token.parent?.id!==scene.id)return fail('El Rival no pertenece a esta escena.');
            rivalTokenUuid=token.uuid;
          }
          rivalKey=rivalTokenUuid??rivalUuid;
          if(s.pending.some(p=>p.reactive&&p.rivalKey===rivalKey)||s.events.some(e=>e.round===s.round&&e.reactive&&e.rivalKey===rivalKey))return fail('Ese Rival ya inició una agresión en esta ronda.');
        }
        s.pending.push({id:payload.actionId,actorUuid:row.uuid,userId:payload.userId,helperUuid:null,reactive,rivalKey,rivalUuid,rivalTokenUuid,createdAt:Date.now()});
        return reply({ok:true,context:ctx},false);
      }
      if(!isCurrent(s,payload))return fail('Esta acción pertenece a otra ronda o el combate terminó.');
      const p=s.pending.find(x=>x.id===payload.actionId);
      if(payload.kind==='helper'){
        if(!p||p.actorUuid!==payload.leadUuid||p.userId!==payload.leadUserId)return fail('La acción ya no está pendiente.');
        const alreadyActed=s.used.includes(row?.uuid);
        const nextRound=alreadyActed&&actionClosesRound(c,s,p);
        if(!permitted(row,payload.userId)||row.out||row.uuid===p.actorUuid||(alreadyActed&&!nextRound)||outstanding(s,row.uuid)||p.helperUuid)return fail('Prestar ropa sólo conecta con la ronda siguiente cuando esta acción cierra la ronda actual.');
        p.helperUuid=row.uuid;p.helperUserId=payload.userId;p.helperNextRound=nextRound;
        return reply({ok:true,nextRound},false);
      }
      if(payload.kind==='dropHelper'){
        if(p&&p.userId===payload.userId&&p.helperUuid===payload.helperUuid){p.helperUuid=null;p.helperUserId=null;p.helperNextRound=false;return reply({ok:true},false)}
        return fail('No hay colaboración que liberar.');
      }
      if(payload.kind==='release'){
        if(!p||p.userId!==payload.userId||p.actorUuid!==payload.actorUuid)return fail('Reserva ya cerrada.');
        s.pending=s.pending.filter(x=>x.id!==p.id);return reply({ok:true});
      }
      if(payload.kind==='finish'){
        const m=game.messages.get(payload.messageId);
        if(!await resolveMessage(c,s,m))return fail('La tarjeta aún no está resuelta o ya se registró.');
        return reply({ok:true});
      }
      if(payload.kind==='pass'){
        if(!permitted(row,payload.userId)||row.out||s.used.includes(row.uuid)||outstanding(s,row.uuid))return fail('El Kona no tiene acción disponible para pasar.');
        addUsed(s,row.uuid);s.events.push({id:'pass:'+s.epoch+':'+s.round+':'+row.uuid,round:s.round,actor:row.uuid,passed:true});return reply({ok:true});
      }
      if(payload.kind==='grace'){
        const m=game.messages.get(payload.messageId),g=readFlag(m, moduleId, 'gracia');const x=g?.roundMarker;
        if(!permitted(row,payload.userId)||row.out||!g||g.actorUuid!==row.uuid||(m.author?.id??m.user?.id??m.user)!==payload.userId||!isCurrent(s,x)||x.combatUuid!==c.uuid)return fail('La Gracia no corresponde a esta ronda.');
        if(s.used.includes(row.uuid)||outstanding(s,row.uuid))return fail('El Kona ya actuó o está resolviendo una acción.');
        const id='grace:'+m.id;if(s.events.some(e=>e.id===id))return fail('Gracia ya registrada.');
        addUsed(s,row.uuid);s.events.push({id,round:s.round,actor:row.uuid,messageId:m.id});return reply({ok:true});
      }
      return fail('Operación de marcador desconocida.');
    });
  }
  async function call(payload){
    const master=gm();if(!master)return fail('No hay GM activo para sincronizar el marcador.');
    try{
      if(master.id===game.user.id)return await requestGM(payload);
      const s=socket();if(!s)return fail('SocketLib no está disponible para el marcador.');
      return await s.executeAsUser(RPC,master.id,payload);
    }catch(e){console.error('MELIAZ: marcador',e);return fail('No se confirmó el estado de ronda. Revisa el marcador con Dirección.');}
  }
  function canPrepare(actor){
    const ctx=context(actor);if(!ctx)return {ok:true};
    const c=game.combat,s=stateOf(c),r=rows(c).find(row=>row.uuid===actor.uuid);
    if(!s||s.ended)return fail('El marcador no está activo.');
    if(!r||r.out||s.used.includes(actor.uuid)||outstanding(s,actor.uuid))return fail('El Kona no tiene acción disponible en esta ronda.');
    return {ok:true};
  }
  async function reserve(actor,actionId,initiator,rivalUuid=null,rivalTokenUuid=null){
    const ctx=context(actor);if(!ctx)return {ok:true,context:null};
    return call({...ctx,kind:'reserve',actorUuid:actor.uuid,userId:game.user.id,actionId,initiator,rivalUuid,rivalTokenUuid});
  }
  async function helper(action,payload){
    if(!action.roundMarker)return {ok:true};
    return call({...action.roundMarker,kind:'helper',actorUuid:payload.helperActorUuid,userId:payload.helperUserId,leadUuid:action.actorUuid,leadUserId:action.ownerUserId,actionId:action.actionId});
  }
  async function dropHelper(action,uuid){if(action.roundMarker)return call({...action.roundMarker,kind:'dropHelper',actionId:action.actionId,userId:action.ownerUserId,helperUuid:uuid});}
  async function release(ctx,actorUuid,actionId){if(ctx)return call({...ctx,kind:'release',actorUuid,actionId,userId:game.user.id});}
  async function finished(action,message){if(action.roundMarker&&message)return call({...action.roundMarker,kind:'finish',messageId:message.id});}
  async function reconcile(c){
    if(!authority()||!c)return;
    await queue(c,async()=>{
      const old=stateOf(c);if(!old&&(!c.started||game.combat?.uuid!==c.uuid))return;
      const s=old?clone(old):fresh(c);await enroll(c,s,old);syncParticipants(s,c);
      if(!c.started&&!s.ended)close(s,'Combate cerrado en Foundry');
      if(!s.ended){
        const pendingIds=new Set(s.pending.map(p=>p.id));
        for(const m of Array.from(game.messages??[])){
          const a=readFlag(m, moduleId, 'action');
          if(pendingIds.has(a?.actionId)&&a?.roundMarker?.combatUuid===c.uuid&&a.state==='resolved')await resolveMessage(c,s,m);
        }
        advance(s,c);
      }
      await persist(c,s,old);
    });
  }
  async function manual(c,kind,uuid){
    if(!authority())return;
    await queue(c,async()=>{
      const old=stateOf(c);if(!old||old.ended)return;
      const s=clone(old);
      if(kind==='end'){
        if(s.pending.length){ui.notifications.warn('Resuelve o libera las acciones pendientes antes de cerrar.');return;}
        close(s,'Cerrado por Dirección');
      }else if(kind==='releaseAll'){
        // Recovery only: never changes dice, Newén, Aguante or previously registered actions.
        s.pending=[];
      }else{
        const row=rows(c).find(r=>r.uuid===uuid);if(!row||row.out||outstanding(s,uuid))return;
        if(kind==='mark')addUsed(s,uuid);
        else if(kind==='unmark')s.used=s.used.filter(u=>u!==uuid);
      }
      advance(s,c);await persist(c,s,old);
    });
  }
  function textNode(tag,text,className){const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e;}
  function button(text,fn){const e=textNode('button',text);e.type='button';e.addEventListener('click',async()=>{e.disabled=true;try{await fn()}catch(err){console.error('MELIAZ marcador',err);ui.notifications.error('No se confirmó el marcador.')}finally{e.disabled=false;}});return e;}
  async function confirm(title,content){return foundry.applications.api.DialogV2.confirm({window:{title},content:`<p>${content}</p>`,yes:{label:'Confirmar'},no:{label:'Cancelar'},rejectClose:false,modal:true});}
  function closeMenu(){document.getElementById('ha-meliaz-act-menu')?.remove();menu=null;}
  function menuRow(){
    if(!menu)return null;
    const c=game.combat,s=stateOf(c);if(c?.uuid!==menu.combatUuid||!isCurrent(s,menu)||!c.started)return null;
    const r=rows(c).find(v=>v.uuid===menu.actorUuid);
    if(!r||r.out||!permitted(r,game.user.id)||s.used.includes(r.uuid)||outstanding(s,r.uuid))return null;
    return r;
  }
  function drawMenu(){
    const r=menuRow();if(!r){closeMenu();return;}
    let box=document.getElementById('ha-meliaz-act-menu');
    if(!box){box=document.createElement('section');box.id='ha-meliaz-act-menu';box.setAttribute('role','dialog');box.setAttribute('aria-label','Actuar');document.body.append(box);}
    if(menu.busy)return;
    const p=r.actor.system.props,grade=Number(p.manifestacion_activa??0)||0;
    const pet=actions.petLink?.(r.actor),petPrepared=!grade&&!!actions.petPrepared?.(r.actor);
    box.replaceChildren();const h=document.createElement('header');h.append(textNode('strong',r.name+' · Ronda '+menu.round+' · '+(PHASES[menu.round]??'')),button('×',closeMenu));box.append(h);
    const run=async(kind,key)=>{
      const current=menuRow();if(!current){closeMenu();return;}
      const session=menu;if(session.busy)return;session.busy=true;
      try{
        const result=await actions[kind]?.(current.actor,key);
        if(menu!==session)return;
        if(result===true&&!['manifest','pet'].includes(kind))closeMenu();
      }finally{if(menu===session){session.busy=false;drawMenu();}}
    };
    const disk=document.createElement('div');disk.className='ha-act-disk';
    for(const [key,label] of [['temple','Temple'],['sentir','Sentir'],['neque','Ñeque'],['picardia','Picardía']]){
      const value=Number(p[key]??(key==='sentir'?p.onda:0));
      const b=button('',()=>run('capacity',key));b.className='ha-act-quadrant ha-act-'+key;b.title=grade?label+' '+value+' + 1 Manifestación':petPrepared?label+' '+value+' + 1 Mascota':label;
      const content=document.createElement('span');content.className='ha-act-label';content.append(textNode('strong',label),textNode('b',String(value+(grade?1:0)+(petPrepared?1:0))));b.append(content);disk.append(b);
    }
    // Two independent current-resource cells; no outer frame or action hitbox.
    const core=document.createElement('div');core.className='ha-act-core';
    const newenValue=number(p.newen)?String(Number(p.newen)):'—';
    const aguanteValue=number(p.aguante)?String(Number(p.aguante)):'—';
    core.setAttribute('aria-label',`Newén ${newenValue}; Aguante ${aguanteValue}`);
    const resourceCell=(key,label,value)=>{
      const cell=document.createElement('div');cell.className='ha-act-resource ha-act-resource-'+key;
      cell.append(textNode('span',label,'ha-act-resource-label'),textNode('b',value,'ha-act-resource-value'));
      return cell;
    };
    core.append(resourceCell('newen','Newén',newenValue),resourceCell('aguante','Aguante',aguanteValue));
    disk.append(core);
    // Four optional corner shortcuts; the lower corners use linked companion/Auspicio images.
    // Read the equipped Item image directly; never maintain a second equipment catalogue.
    const layout=document.createElement('div');layout.className='ha-act-layout';
    const iconButton=(kind,label,src,fallback)=>{
      const b=button('',()=>run(kind));b.className='ha-act-side ha-act-'+kind;
      b.title=label;b.setAttribute('aria-label',label);
      const symbol=textNode('span',fallback??(kind==='grace'?'Gracia':(src?'Atacar':'Sin arma')),'ha-act-icon-fallback');symbol.setAttribute('aria-hidden','true');
      b.append(symbol);
      if(src){
        const img=document.createElement('img');img.alt='';img.draggable=false;
        img.addEventListener('load',()=>{symbol.hidden=true;img.hidden=false;},{once:true});
        img.addEventListener('error',()=>{img.remove();symbol.hidden=false;},{once:true});
        img.hidden=true;b.append(img);img.src=src;if(img.complete&&img.naturalWidth>0){symbol.hidden=true;img.hidden=false;}
      }
      return b;
    };
    const weapon=actions.weaponName?.(r.actor);
    const na=(kind,position,label)=>{const b=iconButton(kind,label,null,'N/A');if(position)b.classList.add(position);b.classList.add('is-na');b.disabled=true;layout.append(b);};
    if(actions.attack&&actions.attackAvailable?.(r.actor))layout.append(iconButton('attack',weapon?'Atacar · '+weapon:'Atacar',actions.weaponIcon?.(r.actor)));
    else na('attack','ha-act-attack','Ataque no disponible');
    layout.append(disk);
    if(actions.grace&&actions.graceAvailable?.(r.actor))layout.append(iconButton('grace','Gracia · '+String(actions.graceName?.(r.actor)??p.gracia),actions.graceIcon?.(r.actor)));
    else na('grace','ha-act-grace','Gracia no disponible');
    if(actions.pet&&pet){
      const b=iconButton('pet',String(pet.name||'Mascota')+(grade?' · No disponible con Manifestación':petPrepared?' · Apoyo +1 preparado · cancelar':' · Prestar ropa (+1)'),pet.img,'Mascota');
      b.classList.add('ha-act-bottom-left');b.classList.toggle('is-prepared',petPrepared);b.setAttribute('aria-pressed',String(petPrepared));
      b.disabled=grade>0;layout.append(b);
    }else na('pet','ha-act-bottom-left','Mascota no disponible');
    if(actions.manifest&&actions.manifestAvailable?.(r.actor)){
      const b=iconButton('manifest',grade?'Manifestación '+['','I','II','III'][grade]+' activa · clic para desactivar':'Manifestar',actions.manifestIcon?.(r.actor),grade?['','I','II','III'][grade]:'Manifestar');
      b.classList.add('ha-act-bottom-right');b.classList.toggle('is-prepared',grade>0);b.setAttribute('aria-pressed',String(grade>0));layout.append(b);
    }else na('manifest','ha-act-bottom-right','Manifestar no disponible');
    box.append(layout);
    const extra=document.createElement('div');extra.className='ha-act-extra';
    const pass=button('Pasar turno',async()=>{
      const current=menuRow(),session=menu;if(!current||session.busy)return;
      session.busy=true;
      try{const result=await call({...session,kind:'pass',userId:game.user.id});if(result.ok){if(menu===session)closeMenu();}else ui.notifications.warn(result.message);}
      finally{if(menu===session){session.busy=false;drawMenu();}}
    });pass.className='ha-act-pass';extra.append(pass);box.append(extra);
  }
  function openMenu(c,r){const s=stateOf(c);if(!s)return;autoOpenedKey=`${c.uuid}:${s.epoch}:${s.round}:${game.user.id}`;menu={combatUuid:c.uuid,epoch:s.epoch,round:s.round,actorUuid:r.uuid,busy:false};drawMenu();}
  function autoOpenPlayerMenu(c,s){
    if(!c?.started||!s||s.ended||game.user?.isGM||menu)return;
    const key=`${c.uuid}:${s.epoch}:${s.round}:${game.user.id}`;
    if(autoOpenedKey===key)return;
    const owned=rows(c).filter(r=>!r.out&&!s.used.includes(r.uuid)&&!outstanding(s,r.uuid)&&permitted(r,game.user.id));
    const assigned=game.user?.character?.uuid;
    const row=owned.find(r=>r.uuid===assigned)??(owned.length===1?owned[0]:null);
    if(!row)return;
    autoOpenedKey=key;
    openMenu(c,row);
  }
  function restoreNative(){if(nativeList){nativeList.classList.remove('ha-native-covered');nativeList=null;}}
  function visibleTracker(root){
    if(!root?.isConnected||!root.getClientRects().length)return false;
    const rect=root.getBoundingClientRect();const cs=getComputedStyle(root);
    if(cs.visibility==='hidden'||cs.display==='none'||rect.width<80||rect.height<20||rect.left>=innerWidth||rect.right<=0)return false;
    const sidebar=document.querySelector('#sidebar');
    if(sidebar?.contains(root)){
      const sr=sidebar.getBoundingClientRect();if(sr.width<100||sr.left>=innerWidth||sidebar.classList.contains('collapsed')||sidebar.classList.contains('minimized'))return false;
    }
    return true;
  }
  function mountPanel(panel){
    // Mount beside the native combatant list rather than modifying or replacing documents.
    const el=ui.combat?.element;const root=el?.querySelector?el:el?.[0];
    if(root){
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      let node;while((node=walker.nextNode()))if(/^\s*(?:Round|Ronda)\s+\d+\s*$/i.test(node.nodeValue??''))node.nodeValue='Contienda';
    }
    if(root!==trackerObserved){trackerObserver?.disconnect();trackerObserved=root;if(root&&typeof ResizeObserver!=="undefined"){trackerObserver=new ResizeObserver(scheduleRender);trackerObserver.observe(root);}}
    let list=root?.querySelector?.('#combat-tracker, ol.combat-tracker, .combat-tracker');
    if(!list&&root){const row=root.querySelector('[data-combatant-id]');list=row?.closest('li,.combatant')?.parentElement;}
    if(visibleTracker(root)&&list?.isConnected&&list.getClientRects().length&&list.parentElement&&!list.contains(panel)){
      if(nativeList!==list)restoreNative();nativeList=list;
      list.parentElement.insertBefore(panel,list);panel.classList.add('ha-docked');panel.style.removeProperty('right');
      list.classList.add('ha-native-covered');return true;
    }
    // Native list is already hidden by us; it remains a valid anchor.
    if(visibleTracker(root)&&nativeList?.isConnected&&root?.contains(nativeList)&&panel.parentElement===nativeList.parentElement){nativeList.classList.add('ha-native-covered');return true;}
    restoreNative();panel.classList.remove('ha-docked');if(panel.parentElement!==document.body)document.body.append(panel);return false;
  }
  function eligibleHelp(c,s,row){
    if(row.out||outstanding(s,row.uuid)||!permitted(row,game.user.id))return [];
    const byId=new Map(Array.from(game.messages??[]).map(m=>[readFlag(m, moduleId, 'action')?.actionId,m]));
    return s.pending.filter(p=>p.actorUuid!==row.uuid&&!p.helperUuid&&(!s.used.includes(row.uuid)||actionClosesRound(c,s,p))).map(p=>byId.get(p.id)).filter(m=>{
      const a=readFlag(m, moduleId, 'action');return a?.state==='pending'&&!a.useManifestacion&&!a.petSupport&&a.roundMarker?.combatUuid===c.uuid&&isCurrent(s,a.roundMarker);
    });
  }
  async function chooseHelp(c,s,row){
    const cards=eligibleHelp(c,s,row);if(!cards.length){ui.notifications.warn('La acción ya no admite Prestar ropa.');return;}
    let chosen=cards[0];
    if(cards.length>1){
      const escape=x=>String(x).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
      const options=cards.map((m,i)=>`<option value="${i}">${escape(rows(c).find(r=>r.uuid===readFlag(m, moduleId, 'action').actorUuid)?.name??'Kona')}</option>`).join('');
      const i=await foundry.applications.api.DialogV2.wait({window:{title:'Prestar ropa'},content:`<label>Ayudar a <select name="helperTarget">${options}</select></label>`,buttons:[{action:'ok',label:'Prestar ropa',callback:(_e,b)=>Number(b.form.elements.helperTarget.value)},{action:'cancel',label:'Cancelar',callback:()=>null}],rejectClose:false,modal:true});
      if(i===null||i===undefined||!cards[i])return;chosen=cards[i];
    }
    const result=await actions.help?.(row.actor,readFlag(chosen, moduleId, 'action'));
    if(!result?.ok)ui.notifications.warn(result?.message??'La colaboración ya no está disponible.');
  }
  function render(){
    renderQueued=false;
    if(!game.ready||typeof document==='undefined')return;
    const c=game.combat;const id='ha-meliaz-round-marker';let panel=document.getElementById(id);
    if(!c?.started){restoreNative();panel?.remove();closeMenu();return;}
    if(menu)drawMenu();
    const s=stateOf(c);
    autoOpenPlayerMenu(c,s);
    if(!panel){panel=document.createElement('section');panel.id=id;panel.setAttribute('aria-label','Marcador MELIAZ');document.body.appendChild(panel);}
    const docked=mountPanel(panel);
    if(!docked){const sidebar=document.querySelector('#sidebar');const rect=sidebar?.getBoundingClientRect?.();
      panel.style.right=`${rect&&rect.width>50&&rect.left<innerWidth?Math.min(Math.max(12,innerWidth-rect.left+12),Math.max(12,innerWidth-300)):12}px`;}

    panel.replaceChildren();
    const roundNumber=Number(s?.round??c.round??1);
    const roundLabel=Number.isInteger(roundNumber)&&roundNumber>=1&&roundNumber<=MAX?` · Ronda ${roundNumber} · ${PHASES[roundNumber]}`:'';
    const head=document.createElement('header');
    head.append(textNode('strong',(s?.ended?'MELIAZ · Contienda cerrada':'MELIAZ · Contienda')+roundLabel),button(collapsed?'+':'−',()=>{collapsed=!collapsed;scheduleRender()}));
    panel.append(head);
    if(authority()&&s?.endAdvice){panel.append(textNode('p',s.endAdvice),button('Terminar contienda',()=>finishNative(c)));}
    if(collapsed)return;
    if(!s){panel.append(textNode('p','Esperando sincronización del GM.'));return;}
    if(s.ended){panel.append(textNode('p',s.reason??'Combate terminado.'),textNode('small',s.cleanupPending.length?'Manifestación: limpieza pendiente.':'Cierra el combate nativo en Foundry.'));return;}
    const rs=rows(c);const active=rs.filter(r=>!r.out);panel.append(textNode('small',`${active.filter(r=>s.used.includes(r.uuid)).length}/${active.length} acciones · orden libre`));
    for(const r of rs){
      const line=document.createElement('div');line.className='ha-round-line';const busy=outstanding(s,r.uuid);const used=s.used.includes(r.uuid);
      line.append(textNode('b',String(r.picardia),'ha-round-picardia'),textNode('span',r.name,'ha-round-name'));
      const queuedNext=(s.nextRoundUsed??[]).includes(r.uuid);
      const state=r.out?'Incapacitado':busy?'Pendiente':queuedNext?'Actuó · Prestar ropa reservó su turno siguiente':used?'Actuó':'';
      const status=textNode('small',state,used?'ha-round-used':'');if(state)line.append(status);
      // Preserve GM correction without a permanent tick button in each row.
      if(authority()&&used&&!busy&&!r.out){status.title='Clic derecho: corregir participación';status.addEventListener('contextmenu',async e=>{e.preventDefault();if(await confirm('Corregir participación','Devolver la acción de este Kona en la ronda actual.'))await manual(c,'unmark',r.uuid);});}
      if(!busy&&!r.out&&permitted(r,game.user.id)){
        if(actions.help&&eligibleHelp(c,s,r).length){const help=button(used?'Prestar ropa · ronda siguiente':'Prestar ropa',()=>chooseHelp(c,s,r));help.className='ha-prestar-ropa';line.append(help);}
        if(!used&&actions.capacity)line.append(button('Actuar',()=>openMenu(c,r)));
        if(actions.reaction)line.append(button('Reacción',()=>actions.reaction(r.actor)));
      }
      panel.append(line);
    }
    if(!rs.length)panel.append(textNode('p','No hay Kona PJ en el combate.'));
    if(authority()&&!s.autoEnrolled)panel.append(button('Incorporar PJ',()=>reconcile(c)));
    if(authority()){
      const foot=document.createElement('footer');foot.append(button('Cerrar',async()=>{if(await confirm('Cerrar combate MELIAZ','Finalizar este combate y sus Manifestaciones activas.'))await manual(c,'end')}));
      if(s.pending.length)foot.append(button('Liberar pendientes',async()=>{if(await confirm('Recuperación de marcador','Sólo si las acciones pendientes han quedado interrumpidas. No revierte sus efectos ni vuelve a tirar.'))await manual(c,'releaseAll')}));
      panel.append(foot);
    }
  }
  function scheduleRender(){if(renderQueued||typeof document==='undefined')return;renderQueued=true;requestAnimationFrame(render);}
  function guarded(fn){return (...args)=>{scheduleRender();Promise.resolve(fn(...args)).catch(err=>{console.error('MELIAZ marcador',err);});};}
  function install(){
    if(installed)return;installed=true;
    Hooks.once('ready',()=>{
      const style=document.createElement('style');style.id='ha-round-marker-style-lab6254';style.textContent=`#ha-meliaz-round-marker{position:fixed;top:90px;right:12px;z-index:90;width:264px;max-height:55vh;overflow:auto;padding:9px;color:var(--color-text-primary,#f3e7d3);background:var(--color-cool-5,#25221e);border:1px solid #99744b;border-radius:6px;box-shadow:0 3px 12px #0007;font-size:12px}#ha-meliaz-round-marker header,#ha-meliaz-round-marker footer{display:flex;align-items:center;justify-content:space-between;gap:5px}#ha-meliaz-round-marker button{font-size:11px;min-height:20px;line-height:1.2;padding:3px 5px;width:auto}#ha-meliaz-round-marker .ha-round-line{display:flex;align-items:center;gap:5px;border-top:1px solid #99744b55;padding:5px 0}#ha-meliaz-round-marker .ha-round-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}#ha-meliaz-round-marker .ha-round-picardia{width:20px;text-align:center}#ha-meliaz-round-marker .ha-round-used{opacity:.65}#ha-meliaz-round-marker .ha-round-note{display:block;margin-top:6px;opacity:.8}
#ha-meliaz-act-menu{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:110;width:min(330px,90vw);max-height:85vh;overflow:auto;padding:12px;background:#e2c49b;color:#39291e;border:2px solid #93613d;border-radius:9px;box-shadow:0 6px 28px #0008;font-family:inherit}
#ha-meliaz-act-menu header{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px}#ha-meliaz-act-menu button{color:#39291e;background:#ebd4b0;border:0!important;box-shadow:none!important;border-radius:0!important;font-weight:600;min-height:27px;padding:5px;white-space:normal}#ha-meliaz-act-menu button:hover{filter:brightness(1.09)}#ha-meliaz-round-marker button{border:0!important;box-shadow:none!important;border-radius:0!important;background:transparent!important}#ha-meliaz-act-menu .ha-act-disk{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px;aspect-ratio:1;width:90%;margin:0 auto 12px;border-radius:50%;overflow:hidden;border:5px double #93613d;background:#93613d}#ha-meliaz-act-menu .ha-act-disk button{border:0;border-radius:0;font-size:14px;display:flex;align-items:center;justify-content:center;min-width:0}#ha-meliaz-act-menu .ha-act-temple{background:#b97556}#ha-meliaz-act-menu .ha-act-sentir{background:#898273}#ha-meliaz-act-menu .ha-act-neque{background:#a17a5c}#ha-meliaz-act-menu .ha-act-picardia{background:#c7945d}#ha-meliaz-act-menu .ha-act-extra{display:grid;gap:5px;margin-bottom:8px}#ha-meliaz-act-menu small{display:block;font-size:11px}
#ha-meliaz-round-marker.ha-docked{position:relative!important;inset:auto!important;width:100%!important;max-height:none;box-shadow:none;z-index:auto;box-sizing:border-box;flex:0 0 auto;margin:4px 0}
.ha-native-covered{display:none!important}
#ha-meliaz-round-marker .ha-prestar-ropa{color:#e6d2a4;border-color:#bda16d;white-space:nowrap}
#ha-meliaz-round-marker.ha-docked .ha-round-line{flex-wrap:wrap;gap:4px}
#ha-meliaz-round-marker.ha-docked .ha-round-name{min-width:70px}
#ha-meliaz-act-menu .ha-act-disk{position:relative!important;display:block!important;box-sizing:border-box!important;width:min(250px,90%)!important;aspect-ratio:1!important;height:auto!important;min-height:0!important;padding:0!important;gap:0!important;overflow:hidden;border-radius:50%;border:4px solid #93613d;background:#93613d}
#ha-meliaz-act-menu .ha-act-disk button.ha-act-quadrant{position:absolute!important;display:flex!important;box-sizing:border-box!important;width:50%!important;height:50%!important;min-height:0!important;max-height:none!important;min-width:0!important;max-width:none!important;line-height:1.1!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;align-items:center!important;justify-content:center!important;overflow:hidden;transform:none!important}
#ha-meliaz-act-menu .ha-act-temple{left:0;top:0;background:#b97556!important}
#ha-meliaz-act-menu .ha-act-sentir{right:0;top:0;background:#898273!important}
#ha-meliaz-act-menu .ha-act-neque{left:0;bottom:0;background:#a17a5c!important}
#ha-meliaz-act-menu .ha-act-picardia{right:0;bottom:0;background:#c7945d!important}
#ha-meliaz-act-menu .ha-act-label{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:13px;pointer-events:none;line-height:1.1;white-space:nowrap}
#ha-meliaz-act-menu .ha-act-label b{font-size:24px}
#ha-meliaz-act-menu .ha-act-temple .ha-act-label{transform:translate(7px,7px)}
#ha-meliaz-act-menu .ha-act-sentir .ha-act-label{transform:translate(-7px,7px)}
#ha-meliaz-act-menu .ha-act-neque .ha-act-label{transform:translate(7px,-7px)}
#ha-meliaz-act-menu .ha-act-picardia .ha-act-label{transform:translate(-7px,-7px)}
#ha-meliaz-act-menu .ha-act-disk:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(to right,transparent calc(50% - 1px),#93613d calc(50% - 1px),#93613d calc(50% + 1px),transparent calc(50% + 1px)),linear-gradient(to bottom,transparent calc(50% - 1px),#93613d calc(50% - 1px),#93613d calc(50% + 1px),transparent calc(50% + 1px))}
#ha-meliaz-act-menu .ha-act-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;display:flex;align-items:stretch;gap:3px;width:max-content;min-width:0;margin:0;padding:0;box-sizing:border-box;border:0;border-radius:0;background:transparent;color:#39291e;font-weight:700;line-height:1.05;text-align:center;white-space:nowrap;pointer-events:none;box-shadow:none}
#ha-meliaz-act-menu .ha-act-resource{display:grid;grid-template-rows:auto auto;align-content:center;justify-items:center;box-sizing:border-box;width:42px;min-height:35px;padding:2px 3px;border:1px solid #93613d;border-radius:3px;background:#e2c49b;color:#39291e;font-size:8px;font-weight:700;line-height:1.05;text-align:center;white-space:nowrap}
#ha-meliaz-act-menu .ha-act-resource-value{font-size:15px;line-height:1}
/* LAB.5.5: reuse negative space within the original 330px window. */
#ha-meliaz-act-menu{width:min(330px,94vw)!important;box-sizing:border-box!important}
#ha-meliaz-act-menu .ha-act-layout{position:relative!important;display:block!important;width:100%;max-width:302px;aspect-ratio:302/250;margin:0 auto 12px}
#ha-meliaz-act-menu .ha-act-layout .ha-act-disk{position:absolute!important;left:50%;top:0;transform:translateX(-50%);width:82.7814569536%!important;margin:0!important}
#ha-meliaz-act-menu button.ha-act-side{display:flex!important;align-items:center!important;justify-content:center!important;position:absolute!important;width:15.8940397351%!important;height:auto!important;aspect-ratio:1!important;min-width:0!important;min-height:0!important;max-height:none!important;max-width:none!important;padding:3px!important;margin:0!important;box-sizing:border-box!important;border:0!important;border-radius:0!important;background:#ebd4b0;overflow:hidden;line-height:1!important}
#ha-meliaz-act-menu .ha-act-side img{display:block;object-fit:contain;width:100%!important;height:100%!important;border:0!important;pointer-events:none}
#ha-meliaz-act-menu .ha-act-side [hidden]{display:none!important}
#ha-meliaz-act-menu button.ha-act-side:has(img:not([hidden])) .ha-act-icon-fallback{display:none!important}
#ha-meliaz-act-menu button.ha-act-side img:not([hidden]){display:block!important}
#ha-meliaz-act-menu .ha-act-icon-fallback{font-size:11px;pointer-events:none;text-align:center}
#ha-meliaz-act-menu .ha-act-side:focus-visible{outline:2px solid #39291e;outline-offset:2px}
#ha-meliaz-act-menu button.ha-act-pass{justify-self:center;background:transparent;border:0;font-size:11px;font-weight:400;opacity:.7;width:auto!important;min-height:20px;min-width:0;padding:2px 6px;box-shadow:none}
#ha-meliaz-act-menu .ha-act-attack{left:0;top:0;z-index:1}
#ha-meliaz-act-menu .ha-act-grace{right:0;top:0;z-index:1}
#ha-meliaz-act-menu .ha-act-bottom-left{left:0;bottom:0;z-index:1}
#ha-meliaz-act-menu .ha-act-bottom-right{right:0;bottom:0;z-index:1}
#ha-meliaz-act-menu .ha-act-side.is-prepared{outline:2px solid #97732c;box-shadow:0 0 0 2px #e6c783}
#ha-meliaz-act-menu .ha-act-side:disabled:not(.is-prepared){opacity:.55}
#ha-meliaz-act-menu .ha-act-side.is-na{background:transparent!important;opacity:.45!important;font-weight:400!important;cursor:default!important;filter:none!important}
#ha-meliaz-act-menu .ha-act-side.is-na:hover{filter:none!important}
@media(max-width:340px){#ha-meliaz-act-menu .ha-act-label{font-size:11px;gap:3px}#ha-meliaz-act-menu .ha-act-label b{font-size:19px}#ha-meliaz-act-menu .ha-act-icon-fallback{font-size:9px}}
`;

      if(!document.getElementById(style.id))document.head.append(style);
      scheduleRender();void reconcile(game.combat).catch(console.error);
      window.addEventListener('resize',scheduleRender);
      // Sidebar can collapse without re-rendering the combat application.
      const sidebar=document.querySelector('#sidebar');
      if(sidebar){
        if(typeof ResizeObserver!=='undefined')new ResizeObserver(scheduleRender).observe(sidebar);
        if(typeof MutationObserver!=='undefined')new MutationObserver(scheduleRender).observe(sidebar,{attributes:true,attributeFilter:['class','style','hidden']});
        sidebar.addEventListener('transitionend',scheduleRender);
      }
    });
    Hooks.on('createCombat',guarded(async c=>{await reconcile(c);scheduleRender();}));
    Hooks.on('updateCombat',guarded(async c=>{await reconcile(c);scheduleRender();}));
    Hooks.on('combatStart',guarded(c=>{const combat=c?.documentName==='Combat'?c:game.combat;if(authority())return reconcile(combat);scheduleRender();}));
    Hooks.on('combatRound',scheduleRender);
    Hooks.on('combatTurn',scheduleRender);
    Hooks.on('createChatMessage',scheduleRender);
    Hooks.on('deleteChatMessage',scheduleRender);
    for(const event of ['createCombatant','updateCombatant','deleteCombatant'])Hooks.on(event,guarded(b=>reconcile(b.parent)));
    Hooks.on('canvasReady',guarded(()=>reconcile(game.combat)));
    Hooks.on('updateActor',guarded(a=>{const c=game.combat;if(c?.started&&(rows(c).some(r=>r.uuid===a.uuid)||number(a.system?.props?.peso)))return reconcile(c)}));
    Hooks.on('updateToken',guarded(t=>{const c=game.combat;if(c?.started&&(rows(c).some(r=>r.uuid===t.actor?.uuid)||number(t.actor?.system?.props?.peso)))return reconcile(c)}));
    Hooks.on('deleteCombat',guarded(async c=>{
      if(!authority())return;const s=stateOf(c);if(!s)return;
      // If Foundry deletes the Combat document, the flag can no longer be written.
      for(const uuid of (s.ended?s.cleanupPending:s.participants))try{await cleanOne(uuid,c)}catch(e){console.error('MELIAZ: revisar Manifestación al cerrar',uuid,e);ui.notifications.warn('Revisa una Manifestación pendiente tras cerrar el combate.')}
    }));
    Hooks.on('updateChatMessage',guarded(m=>{const x=readFlag(m, moduleId, 'action');if(x?.state==='resolved'&&x.roundMarker?.combatUuid&&authority())return fromUuid(x.roundMarker.combatUuid).then(c=>reconcile(c))}));
    Hooks.on('createItem',scheduleRender);
    Hooks.on('updateItem',scheduleRender);
    Hooks.on('deleteItem',scheduleRender);
    Hooks.on('renderCombatTracker',scheduleRender);
    Hooks.on('renderCombatTrackerV2',scheduleRender);
    Hooks.on('changeSidebarTab',scheduleRender);
    Hooks.on('collapseSidebar',scheduleRender);
    Hooks.on('expandSidebar',scheduleRender);
    Hooks.on('renderChatMessageHTML',(m,html)=>{
      const g=readFlag(m, moduleId, 'gracia');const x=g?.roundMarker;
      const root=html?.querySelector?html:html?.[0];if(!x||!root?.querySelector||root.querySelector('[data-ha-round-grace]'))return;
      const c=game.combat,s=stateOf(c);if(c?.uuid!==x.combatUuid||!isCurrent(s,x))return;
      const r=rows(c).find(r=>r.uuid===g.actorUuid);
      if(!permitted(r,game.user.id)||s.used.includes(g.actorUuid)||outstanding(s,g.actorUuid))return;
      // Activation alone may be followed by an opposition roll. Confirm only when it is the complete action.
      const b=button('Registrar Gracia resuelta',async()=>{const result=await call({...x,kind:'grace',actorUuid:g.actorUuid,userId:game.user.id,messageId:m.id});if(result.ok){b.remove()}else ui.notifications.warn(result.message)});
      b.dataset.haRoundGrace='1';b.title='Sólo si no queda un Intercambio o Capacidad por resolver.';root.append(b);
    });
  }
  function register(s){s.register(RPC,requestGM);}
  return {install,register,context,locked,canPrepare,reserve,helper,dropHelper,release,finished,reconcile,manual,rows,requestGM,enrollmentCandidates,refresh:scheduleRender,show:()=>{collapsed=false;scheduleRender();}};
}
