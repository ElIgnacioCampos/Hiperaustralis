# CI137 — Pastoral R02 · iluminación y efectos

2026-12-14 CL · CANDIDATO · TRA AMARILLO · QA runtime pendiente.

## Autoridades exactas
- R01 instalado según confirmación del autor. ZIP SHA-256 b28d1e2618d2a9af865608a130fd9779d836eebc8636393808b65e7a1463fd85.
- LAB_ALDEA_TURIANA_MONTAJE_v02.html SHA-256 ba04bcc5a44f7269ad7a23978697a9196738979a929f0a74b4fbe8ea61c4fa3e. Día/noche embebidos byte a byte iguales a los WebP v05 de R01. No se localizó una placa nocturna posterior distinta. No se reproduce la geometría ni los personajes de prueba de ese LAB.
- LAVADERO_TURIANO_OCASO_EMBLEMA_INTEGRADO_v02.webp, 251734 bytes, SHA-256 a6a4568a06c7e4929a9462df61fa49b4faf289c3a38ceabca557067c66f49b9e. Panorámica independiente, no la maqueta dimétrica.
- Candidato CI137_V45_PASTORAL_R02_LUZ_FX_FORGE_CANDIDATE.zip, 24169442 bytes, SHA-256 2755f19196a5edcb6ada62501c78b73599209bdc3dbb8642ef76eea7fb6dcd90. Mismo ID hiperaustralis-compendios-prototype, versión 0.1.7-ci137qa.13.2.pastoral.2.

## Delta
Cuatro packs. Ocho escenas, seis IDs previos conservados, cinco documentos de escena previos sin cambios. 412 miembros base idénticos salvo manifest y pack de escenas recompilado. Tres packs originales byte a byte preservados. Aldea noche: cuatro luces cálidas; ciclo: cuatro luces cálidas y Tile de fondo nocturno; Lavadero: cinco luces industriales. Ocho emisores de humo candidatos ocultos hasta que el GM solicite su activación y el shader nativo se detecte. Fondo Lavadero WebP exacto y thumbnail 256 derivado por reducción sin repintado. No nuevos actores, tokens, reglas ni autoridad de tiempo. Sin cambios a Bridge, CORE ni Maestro.

Ciclo de Aldea: día alpha 0/darkness 0; ocaso alpha .5/darkness .26; noche alpha 1/darkness .48. Transición visual solicitada por GM mediante CanvasAnimation y oscuridad nativa, duración objetivo 6000 ms. Script scripts/ldo-pastoral-r02.mjs SHA-256 5166fe04b1fd524458b30775bb2673c529258c5e324c16e9fe5bffe318473182; guardas sobre módulo, GM, escena de mundo, flags, capa exacta y bloqueo de oscuridad; sin ticker, reloj ni renderer propio. No se afirma aprobación artística de los parámetros nuevos.

## QA
CRC, cotejo de bytes, compilación Foundry CLI 3.0.5 y readback del ZIP final: PASS. 17/17 pruebas mock de control, permisos y alcance; sintaxis Node PASS. Foundry real y GPU multicliente pendientes; comprobar posición/orden de Tile, fundido, iluminación y shader de humo. No instalar en producción sin prueba aislada y respaldo; R01 queda protegido.

## Operación
Forge Wizard: detener servidor de prueba, desmarcar Install found packages from the Bazaar, analizar e importar ZIP acumulativo. Abrir/importar al mundo de prueba LDO | Aldea Turiana: ciclo lumínico. Como GM ejecutar:
`await game.modules.get("hiperaustralis-compendios-prototype").api.ldoPastoral.panel()`
Seleccionar día/ocaso/noche y activar humo. El mismo panel activa humo en Aldea noche fija y Lavadero. Leer estado con `game.modules.get("hiperaustralis-compendios-prototype").api.ldoPastoral.status()`. Verificar que los otros compendios no cambien. Si falla, conservar R01 y detener promoción.

## TRA/ECO
ZIP R02 pendiente de carga binaria a GitHub; este registro no acredita esa carga. R01, R02, fuentes aprobadas y candidato activo protegidos. Copias de lectura temporales sólo liberables al verificar respaldo persistente. NO DELETE. No despliegue efectivo realizado desde el chat.
