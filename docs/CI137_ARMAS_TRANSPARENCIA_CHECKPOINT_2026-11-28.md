# CI137 — Armas: auditoría de transparencia y primera intervención

**Fecha:** 28-11-2026  
**Estado:** candidato técnico; aprobación visual pendiente. No instalado.  
**Rama:** `work/ci137-armas-transparencia-20261128`

## 1. Fuentes recuperadas

- `HIPERAUSTRALIS_CI137_QA13_DEFENSAS_ICONOS_LAB.zip` — paquete exacto, SHA-256 `e15adea668c5e12da8626d5dc784451613c915f93119e01acac941d54252eb62`.
- `AUDITORIA_ENTREGA_MELIAZ_CI137_20261128_v05.json` — inventario de 227 Items; 20 con `family=arma`.
- `CI137_QA13_DEFENSAS_ICONOS_CHECKPOINT_2026-11-27.md` — preserva las fuentes históricas, declara 19 candidatos de Armas pendientes de aprobación visual y distingue el Cuchillo de piedra aprobado.
- `CI137_ARMAS20_RESCATE_VERIFICADO_20261122.json` — recuperación histórica 20/20 de las imágenes 512×512.

## 2. Hallazgo

La opacidad no está en una sola referencia:

- Los 20 campos `img` del candidato CI137 v05 tienen RGBA y canal alfa.
- De esos 20, 19 son candidatos visuales recuperados, pendientes de aprobación individual; Cuchillo de piedra tiene aprobación autoral para su imagen 256×256.
- Los 20 campos `flags.hiperaustralis-sheet.background` siguen apuntando a imágenes históricas 512×512 RGB, sin canal alfa.

Por eso puede verse una ilustración transparente en el icono y, aun así, persistir una imagen opaca en el fondo de la ficha.

No se reemplazan los 19 candidatos por iniciativa propia. Tampoco se confunde el Cuchillo de piedra aprobado con el arte histórico del Cuchillo lítico. Las fuentes originales quedan intactas.

## 3. Primera intervención localizada — Cuchillo de hueso

- Item: `Iol01RpIqlQxSTMr`.
- Fuente: `assets/historico/armas/02_cuchillo_hueso.webp`.
- SHA-256 fuente: `0dd1c27eb9d70300a3d431c82141a6e9091f1bf26dfbfe35ac7b2b2446dc1209`.
- Resultado: `02_CUCHILLO_HUESO_ALPHA_CANDIDATO_v01.webp`, 512×512 RGBA.
- SHA-256 resultado: `8fb81d2a6be510edb529e065f6dc2d92d8eaa7274939121b383573da842adb8b`.
- Transparencia: 235.264 píxeles totalmente transparentes; 865 de alfa parcial; 26.015 opacos.
- QA visual: composición sobre blanco y gris neutro PASS; silueta, proporciones, textura y dibujo preservados.

El original no se sobrescribe. La salida está guardada en Biblioteca: `/Hiperaustralis/CI137/Armas/Transparencia/`.

## 4. Alcance que queda expresamente intacto

- No se modificaron `img`, `flags.hiperaustralis-sheet.background`, Items, packs LevelDB, módulo, mundo ni Bridge.
- No se instaló nada en Foundry.
- No se promovieron los 19 candidatos visuales.
- No se alteró el Cuchillo de piedra aprobado.
- No se intervino ARM-11, ARM-12 ni ARM-13, que conservan pendiente de revisión de arte final.

## 5. Siguiente paso

Tras aprobar este tratamiento, repetir la misma operación técnica sobre la siguiente arma, una por vez. Sólo después de revisar las salidas se prepara el delta de referencias de CI137 y, por separado, el de cualquier compendio legado. No sobrescribir las fuentes históricas ni mezclar packs con IDs distintos.

## 6. Decisiones / pendientes / fuentes / cambios

**Decisiones:** preservar arte histórico; quitar sólo el fondo negro conectado al borde; mantener 512×512; conservar alfa suave de borde; no regenerar.

**Pendientes:** aprobación del Cuchillo de hueso; continuar con las siguientes armas; decidir la actualización de `background` en CI137; reconciliar por ID el compendio legado `world.armas`.

**Fuentes:** paquete QA13, auditoría CI137 v05, checkpoint QA13 y rescate ARMAS20.

**Cambios al Maestro:** ninguno.
