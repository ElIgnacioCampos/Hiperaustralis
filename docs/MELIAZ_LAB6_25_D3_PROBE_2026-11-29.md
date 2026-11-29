# MELIAZ LAB 6.25 — D3 probe Actuar + LVDM
**29-11-2026 · Diagnóstico de sólo lectura · NO INSTALAR / NO PROMOVER**

## Fuente exacta
- Candidato: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25_ACTUAR_LVDM_TROKEROS_TDF_NO_INSTALAR.zip`
- SHA-256: `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`
- Base LAB 6.24: `889992db00fbf910ec5c9e09a121e9bb0f055bf34ce17a458bd5e15b017372ec`
- CRC: PASS; 192 entradas.
- Esta rama añade sólo el probe y su registro. No sincroniza ni sustituye el código del ZIP en `module/meliaz-bridge`.

## QA local reejecutado
- `node --check`: todos los JavaScript del candidato, PASS.
- Regresión Actuar/controles base: 5/5 PASS.
- Territorio/Trokero: 16/16 PASS.
- LAB 6.22 static: 18/18 PASS.
- El test `test_round_marker_lab622.mjs` conserva una expectativa anterior a LAB 6.23: rechaza toda ayuda de un Kona que ya actuó. La regla vigente permite esa ayuda cuando la acción pendiente es la última que cierra la ronda y reserva la primera participación de la ronda siguiente. Su fallo es una prueba obsoleta, no evidencia de regresión; debe actualizarse antes de declarar una suite global limpia.

## Entorno D3 de referencia
- Mundo de prueba: `hipera-7`.
- Foundry 14.370, CSB 6.1.2, SocketLib 1.1.4.
- El último estado runtime confirmado tenía Bridge estable 0.24.203 inactivo y LAB 6.17 activo. La barra LVDM de tres controles y el marcador se observaron visibles para GM. No afirmar que LAB 6.25 esté instalado: su D3 aún no se ha ejecutado.

## Procedimiento mínimo
1. En `hipera-7`, usar únicamente `meliaz-bridge-lab` 6.25; Bridge estable inactivo. No crear otro mundo.
2. Como GM, abrir consola y ejecutar `tools/foundry/meliaz_lab625_d3_probe.js`. Esperado: grupo `hiperaLvdm` visible y cinco controles: Combate, Descanso, Kawín, Territorio y Agregar Trokero.
3. Como jugador asignado a un Kona, abrir **Actuar** durante el combate y ejecutar el mismo probe. Esperado: el centro muestra Newén actual/4 y Aguante actual/Ñeque; el grupo LVDM no aparece al jugador.
4. Probar Newén y Aguante en valores actuales 0 y máximos, sin alterar datos de personajes reales: usar sólo los Actors de prueba ya disponibles.
5. No ejecutar Territorio ni Agregar Trokero en esta pasada. No probar persistencia tras recarga: el contexto 6.25 es deliberadamente memoria de sesión.

El probe comprueba cinco herramientas exactas, presencia del grupo en DOM, centro geométrico de Actuar, CSS versionado y coincidencia de los valores mostrados con los props del Actor seleccionado/asignado. No escribe Actors, escenas, Combats, Items, flags, settings ni estados de módulo. Deja el informe en `window.__MELIAZ_D3_ACTUAR_LVDM__`.

## Criterio
- LVDM GM: grupo y cinco controles registrados, visibles y presentes en DOM.
- LVDM jugador: grupo ausente.
- Actuar: centro presente, visible, con ambas etiquetas y dimensiones no nulas; valores coinciden con el Actor seleccionado/asignado.
- Registrar el informe GM y jugador. Si el objeto está registrado pero el DOM no lo muestra, el problema está en render/visibilidad de SceneControls; si no está registrado, revisar arranque, módulo activo, guardia del Bridge estable y ejecución del hook.

## Límites
No modifica Bridge estable, `main`, rama CI137/transparencia, Estado Maestro, compendios, Barra Kona ni Trafkintu. Mini juegos quedan para una fase posterior, después de cerrar este D3.
