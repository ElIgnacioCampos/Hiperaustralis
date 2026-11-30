# MELIAZ LAB 6.25.4 CORE5 — Actuar + LVDM + Marcador

**Fecha:** 2026-11-30  
**Estado:** candidato completo para Summon Import Wizard; D3 runtime pendiente.  
**Module ID:** `meliaz-bridge-lab`  
**Versión:** `0.24.206-lab.6.25.4-core5`  
**ZIP SHA-256:** `32b793a422c1bf0fdcfbe31d739242f34fd732f29d414d80f22fee92734f4bd7`

## Continuidad y alcance

Se integra el diseño de Actuar aprobado en LAB 6.25.2 con el bloque LVDM de LAB 6.25.3. No se modifica el Estado Maestro, el Bridge estable, CI137, el mundo Foundry ni los compendios.

## Cambios incluidos

- Actuar muestra dos celdas independientes: Newén y Aguante.
- Cada celda muestra el valor actual, sin denominador.
- No hay marco exterior; cada celda conserva su borde individual.
- Steppers Newén/Aguante +/- delegados desde la raíz estable de ApplicationV2 en fase de captura.
- Descanso se elimina de la ficha y permanece exclusivamente en LVDM.
- LVDM GM-only con cinco controles: Combate, Descanso, Kawín, Territorio y Agregar Trokero.
- Grupo nativo `hiperaLvdm`, orden 4, registrado en `getSceneControlButtons` y respaldado en `ready`/`canvasReady`.
- Marcador persistente muestra Ronda N.
- Objetivo: un único Rival, leído desde `game.user.targets`; ayuda contextual para Seleccionar objetivos/T. No se añade gesto doble clic propio.
- Iconografía y assets del Bridge preservados; no hay cambios visuales de iconos.

## QA local

- 11/11 archivos JavaScript: `node --check` PASS.
- LVDM: cinco controles presentes en prueba unitaria.
- Planner Newén/Aguante: 9 casos PASS.
- Aserciones estáticas: 13/13 PASS.
- Foundry runtime D3: pendiente; no se afirma verificación visual ni multicliente.

## Forge

Summon Import Wizard reemplaza el mismo module ID para toda la cuenta, no sólo H7. Antes de importar, respaldar H7, Assets Library y otros mundos que usen el módulo; preservar H6. No activar simultáneamente `meliaz-bridge` estable y `meliaz-bridge-lab`.

## Registro

Decisiones: Actuar dos celdas simples; Descanso sólo LVDM; cinco controles LVDM; marcador con ronda; objetivo nativo.  
Pendientes: D3 GM/jugador, inspección visual, callbacks y multicliente.  
Fuentes: LAB 6.25.2 CORE4, LAB 6.25.3 candidato, documentación oficial Foundry v14.  
Cambios al Maestro: ninguno.
