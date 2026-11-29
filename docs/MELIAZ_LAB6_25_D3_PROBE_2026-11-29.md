# MELIAZ LAB 6.25.1 CORE3 — D3 de Actuar y LVDM

**29-11-2026 · Diagnóstico de sólo lectura · NO INSTALAR / NO PROMOVER**

## Fuente exacta
- Paquete reducido: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_ACTUAR_LVDM3_NO_INSTALAR_20261129.zip`
- SHA-256: `28800cec541ff7668f4aace4c1362bc11f91c8153efa6086b2d6c2c39463b98a`
- Paquete base inspeccionado: LAB 6.25, SHA-256 `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`
- Versión reducida: `0.24.206-lab.6.25.1-core3`
- CRC: PASS, 89 entradas.

## Aislamiento del frente
Este corte atiende sólo:
1. Centro Actuar: Newén actual/4 y Aguante actual/Ñeque.
2. Barra LVDM original, GM-only: Combate, Descanso y Kawín.

Se excluyen el nuevo menú LVDM Territorio/Temporada, la integración Agregar Trokero, sus datos/generador y los minijuegos. Se conserva la funcionalidad preexistente Territorio de la hoja Kona, sin modificarla. `kawin.js` permanece byte a byte idéntico.

## Qué cambia
- `round-marker.js` conserva el núcleo informativo y el ID CSS versionado `ha-round-marker-style-lab625`.
- `bridge.js` conserva la guarda contra Bridge estable, el hook `getSceneControlButtons`, el diagnóstico de arranque/hook y el refresco en `ready`/ `canvasReady`.
- Se elimina la importación de `lvdm-tools.js` y sus dos herramientas nuevas, para que la barra vuelva a contener exactamente tres controles.
- El parche reproducible está en `patches/MELIAZ_LAB6_25_1_CORE3.patch`.

## QA local
- Sintaxis JS: 7/7 PASS.
- Prueba estructural Actuar/LVDM: 5/5 PASS.
- Regresión marcador: 19/19 PASS.
- Manifest JSON: válido.
- ZIP CRC: PASS.

Estas pruebas son locales/simuladas. No certifican Foundry runtime.

## D3 pendiente
Ejecutar el probe `tools/foundry/meliaz_lab625_d3_probe.js` como GM y como jugador asignado, con Actuar abierto en la sesión del jugador. El probe deja el resultado en `window.__MELIAZ_D3_ACTUAR_LVDM_CORE3__` y no escribe Actors, escenas, Combats, Items, flags ni settings.

Criterios:
- GM: grupo registrado, visible y exactamente tres controles.
- Jugador: grupo ausente.
- Actuar: núcleo visible, centrado, con Newén/Aguante coincidentes con los props del Actor.
- Si el grupo está registrado pero no aparece en DOM, el fallo está después del hook; si no se registra, revisar carga/guardas/hook.
- Luego probar callbacks, sincronización multicliente y persistencia.

## Estado
**No instalar todavía.** No se ha ejecutado Foundry D3. No se modificaron Maestro, Bridge estable, CI137, mundo ni compendios. Esta rama contiene probe, parche y documentación; no es un espejo completo del código fuente del ZIP y no debe usarse como paquete instalable.
