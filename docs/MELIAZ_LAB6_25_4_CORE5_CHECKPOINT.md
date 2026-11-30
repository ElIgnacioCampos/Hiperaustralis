# MELIAZ LAB 6.25.4 CORE5 — Actuar + LVDM + Marcador

**Estado:** paquete completo para Summon Import Wizard; QA local pendiente de D3 runtime.

## Integración
- Actuar: dos celdas independientes Newén/Aguante, valor actual sin denominador, sin marco exterior; cada celda conserva su propio borde.
- Newén/Aguante ±: delegación en fase de captura desde la raíz estable ApplicationV2; límites Newén 0–4 y Aguante 0–Ñeque.
- Descanso: retirado de la hoja; sólo en LVDM.
- LVDM: cinco controles GM-only (Combate, Descanso, Kawín, Territorio, Agregar Trokero), orden 4; registro nativo y respaldo sobre el registro vivo en ready/canvasReady.
- Marcador: muestra Ronda N en el encabezado persistente.
- Objetivo: sólo un Rival; lectura de game.user.targets y hook targetToken. Se explica el uso de Select Targets/T. No se crea doble clic propio.
- Iconografía: assets y recursos visuales preservados, sin cambios.

## QA
- La estructura del módulo conserva ID, dependencias y archivos no tocados de LAB 6.25.3.
- El layout Actuar procede exactamente del ajuste aprobado 6.25.2.
- Foundry runtime D3 aún debe comprobarse tras importar en una copia aislada.

## Forge
El Wizard reemplaza `meliaz-bridge-lab` para toda la cuenta Forge, no sólo H7. Antes de importar en la cuenta, respaldar H7, Assets Library y otros mundos que usen el módulo; preservar H6. No activar simultáneamente con `meliaz-bridge`.


## Reconciliación de fuente (2026-11-30)
La base exacta es el ZIP LAB 6.25 (`15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`). 6.25.3 es una capa documentada por manifiesto, no un ZIP independiente. Frente al manifiesto 6.25.3, 205 archivos coinciden, tres cambian y la ruta antigua del WebP de SEÑALIZAR se corrige sin alterar sus bytes. La fuente pública del módulo excluye los documentos internos de continuidad; conserva íntegros los 84 archivos runtime.
