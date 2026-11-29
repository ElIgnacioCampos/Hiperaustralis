# CORE / CI137 — Armas a dos manos y Escudo · 29-11-2026 · v01

## Decisión autoral
Anotar las armas de dos manos para impedir que sumen Escudo mientras se emplean. No introducir un subsistema de manos, acciones adicionales ni penalizadores. No extender la incompatibilidad a otras Defensas.

## Cotejo inicial
- ARM-11 Hacha de dos manos (utacTITGbR2IGTqs): descripción existente exige ambas manos.
- Propuesta de clasificación: ARM-07 Bastón de combate (DYLtTWt2LeXGYvG7), ARM-14 Lanza larga (UEjClr8xQiDH77h1), ARM-16 Arco y Flecha (cotejar ID vigente; el export histórico 8D8YGQR5iuPKMqo0 se llama Arco simple). Confirmar clasificación con autor antes de aplicar.
- ARM-17 Flecha: LEGADO redundante, excluida del repertorio vigente según decisión autoral anterior.
- DEF-03 / COM-06 Escudo nórdico: único escudo de mano identificado en catálogo cotejado. DEF-05 / COM-08, antiguo rótulo Escudo de cuero, corresponde a Coraza Chiu-Chiu; no tratarla como escudo de mano.

## Implementación pendiente
Cotejar catálogo vigente completo y reliquias bélicas. Propuesta técnica: marca booleana de uso a dos manos en armas correspondientes; usarla sólo para excluir la contribución del Escudo en el contexto en que se emplea el arma. No impedir poseer o transportar ambos. No decidir nombre de campo ni fórmula hasta revisar esquema Bridge y CORE. No modificar Items ni runtime en este frente visual.

## Fuentes
Estado Maestro ACTUAL consultado; no contiene clasificación explícita recuperada. source/items/armas/{07_baston_combate,11_hacha_dos_manos,14_lanza_larga,16_arco_simple}.json; docs/AUDITORIA_DEFENSAS_2026-11-12.md; docs/CI137_COTEJO_DEFENSAS_FLORA_2026-11-24_v01.md; docs/CI137_QA13_DEFENSAS_ICONOS_CHECKPOINT_2026-11-27.md.

Maestro, main, Foundry, Bridge: sin cambios. Traspasar a CORE/LAB para cierre y validación de implementación.