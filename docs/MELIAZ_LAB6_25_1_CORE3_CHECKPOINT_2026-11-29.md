# MELIAZ LAB 6.25.1 CORE3 — Checkpoint de aislamiento

**29-11-2026 · CANDIDATO TÉCNICO · NO INSTALAR TODAVÍA**

## Objetivo
Resolver exclusivamente:
1. Centro informativo de Actuar: Newén actual/4 y Aguante actual/Ñeque.
2. Barra LVDM original GM-only: Combate, Descanso y Kawín.
Los minijuegos quedan posteriores. No mezclar Territorio/Temporada ni Trokeros nuevos.

## Base y trazabilidad
- Paquete fuente LAB 6.25: SHA-256 `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`.
- Candidato completo CORE3: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_ACTUAR_LVDM3_NO_INSTALAR_20261129.zip`.
- SHA-256: `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699` · 8.349.856 bytes · 89 entradas.
- ZIP de instalación Forge: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_FORGE_CANDIDATE_NO_INSTALAR_v03.zip`.
- SHA-256: `0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9` · 8.330.010 bytes · 80 entradas.
- ID: `meliaz-bridge-lab`; versión: `0.24.206-lab.6.25.1-core3`.
- El ZIP Forge tiene `module.json` en la raíz y sus 80 archivos son byte-idénticos a los correspondientes del paquete completo.
- `kawin.js` se conserva byte a byte; no cambian callbacks, recibos ni roster.

## Cambios y alcance
1. Actuar conserva Newén actual/4 y Aguante actual/Ñeque; CSS versionado `ha-round-marker-style-lab625`.
2. LVDM conserva `hiperaLvdm` con exactamente tres herramientas: Combate, Descanso y Kawín.
3. Se añaden diagnóstico de registro/arranque y refresco en `ready`/`canvasReady`.
4. Se excluyen menú nuevo LVDM Territorio/Temporada, Agregar Trokero, matriz v07, generador v06 y minijuegos.
5. Se conserva la función preexistente Territorio de la hoja Kona.
6. Se corrige un defecto heredado de ruta: el ZIP fuente traía `assets/codigos/SE├æALIZAR`, pero `bridge.js` solicita `assets/codigos/SEÑALIZAR`. Se normaliza el nombre del directorio; el WebP conserva sus bytes exactos.

## Preflight H7 — resultado 2026-11-29 22:51:56Z
- Mundo: `hipera-7`; Hipera 7; GM.
- Foundry 14.370; sistema `custom-system-builder` 6.1.2.
- Documentos: 97 Actors, 320 Items, 3 Scenes, 4 Journals, 0 Tables, 6 Macros, 1 Playlist, 0 Combats, 0 Cards.
- Activos: `hiperaustralis-compendios-prototype` 0.1.7-ci137qa.12.1; `meliaz-bridge-lab` 0.24.206-lab.6.23; SocketLib 1.1.4; Forge 1.14.10.
- Inactivos relevantes: `hiperaustralis-rituales` 0.4.103; Bridge estable 0.24.203; Cetáceos 1.2.0; Sheet Background 1.0.3.
- Packs registrados: `world.territorio`; `hiperaustralis-compendios-prototype.ha-proto-items`; `...ha-proto-actors`; `...ha-proto-journals`.
- `world.armas` NO aparece en los packs registrados por este preflight. No asumir que fue borrado: verificar su presencia en exports o backups históricos antes de cerrar la reconciliación de armas.
- Assets Library referenciados por documentos cargados: 56 referencias / 45 archivos únicos. Carpetas: modules 9; tokenizer 25; Kona_Tokens_LAB 8; base64data 3; Hiperaustralis 3; Música 8. Es sólo un inventario de referencias encontradas, no un export completo de Assets Library.
- Dos referencias de armas detectadas aún bajo el módulo inactivo `hiperaustralis-rituales`: `assets/armas/01_cuchillo_piedra.webp` (4 referencias) y `assets/armas/12_hacha_barbada.webp` (1). No desactivar, retirar ni renombrar esos binarios/rutas hasta resolver sus referencias.
- El preflight no exporta ni modifica documentos; no reemplaza el respaldo integral.

## Trabajo paralelo pendiente — transparencia Armas y Defensas (FUERA DE CORE3)
Este frente debe conservarse en la cola de integración H7, pero no mezclarse dentro del parche de Actuar/LVDM.

### Armas
- Auditoría: 20 fondos `flags.hiperaustralis-sheet.background` RGB 512×512 sin alfa; los 20 iconos `img` ya tienen alfa.
- El trabajo de transparencia corrige sólo los fondos de ficha; no reemplaza iconos `img`.
- Cuchillo de hueso, Item `Iol01RpIqlQxSTMr`: candidato de fondo v01 aprobado visualmente; no integrado.
- Cuchillo metálico, Item `Ri1XmMCXqdIJbK3s`: candidato v01 pendiente de aprobación.
- Continuar una imagen por vez; después preparar delta acumulativo por ID/ruta, reconciliar `world.armas` si el pack se recupera y ejecutar QA Foundry aislado.
- Antes del delta, ejecutar como GM en H7 `tools/foundry/hipera7_ci137_armas_defensas_preflight_readonly.js (v02)` para listar Items del mundo, Items embebidos en Actors y packs Item registrados con sus `img` y `flags.hiperaustralis-sheet.background`. Es sólo lectura; incluye todo Item con fondo de ficha aunque no tenga nombre/ruta reconocible y descarga un JSON; no desbloquea packs ni escribe documentos.
- No inferir que las imágenes del catálogo están listas sólo porque sus iconos actuales ya tienen alfa.

### Defensas
- QA13.2 contiene 15 registros físicos; objetivo autoral: 11 Items activos. La reclasificación todavía no está aplicada.
- Limpiezas aprobadas y nueva imagen aprobada se conservan en el checkpoint `CI137_DEFENSAS_INTEGRACION_COTEJO_v23_2026-11-29.md`; no se vuelven a generar ni se alteran.
- El mismo preflight de sólo lectura recoge las fichas de Defensa y sus rutas actuales en H7 antes de preparar la actualización.
- Tañaña / COM-09: falta recuperar el binario exacto aprobado; no placeholder ni regeneración.
- COM-11: resolver discrepancia entre nombre de archivo `COM-11_CORAZA_CHIU_CHIU_256.webp` e identidad Coraza de Lasana antes de promover la ruta; no renombrar silenciosamente.
- Preservar H01b como variante, COM-03b y COM-07 en banco, y H03 sin clasificación forzada. No borrar ni duplicar IDs.
- Preparar delta acumulativo por ID/ruta sólo tras cotejar el pack vigente; sin cambios mecánicos, de nombres no autorizados o de propiedades.

### Norma de integración visual
- Usar únicamente los binarios aprobados o los que reciban aprobación explícita.
- No regenerar, redibujar ni alterar anatomía, silueta o composición.
- Para subida a compendios: WebP optimizado, conservar alfa y dimensiones/legibilidad; PNG original sólo como respaldo, nunca como asset pesado de subida.
- Verificar visualmente y por hash antes/después; aprobación gráfica no equivale a integración.

## QA local
- Sintaxis JS: 7/7 PASS.
- Actuar/LVDM estructural + asset UTF-8: 6/6 PASS.
- Regresión marcador: 19/19 PASS (simulada, no runtime).
- Manifest JSON: válido; Foundry mínimo 14.370, CSB mínimo 6.1.2, SocketLib requerido, conflicto con Bridge estable.
- SHA-256 por archivo: 88/88 PASS.
- ZIP completo: CRC PASS, 89 entradas.
- ZIP Forge: CRC PASS, 80 entradas, `module.json` raíz.
- Foundry D3: PENDIENTE. No se afirma visibilidad visual ni operatividad real.

## Compatibilidad observada
- H7: Foundry 14.370; CSB 6.1.2; SocketLib 1.1.4.
- SocketLib 1.1.4 está verificado para Foundry 14.
- CSB 6.1.2 aparece verificado oficialmente hasta Foundry 14.369; H7 usa 14.370. No prueba incompatibilidad, pero requiere D3.
- Foundry 14.371 se publicó el 26-11-2026 con correcciones de seguridad. No actualizar en paralelo: mantener 14.370 para aislar D3 y planificar 14.371 aparte.

## Puerta operativa Forge — BLOQUEANTE
- Summon Import Wizard reemplaza el paquete del mismo ID (`meliaz-bridge-lab`) para toda la cuenta Forge, no sólo para H7.
- El usuario autorizó probar el candidato en H7; la importación no está lista mientras falten los respaldos y la revisión global.
- El export H7 disponible está registrado como incompleto respecto de compendios externos y Assets Library. Por ello no autoriza pruebas mutativas.
- Antes de importar: exportar el LAB actual para rollback, completar respaldo H7 con compendios externos y Assets Library, y revisar qué otros mundos tienen activo el mismo ID. Preservar H6.
- El módulo instalado conserva el título `NO H6/H7`; no retirar esa advertencia sin resolver su procedencia.
- H7 es laboratorio de pruebas, pero no se trata como desechable.
- Bridge estable 0.24.203 permanece inactivo; no activar ambos Bridges.

## Decisiones / Pendientes / Fuentes / Cambios
**Decisiones:** mantener centro informativo y barra LVDM original de tres controles; no cambiar reglas ni callbacks; no actualizar Foundry durante D3; transparencia Armas/Defensas se mantiene como frente paralelo y no entra en CORE3.
**Pendientes:** completar respaldo integral; revisar mundos que usan el ID; importar sólo después; D3 GM/jugador; visibilidad DOM; Actuar; callbacks; multicliente y persistencia; preparar e integrar posteriormente los deltas aprobados de Armas/Defensas.
**Fuentes:** paquete LAB 6.25; checkpoint LAB 6.24; preflight H7 2026-11-29 22:51:56Z; `CI137_ARMAS_TRANSPARENCIA_CHECKPOINT_2026-11-29_v01.md`; `CI137_DEFENSAS_INTEGRACION_COTEJO_v23_2026-11-29.md`; `AUDITORIA_ENTREGA_MELIAZ_CI137_20261128_v05.json`; API Foundry V14; ficha de compatibilidad CSB 6.1.2 y SocketLib 1.1.4.
**Cambios al Maestro / Bridge estable / CI137 / mundo / compendios:** NINGUNO.
**Instalación:** NINGUNA.
**Estado:** candidato reducido preparado; D3 pendiente; dependencias de respaldo y actualización visual registradas.
