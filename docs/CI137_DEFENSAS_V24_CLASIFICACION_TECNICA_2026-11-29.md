# CI137 — Defensas v24 · clasificación técnica

**29-11-2026 · PATCH PLAN PREPARADO · NO APLICADO · NO-INSTALL**

## Autoridad
- Estado Maestro recuperado: `/Hiperaustralis/00_MASTER/00_ESTADO_MAESTRO_HIPERAUSTRALIS_RPG_ACTUAL.md`, ACTUAL 2026-11-29. No está identificado como v61; la referencia v61 del checkpoint V44 fue un error de rotulación.
- Regla CORE de Armadura permanece cerrada; este trabajo no modifica su mecánica ni el Maestro.
- Defensas v23 prevalece sobre hipótesis anteriores v05–v08.

## Catálogo
**11 Defensas activas:** COM-03/Makün, COM-05/Capa Selk'nam, COM-06/Escudo nórdico, COM-08/Peto de Chiu-Chiu, COM-10/Celada, COM-11/Coraza de Lasana, COM-12/Armadura acolchada Chimú, H01/Casco rígido de Pica, H04/Capucha de fibra, H06/Peto de cuero y H07/Espaldar de cuero.

**Cuatro registros fuera del catálogo activo:**
- COM-07 / `HADEF04Casco0001`: Casco con insignia; banco de recursos.
- H01b / `uM1FCC5l7Lbx8sRa`: variante gráfica de H01; no Item funcional adicional.
- H03 / `ThGITBgBJNBwJ6o2`: imagen de un individuo; no H01c; familia/destino sin resolver.
- COM-03b / `bMbwzRsasVa6zxAM`: manta surandina doblada; banco misceláneo, fuera de Combate.

COM-11b es variante gráfica B del mismo Item COM-11; no crea segunda pieza funcional. Tañaña (DEF-06 / COM-09) sigue sin binario aprobado recuperado: no placeholder ni regeneración.

**Límite de evidencia:** el cotejo v23 audita el índice QA13.2 (227 Items / 15 registros de Defensa), no una relectura de los documentos Item desde LevelDB. Los marcadores de los cuatro registros constan en sus JSON fuente/staging; antes de aplicar el patch hay que leer los cuatro documentos exactos de QA13.2/V44 y validar precondiciones.

## Hallazgo Bridge
Se compararon fuentes LAB 6.23 y LAB 6.25. Las funciones `inferHiperaItemKind`, `konaCompendiumIndexKind` y `konaPickerPacks` son idénticas byte por byte en ambas versiones.

El selector de Defensa admite sólo `kind === "defensa"`. El Bridge clasifica por cualquiera de estos marcadores:
1. `flags.meliaz-bridge-lab.kind`
2. `flags.meliaz-bridge.kind`
3. Presencia de `flags.hiperaustralis-defensas`
4. `system.props.hipera_tipo = "defensa"`

Una nota externa que marque un Item como banco/variante no basta: los marcadores mantienen su clasificación activa.

## Patch mínimo propuesto (no aplicado)
En los cuatro registros excluidos:
- quitar `system.props.hipera_tipo` si vale `defensa`;
- quitar `flags.meliaz-bridge.kind` si vale `defensa`;
- quitar íntegramente `flags.hiperaustralis-defensas` (su procedencia se conserva en sidecar);
- quitar `flags.meliaz-bridge-lab.kind` sólo si existe y vale `defensa`.

Preservar IDs, nombres, `type`, plantilla, descripciones, procedencia, `img`, carpetas, orden, ownership, referencias y todo campo no mencionado. No borrar Items ni binarios. Resultado esperado: `inferHiperaItemKind → null`; `konaCompendiumIndexKind → ""`; exclusión del selector de Defensas. Simulación estática: 4/4. No es D3 ni lectura LevelDB.

No existe selector `recurso/banco` en el Bridge recuperado. El patch deja esos Items en el compendio bruto, sin incorporarlos a selectores tipados. Un acceso player-facing al banco sería un frente LAB separado.

## Pendientes
- Releer los cuatro documentos exactos dentro de QA13.2/V44.
- Recuperar el ZIP Bridge 6.25.1 CORE3 citado por V44; no localizado en la carpeta BRIDGE ni en el kit v02. Revalidar el patch contra ese binario antes de aplicarlo.
- COM-11: la identidad Coraza de Lasana está aprobada, pero la ruta sigue llamándose `COM-11_CORAZA_CHIU_CHIU_256.webp`. Propuesta: añadir alias byte-idéntico `COM-11_CORAZA_LASANA_256.webp`, conservar la ruta antigua y cambiar `img` sólo en candidato posterior con QA. No aplicado.
- Recuperar Tañaña/COM-09.
- D3 aislado y puerta Forge siguen pendientes.

## Cambios
Estado Maestro: ninguno. Foundry/Bridge/mundo/main: ninguno. V44: sin cambios.

**Informe completo y manifiesto:** Biblioteca `/Hiperaustralis/CI137/Candidato_unificado_v02/`:
- `CI137_DEFENSAS_V24_CLASIFICACION_TECNICA_2026-11-29.md`
- `CI137_DEFENSAS_V24_CLASIFICACION_PATCH_PLAN_2026-11-29.json`
