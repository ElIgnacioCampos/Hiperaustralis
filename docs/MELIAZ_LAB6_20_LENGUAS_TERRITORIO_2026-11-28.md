# MELIAZ LAB.6.20 — Lenguas como Items de Territorio

**Fecha:** 2026-11-28  
**Estado:** candidato Bridge construido; D3 y alta nativa de Items pendientes. Su distribución de Lenguas queda revisada por la variante LAB.6.22.  
**Base binaria exacta:** `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.18_GALERIA256.zip`.  
**Variante:** cada Lengua ocupa uno de los cuatro slots compartidos de Territorio.

## Decisión de prueba

Las lenguas adicionales se incorporan como Items documentales dentro de Territorio y comparten los cuatro espacios existentes con Flora, Fauna, Funga y Bioma en la variante LAB.6.22. La lengua propia de la Cultura se muestra en la hoja Kona, a la izquierda de Gracia, y no ocupa un slot. No hay quinto slot ni sección paralela.

Esta variante contradice parcialmente la regla vigente del Estado Maestro, que mantiene las Lenguas fuera de los cuatro espacios. **No se modifica el Maestro**: la distribución de lenguas adicionales en los slots compartidos requiere aprobación autoral antes de canonizarse.

## Cambios del Bridge

- `inferHiperaItemKind` reconoce `lengua` por flag de Bridge, `system.props.hipera_tipo` o namespace `hiperaustralis-lengua-item`.
- El selector CI137 de Territorio acepta Items de tipo `lengua`.
- El contador compartido incluye Lenguas, Flora, Fauna, Funga, Bioma y referencias Journal.
- La cuadrícula existente de cuatro slots representa una Lengua igual que cualquier otro Item de Territorio.
- La selección desde galería, el drag-and-drop, el control de duplicados, la retirada y la persistencia usan el mismo circuito de Territorio.
- La identidad de duplicado se conserva mediante `flags.hiperaustralis-lengua-item.seedId` (LEN-01, etc.).
- Se conserva la galería 256 px de LAB.6.18.
- Se incorporan sin modificación los cuatro WebP RGBA aprobados: Mapudungun, Aymara, Kunsa y Nórdico.

## Protección de datos anteriores

No se borran ni migran los campos históricos `system.props.lengua_1..4` ni `flags.meliaz-bridge-lab.lenguasExtraV1`. El antiguo diálogo de texto multilínea `MELIAZ · Lenguas` es un mecanismo de hoja independiente: conserva y edita esos campos históricos, pero no es el selector de Items de Territorio. Los nuevos Items LEN-xx se seleccionan desde CI137/Territorio y no se convierten en líneas del recuadro ni leen o sobrescriben sus valores.

## Pruebas locales

- `node --check bridge.js`: PASS.
- 25 aserciones locales: PASS; incluye comprobaciones explícitas de separación entre el editor histórico y los nuevos Items.
- Se verificó reconocimiento de Lengua por los tres mecanismos de tipo.
- Se verificó el límite compartido de cuatro entradas, incluyendo referencias Journal.
- Se verificó la identidad estable de LEN-01 para evitar duplicados.
- Se verificó que la galería y ambas rutas de drag-and-drop admiten Lenguas.
- Se verificó que el código histórico de Lenguas permanece intacto.
- ZIP: 134 entradas; CRC PASS.
- Los cuatro WebP del paquete coinciden byte a byte con el ZIP de origen y sus SHA-256 del manifiesto.

## Artefacto candidato

- Archivo: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.20_LENGUAS_TERRITORIO.zip`
- Tamaño: 8,361,695 bytes.
- SHA-256: `fae963189a4a3f59773e03295a4226fab210b742341e473873017eb54a384ba5`
- No instalado.

## Pendiente antes de probar en Foundry

El ZIP de assets aporta cuatro WebP, no Items nativos. Las fichas editoriales v03 son candidatas, no plantillas Foundry. El diagnóstico confirma `equippableItem`, `HipFloraTpl00001` para Flora y `HipFaunaTpl00001` para Fauna. No existe `HipLenguaTpl00001`; no reutilizar la plantilla de Flora ni el recuadro histórico. Crear una plantilla documental propia de Lenguas y los cuatro Items después de cerrar el procedimiento de importación y la carpeta CI137. No inventar IDs.

Después:
1. Crear sólo cuatro Items de prueba con identidad LEN-01 a LEN-04 y arte aprobado.
2. Verificar en H7/copia experimental que aparecen en la galería Territorio.
3. Probar mezcla de categorías hasta cuatro slots; el quinto debe rechazarse.
4. Probar duplicado, retirada, persistencia tras recarga y drag-and-drop.
5. Verificar que Códigos, Recetas, los campos históricos de Lenguas y los cuatro slots de Territorio anteriores no sufren regresión.

**No instalar hasta completar el alta nativa de Items y confirmar que el mundo es una copia experimental autorizada.**
