# MELIAZ LAB 6.25.1 CORE3 — Checkpoint de aislamiento

**29-11-2026 · CANDIDATO TÉCNICO · NO INSTALAR**

## Objetivo
Prioridad única: resolver el centro Newén/Aguante de Actuar y hacer visible/operativa la barra LVDM original. Los minijuegos quedan posteriores. Este corte no mezcla el nuevo contexto LVDM de Territorio/Temporada ni Trokeros.

## Base y trazabilidad
- Paquete base inspeccionado: LAB 6.25, SHA-256 `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`.
- Paquete reducido: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_ACTUAR_LVDM3_NO_INSTALAR_20261129.zip`.
- SHA-256: `28800cec541ff7668f4aace4c1362bc11f91c8153efa6086b2d6c2c39463b98a`.
- `kawin.js` conservado byte a byte; sus tres controles y callbacks no cambian.

## Cambios
1. Actuar conserva Newén actual/4 y Aguante actual/Ñeque; CSS ID versionado `ha-round-marker-style-lab625`. No se escriben recursos.
2. LVDM conserva `hiperaLvdm` con Combate, Descanso y Kawín; diagnóstico de hook/arranque y refresco en `ready`/`canvasReady`.
3. Se retiran del LVDM nuevo Territorio/Temporada y Agregar Trokero; se excluyen sus módulos/datos/generador. La función preexistente Territorio de la hoja Kona queda intacta.
4. No minijuegos. No cambios a Bridge estable, Maestro, CI137, compendios ni mundo.

## QA local
- Sintaxis JS: 7/7 PASS.
- Actuar/LVDM estructural: 5/5 PASS.
- Regresión del marcador: 19/19 PASS.
- JSON módulo: válido.
- CRC ZIP: 89 entradas PASS.
- Foundry D3: PENDIENTE.

## D3 pendiente
- Visibilidad DOM real GM y ausencia jugador.
- Centro Actuar visual, alineación y valores.
- Operatividad de los tres controles.
- Sincronización multicliente y persistencia tras recarga.

## Decisiones / Pendientes / Fuentes / Cambios
**Decisiones:** conservar la barra LVDM de tres controles y el centro informativo; no cambiar reglas ni callbacks.
**Pendientes:** D3 Foundry; si el grupo está registrado pero no renderizado, localizar el fallo posterior al hook.
**Fuentes:** paquete LAB 6.25 SHA indicado; checkpoint LAB 6.24; API Foundry V14.
**Cambios al Maestro / Bridge estable / CI137 / Foundry / compendios:** NINGUNO.
**Instalación:** NINGUNA.

**Nota de GitHub:** esta rama contiene probe, parche y documentación; no es un espejo completo del código fuente del ZIP y no debe usarse como paquete instalable.
