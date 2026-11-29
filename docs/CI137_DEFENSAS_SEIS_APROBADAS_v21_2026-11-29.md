# CI137 — Defensas · seis limpiezas aprobadas · v21

Fecha: 29-11-2026.

## Decisión autoral
El autor aprueba las seis limpiezas v01 de COM-03, COM-05, COM-06, COM-08, COM-10 y COM-12.

| Código | Pieza | Píxeles alfa modificados | Estado |
|---|---|---:|---|
| COM-03 | Makün mapuche | 649 | APROBADA |
| COM-05 | Capa Selk'nam | 865 | APROBADA |
| COM-06 | Escudo nórdico | 592 | APROBADA |
| COM-08 | Peto de Chiu-Chiu | 573 | APROBADA |
| COM-10 | Celada mapuche | 0 | APROBADA; no necesitaba limpieza |
| COM-12 | Armadura acolchada Chimú | 566 | APROBADA |

## Verificación técnica
- Se preservaron los binarios originales.
- RGB idéntico entre original y candidato en las seis piezas.
- Sólo se modificó alfa de residuos de muy baja opacidad alejados de la silueta.
- No hubo regeneración, redibujo, cambio de silueta ni cambio de proporciones.
- Los seis WebP candidatos conservan sus dimensiones nativas (256 × 256 px).

## Artefactos
- ZIP: `CI137_DEFENSAS_SEIS_APROBADAS_v21_NO_INSTALAR.zip`
- SHA-256: `87753c958df795f3bb1e2efca9cbefbf6d1c44be934c59f10ff76d3e2deca21f`
- Lámina: `CI137_DEFENSAS_SEIS_APROBADAS_LAMINA_v21.png`

## Decisiones previas preservadas
- COM-03b Manta surandina: banco misceláneo de recursos por usar; representación puesta sobre personaje; no es Defensa.
- H01 casco rígido aprobado; H01b casco emplumado variante; H01c casco sobre capucha variante de presentación propuesta.
- COM-07 casco con insignia: banco de recursos.
- Coraza de Lasana: COM-11 principal y versión histórica como variante B.
- Capucha protectora, Peto surandino y Espaldar surandino aprobados en limpiezas previas.

## Estado de integración
Este cierre es exclusivamente gráfico. No instalar ni modificar Foundry, Bridge, runtime, catálogo activo ni Estado Maestro. Pendiente auditoría final de IDs/rutas y de la clasificación funcional (p. ej. defensas a dos manos / escudo) en su frente correspondiente.