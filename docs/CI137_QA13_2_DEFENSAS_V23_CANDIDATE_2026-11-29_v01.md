# CI137 QA13.2 + Defensas v23 — informe de integración gráfica

**Estado:** CANDIDATO NO-INSTALL · QA BINARIO PASS · D3 PENDIENTE  
**Fecha:** 29-11-2026

## Resultado

Se aplicaron **9 reemplazos de imagen** sobre el QA13.2 exacto. Los nueve archivos aprobados se verificaron por SHA-256, dimensiones y comparación píxel a píxel. RGB no cambia en ningún píxel; sólo se modifica el alfa en las cantidades documentadas.

| Pieza | ID | Tamaño | Píxeles alfa modificados | Resultado |
|---|---|---:|---:|---|
| COM-03 · Makün — Manta Mapuche | `HADEF01Makun0001` | 256×256 | 649 | APROBADA / SHA PASS |
| COM-05 · Capa Selk'nam | `HADEF02Selkn0001` | 256×256 | 865 | APROBADA / SHA PASS |
| COM-06 · Escudo nórdico | `HADEF03Nordic001` | 256×256 | 592 | APROBADA / SHA PASS |
| COM-08 · Peto de Chiu-Chiu | `HADEF05ChiuCh001` | 256×256 | 573 | APROBADA / SHA PASS |
| COM-12 · Armadura acolchada Chimú | `HADEF09Chimu0001` | 256×256 | 566 | APROBADA / SHA PASS |
| H01 · Casco rígido de Pica | `Id2dCZ4s4TPTMr8R` | 512×512 | 1015 | APROBADA / SHA PASS |
| H04 · Capucha de fibra | `pe9Bb6kzCsr5IUx1` | 512×512 | 1004 | APROBADA / SHA PASS |
| H06 · Peto de cuero | `gftm3lDJ8r4YbOjh` | 512×512 | 1297 | APROBADA / SHA PASS |
| H07 · Espaldar de cuero | `6z2oWVl5FstIDJKB` | 512×512 | 1014 | APROBADA / SHA PASS |

## Elementos preservados

- **COM-10 / Celada:** se conserva el binario QA13.2 exacto; la candidata aprobada no cambia píxeles.
- **COM-11 / Coraza de Lasana:** se conserva el binario y la ruta actuales; no se corrige silenciosamente el nombre de archivo `COM-11_CORAZA_CHIU_CHIU_256.webp`.
- Los cuatro registros fuera del catálogo activo (COM-07, H01b, H03 y COM-03b) se preservan sin borrar, mover ni reclasificar técnicamente.
- Tañaña/COM-09 continúa sin binario aprobado; no hay placeholder.
- No se modificó ningún JSON de Item, Actor o Journal, ningún ID, referencia, folder, `module.json`, pack LevelDB, Bridge, mundo ni Estado Maestro.

## QA del paquete

- Base QA13.2: 227 Items, 69 Actors, 3 Journals; 378 miembros ZIP.
- Candidato: 381 miembros (9 assets sustituidos, 3 archivos QA añadidos).
- 369 miembros originales conservan contenido idéntico.
- `module.json` y los tres packs LevelDB permanecen byte-idénticos. `module.json` conserva el rótulo heredado QA13.1 porque el refresh QA13.2 lo dejó intacto; no se renumeró.
- CRC del candidato y del overlay: PASS.
- D3 en Foundry: pendiente; el mundo observado sigue en Bridge LAB 6.23. El candidato `0.24.206-lab.6.25.1-core3` (SHA-256 `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699`) tiene QA local 7/7 + 6/6 + 19/19, pero D3 sigue pendiente y la puerta operativa Forge está bloqueada: la importación reemplaza el mismo ID para toda la cuenta, el respaldo de H7 está incompleto (compendios externos y Assets Library), y falta revisar otros mundos. No instalar ni importar.

## Clasificación y límites

El paquete mantiene los 15 registros físicos de Defensas. La clasificación autoral v23 distingue 11 Defensas activas y cuatro registros fuera del catálogo, pero la representación técnica de variantes/banco sigue pendiente. Por eso este artefacto es un candidato gráfico y de integridad, **no un paquete listo para instalar**.

## Artefactos

- Candidato completo: `HIPERAUSTRALIS_CI137_QA13_2_DEFENSAS_V23_NO_INSTALL.zip` · SHA-256 `5268ceb9141ff3ea3cf47a421ed7a3bbefde1b41ee5d3c0011206f0258025ee7`
- Delta overlay: `CI137_DEFENSAS_V23_DELTA_ONLY_NO_INSTALL.zip` · SHA-256 `964a2d1623a10e7dccdc0da7baadad9469c2a85ec00401d29c272317dacfbb5e`
- Informe JSON: `CI137_QA13_2_DEFENSAS_V23_DELTA.json`

## Fuentes

- QA13.2 exacto: SHA-256 `a0edf01a87ea28285c5e821bc7fd55f4a7ca7dcf8e8a699696444194c105750b`.
- Defensas v23: SHA-256 `701886012254d1b58e1f91e667255de083562cd6db3134d0310da90acb2170b1`.
- Seis limpiezas aprobadas v21: SHA-256 `87753c958df795f3bb1e2efca9cbefbf6d1c44be934c59f10ff76d3e2deca21f`.
- Fuentes históricas H01 v03, H04 v10, H06 v13 y H07 v15; sus hashes se registran en el JSON QA.


## Decisiones

1. Se usa el ZIP QA13.2 exacto como base. Los siete IDs que faltaban en el compendio activo ya existen en sus 227 Items; no se crean fichas nuevas.
2. Se aplican sólo nueve binarios aprobados: COM-03, COM-05, COM-06, COM-08, COM-12, H01, H04, H06 y H07.
3. COM-10 y COM-11 conservan sus bytes QA13.2 exactos. COM-11 mantiene su nombre de archivo actual, sin corrección silenciosa.
4. No cambian documentos Item, IDs, propiedades, referencias, Actors, Journals, `module.json` ni packs LevelDB.
5. Los cuatro registros fuera del catálogo activo se preservan; no se inventa su representación técnica.

## Pendientes

- Representación técnica de COM-07, H01b, H03 y COM-03b.
- Binario aprobado de Tañaña/COM-09.
- Discrepancia de nombre de archivo COM-11.
- Representación de variantes H01/H01b y COM-11/COM-11b.
- D3 Foundry aislado. El Bridge LAB 6.25.1 CORE3 tiene QA local 7/7 + 6/6 + 19/19, pero la puerta Forge está bloqueada: importación de alcance cuenta completa, respaldo H7 incompleto (compendios externos y Assets Library), revisión de otros mundos pendiente y preservación de H6 obligatoria. No importar.

## Fuentes

- QA13.2 exacto: `a0edf01a87ea28285c5e821bc7fd55f4a7ca7dcf8e8a699696444194c105750b`.
- Defensas v23: `701886012254d1b58e1f91e667255de083562cd6db3134d0310da90acb2170b1`.
- Limpiezas COM v21: `87753c958df795f3bb1e2efca9cbefbf6d1c44be934c59f10ff76d3e2deca21f`.
- Fuentes históricas H01 v03, H04 v10, H06 v13 y H07 v15; hashes en el informe JSON.
- Bridge LAB 6.25.1 CORE3: `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699`.

## Cambios

- Estado Maestro: ninguno.
- Mundo Foundry: ninguno.
- Bridge estable: ninguno. Candidato 6.25.1 CORE3 no instalado.
- CI137: candidato NO-INSTALL generado y guardado.
- `main`: ninguno.

**Cambios al Estado Maestro / Foundry / Bridge / mundo / main:** NINGUNO.