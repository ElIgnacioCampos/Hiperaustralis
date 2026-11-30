# CI137 V46 — INVALIDADO · NO IMPORTAR

**Fecha:** 2026-11-30  
**Estado:** INVALIDADO POR AUDITORÍA DE RUTEO · NO INSTALAR / NO IMPORTAR  
**Rama:** `work/ci137-v46-route-clean-20261130`  
**ZIP histórico:** `HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V46_RUTEO_LIMPIO_CANDIDATE.zip`  
**SHA-256:** `33de6a65f0a014070bc1881324fd763266eeb563c63f33d299f4c094d367c87b`

## Motivo de invalidación

V46 se construyó filtrando el pack de Objetos V45 de 227 Items a sólo 35 (20 Armas + 15 Defensas). Se excluyeron 192 documentos y 215 Assets. El round-trip de los 35 documentos retenidos pasó, pero esa prueba sólo demuestra la integridad del subconjunto; **no valida que el subconjunto sea el ruteo correcto ni autoriza la exclusión del resto**.

## Ruteo CI137 recuperado en GitHub

La fuente de selección CI137 define:

- Módulo único: `hiperaustralis-compendios-prototype`.
- Tres packs: `ha-proto-items` (único pack Item), `ha-proto-actors` y `ha-proto-journals`.
- El pack de Objetos se organiza en nueve carpetas:
  - Armas: 20
  - Defensas: 8
  - Equipo común: 40
  - Instrumentos musicales: 21
  - Parafernalia: 22
  - Rituales: 8
  - Reliquias cotidianas: 8
  - Reliquias legendarias: 8
  - Tokicura: 1
- Total del manifiesto de selección: 136 Items.
- **Los ocho Rituales están incluidos en `ha-proto-items`**; no se desvían automáticamente al módulo productivo `hiperaustralis-rituales`.

Fuentes directas:
- `tools/foundry/ci137_pipeline.py`: `EXPECTED_FAMILY_COUNTS`, `FAMILY_FOLDER`, `FOLDERS`.
- `manifests/ci137-selected-source-137-historical-ids.json`: 136 registros, estado D2 PASS / D3 BLOCKED.
- `tools/foundry/assert_single_compendium.py`: exige el módulo único y exactamente tres packs, con un solo pack Item.

## Discrepancia que aún requiere reconciliación

El candidato V45 y su readback registran 227 Items y 66 carpetas. Su cambio fue localizado a cuatro documentos de Defensas y metadatos del módulo; los demás documentos se preservaron. Sin embargo, el `module/module.json` de la rama de fuentes consultada todavía declara QA5 y describe 136 Items. Por tanto, no se puede asumir que el ZIP V45, el manifiesto de 136 Items y el código fuente de la rama estén ya reconciliados entre sí.

El número 227 del mapa `CI137_MAPA_RUTAS_COMPILACION_v02` corresponde a remapeos de rutas de Assets, no al conteo de Items de la selección CI137.

## Próximo paso correcto

Antes de construir V47:
1. Resolver la autoridad entre el manifiesto CI137 de 136 Items y el pack V45 de 227 Items.
2. Cotejar la versión exacta del módulo y el estado de los tres packs.
3. Definir el alcance autorizado de cada familia y sus rutas de Assets; no inferir exclusiones.
4. Reconstruir desde la fuente exacta aprobada, preservando todo documento fuera del delta autorizado.
5. Ejecutar round-trip y D3 visual en copia aislada. No importar en Forge antes del respaldo integral.

## Protección

- No se modificó `main`.
- No se modificó `hiperaustralis-rituales`, MELIAZ Bridge, el mundo Foundry ni el Estado Maestro.
- V45 permanece intacto.
- El ZIP V46 se conserva únicamente como evidencia del intento invalidado; no debe importarse.
