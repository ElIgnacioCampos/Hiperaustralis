# CI137 — Vigencia gráfica y limpieza manual · v05

Autor: QA13.2 sirve como respaldo, pero conserva halos y generaciones previas de Garrote, Maza pétrea, Hacha lítica y otros. Existe una versión posterior limpiada a mano. No promover los iconos recuperados como definitivos.

## Evidencia
Cotejo de los binarios QA13.2 contra el inventario físico CI137_INVENTARIO_FISICO_GLOBAL_04100_20261124.json, que identifica el ZIP 0.4.100_ADVERSARIOS_FIX_CANDIDATO (SHA256 14c674d3e0ea42ecda068e0bdf071d929a90d30c455b756a3cca3a573b2a81fd). Coincidencias SHA256 en RGBA256:
- 06_garrote.webp: cc6aa20795a1370be986c0a84ad354c384ee3e83ab72041fea53b7d5f44c485c
- 08_maza_petrea.webp: 0eeb3a15e8c8bdc4c9f82c284a66ff97da1817560fdcf9c2e974a92eb79a5e62
- 09_hacha_litica.webp: a14c2209f681b0b6146a2f94270de71ca2031b1ddc5d5e687a035b8e5068f3a2

El número superior del compendio no acredita arte superior. Estas tres imágenes de QA13.2 son idénticas a las inventariadas en 0.4.100. El autor había informado el 11-11 limpieza manual y cambios de armas; 0.4.85 y 0.4.92 son pistas de la cadena de versiones, no una identificación definitiva del lote manual.

## Decisiones
Prioridad: recuperar los binarios de la intervención manual y la última generación aprobada; comparar las 20 por identidad y no sólo alfa. Separar reemplazo artístico de eliminación de halos. No usar fondos RGB históricos ni generar arte sustituto. Una imagen vigente por arma; conservar alpha y RGB opaco donde no requiera intervención.

## Bloqueo
No localizado el ZIP exacto de la intervención manual en búsquedas de Biblioteca y Drive. Si no aparece en respaldos, la fuente alternativa de mayor autoridad será el directorio assets/armas del módulo efectivamente instalado después de esa intervención, exportado sin cambios, con manifest y hashes. No hay acceso directo al mundo local/Forge en este chat.

Sin cambios de runtime, main, Maestro ni Bridge. QA13.2 queda respaldo provisional, lote RGB transparentado en cuarentena.
