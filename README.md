# Hiperaustralis — Prototipo de compendios nativos (CI137)

## AVISO — V46 INVALIDADO · NO IMPORTAR

El candidato V46 de esta rama fue invalidado tras cotejarlo con el ruteo CI137 de GitHub. Su ZIP redujo el pack de Objetos de 227 a 35 Items y excluyó 192 documentos sin autorización. No debe instalarse ni usarse como base.

El ruteo de fuente CI137 define un único módulo `hiperaustralis-compendios-prototype`, tres packs existentes y un solo pack de Items (`ha-proto-items`) con nueve carpetas; el manifiesto de selección contiene 136 Items y **sí incluye los ocho Rituales**. El candidato V45, por otra parte, registra 227 Items y 66 carpetas y preserva el resto del pack. Estas dos capas todavía requieren reconciliación de versión y fuente exacta antes de construir otro candidato.

- [Pipeline de selección y carpetas](tools/foundry/ci137_pipeline.py)
- [Manifiesto CI137 de 136 Items](manifests/ci137-selected-source-137-historical-ids.json)
- [Guard de un solo módulo y tres packs](tools/foundry/assert_single_compendium.py)
- [Checkpoint V45](docs/CI137_V45_FORGE_WIZARD_CHECKPOINT_2026-11-30.md)
- [Registro de invalidación V46](docs/CI137_V46_INVALIDACION_NO_IMPORTAR_2026-11-30.md)

## Ruteo vigente del candidato — V46 (2026-11-30)

- **Destino de esta entrega:** `hiperaustralis-compendios-prototype` → `ha-proto-items`.
- **Contenido exclusivo:** 35 Items: 20 Armas y 15 Defensas.
- `ha-proto-actors` conserva 69 Actors y `ha-proto-journals` conserva 3 Journals, ambos packs byte-idénticos a V45.
- El módulo conserva 147 Assets requeridos por los tres packs; no hay referencias faltantes ni Assets retenidos sin uso.
- **Rituales (8):** permanecen en `hiperaustralis-rituales`; no se duplican aquí. Su actualización de versión es un release independiente, pendiente de recuperar el paquete actual exacto y superar su propio gate.
- Los otros 184 Items quedan fuera de este candidato sin reasignación de ruta.
- Artefacto local verificado: `HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V46_RUTEO_LIMPIO_CANDIDATE.zip`; SHA-256 `33de6a65f0a014070bc1881324fd763266eeb563c63f33d299f4c094d367c87b`.
- [Manifiesto de ruteo V46](manifests/ci137-v46-family-routing-20261130.json) · [Checkpoint V46](docs/CI137_V46_RUTEO_LIMPIO_CHECKPOINT_2026-11-30.md).
- **Forge no importado:** D3 visual pendiente. Antes del Wizard, respaldo H7, compendios externos, Assets Library y otros mundos; preservar H6.
- Esta rama de trabajo no modifica `main`, MELIAZ Bridge, el mundo Foundry, `hiperaustralis-rituales` ni el Estado Maestro.

## Base histórica CI137 — no es el candidato de ruteo actual
- [Checkpoint único CI137](docs/CI137_CHECKPOINT_UNICO_ACTUAL_2026-11-22.md) — fuente de continuidad técnica.
- **136 Items** seleccionados; D2 compila y realiza round-trip; **D3 cliente Foundry y publicación bloqueados**.
- Módulo independiente: `hiperaustralis-compendios-prototype`. No afecta a `main`, MELIAZ Bridge, Forge ni al módulo `hiperaustralis-rituales`.
- Fuente de identidades y decisiones: `manifests/ci137-selected-source-137-historical-ids.json`. Las fuentes originales JSON se conservan intactas.

## Rutas ordenadas — inventario de la base histórica
- `module/assets/`: **44 WebP** (20 Equipo común aprobado pendiente de enlace/QA; 16 Reliquias; Tokicura; Cuchillo de piedra; **6 Instrumentos ERH visualmente aprobados y ligados por seedId/SHA a la prueba CI137**). **Sin candidatos históricos.**
- `source-original/ci137-asset-staging/`: **148 WebP** preservados sin modificación: 79 CI137 históricos, 29 Equipo, 8 Defensas COM, 28 Instrumentos ERH y 4 Turianos. Seis ERH tienen copia idéntica en el módulo para transporte aislado; el resto sigue sin autorización de remapeo.
- `source-original/ci137-asset-staging/TRANSFER_MANIFEST_LEGACY_CI104.json`: manifiesto histórico original de importación; sus rutas son anteriores al traslado.
- `source-original/HIPERAUSTRALIS_RELIQUIAS_ASSETS_16_WEBP_v01.zip`: fuente aprobada de Reliquias necesaria para las pruebas.
- `source/`, `source-pending/`, `manifests/`: fuentes y evidencias. `tools/foundry/ci137_pipeline.py` + `.github/workflows/compile-ci137.yml`: única compilación aislada CI137, sin instalador.

## Iconos y contenidos por territorio — base histórica
- `manifests/ci137-iconos-territoriales.json`: catálogo de ocho territorios (40 Flora con 45 referencias; 50 Fauna, 32 con Journal y 18 por cotejar). Funga y Recetas siguen diferenciados.
- El catálogo no sustituye archivos binarios ni crea Items. **Fuentes físicas recuperadas**: Fauna v2 (277 entradas) y compendio 0.4.73 (40 iconos Flora + 8 fondos; 31 rupestres FAU); **cinco iconos rupestres FAU aprobados fueron resguardados en `source-original/ci137-territorial/fau-approved/`; ninguno es todavía asset runtime**. Banco Flora `WEBP_OPTIMIZADAS_v1` recuperado de Biblioteca: **40 candidatos, cero iconos aprobados**; no equivale a Flora final 0.4.75. Cinco FAU aprobados tienen WebP válido recuperado; FAU-003 aprobada conserva un WebP vacío en la auditoría v2 y exige cotejo. Flora final 0.4.75 y BIO-RUP siguen pendientes. Figuras documentales del Journal ≠ iconos de Items.
- El workflow CI137 valida identidad y referencias del catálogo sin modificar los 136 Items ni publicar el módulo.

## Salvaguardas
- [Respaldo completo anterior a limpieza](https://github.com/ElIgnacioCampos/Hiperaustralis/tree/backup/ci137-prelimpieza-20261123): `feafa4ac62cacf2c1a327afd1de57d461d074a43`.
- Importador CI137 de una sola ejecución, su workflow y matrices v01–v04 quedan solo en ese respaldo; v05 y checkpoint ACTUAL continúan aquí.
- No regenerar, reasignar ni promover candidatos de staging por nombre o parecido. Exigir vinculación exacta por ID y SHA, y aprobación gráfica, antes de integrar.
