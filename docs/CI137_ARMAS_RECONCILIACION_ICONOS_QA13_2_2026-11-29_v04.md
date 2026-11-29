# CI137 — Recuperación de iconos QA13.2 · v04 · 29-11-2026

El lote histórico alfa v01 queda en cuarentena (v03). Inspección binaria de QA13.2: contiene 20 fondos históricos RGB512, idénticos por SHA a respaldo ARMAS20 del 18-11, y 20 iconos RGBA256 con alfa real (19 bajo assets/iconos-candidato/armas, Cuchillo de piedra aprobado bajo assets/armas/webp256). Comparativa visual: Garrote (06), Maza (08), Arco y flechas (16), armas 11–13 y otros muestran diseño distinto del fondo histórico. No asumir que los iconos candidatos son los maestros aprobados sin cotejar con Pack A y respaldos 9-11.

## Rescate exacto
- Fuente: HIPERAUSTRALIS_CI137_QA13_2_TURIANOS_TRIDENTE_ERH_NO_INSTALL.zip SHA256 a0edf01a87ea28285c5e821bc7fd55f4a7ca7dcf8e8a699696444194c105750b.
- ZIP de extracción exacta (20 WebP sin cambios, manifiesto SHA/alfa, comparativa): CI137_ARMAS_ICONOS_QA13_2_RESCATE_EXACTO_v01_NO_INSTALL.zip SHA256 8e0dce9ffc6bade1a8542e14883c1707d8c9c4fdd656eb43c1e7e407c5a1acb5. Biblioteca libfile_05c898977d5c8191958ea25eff5188b7.
- 20/20 alfa presente; no normalizar ni escalar los iconos a 512 por iniciativa propia. ARM-07 tiene 22048 píxeles parcialmente transparentes: revisar matte residual.
- Aprobación confirmada sólo para icono Cuchillo de piedra; la aprobación de transparencia del fondo histórico del Cuchillo de hueso no acredita vigencia artística.

## Autoridad pendiente
Conversaciones 9-11 registran Pack A ARM-01–10 consolidado v03, Maza de Combate vicús aprobada, ARM-11–13 transparentes, Arco y Flecha reemplaza ARM-16 y ARM-17 separado. Buscar ZIP exacto HIPERAUSTRALIS_PACK_A_ARMAS_01-10_CONSOLIDADO_v03.zip, ARMAS_HIPERAUSTRALIS_01-13_WEBP256_TRANSPARENTES_v01.zip, RESPALDO_ARM_11-13_PNG1024_WEBP256.zip y candidato 0.4.85 ARMAS_01-20. No localizados en búsquedas realizadas en Biblioteca y Drive. Comparar los 19 candidatos con esos maestros; no declarar identidad binaria sin fuente.
 
## Pendientes
Verificar los iconos recuperados frente al arte aprobado y determinar uso del mismo arte para background (preferir recuperar maestros de resolución mayor). No alterar IDs, rutas, packs, Foundry, Bridge, main, Maestro. Sin instalación.
