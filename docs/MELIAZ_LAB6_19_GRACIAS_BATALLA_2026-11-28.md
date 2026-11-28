# MELIAZ LAB.6.19 — Gracias originales en combate

**Estado:** candidato local construido / no instalado.  
**Base:** fuentes del paquete `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.18_GALERIA256.zip`. LAB.6.18 no se instala por separado.  
**Entorno actual:** H7 continúa con LAB.6.17 aprobado.

## Decisiones funcionales recuperadas

Se limita este bloque a las cuatro Gracias originales actualizadas. No incorpora Gracias alternativas ni efectos inventados.

| Oficio | Gracia | Porte I | Porte II | Porte III |
|---|---|---|---|---|
| Sabio | Pewma Rüpü | Percibir | Buscar / conducir Pu Kona por la Senda del Sueño | Inmiscuirse |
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

El Bridge no tira dados ni aplica daño, Peso, bonificaciones o consecuencias por su cuenta. El jugador explica la Gracia en mesa y la LVDM la resuelve conforme al Estado Maestro. Arremetida conserva su regla específica; no se inventan efectos ofensivos para Pewma Rüpü, Entonar o Franquear.

## QA local

- 23 suites Node: PASS.
- 147 grupos de afirmaciones: PASS.
- 12 combinaciones de las cuatro Gracias por los tres Portes: PASS.
- Incluye validación de coste inmediato, anuncio, registro de acción, alias Pewma/Pewma Rüpü, fallo de registro con reversión y ausencia del botón extra.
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
- Apertura automática de Actuar para cada jugador hasta que actúe o pase.
- Aviso automático sólo al GM al completar cuatro rondas, con el texto solicitado y cierre al pulsar Aceptar.
- Hacer explícitos los estados y el uso de Mascota desde la interfaz.

Estos pendientes no se mezclan con la implementación de las cuatro Gracias.
