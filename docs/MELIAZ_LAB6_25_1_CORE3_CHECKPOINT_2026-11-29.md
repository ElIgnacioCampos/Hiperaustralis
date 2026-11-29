# MELIAZ LAB 6.25.1 CORE3 — Checkpoint de aislamiento

**29-11-2026 · CANDIDATO TÉCNICO · NO INSTALAR TODAVÍA**

## Objetivo
Resolver exclusivamente:
1. Centro informativo de Actuar: Newén actual/4 y Aguante actual/Ñeque.
2. Barra LVDM original GM-only: Combate, Descanso y Kawín.
Los minijuegos quedan posteriores. No mezclar Territorio/Temporada ni Trokeros nuevos.

## Base y trazabilidad
- Paquete fuente LAB 6.25: SHA-256 `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`.
- Candidato completo CORE3: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_ACTUAR_LVDM3_NO_INSTALAR_20261129.zip`.
- SHA-256: `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699` · 8.349.856 bytes · 89 entradas.
- ZIP de instalación Forge: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_FORGE_CANDIDATE_NO_INSTALAR_v03.zip`.
- SHA-256: `0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9` · 8.330.010 bytes · 80 entradas.
- ID: `meliaz-bridge-lab`; versión: `0.24.206-lab.6.25.1-core3`.
- El ZIP Forge tiene `module.json` en la raíz y sus 80 archivos son byte-idénticos a los correspondientes del paquete completo.
- `kawin.js` se conserva byte a byte; no cambian callbacks, recibos ni roster.

## Cambios y alcance
1. Actuar conserva Newén actual/4 y Aguante actual/Ñeque; CSS versionado `ha-round-marker-style-lab625`.
2. LVDM conserva `hiperaLvdm` con exactamente tres herramientas: Combate, Descanso y Kawín.
3. Se añaden diagnóstico de registro/arranque y refresco en `ready`/`canvasReady`.
4. Se excluyen menú nuevo LVDM Territorio/Temporada, Agregar Trokero, matriz v07, generador v06 y minijuegos.
5. Se conserva la función preexistente Territorio de la hoja Kona.
6. Se corrige un defecto heredado de ruta: el ZIP fuente traía `assets/codigos/SE├æALIZAR`, pero `bridge.js` solicita `assets/codigos/SEÑALIZAR`. Se normaliza el nombre del directorio; el WebP conserva sus bytes exactos.

## QA local
- Sintaxis JS: 7/7 PASS.
- Actuar/LVDM estructural + asset UTF-8: 6/6 PASS.
- Regresión marcador: 19/19 PASS (simulada, no runtime).
- Manifest JSON: válido; Foundry mínimo 14.370, CSB mínimo 6.1.2, SocketLib requerido, conflicto con Bridge estable.
- SHA-256 por archivo: 88/88 PASS.
- ZIP completo: CRC PASS, 89 entradas.
- ZIP Forge: CRC PASS, 80 entradas, `module.json` raíz.
- Foundry D3: PENDIENTE. No se afirma visibilidad visual ni operatividad real.

## Compatibilidad observada
- H7: Foundry 14.370; CSB 6.1.2; SocketLib 1.1.4.
- SocketLib 1.1.4 está verificado para Foundry 14.
- CSB 6.1.2 aparece verificado oficialmente hasta Foundry 14.369; H7 usa 14.370. No prueba incompatibilidad, pero requiere D3.
- Foundry 14.371 se publicó el 26-11-2026 con correcciones de seguridad. No actualizar en paralelo: mantener 14.370 para aislar D3 y planificar 14.371 aparte.

## Puerta operativa Forge — BLOQUEANTE
- Summon Import Wizard reemplaza el paquete del mismo ID (`meliaz-bridge-lab`) para toda la cuenta Forge, no sólo para H7.
- El usuario autorizó probar el candidato en H7; la importación no está lista mientras falten los respaldos y la revisión global.
- El export H7 disponible está registrado como incompleto respecto de compendios externos y Assets Library. Por ello no autoriza pruebas mutativas.
- Antes de importar: exportar el LAB actual para rollback, completar respaldo H7 con compendios externos y Assets Library, y revisar qué otros mundos tienen activo el mismo ID. Preservar H6.
- El módulo instalado conserva el título `NO H6/H7`; no retirar esa advertencia sin resolver su procedencia.
- H7 es laboratorio de pruebas, pero no se trata como desechable.
- Bridge estable 0.24.203 permanece inactivo; no activar ambos Bridges.

## Decisiones / Pendientes / Fuentes / Cambios
**Decisiones:** mantener centro informativo y barra LVDM original de tres controles; no cambiar reglas ni callbacks; no actualizar Foundry durante D3.
**Pendientes:** completar respaldos y revisión de mundos; importar sólo después; D3 GM/jugador; visibilidad DOM; Actuar; callbacks; multicliente y persistencia.
**Fuentes:** paquete LAB 6.25; checkpoint LAB 6.24; diagnóstico H7 2026-11-29; API Foundry V14; ficha de compatibilidad CSB 6.1.2 y SocketLib 1.1.4.
**Cambios al Maestro / Bridge estable / CI137 / mundo / compendios:** NINGUNO.
**Instalación:** NINGUNA.
**Estado:** candidato reducido preparado; D3 pendiente.
