# Hiperaustralis — Prototipo de compendios nativos (CI137)

## Estado del artefacto vigente — V45 / QA13.2

- ZIP exacto: HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V45_FORGE_WIZARD_CANDIDATE.zip.
- SHA-256: 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a.
- Módulo: hiperaustralis-compendios-prototype, versión 0.1.7-ci137qa.13.2.
- **227 Items / 66 carpetas** en ha-proto-items; 69 Actors / 19 carpetas; 3 Journals / 67 páginas.
- Un módulo y exactamente tres packs: ha-proto-items, ha-proto-actors, ha-proto-journals.
- ZIP CRC y readback Foundry CLI 3.0.5: PASS. D3 visual pendiente. No importado en Forge.
- Auditoría del ruteo V45: docs/CI137_RUTEO_VIGENTE_V45_AUDITORIA_2026-11-30.md.

## Ruteo del único pack Item

| Carpeta | Items |
|---|---:|
| Armas | 20 |
| Defensas | 15 |
| Equipo común | 0 |
| Equipo cultural | 40 |
| Instrumentos musicales | 21 |
| Parafernalia | 22 |
| Reliquias | 17 |
| Rituales | 8 |
| Territorio | 84 |
| **Total** | **227** |

Los ocho Rituales están en ha-proto-items; no se enrutan a un módulo separado. Los 40 equipos están en cinco subcarpetas culturales (ocho por cultura: Mapuche, Aymara, Nórdicos, Lickanantay y Chinchorro); la carpeta Selk’nam existe vacía. Equipo común también existe vacío. Territorio contiene 40 Flora y 44 Fauna; Funga y Recetas están estructuralmente creadas, pero sin Items.

## Cadena de versiones

- QA5: 136 Items.
- QA11: 180 Items.
- QA12: 220 Items.
- QA13 / V45: 227 Items.

El manifiesto ci137-selected-source-137-historical-ids.json y el pipeline ci137_pipeline.py corresponden a la selección inicial QA5 de 136 Items; no representan el inventario V45 vigente.

## Fuente técnica reproducible — V45

- Constructor exacto: tools/foundry/ci137_build_v45_reproducible.py.
- Metadata del módulo V45: source-v45/module.json.
- Guía y límites: source-v45/README.md.
- Informe de reconciliación: docs/CI137_V45_SOURCE_RECONCILIATION_2026-11-30.md.
- Manifiesto de reproducibilidad: manifests/ci137-v45-build-reproducibility-20261130.json.

El constructor reproduce byte por byte el ZIP V45 aprobado desde V44 + V24 con Foundry CLI 3.0.5. La salida esperada es el SHA-256 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a. Los dos ZIP de entrada y el kit v02 reproducible están en Biblioteca, carpeta /Hiperaustralis/CI137/Cotejos/.

**Advertencia:** el directorio module/ de esta rama sigue siendo un andamiaje QA5 incompleto (44 assets, sin los tres packs). No usarlo para reconstruir V45. source-v45/ contiene la metadata exacta y la guía; no es por sí solo un módulo Foundry completo.

## Mapa de rutas histórico

El archivo de Biblioteca CI137_MAPA_RUTAS_COMPILACION_v02.json es un mapa anterior de remapeo de rutas gráficas: corresponde a un corte de 180 Items y registra 227 remaps de Assets y 46 rutas pendientes. No es el mapa de carpetas ni de familias de V45.

## Salvaguardas

- V45: candidato técnico; D3 visual pendiente; no importado.
- V46: **INVALIDADO · NO IMPORTAR**; filtró V45 a 35 Items y omitió 192 sin autorización.
- No se modifican main, MELIAZ Bridge, Forge, mundo Foundry ni Estado Maestro.
- Antes de cualquier importación Forge: respaldo H7, compendios externos, Assets Library y otros mundos; preservar H6.
