# Hiperaustralis — Prototipo de compendios nativos (CI137)

## AVISO — V46 INVALIDADO · NO IMPORTAR

V46 queda **INVALIDADO**. Redujo el pack V45 de 227 a 35 Items (20 Armas + 15 Defensas), omitiendo 192 documentos y 215 Assets sin autorización. El ZIP se conserva sólo como evidencia; no instalar ni importar.

La auditoría posterior recuperó y desempaquetó el ZIP V45 exacto con Foundry CLI 3.0.5. El ruteo vigente es un módulo hiperaustralis-compendios-prototype, tres packs y 227 Items en el único pack ha-proto-items. **Los ocho Rituales están dentro de ese pack**, no en hiperaustralis-rituales.

- Auditoría completa del ruteo V45: https://github.com/ElIgnacioCampos/Hiperaustralis/blob/work/ci137-v45-forge-wizard-20261130/docs/CI137_RUTEO_VIGENTE_V45_AUDITORIA_2026-11-30.md
- Reconciliación de fuente técnica V45: https://github.com/ElIgnacioCampos/Hiperaustralis/blob/work/ci137-v45-forge-wizard-20261130/docs/CI137_V45_SOURCE_RECONCILIATION_2026-11-30.md
- Constructor reproducible: https://github.com/ElIgnacioCampos/Hiperaustralis/blob/work/ci137-v45-forge-wizard-20261130/tools/foundry/ci137_build_v45_reproducible.py
- Checkpoint V45: docs/CI137_V45_FORGE_WIZARD_CHECKPOINT_2026-11-30.md
- Registro de invalidación V46: docs/CI137_V46_INVALIDACION_NO_IMPORTAR_2026-11-30.md

## Conteo y ruteo vigente — V45

| Familia | Items | Destino |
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

V45 conserva además ha-proto-actors (69 Actors) y ha-proto-journals (3 Journals). El ZIP V45 es versión 0.1.7-ci137qa.13.2, SHA-256 92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a. D3 visual pendiente; no importado.

## Corrección de las fuentes históricas

Los 136 Items del manifiesto ci137-selected-source-137-historical-ids.json son la selección inicial QA5, no el inventario V45. La secuencia documentada es 136 (QA5) → 180 (QA11) → 220 (QA12) → 227 (QA13/V45).

El mapa CI137_MAPA_RUTAS_COMPILACION_v02.json es un mapa de Assets anterior: su origen tenía 180 Items, 227 remaps de rutas gráficas y 46 pendientes. No significa 227 Items ni define el ruteo V45.

El directorio module/ de la rama V45 sigue en QA5 y es incompleto. La cadena binaria ya tiene constructor reproducible desde V44 exacto + delta V24, con SHA final fijado. **No reconstruir desde el árbol QA5**.

## Próximo paso correcto

Cualquier nueva versión debe partir del ZIP V45 exacto o del constructor reproducible V45, conservar los 227 Items, las 66 carpetas y los tres packs, y aplicar sólo deltas aprobados. No filtrar familias ni mover Rituales. D3 visual en copia aislada antes de importar.

main, Bridge, mundo Foundry y Estado Maestro permanecen intactos.
