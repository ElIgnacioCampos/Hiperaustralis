# MELIAZ Bridge LAB 6.25.4 CORE5 — Protocolo D3 de aceptación v02

**Estado:** protocolo preparado; D3 real todavía NO EJECUTADO.  
**Candidato:** 0.24.206-lab.6.25.4-core5 — NO INSTALAR.  
**Fuente:** rama work/meliaz-lab6254-actuar-lvdm-round-20261130, commit fd28e96651732eed206281d767793549be8321dc.  
**Build:** workflow 46359142832; ZIP runtime SHA-256 75b1fc52214a6e2c0762328415600b7311c6a77340f3f7c02d16afd6a5dc45f7.

## 1. Autoridad y registros

D3 certifica comportamiento real en Foundry. Node QA y el build reproducible no certifican DOM, permisos, callbacks, sincronización ni multicliente.

Se mantienen tres registros separados:
1. **Fuente/build:** GitHub, commit, workflow, manifiestos y SHA-256.
2. **Aceptación D3:** matriz de 41 casos y reportes JSON por cliente.
3. **Promoción:** respaldos, autorización e importación Forge. Sigue bloqueada.

El repositorio es público. Reportes, capturas y datos de mundos/personajes van a Biblioteca privada, nunca a GitHub. No incluir nombres reales, IDs de usuario, UUID de Actor/Token, nombres de mundo ni credenciales.

## 2. Entorno obligatorio

**No ejecutar el Import Wizard en la cuenta Forge que aloja H6/H7 de producción.** El Wizard reemplaza meliaz-bridge-lab a escala de cuenta, no sólo en un mundo. Otro mundo dentro de la misma cuenta no constituye aislamiento.

D3 requiere:
- una instancia/cuenta Forge de pruebas realmente separada; o
- Foundry local/staging con copia desechable del mundo y módulo instalado manualmente.

El mundo de prueba necesita dos Kona PJ asignados a dos jugadores, un PNJ, un Rival, dos escenas y un GM. Idealmente, un segundo GM para autoridad/failover. Guardar copia/snapshot antes de comenzar. No usar actores de campaña.

## 3. Identidad que debe coincidir

- Módulo: meliaz-bridge-lab
- Versión: 0.24.206-lab.6.25.4-core5
- Foundry >=14.370
- Custom System Builder >=6.1.2
- SocketLib activo
- meliaz-bridge estable inactivo
- ZIP runtime SHA-256: 75b1fc52214a6e2c0762328415600b7311c6a77340f3f7c02d16afd6a5dc45f7

No activar Bridge estable y LAB simultáneamente.

## 4. Ejecutar el registrador

Archivo: tools/foundry/meliaz_lab6254_d3_probe.js.

1. Abrir el mundo staging como GM.
2. Abrir F12 → Console.
3. Copiar el contenido completo del archivo D3 probe, pegarlo en consola y ejecutar.
4. Ejecutar: __MELIAZ_D3_LAB6254__.run()
5. Abrir Actuar y la hoja Kona; volver a ejecutar run().
6. Registrar casos con record(id, status, nota, ["archivo-evidencia.png"]). Un PASS exige evidencia.
7. Exportar con download("D3_LAB6_25_4_CORE5_GM").
8. Repetir en sesión jugador y exportar PLAYER.
9. Si hay segundo GM, exportar también GM_B.

Comandos útiles en consola:

    __MELIAZ_D3_LAB6254__.run()
    __MELIAZ_D3_LAB6254__.record("ACT-01","PASS","Dos celdas visibles",["GM_Actuar.png"])
    const before = __MELIAZ_D3_LAB6254__.snapshot("TROKERO_BEFORE")
    const watch = __MELIAZ_D3_LAB6254__.startWorldWriteWatch("Trokero")
    // Ejecutar Territorio/Trokero y luego:
    __MELIAZ_D3_LAB6254__.stopWorldWriteWatch(watch)
    const after = __MELIAZ_D3_LAB6254__.snapshot("TROKERO_AFTER")
    const targetWatch = __MELIAZ_D3_LAB6254__.startTargetCapture("Rival")
    // Usar Select Targets / T y luego:
    __MELIAZ_D3_LAB6254__.stopTargetCapture(targetWatch)
    __MELIAZ_D3_LAB6254__.download("D3_LAB6_25_4_CORE5_GM")

El registrador no escribe documentos Foundry. Los observadores temporales sólo escuchan hooks y se retiran con stopWorldWriteWatch, stopTargetCapture o stopAllObservers.

## 5. Secuencia

### A. Arranque y controles
ENV-01 a ENV-04: aislamiento, dependencias, versión, estable inactivo y consola limpia.
CTRL-01 a CTRL-05: grupo único con cinco controles, handlers reales, jugador sin grupo, autoridad y cambio de escena.
CTRL-04 es crítico: el código elige como autoridad al primer GM activo ordenado por ID. Confirmar si esta política sirve a la mesa. Otros GM pueden ver el grupo, pero sus operaciones deben rechazarse.

### B. Actuar y recursos
ACT-01/02: dos celdas independientes Newén/Aguante, bordes propios y sin marco exterior.
ACT-03/04: stepper Newén +1/-1 y Aguante +1/-1; probar Newén 0 y 4, Aguante 0 y Ñeque. Un clic cambia exactamente una unidad, incluso tras rerender CSB.
ACT-05: Descanso ausente de la hoja y presente en LVDM.

### C. Combate y marcador
Usar dos Kona PJ y un PNJ/Rival en la escena.
COM-01: roster sólo con Kona elegibles, sin NPC ni duplicados.
COM-02: marcador/Combat Tracker en ronda 1, sincronizados GM/jugador.
COM-03/04: acciones pendientes bloquean rollover; avanzar sólo cuando corresponda.
COM-05: cierre bloqueado con pendientes; al cerrar, revisar limpieza.

### D. Kawín y Descanso
Sólo con actores desechables y valores anotados.
KAW-01/02/03: selección parcial, apertura, guardas, recuperación exacta y reintento sin duplicación.
RES-01/02/03: selección parcial, confirmación de noche, recuperación según Arraigo y reintento sin duplicación.
Cancelar no debe modificar actores.

### E. Territorio y Trokeros
TRK-01: en escena sin contexto, 07 aparece como sugerencia inicial documentada; cambiar funciona y cancelar no guarda.
TRK-02: contextos distintos por escena; temporada opcional; títulos refrescados.
TRK-03: recargar módulo pierde contexto/encuentros; es límite conocido del prototipo.
TRK-04/05: crear encuentro, capturar, reabrir sin reroll; un encuentro nuevo tiene identidad independiente.
TRK-06/07: PNJ existente conserva Actor/Token; PJ y selección múltiple se rechazan.
TRK-08: activar world-write watch y snapshots. El flujo no debe crear/actualizar/eliminar Actor, Token, Item, Scene, Combat ni ChatMessage.
TRK-09: contexto y encuentros viven en memoria del GM creador. Un GM sustituto no los hereda y debe reconfigurar; registrar aceptación de este límite.

### F. Rival y multicliente
TAR-01: armar target capture; usar Select Targets / T; confirmar game.user.targets y evento targetToken.
MULTI-01/02/03: visibilidad, cambios de recursos y marcador en GM y jugador.
MULTI-04: autoridad con dos GM y failover.
OPS-01/02: sin errores/duplicados; promoción sigue bloqueada.

## 6. Veredictos

- PASS: observado y evidencia referenciada.
- FAIL: contradice el criterio; detener pruebas dependientes y abrir incidencia.
- BLOCKED: faltó entorno, permiso o prerequisito.
- NOT_APPLICABLE: no corresponde y se justifica.
- NOT_RUN: no ejecutado; nunca equivale a PASS.

D3 PASS global exige todos los casos CRITICOS en PASS, ningún error crítico abierto, reportes GM/PLAYER, sincronización probada y aceptación explícita de límites del prototipo. Casos ALTA en PASS o con excepción autoral registrada.

D3 PASS no autoriza Forge Import Wizard ni promoción estable. Antes se exige respaldo global Forge/H7, Assets Library y todos los mundos que comparten ID; preservar H6 y recibir autorización explícita.

## 7. Evidencias privadas

Guardar en Biblioteca privada:
- D3_LAB6_25_4_CORE5_GM.json
- D3_LAB6_25_4_CORE5_PLAYER.json
- D3_LAB6_25_4_CORE5_GM_B.json si hay segundo GM
- capturas: precheck, LVDM, Actuar, steppers, combate, Kawín, Descanso, Territorio, Trokero, Rival y multicliente
- registro de incidencias y decisiones sobre autoridad GM/memoria local.

No subir reportes ni capturas a GitHub público.