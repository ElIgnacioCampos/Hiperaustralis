import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../module/meliaz-bridge-lab/',import.meta.url);
const read=async name=>readFile(new URL(name,root),'utf8');
const [manifestText,bridge,icons,kawin,flash,companion,marker,trokero]=await Promise.all([
 read('module.json'),read('bridge.js'),read('kona-token-icons.js'),read('kawin.js'),
 read('manifestation-flash.js'),read('companion-tokens.js'),read('round-marker.js'),read('trokero-data.js')
]);
const manifest=JSON.parse(manifestText);
assert.equal(manifest.id,'meliaz-bridge-lab-d3');
assert.equal(manifest.version,'0.24.206-lab.6.25.4-core5-d3.11-context1');
assert.ok(manifest.relationships.conflicts.some(x=>x.id==='meliaz-bridge'));
assert.ok(manifest.relationships.requires.some(x=>x.id==='socketlib'));
console.log('PASS independent Foundry package ID/version and stable Bridge conflict');
assert.match(bridge,/const PACKAGE_ID = "meliaz-bridge-lab-d3"/);
assert.match(bridge,/const DATA_NAMESPACE = PACKAGE_ID/);
assert.match(bridge,/const SETTINGS_NAMESPACE = PACKAGE_ID/);
assert.match(bridge,/const SOCKET_NAMESPACE = PACKAGE_ID/);
assert.match(bridge,/const ASSET_MODULE_ID = PACKAGE_ID/);
assert.match(bridge,/const MODULE_ID = DATA_NAMESPACE/);
assert.match(bridge,/game\.modules\?\.get\("meliaz-bridge-lab"\)\?\.active/);
assert.match(bridge,/game\.modules\.get\(PACKAGE_ID\)/);
assert.match(bridge,/sl\.registerModule\(SOCKET_NAMESPACE\)/);
assert.match(bridge,/game\.settings\.register\(SETTINGS_NAMESPACE/);
assert.match(bridge,/createKawin\(\{moduleId:MODULE_ID,settingsNamespace:SETTINGS_NAMESPACE/);
assert.match(bridge,/createManifestationFlash\(\{moduleId:MODULE_ID,assetModuleId:ASSET_MODULE_ID\}\)/);
assert.doesNotMatch(bridge,/modules\/meliaz-bridge-lab\/assets\//);
console.log('PASS Bridge uses its active package for data/settings/socket/assets');
assert.match(icons,/KONA_TOKEN_ICON_MODULE_ID = D3_SCOPE/);
assert.match(icons,/KONA_TOKEN_ICON_PACKAGE_ID = "meliaz-bridge-lab-d3"/);
assert.match(icons,/game\.modules\?\.get\?\.\(KONA_TOKEN_ICON_PACKAGE_ID\)/);
assert.match(icons,/function konaTokenIconPreviewSrc\(actor\)/);
assert.match(icons,/const selected = KONA_TOKEN_ICON_BANK\.find\(record => record\.id === selectedId\)/);
assert.match(icons,/return byFilename\?\.src \?\? stored/);
assert.match(icons,/const current = konaTokenIconPreviewSrc\(actor\)/);
assert.doesNotMatch(icons,/modules\/meliaz-bridge-lab\/assets\//);
console.log('PASS token-icon flags use active clone with legacy read compatibility, assets resolve from clone, and old PJ paths preview without writes');
assert.match(kawin,/settingsNamespace=moduleId/);
assert.match(kawin,/game\.settings\.get\(settingsNamespace/);
assert.match(kawin,/game\.settings\.register\(settingsNamespace/);
assert.match(kawin,/game\.settings\.set\(settingsNamespace/);
assert.match(kawin,/readFlag\(a, moduleId/);
assert.match(kawin,/flags\.\$\{moduleId\}/);
console.log('PASS Kawín settings are isolated while receipt flags remain backward-compatible');
assert.match(flash,/assetModuleId=moduleId/);
assert.match(flash,/manifestationFlashSource\(m\.flashIcon,assetModuleId\)/);
assert.match(companion,/data\.flags\[moduleId\]/);
assert.match(marker,/readFlag\(c, moduleId, FLAG\)/);
console.log('PASS manifestation, companion and combat-marker use compatible data access');
for (const [name,code] of Object.entries({bridge,icons,kawin,flash,companion,marker})) {
 assert.doesNotMatch(code,/\.(?:getFlag|setFlag|unsetFlag)\b/,name+' must use the central adapter');
 assert.match(code,/from "\.\/flag-compat\.js"/);
}
// D3.7 adds two compatible chat writes: wear-pending and aguanteClaimed.
// D3.8 also persists the Rival pending result and its unique claim through the adapter.
assert.equal((bridge.match(/updateAction\(/g)||[]).length,10);
assert.match(bridge,/updateAction\(message,MODULE_ID,\{\[`flags\.\$\{MODULE_ID\}\.action\.rivalClaimed`\]:true\}\)/);
assert.match(bridge,/updateAction\(message,MODULE_ID,\{\[`flags\.\$\{MODULE_ID\}\.action\.aguanteClaimed`\]:true\}\)/);
const compat=await read('flag-compat.js');
assert.match(compat,/const LEGACY_SCOPE = "meliaz-bridge-lab"/);
assert.match(compat,/const D3_SCOPE = "meliaz-bridge-lab-d3"/);
assert.match(compat,/doc\?\.flags\?\.\[scope\]/);
assert.match(bridge,/flags\.\$\{LEGACY_SCOPE\}\.kind/);
const pathCount=(trokero.match(/modules\/meliaz-bridge-lab-d3\/assets\/kona-token-icons\//g)||[]).length;
assert.equal(pathCount,40);
assert.doesNotMatch(trokero,/modules\/meliaz-bridge-lab\/assets\//);
console.log('PASS all 40 Trokero token routes target clone assets');
console.log('TOTAL D3 CLONE NAMESPACE QA PASS');
