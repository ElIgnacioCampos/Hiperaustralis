# CI137 V46 — INVALIDACIÓN Y CORRECCIÓN DE RUTEO

**Fecha:** 2026-11-30  
**Estado:** INVALIDADO POR AUDITORÍA DEL ARTEFACTO V45 · NO INSTALAR / NO IMPORTAR  
**Rama:** work/ci137-v46-route-clean-20261130  
**ZIP V46:** INVALIDADO_NO_IMPORTAR__HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V46.zip  
**SHA-256 V46:** 33de6a65f0a014070bc1881324fd763266eeb563c63f33d299f4c094d367c87b

## Motivo

V46 filtró el pack de Objetos V45 de 227 Items a 35 (20 Armas + 15 Defensas), omitiendo 192 documentos y 215 Assets sin autorización. El round-trip de los 35 retenidos demuestra integridad del subconjunto, no legitimidad del ruteo. V46 no debe instalarse ni utilizarse como base.

Su manifiesto anterior también asignaba los ocho Rituales a hiperaustralis-rituales. Esa ruta era incorrecta: el ZIP V45 exacto contiene los ocho documentos en ha-proto-items/Rituales.

## Ruteo V45 verificado directamente

Se recuperó el ZIP exacto V45 desde Biblioteca y se ejecutó Foundry CLI 3.0.5 para desempaquetar el pack Item.

- SHA-256: 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a.
- ha-proto-items: 227 Items / 66 carpetas.
- ha-proto-actors: 69 Actors / 19 carpetas.
- ha-proto-journals: 3 Journals / 67 páginas.
- Un módulo, exactamente tres packs.
- ZIP CRC y readback: PASS. D3 visual: pendiente. Forge: no importado.

| Familia | Items | Ruta |
|---|---:|---|
| Armas | 20 | ha-proto-items |
| Defensas | 15 | ha-proto-items |
| Equipo común | 0 | Carpeta vacía |
| Equipo cultural | 40 | ha-proto-items |
| Instrumentos musicales | 21 | ha-proto-items |
| Parafernalia | 22 | ha-proto-items |
| Reliquias | 17 | ha-proto-items |
| Rituales | 8 | ha-proto-items |
| Territorio | 84 | ha-proto-items |
| **Total** | **227** | |

Equipo cultural: cinco culturas con ocho Items cada una; Selk’nam vacío. Territorio: 40 Flora y 44 Fauna; Funga y Recetas tienen carpetas creadas pero no Items. Reliquias: 8 cotidianas y 9 legendarias, incluyendo Tokicura.

## Reconciliación de los conteos

- QA5: 136 Items.
- QA11: 180 Items.
- QA12: 220 Items.
- QA13 / V45: 227 Items.

El manifiesto de 136 pertenece a QA5; no es el ruteo actual. La carpeta module/ y ci137_pipeline.py de la rama V45 siguen en QA5, mientras que el artefacto V45 se construyó desde V44 exacto + delta V24 usando Foundry CLI 3.0.5. No reconstruir desde el árbol QA5.

## Mapa v02: aclaración

CI137_MAPA_RUTAS_COMPILACION_v02.json es un mapa antiguo de rutas de Assets, no de Items: su corte de origen tiene 180 Items, 11 carpetas, 69 Actors y 2 Journals; registra 227 remaps de Assets y 46 rutas pendientes. No equivale al pack V45. El checkpoint V45 registra 216 referencias gráficas de Items resueltas y cero faltantes.

## Fuente reproducible ya reconciliada

La discrepancia entre el binario V45 y el andamiaje QA5 del repositorio ya tiene una solución de construcción verificable:

- Constructor: https://github.com/ElIgnacioCampos/Hiperaustralis/blob/work/ci137-v45-forge-wizard-20261130/tools/foundry/ci137_build_v45_reproducible.py
- Reconciliación: https://github.com/ElIgnacioCampos/Hiperaustralis/blob/work/ci137-v45-forge-wizard-20261130/docs/CI137_V45_SOURCE_RECONCILIATION_2026-11-30.md
- El constructor, con V44 exacto + V24 exacto y Foundry CLI 3.0.5, reproduce el SHA V45 aprobado byte por byte.

El directorio module/ sigue siendo un andamiaje QA5 incompleto; no se utiliza como fuente de construcción.

## Próximo paso

Cualquier nueva versión debe partir del ZIP V45 exacto o del constructor reproducible, preservar los 227 Items, 66 carpetas y los tres packs, y aplicar sólo deltas expresamente aprobados. No generar un subconjunto de Armas/Defensas ni mover Rituales. D3 visual en copia aislada antes de cualquier importación; respaldo integral de Forge obligatorio.

## Protección

- V45 permanece intacto.
- V46 se conserva sólo como evidencia invalidada.
- main, MELIAZ Bridge, hiperaustralis-rituales, mundo Foundry y Estado Maestro: sin cambios.
