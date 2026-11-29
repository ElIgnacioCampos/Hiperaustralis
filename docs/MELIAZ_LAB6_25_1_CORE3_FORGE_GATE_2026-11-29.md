# LAB 6.25.1 CORE3 — Puerta de importación Forge

**Estado: BLOQUEADA.** La autorización para probar en H7 no elimina los requisitos de respaldo del reemplazo global.

## Paquete candidato
- Forge ZIP: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_FORGE_CANDIDATE_NO_INSTALAR_v03.zip`
- SHA-256: `0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9`
- 80 entradas; CRC PASS; `module.json` en la raíz.
- ID: `meliaz-bridge-lab`; versión: `0.24.206-lab.6.25.1-core3`.
- QA bundle completo: SHA-256 `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699`.

## Riesgo de alcance
The Forge documenta que Summon Import Wizard reemplaza cualquier versión ya instalada del mismo paquete en la cuenta Forge. No es una instalación por mundo. El ID se mantiene para conservar el módulo y sus claves; no se cambia a un ID alternativo porque eso rompería la continuidad de flags/settings.

## Estado H7
- Mundo: `hipera-7` / Hipera 7.
- Foundry 14.370; CSB 6.1.2; SocketLib 1.1.4.
- Bridge estable 0.24.203 inactivo.
- LAB actual 0.24.206-lab.6.23 activo.
- H7 es laboratorio de pruebas, no desechable.
- El export H7 disponible no contiene compendios externos ni Assets Library; no autoriza pruebas mutativas.
- El módulo actual lleva el título `NO H6/H7`; preservar H6 y revisar qué otros mundos usan el ID antes de importar.

## Preflight de sólo lectura
Ejecutar en H7 como GM `tools/foundry/hipera7_backup_preflight_readonly.js`. Lista módulos activos/relevantes, packs de compendios registrados, conteos documentales y rutas de Assets Library referenciadas por documentos cargados. No exporta ni respalda archivos; no enumera assets no referenciados. El respaldo real sigue siendo obligatorio.

## Puertas obligatorias
1. Exportar el paquete actual `meliaz-bridge-lab` desde Games Configuration.
2. Completar el respaldo de H7, incluyendo compendios externos y Assets Library.
3. Revisar otros mundos que tengan activo `meliaz-bridge-lab`; preservar H6.
4. Mantener Bridge estable inactivo.
5. Sólo entonces importar el ZIP, analizar que detecte el ID/versión exactos y reiniciar.

## Versiones
- El candidato declara Foundry mínimo 14.370, CSB mínimo 6.1.2 y requiere SocketLib.
- SocketLib 1.1.4 está verificado para Foundry 14.
- CSB 6.1.2 está oficialmente verificado hasta Foundry 14.369; H7 corre 14.370. D3 obligatorio.
- Foundry 14.371 se publicó el 26-11-2026 con correcciones de seguridad; no actualizar en paralelo al D3 de Bridge.

## QA
Local: sintaxis 7/7; Actuar/LVDM 6/6; regresión marcador 19/19 simulada; SHA 88/88; Forge ZIP 80 entradas y CRC PASS.
Foundry runtime: no ejecutado.
