# MELIAZ LAB.6.22 — Actuar, hoja Kona y tarjeta de combate

**Fecha:** 2026-11-28  
**Estado:** candidato construido; QA local PASS; D3 GM/jugador pendiente. No instalar todavía.  
**Base binaria:** `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.21_CIERRE_Y_LENGUAS.zip`.  
**Versión:** `0.24.206-lab.6.22`.

## 1. Alcance implementado

### Interfaz Actuar
- Los accesos laterales no disponibles muestran `N/A`, desactivados y sin acción asociada.
- Los botones del menú Actuar y del marcador quedan sin marco. Se conservan las divisiones del disco, el fondo de los accesos y el foco de teclado.
- Se añaden refrescos explícitos al iniciar combate y al cambiar ronda/turno en cada cliente. La visibilidad efectiva para un jugador debe probarse en sesión separada.

### Hoja Kona
- El stepper de Newén/Aguante escribe con `{render:false}` y actualiza el valor visible en el DOM. Evita forzar el render completo de CSB en cada incremento.
- El código anterior ocultaba campos legados durante el montaje; el render completo podía hacerlos reaparecer brevemente. El ajuste evita ese ciclo en el stepper.
- El selector de Oficios ofrece los nombres actuales: Sabio, Cantor, Viajero y Guerrero. No se modifican aún los Actors de compendio.
- La lengua propia se presenta a la izquierda de Gracia, derivada de `system.props.cultura`. Para las culturas con arte aprobado se reutilizan los cuatro WebP existentes; donde aún no hay arte, se muestra el nombre.
- El nuevo indicador no lee ni escribe `system.props.lengua_1..4` ni `flags.meliaz-bridge-lab.lenguasExtraV1`. El antiguo recuadro/editor de texto permanece independiente y sin migración.

### Resolución y tarjeta
- Se elimina el descuento automático de Aguante al obtener Revés. La consecuencia requiere que la intención del Rival produzca desgaste y se adjudique en la escena.
- La pérdida de Peso del Rival ya era manual: el botón no modificaba el Actor hasta pulsarlo. El texto de Impacto ahora condiciona el desgaste a la intención y el botón dice `Confirmar desgaste · −1 Peso`.
- Tras confirmar, la tarjeta registra `Peso del Rival: X → Y` y marca Incapacitado si llega a 0.
- No se ha cambiado aún el resultado mecánico de Quiebre ni se ha creado el modelo de defensas de Rivales.

## 2. Lenguas — variante candidata

La lengua propia se muestra como dato cultural de la hoja, no como Item adquirido por el Kona. Las lenguas adicionales continúan entrando por Territorio y ocupan uno de los cuatro slots compartidos en esta variante LAB.

**Advertencia de canon:** el Estado Maestro ACTUAL mantiene las Lenguas como ítems de Territorios sin consumir los cuatro espacios territoriales. Esta variante de capacidad compartida es una propuesta técnica nueva; no modifica el Maestro y no se canoniza sin aprobación explícita.

Los cuatro Items LEN-01 a LEN-04 pueden seguir existiendo en el catálogo para que otra cultura los aprenda como Lenguas adicionales. No se duplican ni se migran a los campos legados.

## 3. Prestar ropa

No se introduce una excepción. El marcador impide que un Kona que ya actuó vuelva a colaborar en la misma ronda. Al avanzar la ronda, limpia `used`; por tanto, quien actuó en la ronda anterior puede Prestar ropa en la siguiente. QA simulado: PASS.

## 4. Combate — decisiones pendientes

### Defensas de Rivales
El código reconoce Items de tipo `defensa` para la Armadura del Kona, pero no hay un mecanismo de defensa propio de Rivales. Antes de implementarlo hay que decidir si la defensa del Rival será:
- un rasgo descriptivo de su ficha;
- un Item de defensa asociado al Actor Rival;
- o una lista de defensas posibles, cada una con condición material de aplicación.

No añadir una nueva puntuación numérica por defecto.

### Quiebre
El código actual conserva el resultado antiguo: `Quiebre = −1 Peso + Herida`, con el texto de Herida tomado del campo `quiebre` del Arma. El usuario propone que Quiebre rompa una defensa del Rival. Falta confirmar si la rotura sustituye la Herida, si conserva el desgaste de Impacto y qué ocurre cuando el Rival no tiene defensa aplicable.

### Peso del Rival
El −1 Peso no es automático en la implementación: requiere la acción manual de la tarjeta. Se ha aclarado el texto de Impacto y el recibo del cambio. Falta confirmar si se conserva ese botón manual o si se elimina también.

## 5. Auditoría de compendios pendiente

El código aún conserva aliases históricos para Patiperro/Weichan y sus correspondencias. No se han modificado documentos del compendio. Siguiente paso: enumerar los Actor packs y localizar los PJs cuyo `system.props.oficio` sea exactamente `Patiperro` o `Weichan`; revisar el resultado antes de escribir `Viajero` o `Guerrero`.

La vibración de la hoja no se atribuye a esos nombres: el diagnóstico más directo era el `Actor.update` del stepper sin `render:false`, junto con los campos legados ocultos durante el montaje.

## 6. QA local

- `node --check` de todos los JS del módulo: PASS (6 archivos).
- 18 aserciones estáticas: PASS.
- 5 aserciones de marcador: PASS; incluye que un Kona usado en ronda anterior puede colaborar en la siguiente, pero no dos veces en la misma ronda.
- Cuatro WebP de Lenguas: byte idénticos a LAB.6.21.
- ZIP: 154 entradas; CRC PASS.
- SHA-256 del ZIP: `000be50136028b3e33aad90c10b53ef19654994eee4b9053c00cfc7005da9190`.
- Tamaño: 8,368,239 bytes.
- Foundry D3 y sesión jugador: pendientes; no inferir PASS del test local.

## 7. Decisiones / pendientes / fuentes / cambios al Maestro

### Decisiones de este candidato
- N/A visible en accesos no disponibles.
- Botones sin marco.
- Stepper de recursos sin render completo.
- Lengua propia derivada de Cultura y separada del antiguo editor.
- Sin descuento automático de Aguante por Revés.
- Peso del Rival sigue requiriendo confirmación manual.
- Prestar ropa vuelve a estar disponible al comenzar la ronda siguiente.

### Pendientes
1. D3 GM y jugador: interfaz al iniciar combate, N/A, botones y posición de lengua propia.
2. Ejecutar diagnóstico de compendios y revisar los PJs Patiperro/Weichan antes de migrar.
3. Definir modelo de defensas de Rivales y resultado Quiebre.
4. Confirmar si se conserva o elimina el botón manual de −1 Peso.
5. Resolver la contradicción entre la capacidad compartida de Lenguas en LAB y el Maestro ACTUAL.

### Cambios al Maestro
Ninguno. No se modificó el Bridge estable, el mundo, los compendios ni el Estado Maestro.
