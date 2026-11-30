# CI137 — Reconciliación de fuente técnica V45

**Fecha:** 2026-11-30  
**Estado:** CONSTRUCTOR REPRODUCIBLE PASS · ZIP V45 REPRODUCIDO BYTE A BYTE · D3 PENDIENTE

## Resultado

Se recuperaron V44, V24, el kit de construcción, el ZIP V45 y el Foundry CLI oficial 3.0.5. El nuevo constructor fue ejecutado en este entorno desde los dos ZIP de entrada y produjo un candidato con el mismo SHA-256 que el V45 aprobado:

- V44: 278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48.
- Miembro packs/ha-proto-items/000005.ldb de V44: 5a6463d45d0f7d7d8aff7ff0b0db4ac4ea54b1738ec539cd2e9a61b698a217b3.
- Delta V24: 8dcb03676d9007a1362375753593727471e9143d0dd7ad3179a71a2abb518fda.
- V45 reproducido: 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a.
- Foundry CLI: @foundryvtt/foundryvtt-cli 3.0.5.
- Readback: 227 Items, 66 carpetas; 4 IDs objetivo; CRC PASS.

La comparación entre el V45 reproducido y el artefacto aprobado encontró igualdad de contenido y metadatos en todos los miembros ZIP; el SHA final coincide exactamente.

## Discrepancias encontradas en el kit v01

El script del kit v01 no era una fuente reproducible del binario V45:

1. Comparaba literalmente los JSON desempaquetados con los parches V24. Foundry CLI añade un _key transitorio al exportar; el parche no lo contiene. El constructor correcto conserva ese localizador sólo durante el empaquetado y lo excluye de la comparación semántica.
2. V24 omite el namespace flags.meliaz-bridge cuando, tras retirar su único campo kind, queda vacío. El script v01 no reproducía ese comportamiento.
3. El script v01 preservaba module.json sin cambios; el V45 aprobado sí actualiza únicamente título, descripción y versión a QA13.2.
4. La ruta de procedencia del ZIP V45 es QA/CI137_V45/; el kit v01 no la generaba correctamente.
5. El ejecutable portable puede devolver unknown en fvtt --version. El nuevo constructor comprueba la versión del paquete instalado o usa npx fijado explícitamente a 3.0.5.

El kit v01 se conserva en Biblioteca con nombre INVALIDADO. El kit v02 contiene el constructor corregido, V44 y V24 exactos.

## Fuente GitHub

- Constructor: tools/foundry/ci137_build_v45_reproducible.py.
- SHA-256 constructor: a0ed9567512047fbabfbd53858a921d1a720b263ca64f9179cb5dde5198d657e.
- Metadata exacta: source-v45/module.json.
- SHA-256 module.json: c2dcb48a2d5a0863e31175e35e4d038800b1da675b0a1e10b44cbaab813498af.
- Guía: source-v45/README.md.
- Manifiesto: manifests/ci137-v45-build-reproducibility-20261130.json.
- Workflow de sintaxis: CI137 V45 builder syntax, run 46351472645, SUCCESS.
- Kit activo en Biblioteca: CI137_V45_BUILD_KIT_2026-11-30_v02_REPRODUCIBLE.zip.
- SHA-256 del kit v02: 1920a811ddc98aa050c13536d2b3cd4c0c2eb0a232ffe04afb116686439c8d9e.

**Advertencia:** module/ sigue siendo un andamiaje QA5 incompleto (44 assets, sin los tres packs). No se presenta como fuente completa del módulo V45 ni se debe usar para reconstruirlo. La fuente binaria exacta sigue siendo el ZIP V45 aprobado; el nuevo constructor demuestra su reproducción desde V44 + V24.

## Decisiones

- V45 queda como baseline binaria y reproducible.
- El kit v01 queda invalidado; el kit v02 es el constructor activo.
- source-v45/module.json es una copia byte-idéntica de la metadata V45.
- El directorio module/ QA5 no se usa como base de V45 ni se presenta como módulo completo.
- V46 permanece INVALIDADO · NO IMPORTAR.

## Pendientes

- D3 visual en copia aislada de Foundry.
- No importar en Forge hasta completar el respaldo integral de cuenta.
- La rehidratación completa del directorio module/ desde el ZIP V45 no se ha realizado; el ZIP binario aprobado sigue siendo la fuente completa.

## Fuentes

- ZIP V44 exacto y delta V24 exacto, conservados en Biblioteca bajo /Hiperaustralis/CI137/Candidato_unificado_v02/.
- ZIP V45 exacto, readback y manifest, conservados en /Hiperaustralis/CI137/Cotejos/Entregas_Forge/.
- Foundry CLI portable 3.0.5, recuperado desde GitHub Actions run 45669534471, artifact 15047504965.
- Kit reproducible v02 y constructor independiente, conservados en /Hiperaustralis/CI137/Cotejos/.
- Ramas GitHub V45 reconciliada y V46 invalidada.

## Cambios al Estado Maestro

Ninguno. No se modificó el Estado Maestro, main, MELIAZ Bridge, Forge ni ningún mundo Foundry.
