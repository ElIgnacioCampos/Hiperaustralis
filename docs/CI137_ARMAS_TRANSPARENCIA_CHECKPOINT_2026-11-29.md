# CI137 — Transparencia de imágenes de Armas · checkpoint v01

**Fecha:** 29-11-2026  
**Rama:** `work/ci137-armas-transparencia-20261128`  
**Estado:** dos intervenciones localizadas; una aprobada visualmente y una pendiente. Sin integración.

## Decisiones y resultados

### 1. Cuchillo de hueso — APROBADO
- Item: `Iol01RpIqlQxSTMr`.
- Fuente: `assets/historico/armas/02_cuchillo_hueso.webp`.
- SHA-256 fuente: `0dd1c27eb9d70300a3d431c82141a6e9091f1bf26dfbfe35ac7b2b2446dc1209`.
- Candidato aprobado: `02_CUCHILLO_HUESO_ALPHA_CANDIDATO_v01.webp`.
- SHA-256: `8fb81d2a6be510edb529e065f6dc2d92d8eaa7274939121b383573da842adb8b`.
- Aprobación explícita del usuario: 29-11-2026.
- No integrado ni instalado.

### 2. Cuchillo metálico — CANDIDATO v01
- Item: `Ri1XmMCXqdIJbK3s`.
- Fuente exacta del paquete QA13: `assets/historico/armas/03_cuchillo_metalico.webp`.
- SHA-256 del paquete: `e15adea668c5e12da8626d5dc784451613c915f93119e01acac941d54252eb62`.
- SHA-256 de la fuente: `22af104de40599f45de2c867f3f49d20dffa1d244fcf8128b689a7c307d9fdb9`.
- Candidato: `03_CUCHILLO_METALICO_ALPHA_CANDIDATO_v01.webp`.
- SHA-256: `ffa42dc482afb214fcf8dc543f415ee980d556288ac8b40ec52232e4a53b16e7`.
- 512 × 512 RGBA; 233.471 transparentes; 3.681 parciales; 24.992 opacos.
- Método: fondo oscuro RGB ≤40, flood fill de 4 conectividades desde borde; franja de transición de radio 4 px; alfa estimado por proyección sobre color opaco vecino.
- RGB de todos los píxeles opacos idéntico a la fuente.
- Aprobación visual: pendiente.

## Estado global de auditoría
La auditoría del 28-11 identificó 20 armas: 20 campos `img` con alfa y 20 campos `flags.hiperaustralis-sheet.background` RGB 512 × 512 sin alfa. Esta tarea corrige únicamente el fondo de ficha; no reemplaza iconos `img`.

## Pendientes
1. Recibir aprobación o corrección del Cuchillo metálico v01.
2. Continuar con el siguiente fondo, una imagen por vez.
3. Tras revisar los 20 candidatos, preparar delta de referencias por ID para CI137.
4. Reconciliar por ID el compendio legado `world.armas`.
5. Ejecutar QA en Foundry aislado antes de cualquier promoción.

## Fuentes
- `HIPERAUSTRALIS_CI137_QA13_DEFENSAS_ICONOS_LAB.zip` (SHA-256 indicado arriba).
- `CI137_ARMAS_TRANSPARENCIA_AUDIT_2026-11-28.json`.
- `CI137_ARMAS_TRANSPARENCIA_CHECKPOINT_2026-11-28.md`.
- `02_CUCHILLO_HUESO_ALPHA_CANDIDATO_v01.md`.
- `03_CUCHILLO_METALICO_ALPHA_CANDIDATO_v01.md`.

## Cambios al Maestro / producción
Ninguno. Sin cambios a `main`, packs, módulo productivo, mundo, Bridge ni instalación Foundry.
