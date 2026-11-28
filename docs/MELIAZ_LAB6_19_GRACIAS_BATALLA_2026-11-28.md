# MELIAZ LAB.6.19 — Gracias originales en combate

**Estado:** candidato local construido / no instalado.  
**Base:** fuentes del paquete `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.18_GALERIA256.zip`. LAB.6.18 no se instala por separado.  
**Entorno actual:** H7 continúa con LAB.6.17 aprobado.

## Decisiones funcionales recuperadas

Se limita este bloque a las cuatro Gracias originales actualizadas. No incorpora Gracias alternativas ni efectos inventados.

| Oficio | Gracia | Porte I | Porte II | Porte III |
|---|---|---|---|---|
| Sabio | Pewma | Percibir | Buscar / conducir Pu Kona por la Senda del Sueño | Inmiscuirse |
| Cantor | Entonar | Conmover | Armonizar | Resonar con el Territorio |
| Viajero | Franquear | El Viajero | El Viajero y uno o más acompañantes (acompañamiento parcial) | Todo Pu Kona |
| Guerrero | Arremetida | Hasta dos Rivales | Hasta tres Rivales | Todos los Rivales que abarque la maniobra |

Costes: I = una parte de Newén; II = dos partes (la mitad); III = tres partes.

## Comportamiento implementado

1. El botón de Gracia abre el selector de Porte cuando corresponde.
2. Al confirmar el Porte, descuenta inmediatamente el coste de Newén.
3. Publica en chat sólo `[Kona] usó [Gracia]` y conserva el control de copia existente.
4. En combate registra en ese mismo acto la acción del Kona en el marcador de la ronda.
5. Elimina el botón adicional «Registrar Gracia resuelta».
6. Si el marcador rechaza el registro, elimina el anuncio y revierte el Newén si el valor no ha cambiado por otra operación.
7. Fuera de combate conserva el gasto y el anuncio, sin registrar acción de ronda.

El Bridge no tira dados ni aplica daño, Peso, bonificaciones o consecuencias por su cuenta. El jugador explica la Gracia en mesa y la LVDM la resuelve conforme al Estado Maestro. Arremetida conserva su regla específica; no se inventan efectos ofensivos para Pewma, Entonar o Franquear.


## Requisitos LVDM añadidos — ciclo por ronda y ventana de resolución

### Interfaz Actuar por jugador

1. Al comenzar el combate, abrir automáticamente Actuar en el cliente de cada jugador para su Kona elegible.
2. La interfaz permanece abierta hasta que ese Kona actúe o pase.
3. Al actuar o pasar, se cierra sólo en el cliente de ese jugador.
4. Al comenzar la ronda siguiente, vuelve a abrirse automáticamente para cada Kona elegible que aún no haya actuado ni pasado en esa ronda.
5. La acción de un jugador no cierra ni bloquea la interfaz de los demás. No reabrir repetidamente en la misma ronda si el jugador la cerró manualmente.
6. Los incapacitados o participantes sin acción disponible no reciben apertura automática.

### Ventana de resolución de 10 segundos

La ventana no debe aplicarse indiscriminadamente. Al declararse una acción ordinaria, evaluar las intervenciones legalmente disponibles en esa ronda:

- **Exaltar:** el Kona que conduce puede aportar una parte de su propio Newén si aún no Exaltó esa acción, no lo dejó preparado y conserva Newén suficiente.
- **Prestar ropa:** otro Kona registrado en el combate puede colaborar si está habilitado, aún no consumió su participación en la ronda, no tiene otra acción/intervención pendiente y la acción admite la colaboración.

Si existe al menos una intervención válida, mantener abierta la ventana hasta 10 segundos; si se produce una intervención, resolver inmediatamente sin agotar el tiempo restante. Si no existe ninguna oportunidad válida para el propio Kona ni para los demás Konas elegibles registrados, resolver inmediatamente, sin esperar los 10 segundos.

No existe transferencia de Newén entre Konas. **Prestar ropa** no gasta ni entrega Newén: consume la participación del colaborador y aumenta en 1 el Peso de la Capacidad de quien conduce. **Exaltar** consume una parte del Newén del Kona que realiza la Exaltación. Las Gracias no admiten estas ayudas; las Manifestaciones mantienen sus reglas específicas.

### QA de aceptación

- Combate nuevo: cada jugador elegible recibe automáticamente su interfaz Actuar.
- Acción o Pasar de un jugador: se cierra sólo su interfaz.
- Ronda siguiente: reapertura automática en los clientes elegibles.
- Probar 10 segundos con (a) Exaltar disponible, (b) Prestar ropa disponible, (c) ambas disponibles, (d) ninguna disponible. En (d), resolución inmediata; en (a)-(c), máximo 10 segundos y resolución inmediata tras una intervención.
- Verificar que un Kona ya usado, incapacitado o con otra acción pendiente no se ofrezca como colaborador.

## QA local

- 23 suites Node: PASS.
- 147 grupos de afirmaciones: PASS.
- 12 combinaciones de las cuatro Gracias por los tres Portes: PASS.
- Incluye validación de coste inmediato, anuncio, registro de acción, alias Pewma/Pewma, fallo de registro con reversión y ausencia del botón extra.
- No equivale a D3 runtime en Foundry.

## Artefacto candidato

- Archivo: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.19_GRACIAS_BATALLA.zip`
- SHA-256: `2e4df7739ba2730c3a741eb4661e9bfc48750ef277141b5d1bbfaaebfba97020`
- Tamaño: 8,184,425 bytes.
- Entradas: 210.
- CRC: PASS.
- Incluye los cuatro WebP ERH originales sin alteración.

**No instalado.** El paquete está preparado para la siguiente etapa de validación en H7 cuando se autorice.

## Pendientes separados, no incluidos en este candidato

- Mini contador Newén/Aguante en el centro del disco Actuar, sin agrandar ni desarmar.
- Apertura automática de Actuar para cada jugador al iniciar el combate y al comenzar cada nueva ronda; se cierra individualmente cuando ese jugador actúa o pasa. La acción de otro Kona no debe cerrar las interfaces ajenas.
- Aviso automático sólo al GM al completar cuatro rondas, con el texto solicitado y cierre al pulsar Aceptar.
- Hacer explícitos los estados y el uso de Mascota desde la interfaz.

Estos pendientes no se mezclan con la implementación de las cuatro Gracias.
