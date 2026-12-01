import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {planKonaResourceChange} from '../module/meliaz-bridge-lab/kona-resource-controls.js';

const bridge = await readFile(new URL('../module/meliaz-bridge-lab/bridge.js', import.meta.url), 'utf8');
const kawin = await readFile(new URL('../module/meliaz-bridge-lab/kawin.js', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../module/meliaz-bridge-lab/module.json', import.meta.url), 'utf8'));

const cases = [
  [{newen:0,neque:1,aguante:0}, 'newen', -1, {current:0,next:0,max:4}],
  [{newen:0,neque:1,aguante:0}, 'newen', 1, {current:0,next:1,max:4}],
  [{newen:4,neque:4,aguante:4}, 'newen', 1, {current:4,next:4,max:4}],
  [{newen:4,neque:4,aguante:4}, 'newen', -1, {current:4,next:3,max:4}],
  [{newen:1,neque:2,aguante:1}, 'aguante', 1, {current:1,next:2,max:2}],
  [{newen:1,neque:2,aguante:2}, 'aguante', 1, {current:2,next:2,max:2}],
  [{newen:1,neque:2,aguante:0}, 'aguante', -1, {current:0,next:0,max:2}],
  [{newen:1,neque:2,aguante:1}, 'aguante', -1, {current:1,next:0,max:2}],
  [{newen:1,neque:0,aguante:0}, 'aguante', 1, {current:0,next:0,max:0}],
  [{newen:'2',neque:'3',aguante:'2'}, 'aguante', 1, {current:2,next:3,max:3}],
];
for (const [props,key,delta,expected] of cases) assert.deepEqual(planKonaResourceChange(props,key,delta),expected);
assert.equal(planKonaResourceChange(null,'newen',1),null);
assert.equal(planKonaResourceChange({newen:1},'temple',1),null);
assert.equal(planKonaResourceChange({newen:1},'newen',0),null);
assert.equal(planKonaResourceChange({newen:'x'},'newen',1),null);
console.log('PASS resource planner clamps Newén 0–4 and Aguante 0–Ñeque (14 cases)');

const bindStart = bridge.indexOf('function bindKonaCapabilityClicks');
const bindEnd = bridge.indexOf('\nfunction escapeHiperaHtml', bindStart);
assert.ok(bindStart >= 0 && bindEnd > bindStart);
const bindBlock = bridge.slice(bindStart, bindEnd);
const resourceIndex = bindBlock.indexOf('event.target.closest?.("[data-ha-resource]")');
const genericControlIndex = bindBlock.indexOf('event.target.closest?.("select, option, input, textarea, button');
assert.ok(resourceIndex >= 0 && genericControlIndex > resourceIndex, 'stepper handling must run before generic button exclusion');
assert.match(bindBlock,/root\.addEventListener\("click", async event =>/);
assert.match(bindBlock,/await adjustKonaResource\(currentActor, key, delta\)/);
assert.match(bindBlock,/sheetCanvas\.dataset\.haActorUuid !== currentActor\.uuid/);
console.log('PASS Newén/Aguante steppers delegate from stable Application root before CSB button exclusion');

assert.equal((bridge.match(/const resourceButton = event\.target\.closest\?\.\("\[data-ha-resource\]"\);/g)??[]).length,1);
console.log('PASS one stable root-level stepper handler; stale canvas-level handler removed');

assert.equal((bridge.match(/\.ha-descanso-button/g)??[]).length,1,'only the hot-reload cleanup selector may remain');
assert.doesNotMatch(bridge,/Descanso prolongado|function hiperaRestApply/);
assert.match(kawin,/descanso:\{name:'descanso'/);
assert.match(kawin,/async function rest\(\)/);
console.log('PASS Descanso removed from Kona sheet and retained as LVDM control');

assert.equal(manifest.version,'0.24.206-lab.6.25.4-core5-d3.11-context1');
assert.ok(manifest.relationships.conflicts.some(x=>x.id==='meliaz-bridge'));
console.log('PASS LAB version and stable Bridge conflict guard retained');
console.log('TOTAL 5 GROUPS PASS · local Node QA; Foundry D3 pending');
