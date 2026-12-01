import {generar} from "./trokero-generator.js";
import {TROKERO_DATA} from "./trokero-data.js";

export const LVDM_TERRITORIES = Object.freeze([
  {code:"01",label:"Atacama / Lickanantay"},
  {code:"02",label:"Pikunmapu"},
  {code:"03",label:"Ngulumapu"},
  {code:"04",label:"Pewenmapu"},
  {code:"05",label:"Willimapu"},
  {code:"06",label:"Patagonia austral"},
  {code:"07",label:"Tierra del Fuego"},
  {code:"08",label:"Canales australes"},
  {code:"09",label:"Umbral Polar"}
]);
export const LVDM_SEASONS = Object.freeze([
  {value:"",label:"Sin especificar"},
  {value:"primavera",label:"Primavera"},
  {value:"verano",label:"Verano"},
  {value:"otono",label:"Otoño"},
  {value:"invierno",label:"Invierno"}
]);
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const territoryLabel=code=>LVDM_TERRITORIES.find(x=>x.code===String(code))?.label??"Sin configurar";
const seasonLabel=value=>LVDM_SEASONS.find(x=>x.value===String(value??""))?.label??"Sin especificar";
const activeGM=()=>Array.from(game.users??[]).filter(u=>u.active&&u.isGM).sort((a,b)=>String(a.id).localeCompare(String(b.id)))[0];
const isAuthority=()=>Boolean(game.user?.isGM&&activeGM()?.id===game.user.id);
const TERRITORY_CONTEXT_FLAG="lvdmTerritoryContextV1";
const isValidTerritoryContext=(record,sceneUuid)=>Boolean(record&&record.version===1&&record.sceneUuid===sceneUuid&&
  LVDM_TERRITORIES.some(x=>x.code===String(record.territoryCode))&&
  (record.season==null||LVDM_SEASONS.some(x=>x.value===String(record.season))));

export function buildLvdmToolControls(controls,{onTerritory,onTrokero,context=null}={}){
  const group=controls?.hiperaLvdm;if(!group?.tools)return false;
  const current=context?.territoryCode?territoryLabel(context.territoryCode):"Sin configurar";
  const season=context?.season?seasonLabel(context.season):"Sin especificar";
  group.tools.territorio={name:"territorio",title:`Territorio · ${current} · ${season}`,icon:"fa-solid fa-map-location-dot",order:3,button:true,visible:true,onChange:()=>void onTerritory?.()};
  group.tools.trokero={name:"trokero",title:context?.territoryCode?`Agregar Trokero · ${current}`:"Agregar Trokero · Configura Territorio",icon:"fa-solid fa-store",order:4,button:true,visible:true,onChange:()=>void onTrokero?.()};
  return true;
}

export function generateTrokeroPreview({territory=null,encounterId,contextSnapshot,objetivo=null,d4=()=>Math.floor(Math.random()*4)+1,data=TROKERO_DATA}){
  if(objetivo){
    const result=generar({territorio:territory,encuentroId:encounterId,objetivo,autorizado:true,repertorios:data,cache:new Map(),d4});
    return {...result,encuentroId:encounterId,contextSnapshot:structuredClone(contextSnapshot??{}),perfilTerritorial:objetivo.name,
      perfilLocal:"Objetivo existente",actor_uuid:objetivo.actorUuid,token_uuid:objetivo.tokenUuid,
      estado:"OBJETIVO_EXISTENTE_IDENTIDAD_CONSERVADA",stockEstado:"NO_COPIAR_INVENTARIO",transferencia_habilitada:false};
  }
  if(!/^\d{2}$/.test(String(territory)))throw new Error("Código territorial inválido");
  const result=generar({territorio:String(territory),encuentroId:encounterId,autorizado:true,repertorios:data,cache:new Map(),d4});
  const profile=data.perfiles.find(x=>x.territorio===String(territory)&&x.especialidad===result.especialidad);
  if(!profile)throw new Error("No hay perfil Trokero para la especialidad seleccionada");
  return {...result,perfilLocal:profile.perfil_local,perfilTerritorial:profile.perfil_territorial,
    tokenCandidato:profile.token_candidato,tokenAlternativoSituado:profile.token_alternativo_situado??null,
    contextSnapshot:structuredClone(contextSnapshot??{}),estado:"CANDIDATO_NO_INSTALAR",actor_uuid:null,token_uuid:null,
    stockEstado:"PENDIENTE_COTEJO",cantidadTotal:null,transferencia_habilitada:false,
    reglaLotesCandidata:data.regla_lotes,reglaPeso:data.regla_peso};
}

export function createLvdmTools({moduleId}){
  let busy=false;
  const encountersByScene=new Map();
  const scene=()=>globalThis.canvas?.scene??null;
  // Scene flags are the persistent source of truth. Encounter records remain
  // session-only in this isolated patch; they are deliberately not migrated here.
  const readContext=s=>{
    if(!s?.uuid||typeof s.getFlag!=="function")return null;
    const record=s.getFlag(moduleId,TERRITORY_CONTEXT_FLAG)??null;
    return isValidTerritoryContext(record,s.uuid)?record:null;
  };
  const readEncounters=s=>s?.uuid?encountersByScene.get(s.uuid)??[]:[];
  const context=()=>readContext(scene());
  const authorized=()=>game.user?.isGM&&isAuthority();
  const refresh=()=>{
    const ctx=context(),tools=ui.controls?.controls?.hiperaLvdm?.tools;
    if(tools?.territorio)tools.territorio.title=`Territorio · ${ctx?.territoryCode?territoryLabel(ctx.territoryCode):"Sin configurar"} · ${ctx?.season?seasonLabel(ctx.season):"Sin especificar"}`;
    if(tools?.trokero)tools.trokero.title=ctx?.territoryCode?`Agregar Trokero · ${territoryLabel(ctx.territoryCode)}`:"Agregar Trokero · Configura Territorio";
    if(ui.controls?.render)ui.controls.render({force:true});
  };
  async function chooseTerritory(){
    if(!authorized()){ui.notifications.warn("Sólo la LVDM autorizada puede cambiar el contexto territorial.");return;}
    const s=scene();if(!s){ui.notifications.warn("No hay una escena activa.");return;}
    const current=readContext(s)??{};
    const territories=LVDM_TERRITORIES.map(x=>`<option value="${x.code}" ${String(current.territoryCode??(x.code==="07"?"07":""))===x.code?"selected":""}>${x.code} · ${escapeHtml(x.label)}</option>`).join("");
    const seasons=LVDM_SEASONS.map(x=>`<option value="${x.value}" ${String(current.season??"")===x.value?"selected":""}>${x.label}</option>`).join("");
    let choice;
    try{choice=await foundry.applications.api.DialogV2.prompt({window:{title:"LVDM · Contexto territorial"},
      content:`<div style="display:grid;gap:.7rem"><label><strong>Territorio</strong><select name="territory" required><option value="">Seleccionar territorio…</option>${territories}</select></label><label><strong>Temporada</strong><select name="season">${seasons}</select></label><p>La temporada es opcional. No se deduce de la fecha real ni activa filtros automáticos.</p><p><em>El contexto se guarda en esta escena y permanece al cambiar de escena o recargar el módulo.</em></p></div>`,
      ok:{label:"Guardar contexto",callback:(_event,button)=>({territoryCode:String(button.form.elements.territory.value),season:String(button.form.elements.season.value)||null})},rejectClose:false,modal:true});}
    catch(err){console.warn("MELIAZ LVDM: selección territorial cancelada",err);return;}
    if(!choice?.territoryCode){ui.notifications.warn("Selecciona un territorio.");return;}
    const record={version:1,sceneUuid:s.uuid,territoryCode:choice.territoryCode,season:choice.season,revision:foundry.utils.randomID(),updatedBy:game.user.id,storage:"SCENE_FLAG_V1"};
    try{
      if(typeof s.setFlag!=="function")throw new Error("La escena no expone setFlag.");
      await s.setFlag(moduleId,TERRITORY_CONTEXT_FLAG,record);
      const saved=readContext(s);
      if(!saved||saved.revision!==record.revision)throw new Error("La escena no confirmó el contexto territorial guardado.");
    }catch(err){
      console.error("MELIAZ LVDM: no se pudo persistir el contexto territorial en la escena",err);
      ui.notifications.error("No se pudo guardar el contexto territorial. No se ha iniciado ningún encuentro.");
      return;
    }
    ui.notifications.info(`Contexto guardado en la escena: ${territoryLabel(record.territoryCode)} · ${seasonLabel(record.season)}.`);
    refresh();
  }
  function selectedObjective(){
    const selected=Array.from(globalThis.canvas?.tokens?.controlled??[]);
    if(selected.length!==1)return null;
    const token=selected[0],actor=token?.actor??token?.document?.actor;
    if(!actor?.uuid)return null;
    const playerOwned=actor.hasPlayerOwner===true||Array.from(game.users??[]).some(u=>!u.isGM&&actor.testUserPermission?.(u,"OWNER"));
    if(playerOwned)return null;
    const tokenUuid=token.document?.uuid??token.document?.object?.uuid??null;
    if(!tokenUuid)return null;
    return {actorUuid:actor.uuid,tokenUuid,name:String(actor.name??"PNJ seleccionado"),img:token.document?.texture?.src??actor.img??null};
  }
  function statusValue(state){
    const s=String(state??"");
    if(s.startsWith("APROBADO"))return "aprobado";
    if(s==="CANDIDATO")return "candidato";
    if(s==="REGLA_CONJUNTO_IDENTIDAD_PENDIENTE")return "regla de conjunto / identidad pendiente";
    return s||"pendiente";
  }
  function statusUnit(state){
    const s=String(state??"");
    if(s.startsWith("APROBADO"))return "aprobada";
    if(s==="L14_EXPLICITA")return "explícita L14";
    if(s.startsWith("INFERIDA"))return "inferida, pendiente de cotejo";
    return s||"pendiente";
  }
  function renderEncounter(record){
    if(record.modo==="objetivo")return `<h3>PNJ existente · ${escapeHtml(record.perfilTerritorial)}</h3><p><strong>Actor:</strong> ${escapeHtml(record.actor_uuid)}</p><p><strong>Token:</strong> ${escapeHtml(record.token_uuid)}</p><p>Se conserva la identidad seleccionada y su inventario real en el Actor original. No se clona, reemplaza ni genera un repertorio alternativo.</p><p><em>Este registro es un prototipo de sesión; no modifica el Actor ni el Token.</em></p>`;
    const token=record.tokenCandidato;
    const image=token?.ruta_modulo?`<img src="${escapeHtml(token.ruta_modulo)}" alt="" style="width:104px;height:104px;object-fit:contain;float:left;margin:0 12px 8px 0;border:1px solid #9b7b58;background:#eee4d3">`:"";
    const rows=record.lotes.map(l=>{
      const value=l.valor_referencia==null||l.valor_referencia===""?"Sin Valor":`${escapeHtml(l.valor_referencia)} · ${statusValue(l.estado_valor)}`;
      const unit=`${escapeHtml(l.unidad_comercial??"Pendiente")} · ${statusUnit(l.unidad_estado)}`;
      const note=String(l.bien).includes("Flecha")?" · UUID legado ARM-17 excluido; identidad comercial pendiente de aplicación":"";
      return `<li><strong>${escapeHtml(l.categoria)}:</strong> ${escapeHtml(l.bien)} — Valor ${value}; unidad ${unit}; cantidad desconocida${note}</li>`;
    }).join("");
    const ctx=record.contextSnapshot??{},contextText=`${territoryLabel(ctx.territoryCode)} · ${seasonLabel(ctx.season)}`;
    const alt=record.tokenAlternativoSituado?` · Alternativa situada: ${escapeHtml(record.tokenAlternativoSituado.id)} (${escapeHtml(record.tokenAlternativoSituado.culture)})`:"";
    return `${image}<div style="min-height:112px"><h3>${escapeHtml(record.perfilTerritorial)}</h3><p><strong>Especialidad:</strong> ${escapeHtml(record.especialidad)} · <strong>Peso propio candidato:</strong> ${record.pesoTrokero}</p><p><strong>Contexto:</strong> ${escapeHtml(contextText)}</p><p><strong>Perfil:</strong> ${escapeHtml(record.perfilLocal)} · <strong>Token candidato:</strong> ${escapeHtml(token?.id??"sin token")}${alt}</p></div><hr><h4>Repertorio seleccionado · v07</h4><ul>${rows}</ul><p><strong>Parámetros candidatos:</strong> plantilla 4+1 / cinco lotes y distribución 50/50 del Peso propio; no ratificados como regla CORE. El Peso propio no se suma al diferencial de Valor de Trafkintu.</p><p><strong>Estado:</strong> registro de encuentro candidato en memoria de sesión. Cantidades y stock desconocidos; no hay transferencias habilitadas.</p><p><strong>Colocación:</strong> no se crea Actor ni Token. Falta validar la plantilla/contrato Actor-Token y aprobar los tokens candidatos; ubicación queda a elección de LVDM cuando corresponda.</p><p><em>La temporada queda registrada como contexto, pero v07 no filtra automáticamente el repertorio por estación. Este registro no persiste tras recargar el módulo.</em></p>`;
  }
  async function showEncounter(record){await foundry.applications.api.DialogV2.wait({window:{title:`Trokero · ${record.perfilTerritorial}`},content:renderEncounter(record),buttons:[{action:"close",label:"Cerrar",callback:()=>null}],rejectClose:false,modal:true});}
  async function addTrokero(){
    if(!authorized()){ui.notifications.warn("Sólo la LVDM autorizada puede agregar Trokeros.");return;}
    if(busy)return;
    const s=scene();if(!s){ui.notifications.warn("No hay una escena activa.");return;}
    const ctx=readContext(s),selectedTokens=Array.from(globalThis.canvas?.tokens?.controlled??[]);
    if(selectedTokens.length>1){ui.notifications.warn("Selecciona un único PNJ objetivo o deselecciona los tokens antes de agregar un Trokero.");return;}
    const selectedActor=selectedTokens[0]?.actor??selectedTokens[0]?.document?.actor;
    const selectedPlayerOwned=Boolean(selectedActor&&(selectedActor.hasPlayerOwner===true||Array.from(game.users??[]).some(u=>!u.isGM&&selectedActor.testUserPermission?.(u,"OWNER"))));
    if(selectedPlayerOwned){ui.notifications.warn("El token seleccionado pertenece a un jugador; no se usará como Trokero ni se generará otro en su lugar.");return;}
    if(selectedTokens.length===1&&!selectedActor){ui.notifications.warn("El token seleccionado no tiene un Actor válido; no se sustituirá automáticamente.");return;}
    const target=selectedObjective();
    if(!ctx?.territoryCode&&!target){ui.notifications.warn("Configura el Territorio de esta escena o selecciona un PNJ objetivo válido.");return;}
    busy=true;
    try{
      const records=readEncounters(s);let options=[];
      if(ctx?.territoryCode)options.push({value:"new",label:`Nuevo Trokero · ${territoryLabel(ctx.territoryCode)}`});
      if(target)options.push({value:"target",label:`Usar PNJ seleccionado · ${target.name}`});
      for(const r of records)options.push({value:r.encuentroId,label:`Reabrir · ${r.perfilTerritorial} · ${String(r.encuentroId).slice(0,6)}`});
      let selected=options[0]?.value??null;
      if(options.length>1){
        const preferred=target?"target":"new";
        const html=options.map(x=>`<option value="${escapeHtml(x.value)}" ${x.value===preferred?"selected":""}>${escapeHtml(x.label)}</option>`).join("");
        selected=await foundry.applications.api.DialogV2.prompt({window:{title:"LVDM · Agregar Trokero"},content:`<label>Encuentro<select name="encounter">${html}</select></label><p>Reabrir conserva el mismo objetivo, repertorio y snapshot; no vuelve a tirar.</p>`,ok:{label:"Abrir",callback:(_event,button)=>String(button.form.elements.encounter.value)},rejectClose:false,modal:true});
        if(selected==null)return;
      }
      let record;
      if(selected==="new"){
        const encounterId=foundry.utils.randomID();
        record=generateTrokeroPreview({territory:ctx.territoryCode,encounterId,contextSnapshot:{sceneUuid:s.uuid,territoryCode:ctx.territoryCode,season:ctx.season??null,revision:ctx.revision}});
      }else if(selected==="target"){
        const encounterId=foundry.utils.randomID();
        record=generateTrokeroPreview({territory:ctx?.territoryCode??null,encounterId:encounterId,contextSnapshot:{sceneUuid:s.uuid,territoryCode:ctx?.territoryCode??null,season:ctx?.season??null,revision:ctx?.revision??null},objetivo:target});
      }else{
        record=records.find(r=>r.encuentroId===selected);
        if(!record){ui.notifications.warn("El encuentro ya no está disponible; no se generó otro.");return;}
        await showEncounter(record);return;
      }
      const next=[...records,record];encountersByScene.set(s.uuid,next);
      await showEncounter(record);
    }catch(err){console.error("MELIAZ LVDM: preparación de Trokero fallida",err);ui.notifications.error("No se pudo preparar el Trokero.");}
    finally{busy=false;}
  }
  function controls(controls){if(!game.user?.isGM)return false;return buildLvdmToolControls(controls,{onTerritory:chooseTerritory,onTrokero:addTrokero,context:context()});}
  return {controls,refresh,chooseTerritory,addTrokero,context,getContextForScene:readContext,getEncountersForScene:readEncounters,selectedObjective};
}
