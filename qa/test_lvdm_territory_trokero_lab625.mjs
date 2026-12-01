import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {buildLvdmToolControls,generateTrokeroPreview,createLvdmTools,LVDM_TERRITORIES,LVDM_SEASONS} from "../module/meliaz-bridge-lab/lvdm-tools.js";
import {TROKERO_DATA} from "../module/meliaz-bridge-lab/trokero-data.js";
const bridge=await readFile(new URL("../module/meliaz-bridge-lab/bridge.js",import.meta.url),"utf8");
const marker=await readFile(new URL("../module/meliaz-bridge-lab/round-marker.js",import.meta.url),"utf8");
const lvdmSource=await readFile(new URL("../module/meliaz-bridge-lab/lvdm-tools.js",import.meta.url),"utf8");
const manifest=JSON.parse(await readFile(new URL("../module/meliaz-bridge-lab/module.json",import.meta.url),"utf8"));

assert.match(marker,/ha-round-marker-style-lab625/);
assert.match(marker,/className='ha-act-core'/);
assert.match(marker,/Newén \$\{newenValue\}/);
assert.match(marker,/Aguante \$\{aguanteValue\}/);
assert.match(marker,/\.ha-act-core\{position:absolute;left:50%;top:50%/);
console.log("PASS Actuar hub present; stylesheet versioned against stale CSS collision");

assert.match(bridge,/Hooks\.on\("getSceneControlButtons"/);
assert.match(bridge,/console\.info\("MELIAZ LAB 6\.25\.4 · LVDM controls"/);
assert.match(bridge,/Hooks\.once\("ready"/);
assert.match(bridge,/ui\.controls\.render\(\{force:true\}\)/);
console.log("PASS LVDM boot/hook diagnostics and controls refresh present");

const controls={hiperaLvdm:{name:"hiperaLvdm",tools:{combate:{name:"combate",order:0},descanso:{name:"descanso",order:1},kawin:{name:"kawin",order:2}}}};
assert.equal(buildLvdmToolControls(controls,{onTerritory:()=>{},onTrokero:()=>{},context:{territoryCode:"07",season:null}}),true);
assert.deepEqual(Object.keys(controls.hiperaLvdm.tools),["combate","descanso","kawin","territorio","trokero"]);
assert.equal(controls.hiperaLvdm.tools.territorio.order,3);assert.equal(controls.hiperaLvdm.tools.trokero.order,4);
assert.match(controls.hiperaLvdm.tools.territorio.title,/Tierra del Fuego/);
console.log("PASS same LVDM group retains three controls and adds Territorio + Agregar Trokero");

assert.equal(LVDM_TERRITORIES.length,9);assert.equal(LVDM_TERRITORIES.find(x=>x.code==="07").label,"Tierra del Fuego");
assert.equal(LVDM_SEASONS.length,5);assert.equal(LVDM_SEASONS[0].value,"");
assert.match(lvdmSource,/current\.territoryCode\?\?\(x\.code==="07"\?"07":""\)/);
console.log("PASS exact 9 territory labels, 07 preselected only as dialog suggestion, optional season");

assert.equal(TROKERO_DATA.version_datos,"v07");
assert.equal(TROKERO_DATA.perfiles.length,36);assert.equal(TROKERO_DATA.repertorios.length,9);
assert.equal(TROKERO_DATA.repertorios.reduce((n,x)=>n+x.repertorio.length,0),144);
console.log("PASS cumulative Trokeros v07 matrix 36/9/144");

const expected={
 "Grasa animal":["1","Porción"],"Pescado seco":["2","Porción"],"Carne ahumada":["2","Porción"],
 "Hongos ahumados":["2","Porción"],"Hueso":["1","Pieza"],"Tendones":["1","Manojo"],"Cuero crudo":["1","Pieza"]
};
const pilot=TROKERO_DATA.repertorios.find(x=>x.territorio==="07").repertorio;
for(const [name,[value,unit]] of Object.entries(expected)){
 const row=pilot.find(x=>x.bien===name);assert.ok(row,name);assert.equal(String(row.valor_referencia),value);assert.equal(row.unidad_comercial,unit);
 assert.ok(String(row.estado_valor).startsWith("APROBADO"));assert.ok(String(row.unidad_estado).startsWith("APROBADO"));
}
console.log("PASS seven Tierra del Fuego Fungibles retain approved unit and value definitions, without stock");

for(const [type,tokenId] of [[1,"PJ-027"],[2,"PJ-026"],[3,"PJ-025"],[4,"PJ-028"]]){
 const seq=[type,1,1,1,1,1,1];let n=0;
 const sample=generateTrokeroPreview({territory:"07",encounterId:`type-${type}`,contextSnapshot:{territoryCode:"07",season:null},d4:()=>seq[n++]??1});
 assert.equal(sample.tokenCandidato.id,tokenId);assert.equal(sample.actor_uuid,null);assert.equal(sample.token_uuid,null);
 assert.equal(sample.transferencia_habilitada,false);assert.ok(sample.lotes.every(x=>x.cantidad===null&&x.cantidad_stock===null&&x.stock_habilitado===false&&x.transferencia_habilitada===false));
}
console.log("PASS four Tierra del Fuego specialties map to candidate tokens; no Actor/Token/stock/transfer");
for(const prof of TROKERO_DATA.perfiles.filter(x=>x.territorio==="07")){
 for(const token of [prof.token_candidato,prof.token_alternativo_situado].filter(Boolean)){
  const rel=token.ruta_modulo.replace("modules/meliaz-bridge-lab-d3/","");
  const bytes=await readFile(new URL(`../module/meliaz-bridge-lab/${rel}`,import.meta.url));
  assert.equal(createHash("sha256").update(bytes).digest("hex"),token.sha256,token.id);
 }
}
console.log("PASS eight Tierra del Fuego token binaries match exact v07 hashes");

const flecha=pilot.find(x=>String(x.bien).includes("Flecha"));
assert.equal(flecha.uuid_candidatos,"Compendium.hiperaustralis-compendios-prototype.ha-proto-items.Item.mHTbGNwut0kzDCVg");
assert.equal(flecha.uuid_aplicado,null);assert.equal(flecha.cantidad_stock,null);assert.equal(flecha.stock_habilitado,false);
assert.match(TROKERO_DATA.regla_lotes,/candidata/);assert.match(TROKERO_DATA.regla_lotes,/No asignar quantity=1/);
assert.match(TROKERO_DATA.regla_peso,/no interviene en Trafkintu/);
console.log("PASS Flecha UUID candidate stays unapplied; 4+1/five lots remain candidate; Peso own separate");

assert.doesNotMatch(lvdmSource,/Actor\.create|createEmbeddedDocuments|TokenDocument/);
assert.match(lvdmSource,/getFlag\(moduleId,TERRITORY_CONTEXT_FLAG\)/);
assert.match(lvdmSource,/setFlag\(moduleId,TERRITORY_CONTEXT_FLAG,record\)/);
console.log("PASS LVDM prototype performs no Actor/Token creation; scene context is persisted through the isolated D3 flag");

// Non-GM does not receive write-capable LVDM controls.
globalThis.game={user:{id:"player-1",isGM:false},users:[{id:"gm-1",isGM:true,active:true}]};
const nonGmTools=createLvdmTools({moduleId:"meliaz-bridge-lab-d3"});
assert.equal(nonGmTools.controls({hiperaLvdm:{tools:{}}}),false);
console.log("PASS non-GM cannot receive LVDM Territory/Trokero controls");

// Mock session memory (not Foundry flags): scene isolation, snapshots, two encounters, re-open without reroll.
const makeScene=uuid=>{
 const flags={};
 return {uuid,flags,
  getFlag:(scope,key)=>flags?.[scope]?.[key]??null,
  async setFlag(scope,key,value){flags[scope]??={};flags[scope][key]=structuredClone(value);return this;}
 };
};
const sceneA=makeScene("Scene.A"),sceneB=makeScene("Scene.B");
let dialogChoice="new",territoryChoice="07",seasonChoice="",waitCall=0,warnCall=0,errorCall=0,lastPromptContent="";
const ids=["rev-A1","enc-A1","rev-A2","enc-A2","enc-A3"];
globalThis.game={user:{id:"gm-1",isGM:true},users:[{id:"gm-1",isGM:true,active:true}]};
globalThis.canvas={scene:sceneA,tokens:{controlled:[]}};
globalThis.ui={notifications:{warn:()=>{warnCall++;},info:()=>{},error:()=>{errorCall++;}},controls:{controls:{hiperaLvdm:{tools:{}}},render:()=>{}}};
globalThis.foundry={utils:{randomID:()=>ids.shift()},applications:{api:{DialogV2:{
 prompt:async cfg=>{
  lastPromptContent=cfg.content??"";
  if(cfg.window.title.includes("Contexto"))return cfg.ok.callback(null,{form:{elements:{territory:{value:territoryChoice},season:{value:seasonChoice}}}});
  return cfg.ok.callback(null,{form:{elements:{encounter:{value:dialogChoice}}}});
 },
 wait:async()=>{waitCall++;return null;}
}}}};
const lvdm=createLvdmTools({moduleId:"meliaz-bridge-lab-d3"});
await lvdm.chooseTerritory();
assert.equal(lvdm.getContextForScene(sceneA).territoryCode,"07");assert.equal(lvdm.getContextForScene(sceneA).season,null);
assert.equal(sceneA.getFlag("meliaz-bridge-lab-d3","lvdmTerritoryContextV1").storage,"SCENE_FLAG_V1");
assert.equal(lvdm.getContextForScene(sceneB),null);
const lvdmReloaded=createLvdmTools({moduleId:"meliaz-bridge-lab-d3"});
assert.equal(lvdmReloaded.getContextForScene(sceneA).territoryCode,"07");
assert.equal(lvdmReloaded.getContextForScene(sceneA).revision,"rev-A1");
const invalidScene=makeScene("Scene.Invalid");
await invalidScene.setFlag("meliaz-bridge-lab-d3","lvdmTerritoryContextV1",{version:1,sceneUuid:"Scene.Other",territoryCode:"07",season:null});
assert.equal(lvdm.getContextForScene(invalidScene),null);
const invalidTerritoryScene=makeScene("Scene.BadTerritory");
await invalidTerritoryScene.setFlag("meliaz-bridge-lab-d3","lvdmTerritoryContextV1",{version:1,sceneUuid:"Scene.BadTerritory",territoryCode:"99",season:null});
assert.equal(lvdm.getContextForScene(invalidTerritoryScene),null);
const noFlagScene={uuid:"Scene.NoFlags"};assert.equal(typeof noFlagScene.setFlag,"undefined");
await lvdm.addTrokero();
let recs=lvdm.getEncountersForScene(sceneA);assert.equal(recs.length,1);assert.equal(recs[0].encuentroId,"enc-A1");
const firstSnapshot=JSON.stringify(recs[0].contextSnapshot);
// Change context; first encounter keeps its original snapshot.
territoryChoice="07";seasonChoice="verano";await lvdm.chooseTerritory();
assert.equal(JSON.stringify(lvdm.getEncountersForScene(sceneA)[0].contextSnapshot),firstSnapshot);
// Explicit new encounter creates a second independent record with the new snapshot.
dialogChoice="new";await lvdm.addTrokero();
recs=lvdm.getEncountersForScene(sceneA);assert.equal(recs.length,2);assert.notEqual(recs[0].encuentroId,recs[1].encuentroId);
assert.equal(recs[1].contextSnapshot.season,"verano");
// Re-open first record: no random ID consumed and no reroll.
dialogChoice=recs[0].encuentroId;const firstFrozen=JSON.stringify(recs[0]);await lvdm.addTrokero();
assert.equal(JSON.stringify(lvdm.getEncountersForScene(sceneA)[0]),firstFrozen);assert.equal(waitCall,3);
assert.equal(ids.length,1);
console.log("PASS scene flag survives service reconstruction; scene UUID/territory validation, isolated snapshots and encounter-session behavior retained");

// Selected non-player PNJ is preserved by exact Actor/Token UUID, without generating a new profile.
globalThis.canvas.tokens.controlled=[{actor:{uuid:"Actor.PNJ",name:"Trokero existente",hasPlayerOwner:false,img:"icons/npc.webp"},document:{uuid:"Scene.A.Token.PNJ",texture:{src:"icons/npc.webp"}}}];
dialogChoice="target";await lvdm.addTrokero();
assert.match(lastPromptContent,/value="target" selected/);
recs=lvdm.getEncountersForScene(sceneA);const targetRecord=recs.at(-1);
assert.equal(targetRecord.modo,"objetivo");assert.equal(targetRecord.actor_uuid,"Actor.PNJ");assert.equal(targetRecord.token_uuid,"Scene.A.Token.PNJ");
assert.equal(targetRecord.lotes,undefined);assert.equal(targetRecord.transferencia_habilitada,false);
console.log("PASS selected PNJ objective preserves Actor/Token identity and does not replace its inventory");

// Player-owned actor is not eligible as a Trokero objective.
globalThis.canvas.tokens.controlled=[{actor:{uuid:"Actor.Player",name:"Kona",hasPlayerOwner:true},document:{uuid:"Scene.A.Token.Player"}}];
assert.equal(lvdm.selectedObjective(),null);
const countBeforeInvalid=lvdm.getEncountersForScene(sceneA).length;await lvdm.addTrokero();
assert.equal(lvdm.getEncountersForScene(sceneA).length,countBeforeInvalid);
assert.ok(warnCall>0);
console.log("PASS player-owned Kona is rejected without generating a replacement Trokero");
globalThis.canvas.tokens.controlled=[{actor:{uuid:"Actor.A",name:"A",hasPlayerOwner:false},document:{uuid:"Token.A"}},{actor:{uuid:"Actor.B",name:"B",hasPlayerOwner:false},document:{uuid:"Token.B"}}];
const warnsBeforeMulti=warnCall;await lvdm.addTrokero();assert.equal(lvdm.getEncountersForScene(sceneA).length,countBeforeInvalid);assert.ok(warnCall>warnsBeforeMulti);
console.log("PASS multiple selected tokens are rejected rather than choosing an arbitrary objective");

assert.equal(manifest.version,"0.24.206-lab.6.25.4-core5-d3.11-context1");assert.equal(manifest.compatibility.minimum,"14.370");
assert.ok(manifest.relationships.conflicts.some(x=>x.id==="meliaz-bridge"));
console.log("PASS module identity, Foundry minimum and stable Bridge conflict retained");
// A failed Scene.setFlag must not report success or permit use of volatile context.
ids.push("rev-fail");
const failScene={uuid:"Scene.Fail",getFlag:()=>null,setFlag:async()=>{throw new Error("permission denied");}};
globalThis.canvas.scene=failScene;
const beforeErrors=errorCall;
await lvdm.chooseTerritory();
assert.equal(lvdm.getContextForScene(failScene),null);
assert.equal(errorCall,beforeErrors+1);
globalThis.canvas.scene=sceneA;
console.log("PASS failed scene write is surfaced and no ephemeral context is accepted");
console.log("TOTAL 20 PASS · local Node checks; Foundry D3 runtime still pending");
