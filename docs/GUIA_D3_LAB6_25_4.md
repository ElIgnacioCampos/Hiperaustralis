# D3 — MELIAZ LAB 6.25.4 CORE5

**Objetivo:** verificar el candidato en Foundry real. El QA Node no certifica interfaz, callbacks, permisos ni multicliente.

## Antes de importar
1. No usar H6/H7 de producción.
2. El Summon Import Wizard reemplaza `meliaz-bridge-lab` para toda la cuenta Forge, no sólo para un mundo.
3. Antes de importar: respaldo completo H7, Assets Library y todos los mundos que usan el ID; preservar H6.
4. Nunca activar `meliaz-bridge` y `meliaz-bridge-lab` simultáneamente.
5. Probar en copia aislada y con Foundry ≥14.370, CSB ≥6.1.2 y SocketLib activo.

## Secuencia D3

### A. Arranque — GM y jugador
- Confirmar `meliaz-bridge-lab` activo y versión `0.24.206-lab.6.25.4-core5`.
- Confirmar Bridge estable inactivo en ese mundo.
- Confirmar SocketLib y CSB disponibles.
- Ejecutar `tools/foundry/meliaz_lab6254_d3_probe.js` en consola. El probe sólo lee estado y DOM.

### B. Barra LVDM — GM / jugador
- Como GM deben aparecer exactamente cinco controles: Combate, Descanso, Kawín, Territorio y Agregar Trokero.
- Como jugador no debe aparecer el grupo `hiperaLvdm`.
- Cambiar escena y volver; verificar que el grupo sigue registrado y que sus títulos se refrescan.

### C. Actuar y recursos
- Iniciar combate en la copia y abrir Actuar.
- Verificar dos celdas separadas: Newén y Aguante, valor actual solamente, sin denominador.
- Confirmar que no hay marco exterior ni hitbox de acción en el centro; cada celda conserva su borde.
- Abrir hoja Kona: Newén/Aguante ± visibles; Descanso ausente.
- Probar límites: Newén 0–4; Aguante 0–Ñeque. Un clic cambia una unidad; no hay doble aplicación al reconstruir CSB.

### D. Marcador
- Confirmar encabezado `MELIAZ · Combate · Ronda N`.
- Probar avance de ronda, cierre y sincronización entre GM/jugador.
- Confirmar que las acciones pendientes no provocan rollover prematuro.

### E. Rival
- Seleccionar un Rival mediante Select Targets o tecla T de Foundry.
- Confirmar actualización de `game.user.targets` y evento nativo `targetToken`.
- Confirmar que la hoja identifica un solo objetivo y no usa un doble clic personalizado.

### F. Multicliente
- Dos sesiones separadas: GM y jugador.
- Repetir visibilidad LVDM, Actuar, steppers, marcador y selección de Rival.
- Verificar sincronización, ausencia de duplicados y ausencia de escrituras inesperadas.

## Registro
Guardar el reporte del probe como `D3_LAB6_25_4_CORE5_GM.json` y `D3_LAB6_25_4_CORE5_PLAYER.json`, más capturas de Actuar/LVDM. Cualquier FAIL detiene promoción. D3 PASS no autoriza por sí solo importación de cuenta ni promoción a estable.
