# CI137 — Candidato acumulativo Armas + Defensas · V44

**Fecha:** 29-11-2026  
**Estado:** CANDIDATO NO-INSTALL · QA DE ARCHIVO PASS · D3 PENDIENTE  
**Base:** QA13.2 exacto, SHA-256 `a0edf01a87ea28285c5e821bc7fd55f4a7ca7dcf8e8a699696444194c105750b`

## Resultado

Se construyó un candidato acumulativo a partir del QA13.2 exacto, aplicando únicamente arte aprobado en rutas existentes:

- **Armas:** 18 iconos aprobados del consolidado v43. ARM-01 ya coincidía byte por byte y no se reemplazó. ARM-17 Flecha permanece LEGADO/excluida.
- **Fondo de Armas:** sólo el fondo del Cuchillo de hueso, aprobado expresamente, recibe transparencia. Los otros 19 fondos quedan intactos.
- **Defensas:** nueve reemplazos gráficos aprobados de v23.
- No se alteraron documentos, rutas, IDs, nombres, descripciones, propiedades, flags ni referencias.

## QA

| Control | Resultado |
|---|---:|
| Miembros base QA13.2 | 378 |
| Reemplazos de assets | 28 |
| Archivos QA añadidos | 5 |
| Miembros base intactos | 350 |
| Miembros candidato | 383 |
| Items / Actors / Journals modificados | 0 |
| module.json / LevelDB modificados | 0 |
| CRC candidato | PASS |
| CRC overlay | PASS |

Los 28 assets sustituidos se releyeron desde el ZIP generado y verifican como WebP RGBA. Los iconos de Armas son 256×256; el fondo aprobado del Cuchillo de hueso es 512×512; los cinco assets COM de Defensas son 256×256 y los cuatro históricos de Defensas son 512×512. Los nueve reemplazos de Defensas conservan todos los valores RGB y modifican sólo alfa.

## Artefactos

1. `HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V44_NO_INSTALL.zip`  
   SHA-256: `278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48`  
   19.540.405 bytes · 383 miembros.

2. `CI137_QA13_2_ARMAS_DEFENSAS_V44_DELTA_ONLY_NO_INSTALL.zip`  
   SHA-256: `0cad75c4f2e3736a24a026e266699c9863f07755583e496f7bf131794b5d3c93`  
   1.162.541 bytes · 33 miembros.

## Corrección de reconciliación

Los siete IDs ausentes del compendio activo ya existen en los 227 Items de QA13.2. No son altas nuevas y no se crean duplicados. La diferencia corresponde al contenido del compendio activo observado (220 Items) frente al pack candidato (227).

## Pendientes y bloqueos

- Resolver D3 en Foundry aislado.
- No instalar ni importar Bridge 6.25.1 CORE3: la puerta operativa Forge continúa bloqueada por alcance cuenta completa, respaldo H7 incompleto (compendios externos y Assets Library), revisión pendiente de otros mundos y preservación obligatoria de H6.
- Continuar la revisión visual individual de los otros 19 fondos de Armas antes de aprobar cambios.
- Resolver los pendientes de Defensas v23: representación técnica de COM-07, H01b, H03 y COM-03b; binario aprobado de Tañaña; discrepancia de nombre COM-11; representación de variantes.
- La reconciliación de referencias de Items incrustados y duplicados de mundo sigue siendo un trabajo de migración aparte. No borrar duplicados ni reescribir `compendiumSource` en esta entrega.

## Fuentes

- QA13.2 exacto.
- `CI137_ARMAS19_APROBADAS_v43_NO_INSTALAR.zip` y `MANIFEST.json`.
- `CI137_ARMAS_TRANSPARENCIA_CHECKPOINT_2026-11-29_v02.md`.
- `02_CUCHILLO_HUESO_ALPHA_CANDIDATO_v01.webp`, aprobado 29-11.
- `CI137_QA13_2_DEFENSAS_V23_DELTA.json` y candidato completo v23.
- `CI137_REFERENCIAS_IDS_RECONCILIACION_2026-11-29_v01.md`, addendum v02.

**Estado Maestro:** sin cambios.  
**Foundry / Bridge / mundo:** sin cambios.  
**Instalación:** no autorizada ni ejecutada.  
**CI137:** V44 candidato acumulativo NO-INSTALL.
