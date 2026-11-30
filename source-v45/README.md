# CI137 V45 — fuente reconciliada

Esta carpeta contiene la metadata exacta de V45 y su constructor reproducible. No es por sí sola un módulo Foundry completo: el directorio histórico module/ de esta rama conserva un andamiaje QA5 y no debe utilizarse para compilar V45.

## Autoridad binaria

- ZIP V45 aprobado: HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V45_FORGE_WIZARD_CANDIDATE.zip
- SHA-256 del ZIP: 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a
- SHA-256 de module.json: c2dcb48a2d5a0863e31175e35e4d038800b1da675b0a1e10b44cbaab813498af
- module.json de esta carpeta: copia byte-idéntica extraída del ZIP V45.
- Constructor: tools/foundry/ci137_build_v45_reproducible.py
- SHA-256 del constructor: a0ed9567512047fbabfbd53858a921d1a720b263ca64f9179cb5dde5198d657e

## Entradas necesarias

Colocar junto al constructor, o pasar mediante --base y --delta:

- V44 exacto: SHA-256 278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48
- V24 exacto: SHA-256 8dcb03676d9007a1362375753593727471e9143d0dd7ad3179a71a2abb518fda
- Miembro LevelDB de Items dentro de V44: SHA-256 5a6463d45d0f7d7d8aff7ff0b0db4ac4ea54b1738ec539cd2e9a61b698a217b3

El constructor exige Foundry VTT CLI oficial 3.0.5. Reproduce el ZIP aprobado y detiene la ejecución si el SHA final no coincide.

## Alcance

- 227 Items y 66 carpetas en ha-proto-items.
- V24 aplicado a cuatro documentos.
- Metadata del módulo actualizada sólo en título, descripción y versión.
- Actors, Journals y Assets preservados.
- D3 visual pendiente; no importado en Forge.
