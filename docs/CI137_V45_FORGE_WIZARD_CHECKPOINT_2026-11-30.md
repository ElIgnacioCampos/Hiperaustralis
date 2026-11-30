# CI137 V45 — QA13.2 Armas y Defensas

**Fecha:** 2026-11-30  
**Estado:** módulo completo para Summon Import Wizard; D3 visual pendiente.  
**Module ID:** `hiperaustralis-compendios-prototype`  
**Versión:** `0.1.7-ci137qa.13.2`  
**ZIP SHA-256:** `92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a`

## Base y procedimiento

- Base V44: `278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48`.
- Delta V24: `8dcb03676d9007a1362375753593727471e9143d0dd7ad3179a71a2abb518fda`.
- Foundry CLI 3.0.5 portátil recuperado del artefacto CI137 Actions run 45669534471.
- LevelDB `ha-proto-items` reconstruido y reabierto para lectura de retorno.

## Cambios

Se retiraron únicamente `system.props.hipera_tipo`, `flags.meliaz-bridge.kind` y `flags.hiperaustralis-defensas` de cuatro Items:

- `HADEF04Casco0001`
- `uM1FCC5l7Lbx8sRa`
- `ThGITBgBJNBwJ6o2`
- `bMbwzRsasVa6zxAM`

Se preservan IDs, nombres, imágenes, rutas, descripciones, carpetas y las demás propiedades.

## QA

- 227 Items y 66 carpetas; lectura de retorno PASS.
- Otros packs `ha-proto-actors` y `ha-proto-journals` sin cambios.
- Assets byte-idénticos a V44.
- 216 referencias de imagen resuelven a archivos del módulo; 0 faltantes.
- `module.json` sólo actualiza título, descripción y versión a QA13.2.
- No se modifica mundo, Bridge ni Estado Maestro.

## Forge

Summon Import Wizard reemplaza este module ID para toda la cuenta. Antes de importar: respaldo H7, compendios externos, Assets Library y revisión de otros mundos; preservar H6.

## Registro

Decisiones: V45 usa QA13.2 y excluye cuatro registros del selector de Defensas sin borrar los Items.  
Pendientes: D3 visual en copia aislada e importación después del respaldo integral.  
Fuentes: V44, delta V24 y manifiesto/readback generados con CLI 3.0.5.  
Cambios al Maestro: ninguno.
