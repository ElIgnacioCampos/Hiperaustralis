import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createKawin} from '../module/meliaz-bridge-lab/kawin.js';

const roundMarker = await readFile(new URL('../module/meliaz-bridge-lab/round-marker.js', import.meta.url), 'utf8');
const bridge = await readFile(new URL('../module/meliaz-bridge-lab/bridge.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../module/meliaz-bridge-lab/module.json', import.meta.url), 'utf8'));

assert.match(roundMarker, /className='ha-act-core'/);
assert.match(roundMarker, /p\.newen/);
assert.match(roundMarker, /p\.aguante/);
assert.match(roundMarker, /\['neque','Ñeque'\]/);
assert.match(roundMarker, /p\[key\]/);
assert.match(roundMarker, /\.ha-act-core\{position:absolute;left:50%;top:50%/);
console.log('PASS Actuar center reads Newén and Aguante from current Actor props');

assert.match(bridge, /Hooks\.on\("getSceneControlButtons"/);
assert.match(bridge, /const registered=ensureHiperaLvdmControls\(controls\)/);
assert.match(bridge, /if \(game\.modules\?\.get\("meliaz-bridge"\)\?\.active \|\|/);
assert.match(bridge, /console\.info\(\"MELIAZ LAB 6\.25\.4 · LVDM controls\"/);
console.log('PASS LVDM hook registration, stable guard and 6.25.4 diagnostics are present');

assert.equal(manifest.version, '0.24.206-lab.6.25.4-core5-d3.11-context1');
assert.ok(manifest.relationships.conflicts.some(x => x.id === 'meliaz-bridge'));
console.log('PASS LAB manifest version and stable-module conflict declaration');

globalThis.game = {
  user: {isGM: true},
  combat: null,
  settings: {get: (_moduleId, key) => key === 'kawinSessionV1' ? {phase:'closed'} : {phase:'closed', participants:[]}}
};
const kawin = createKawin({
  moduleId:'meliaz-bridge-lab',
  busy:()=>false,
  queueActor:async (_actor, task)=>task(),
  escapeHtml:String,
  restPlan:()=>({}),
  roundMarker:{}
});
const gmControls = {tokens:{name:'tokens',tools:{select:{name:'select'}}}};
kawin.controls(gmControls);
assert.ok(gmControls.hiperaLvdm);
assert.equal(gmControls.hiperaLvdm.visible, true);
assert.deepEqual(Object.keys(gmControls.hiperaLvdm.tools), ['combate','descanso','kawin']);
assert.ok(Object.values(gmControls.hiperaLvdm.tools).every(tool=>tool.button && tool.visible));
console.log('PASS GM receives visible LVDM group with Combate, Descanso and Kawín');

globalThis.game.user = {isGM:false};
const playerControls = {tokens:{name:'tokens',tools:{select:{name:'select'}}}};
kawin.controls(playerControls);
assert.equal(playerControls.hiperaLvdm, undefined);
console.log('PASS non-GM does not receive the GM-only LVDM group');

console.log('TOTAL 5 PASS · Node UI/configuration checks; Foundry D3 still pending');
