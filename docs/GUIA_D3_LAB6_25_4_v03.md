# MELIAZ Bridge LAB D3 — Guía de instalación y aceptación

**Candidato:** `0.24.206-lab.6.25.4-core5-d3.4`  
**ID de paquete Foundry/Forge:** `meliaz-bridge-lab-d3`  
**Paquete padre preservado:** `meliaz-bridge-lab` · `0.24.206-lab.6.25.4-core5`  
**Estado:** candidato de instalación D3; no declarar aceptado hasta completar pruebas reales en H7.

## 1. Qué hace independiente al clon

| Capa | Namespace |
|---|---|
| Paquete instalado | `meliaz-bridge-lab-d3` |
| Flags heredados de Actor/Item/Combat/Chat | `meliaz-bridge-lab` |
| Configuración de mundo | `meliaz-bridge-lab-d3` |
| SocketLib | `meliaz-bridge-lab-d3` |
| Assets / rutas de imágenes | `meliaz-bridge-lab-d3` |

Los flags heredados se conservan deliberadamente para que el clon pueda leer los datos de juego ya existentes. No se ejecuta una migración masiva ni se reescriben los flags.

### D3.2 — corrección puntual de la vista previa del token Kona

Los actores existentes pueden conservar una ruta de imagen guardada bajo el paquete padre. D3.1 mostraba esa ruta antigua sin resolverla y podía dejar rota la vista previa de la ficha. D3.2 resuelve, sólo para visualización, el icono mediante el ID de ficha guardado o el nombre PJ-###. **No escribe Actor durante el render** ni altera automáticamente el retrato, el Prototype Token o los tokens colocados. La sincronización real sigue siendo una acción explícita del control de token.

### D3.4 — dependencia y ruteo de Compendios CI137

La hoja no contiene los objetos: los selectores consultan el pack canónico `hiperaustralis-compendios-prototype.ha-proto-items`, suministrado por el módulo `hiperaustralis-compendios-prototype`. D3.1/D3.2 no declaraban esa dependencia, por lo que el Bridge podía arrancar sin el pack. En Territorio, el código anterior sustituía silenciosamente el pack ausente por `world.territorio`, mostrando datos legados.

D3.4:
- Declara Compendios como dependencia obligatoria en `module.json`.
- Comprueba en el arranque que el módulo y el pack canónico estén activos.
- Bloquea el selector de Territorio si falta el pack; no presenta `world.territorio` como si fuera CI137 vigente.
- Mantiene los selectores de inventario ligados al mismo pack canónico.

**No modifica ni reconstruye Compendios, CI137, objetos, armas ni el consolidado transparente.** Sólo declara y valida la dependencia desde Bridge.

La configuración de mundo es nueva: los estados de sesión antiguos de Kawín/Descanso no se importan. El clon comienza con sus estados cerrados por defecto.

El clon tiene guardas de ejecución y no debe coexistir activo con:
- `meliaz-bridge` (Bridge estable).
- `meliaz-bridge-lab` (LAB original).

El manifiesto declara conflicto con Bridge estable. El código además detecta el LAB original activo y no registra hooks. Mantener ambos paquetes instalados es válido; activar simultáneamente no.

## 2. Por qué ahora puede instalarse sin reemplazar el LAB original

El Import Wizard identifica el módulo por el campo `id` de `module.json`. D3 usa el ID independiente `meliaz-bridge-lab-d3`; el LAB original conserva `meliaz-bridge-lab`.

D3.1 ya fue importado como paquete separado en H7. D3.2 ya actualizó ese mismo paquete D3. D3.4 **actualiza ese mismo paquete D3** porque conserva su ID. No debe reemplazar el LAB original. Antes de confirmar el Wizard, comprobar ID `meliaz-bridge-lab-d3` y versión `0.24.206-lab.6.25.4-core5-d3.4`. Si aparece `meliaz-bridge-lab`, cancelar.

La disponibilidad del nuevo paquete puede ser global en la cuenta Forge; eso no activa el módulo en todos los mundos. Sólo se activará en H7. H6 permanece intacto: no se abre ni se modifica en este procedimiento.

## 3. Preparación de H7

1. Mantener H6 respaldado e intacto.
2. Crear un respaldo/snapshot reciente de H7 y de los assets que se vayan a tocar.
3. Confirmar que `hiperaustralis-compendios-prototype` está instalado y activo en H7; D3.4 lo declara como dependencia obligatoria.
4. Mantener instalados los paquetes originales; no borrar ni sobrescribir `meliaz-bridge-lab`.
5. No reinstalar, reemplazar ni modificar el contenido de Compendios, CI137 ni paquetes de Armas. Sólo comprobar que el módulo Compendios existente está activo.

## 4. Importación del clon

1. Actualizar el paquete existente `meliaz-bridge-lab-d3` a D3.4 mediante el Import Wizard; no seleccionar el LAB original.
2. Verificar el ID `meliaz-bridge-lab-d3` y la versión `0.24.206-lab.6.25.4-core5-d3.4`.
3. Si el Wizard propone reemplazar `meliaz-bridge-lab`, cancelar: sería un destino incorrecto. Confirmar también que `hiperaustralis-compendios-prototype` permanece activo.
4. Abrir exclusivamente H7.
5. En H7, desactivar `meliaz-bridge` y `meliaz-bridge-lab`.
6. Activar `meliaz-bridge-lab-d3`; mantener SocketLib activo.
7. Recargar el mundo y comprobar que el clon es el único Bridge activo.

La importación del paquete nuevo no equivale a promoverlo a estable. No cambiar `main`, no tocar Bridge estable y no borrar el LAB original.

## 5. Ejecutar D3

El protocolo de 44 casos está en `qa/D3_LAB6_25_4_CORE5_MATRIX_v02.json`; el registrador de sólo lectura está en `tools/foundry/meliaz_lab6254_d3_probe.js`.

**Condición de visibilidad:** el marcador/Actuar sólo aparece con un combate iniciado y Kona PJ elegibles. El Actor debe ser `character`, tener capacidades válidas y al menos un propietario que no sea GM. El grupo LVDM (Combate, Descanso, Kawín, Territorio y Trokero) pertenece a Scene Controls para GM, no a la hoja. El diálogo Actuar es transitorio y no permanece abierto tras recargar; el panel de combate se reconstruye desde el flag del documento Combat.

1. Entrar como GM en H7 y abrir F12 → Console.
2. Pegar el contenido del probe y ejecutar `__MELIAZ_D3_LAB6254__.run()`.
3. Abrir Actuar y hoja Kona; repetir el probe. El reporte incluye `konaSheet.tokenPreview` y `runtime.compendios` (módulo, pack canónico y disponibilidad). ENV-01 debe confirmar el pack antes de probar selectores.
4. Registrar cada caso con `record(id,status,nota,evidencia)`. PASS exige al menos una evidencia.
5. Exportar el reporte GM.
6. Repetir como jugador y exportar PLAYER.
7. Si hay segundo GM, repetir para comprobar autoridad/failover. Con dos GM activos, exportar ambos reportes y verificar cuál queda como autoridad y cómo opera el relevo.
8. Ejecutar las pruebas funcionales de Combate, Kawín, Descanso, Territorio, Trokero, Rival y multicliente usando actores de prueba de H7.

El probe no escribe documentos Foundry. Las funciones de Bridge sí pueden modificar los actores de prueba durante Combate/Kawín/Descanso; por eso la ejecución queda limitada a H7.

Para TRK-08 activar el **world-write watch** del registrador antes de usar Territorio/Trokero y detenerlo al terminar; comparar snapshots antes/después. El registrador es de sólo lectura.\n\nGuardar JSON y capturas en Biblioteca privada. No subir datos de personajes, UUID ni reportes de mundo al repositorio público.

## 6. Puerta de aceptación

- Los 44 casos quedan registrados; ningún `NOT_RUN` se interpreta como PASS.
- Todos los CRITICOS deben estar PASS.
- Los ALTA deben estar PASS o contar con excepción autoral explícita.
- Reportes GM y PLAYER deben concordar en recursos, marcador y visibilidad.
- Autoridad GM y failover deben probarse o quedar expresamente bloqueados.
- Incidencias críticas abiertas impiden aceptar.

D3 PASS habilita una decisión de promoción, no la ejecuta. La promoción a Bridge estable, la eliminación del paquete original y cualquier modificación de Compendios requieren una decisión posterior y respaldos específicos.

## 7. Reversión

Si aparece cualquier error:
1. Desactivar `meliaz-bridge-lab-d3` en H7.
2. No borrar ni reinstalar paquetes.
3. Restaurar H7 desde el snapshot si hubo escrituras no deseadas.
4. Si se requiere volver al LAB anterior, activar sólo `meliaz-bridge-lab` y mantener el clon D3 desactivado.

H6 permanece fuera del procedimiento.

## 8. Reparación D3.4 — estado y pruebas adicionales

D3.4 es candidato de fuente. El LAB inactivo no admite getFlag/setFlag/unsetFlag; la capa flag-compat lee almacenamiento heredado, prioriza D3 activo, conserva originales y utiliza un marcador de borrado para evitar resurrecciones. No migra masivamente documentos. Los cambios posteriores del clon no son sincronizados automáticamente de vuelta al LAB; para reversión exacta restaurar snapshot de H7. D3.3 no fue instalado. No modificar Compendios, ni iconos ni H6.

Los casos FLAG-01/02/03 verifican lectura, escritura/borrado/recarga y acciones heredadas. Entregar scripts completos copiables en chat; el reporte puede visualizarse con JSON.stringify(__MELIAZ_D3_LAB6254__.report(),null,2). El archivo de matriz es plantilla de aceptación; registrar el SHA de artefacto CI real y la evidencia en el registro privado, nunca mediante commits recursivos de IDs de build. No autorizar promoción hasta ejecutar los 44 casos.
