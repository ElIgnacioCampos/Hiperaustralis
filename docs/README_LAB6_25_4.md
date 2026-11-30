# MELIAZ Bridge LAB 6.25.4 CORE5

**Candidato técnico · NO INSTALAR · D3 pendiente.**

## Identidad
- ID: `meliaz-bridge-lab`.
- Versión: `0.24.206-lab.6.25.4-core5`.
- Base: LAB 6.25 exacto; capa intermedia 6.25.3 documentada, sin ZIP independiente.
- Requisitos: Foundry VTT ≥14.370, Custom System Builder ≥6.1.2 y SocketLib.
- Conflicto: nunca activar simultáneamente con `meliaz-bridge` estable.

## Cambios integrados
- Actuar muestra dos celdas independientes: Newén y Aguante actuales, sin denominadores ni marco exterior; cada celda conserva su borde.
- Steppers Newén/Aguante delegan desde la raíz estable de ApplicationV2. Límites Newén 0–4 y Aguante 0–Ñeque.
- Descanso se retira de la hoja Kona y permanece en LVDM.
- LVDM conserva cinco controles GM-only: Combate, Descanso, Kawín, Territorio y Agregar Trokero.
- Marcador persistente muestra `Ronda N`.
- Selección de Rival usa el targeting nativo de Foundry (`game.user.targets` / `targetToken`); no incorpora doble clic propio.
- Iconografía preservada. No se han redibujado ni recomprimido assets.

## Fuente y construcción
La fuente runtime está en `module/meliaz-bridge-lab/`. El constructor común es `tools/foundry/meliaz_bridge_lab_build.py`; acepta `--source-dir` y valida manifiesto, identidad, recursos y hashes. El workflow `.github/workflows/meliaz-bridge-lab-6254-core5.yml` construye un ZIP y publica un artefacto de Actions; no instala ni despliega en Forge.

## QA
Ver `qa/QA_LAB6_25_4_CORE5.json`, las pruebas activas y `docs/GUIA_D3_LAB6_25_4.md`. Las pruebas Node son simuladas/estáticas; no sustituyen D3 real de Foundry.
