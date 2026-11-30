import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const manifest=JSON.parse(await readFile(new URL('../module/meliaz-bridge-lab/module.json',import.meta.url),'utf8'));
const bridge=await readFile(new URL('../module/meliaz-bridge-lab/bridge.js',import.meta.url),'utf8');

const COMPENDIOS='hiperaustralis-compendios-prototype';
const PACK=COMPENDIOS+'.ha-proto-items';
assert.ok(manifest.relationships.requires.some(x=>x.id===COMPENDIOS&&x.type==='module'),
  'D3 must declare the package that supplies the canonical CI137 Item pack');
assert.ok(manifest.relationships.conflicts.some(x=>x.id==='meliaz-bridge-lab'),
  'D3 must declare conflict with the parent LAB package');
assert.ok(manifest.relationships.conflicts.some(x=>x.id==='meliaz-bridge'),
  'D3 must declare conflict with stable Bridge');
assert.match(bridge,/const COMPENDIOS_MODULE_ID = "hiperaustralis-compendios-prototype"/);
assert.match(bridge,/const KONA_TERRITORY_ITEM_PACK = "hiperaustralis-compendios-prototype\.ha-proto-items"/);

const finder=bridge.match(/function findKonaTerritoryPack\(\) \{([\s\S]*?)\n\}/);
assert.ok(finder,'canonical pack resolver must exist');
assert.match(finder[1],/game\.modules\?\.get\?\.\(COMPENDIOS_MODULE_ID\)/);
assert.match(finder[1],/if \(!compendios\?\.active\) return null/);
assert.match(finder[1],/game\.packs\?\.get\?\.\(KONA_TERRITORY_ITEM_PACK\)/);
assert.doesNotMatch(finder[1],/world\.territorio/);
assert.match(bridge,/Compendios CI137 no está activo[\s\S]*D3 no utilizará el Territorio legado/);
assert.match(bridge,/falta Compendios CI137 vigente/);

const picker=bridge.match(/function konaPickerPacks\(packs, target, documentNames\) \{([\s\S]*?)\n\}/);
assert.ok(picker);
assert.match(picker[1],/pack\.collection===KONA_TERRITORY_ITEM_PACK/);
console.log('PASS D3.3 dependency graph, canonical CI137 pack routing, explicit missing-dependency failure, and no silent legacy fallback');
