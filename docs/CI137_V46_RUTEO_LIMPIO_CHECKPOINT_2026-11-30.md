# CI137 V46 — Ruteo limpio de Armas y Defensas

**Fecha:** 2026-11-30  
**Estado:** CANDIDATO LOCAL VERIFICADO · NO IMPORTADO EN FORGE  
**Rama GitHub:** `work/ci137-v46-route-clean-20261130`  
**Módulo:** `hiperaustralis-compendios-prototype`  
**Versión:** `0.1.7-ci137qa.13.3`

## Decisión de ruteo

El módulo de compendios recibe únicamente **35 Items: 20 Armas y 15 Defensas**. Los ocho Rituales no se duplican: su destino separado sigue siendo `hiperaustralis-rituales`. Los otros 184 Items excluidos quedan fuera de este candidato sin reasignarles destino ni alterar sus fuentes.

| Familia | Items | Destino en este corte |
|---|---:|---|
| Armas | 20 | `hiperaustralis-compendios-prototype` / `ha-proto-items` |
| Defensas | 15 | `hiperaustralis-compendios-prototype` / `ha-proto-items` |
| Rituales | 8 | `hiperaustralis-rituales` (separado; no incluido) |
| Equipo cultural | 40 | Excluido; sin cambio de ruta |
| Instrumentos | 21 | Excluido; sin cambio de ruta |
| Parafernalia | 22 | Excluido; sin cambio de ruta |
| Reliquias | 17 | Excluido; sin cambio de ruta |
| Territorio | 84 | Excluido; sin cambio de ruta |

## Construcción

- Base: V45 exacto, SHA-256 `92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a`.
- Se reconstruyó `ha-proto-items` con Foundry VTT CLI 3.0.5, conservando IDs, JSON, dos carpetas y referencias de los 35 Items.
- Se conservaron byte por byte los packs `ha-proto-actors` (69 Actors) y `ha-proto-journals` (3 Journals).
- Se redujo el directorio de Assets a las 147 imágenes requeridas por los tres packs retenidos; 215 Assets sin referencias en esos packs fueron excluidos.
- Cero Items de Ritual y cero rutas de Assets rituales en V46.

## QA ejecutado

- 35/35 Items tras pack/unpack; 20 Armas + 15 Defensas.
- JSON de los 35 Items idéntico al origen; IDs preservados.
- 69 Actors y 3 Journals conservados.
- Packs Actor y Journal byte-idénticos a V45.
- 147/147 Assets resuelven; cero referencias faltantes y cero Assets retenidos sin uso.
- ZIP CRC PASS; módulo y tres packs existentes preservados.

## Artefacto

`HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V46_RUTEO_LIMPIO_CANDIDATE.zip`  
SHA-256: `33de6a65f0a014070bc1881324fd763266eeb563c63f33d299f4c094d367c87b`  
Tamaño: 9.356.099 bytes.

Manifiesto completo: `manifests/ci137-v46-family-routing-20261130.json`.

## Rituales: módulo separado

La ruta de los ocho Rituales se conserva en `hiperaustralis-rituales`; no se copian al módulo CI137. El incremento de versión de ese módulo queda pendiente de recuperar su paquete actual exacto y validar su propia construcción. El manifiesto de recuperación histórico mantiene `approvedForTransport: false`; no se infiere aprobación de transporte por la mera presencia de los WebP en archivos 0.4.72/0.4.73/0.4.75.

## Forge y superficies protegidas

- Summon Import Wizard no ejecutado. D3 visual pendiente.
- Antes de importar: respaldo H7, compendios externos, Assets Library y otros mundos; preservar H6.
- `main`, MELIAZ Bridge, mundo Foundry, `hiperaustralis-rituales` y Estado Maestro: sin cambios.

## Registro de cierre

**Decisiones:** ruteo único para Armas/Defensas; Rituales permanecen separados; V46 no incluye las otras seis familias.  
**Pendientes:** D3 en copia aislada; recuperar el ZIP exacto actual de `hiperaustralis-rituales` para su versión independiente; respaldo integral antes de Forge.  
**Fuentes:** V45 y su checkpoint; manifiesto de recuperación Parafernalia22/Rituales8; inventario físico 0.4.100; CI137 CLI 3.0.5.  
**Cambios al Estado Maestro:** ninguno.  
**Cambios a Foundry/Bridge/Forge:** ninguno.
