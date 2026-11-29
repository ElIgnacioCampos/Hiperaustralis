# LAB 6.25.1 CORE3 — Puerta de importación Forge

**Estado: BLOQUEADA.** La autorización para probar en H7 no elimina los requisitos de respaldo del reemplazo global.

## Paquete candidato
- Forge ZIP: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_FORGE_CANDIDATE_NO_INSTALAR_v03.zip`
- SHA-256: `0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9`
- 80 entradas; CRC PASS; `module.json` en la raíz.
- ID: `meliaz-bridge-lab`; versión: `0.24.206-lab.6.25.1-core3`.
- QA bundle completo: SHA-256 `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699`.

## Riesgo de alcance
The Forge documenta que Summon Import Wizard reemplaza cualquier versión ya instalada del mismo paquete en la cuenta Forge. No es una instalación por mundo. El ID se mantiene para conservar el módulo y sus claves; no se cambia a un ID alternativo porque eso rompería la continuidad de flags/settings.

## Estado H7 — preflight confirmado 2026-11-29 22:51:56Z
- Mundo: `hipera-7` / Hipera 7; GM.
- Foundry 14.370; CSB 6.1.2.
- 97 Actors, 320 Items, 3 Scenes, 4 Journals, 6 Macros, 1 Playlist.
- Activos: prototipo CI137 `0.1.7-ci137qa.12.1`; LAB `0.24.206-lab.6.23`; SocketLib 1.1.4; Forge 1.14.10.
- Inactivos: `hiperaustralis-rituales` 0.4.103; Bridge estable 0.24.203; Cetáceos 1.2.0; Sheet Background 1.0.3.
- Packs: `world.territorio`, prototipo `ha-proto-items`, `ha-proto-actors`, `ha-proto-journals`.
- `world.armas` no aparece en los packs registrados por este preflight. Verificar exports/backups históricos; no inferir que se borró ni dar por resuelta su reconciliación.
- Assets Library: 56 referencias / 45 archivos únicos en documentos cargados. No es inventario completo ni respaldo.
- Persisten dos referencias a armas bajo `modules/hiperaustralis-rituales/assets/armas`: Cuchillo de piedra (4) y Hacha barbada (1), aunque el módulo está inactivo. No retirar esas rutas/binarios antes de resolverlas.

## Preflight de sólo lectura
Ejecutar en H7 como GM `tools/foundry/hipera7_backup_preflight_readonly.js`. Lista módulos activos/relevantes, packs de compendios registrados, conteos documentales y rutas de Assets Library referenciadas por documentos cargados. No exporta ni respalda archivos; no enumera assets no referenciados. El respaldo real sigue siendo obligatorio.

## Frente paralelo — transparencia Armas/Defensas
No forma parte del parche CORE3 ni debe mezclarse con Actuar/LVDM. Sí queda registrado como pendiente de integración acumulativa antes de cerrar el saneamiento CI137/H7:
- Armas: 20 fondos `flags.hiperaustralis-sheet.background` sin alfa; iconos `img` ya transparentes. Cuchillo de hueso aprobado, sin integrar; Cuchillo metálico candidato pendiente de aprobación; continuar uno por vez. Recuperar/cotejar `world.armas` si existe en backups, ya que no figura en packs del preflight actual.
- Defensas: QA13.2 conserva 15 registros físicos; objetivo autoral 11 Items. Cotejo v23 contiene aprobaciones visuales y reclasificación aún no aplicada. Tañaña/COM-09 carece del binario aprobado; COM-11 conserva discrepancia de nombre de archivo/identidad Lasana. Variantes y banco deben preservarse sin duplicar.
- Integración sólo por ID/ruta, en delta acumulativo; preservar IDs, plantillas, propiedades, callbacks y mecánicas.
- Subida a compendios: WebP optimizado con alfa; PNG original sólo respaldo. Verificar hash y visual antes/después. No generar ni redibujar activos aprobados.

## Siguiente diagnóstico de Armas/Defensas
Ejecutar como GM en H7 `tools/foundry/hipera7_ci137_armas_defensas_preflight_readonly.js (v02)`. Lista por ID los Items del mundo, Items embebidos en Actors y packs Item registrados, con `img` y `flags.hiperaustralis-sheet.background`. Es sólo lectura; incluye todo Item con fondo de ficha aunque no tenga nombre/ruta reconocible y descarga un JSON; no desbloquea packs ni modifica documentos. Sirve para preparar el delta acumulativo posterior, no para instalarlo.

## Puertas obligatorias
1. Exportar el paquete actual `meliaz-bridge-lab` desde Games Configuration.
2. Completar el respaldo de H7, incluyendo compendios externos y Assets Library.
3. Revisar otros mundos que tengan activo `meliaz-bridge-lab`; preservar H6.
4. Revisar referencias a assets de módulos inactivos y preservar sus binarios/rutas.
5. Mantener Bridge estable inactivo.
6. Sólo entonces importar el ZIP, analizar que detecte el ID/versión exactos y reiniciar.

## Versiones
- El candidato declara Foundry mínimo 14.370, CSB mínimo 6.1.2 y requiere SocketLib.
- SocketLib 1.1.4 está verificado para Foundry 14.
- CSB 6.1.2 está oficialmente verificado hasta Foundry 14.369; H7 corre 14.370. D3 obligatorio.
- Foundry 14.371 se publicó el 26-11-2026 con correcciones de seguridad; no actualizar en paralelo al D3 de Bridge.

## QA
Local: sintaxis 7/7; Actuar/LVDM 6/6; regresión marcador 19/19 simulada; SHA 88/88; Forge ZIP 80 entradas y CRC PASS.
Foundry runtime: no ejecutado.
