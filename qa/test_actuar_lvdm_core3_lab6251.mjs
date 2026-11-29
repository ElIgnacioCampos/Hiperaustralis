import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createKawin} from '../kawin.js';

const marker = await readFile(new URL('../round-marker.js', import.meta.url), 'utf8');
const bridge = await readFile(new URL('../bridge.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../module.json', import.meta.url), 'utf8'));
const kawinSource = await readFile(new URL('../kawin.js', import.meta.url), 'utf8');

assert.match(marker, /className='ha-act-core'/);
assert.match(marker, /p\.newen/);
assert.match(marker, /p\.aguante/);
assert.match(marker, /p\.neque/);
assert.match(marker, /ha-round-marker-style-lab625/);
assert.match(marker, /\.ha-act-core\{position:absolute;left:50%;top:50%/);
console.log('PASS Actuar reads current Newén/Aguante and has versioned centered CSS');

assert.match(bridge, /Hooks\.on\("getSceneControlButtons"/);
assert.match(bridge, /MELIAZ LAB 6\.25\.1 CORE3 · LVDM controls/);
assert.match(bridge, /MELIAZ LAB 6\.25\.1 CORE3 · boot/);
assert.match(bridge, /Hooks\.once\("ready"/);
assert.match(bridge, /Hooks\.on\("canvasReady"/);
assert.match(bridge, /ui\.controls\.render\(\{force:true\}\)/);
assert.match(bridge, /if \(game\.modules\?\.get\("meliaz-bridge"\)\?\.active\)/);
assert.doesNotMatch(bridge, /createLvdmTools|lvdmTools\.|lvdm-tools\.js/);
console.log('PASS LVDM hook, boot diagnostics, refresh, and stable Bridge guard; no Territory/Trokero LVDM integration');

assert.match(kawinSource, /controls\.hiperaLvdm=/);
assert.match(kawinSource, /combate:/);
assert.match(kawinSource, /descanso:/);
assert.match(kawinSource, /kawin:/);
assert.doesNotMatch(kawinSource, /territorio:|trokero:/);
console.log('PASS original LVDM three-control source retained without added tools');

assert.equal(manifest.version, '0.24.206-lab.6.25.1-core3');
assert.ok(manifest.relationships.conflicts.some(x => x.id === 'meliaz-bridge'));
assert.deepEqual(manifest.esmodules, ['kona-token-icons.js', 'bridge.js']);
console.log('PASS isolated LAB manifest and stable-module conflict declaration');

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
console.log('PASS GM receives exactly three visible LVDM tools');

globalThis.game.user = {isGM:false};
const playerControls = {tokens:{name:'tokens',tools:{select:{name:'select'}}}};
kawin.controls(playerControls);
assert.equal(playerControls.hiperaLvdm, undefined);
console.log('PASS non-GM does not receive the GM-only LVDM group');

console.log('TOTAL 5 PASS · local structural/API-shape tests; Foundry D3 remains pending');
