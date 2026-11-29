# CI137 — Defensas · Cotejo de integración v22
**Fecha:** 29-11-2026  
**Estado:** COTEJO DOCUMENTAL COMPLETO · NO INSTALAR

## 1. Dictamen

Se cotejaron las 15 Defensas que aparecen en la auditoría QA13.2 contra los IDs, rutas de imagen, aprobaciones gráficas y decisiones autorales posteriores. La clasificación objetivo queda en **11 Items de Defensa**. El paquete candidato aún conserva los 15 registros físicos; la reclasificación autoral posterior no está aplicada. Cuatro registros del paquete dejan de pertenecer al catálogo activo por ser una variante gráfica, una ilustración de individuo o recursos de banco. Tañaña permanece pendiente por falta del binario aprobado.

La auditoría corresponde al paquete candidato QA13.2, no a una lectura del mundo Foundry actualmente instalado. No se modifica ningún Item, pack, ruta, Bridge ni Estado Maestro.

## 2. Fuente y autoridad

- QA13.2 exacto: `HIPERAUSTRALIS_CI137_QA13_DEFENSAS_ICONOS_LAB.zip` — SHA-256 `e15adea668c5e12da8626d5dc784451613c915f93119e01acac941d54252eb62`, 16.181.810 bytes, 375 entradas, CRC PASS.
- Auditoría de Items: `AUDITORIA_ENTREGA_MELIAZ_CI137_20261128_v05.json` — SHA-256 `0fb22f660ca09adc6a9ac631f282e5058c4c9b4ab52d99a0b336e9978e881e15`, 227 Items.
- QA13 report: 15 Items de Defensa, siete altas nuevas y una actualización de la Coraza de Lasana; estado D2 local con readback, LAB visual candidate, no final.
- Arte aprobado v21: seis limpiezas aprobadas. La aprobación gráfica no instala ni modifica el paquete.

## 3. Defensas objetivo: 11 Items

Los nombres de la tabla son rótulos de trabajo. Los renombres históricos aprobados (Casco rígido de Pica, Capucha de fibra, Peto de cuero, Espaldar de cuero y Coraza de Lasana, entre otros) siguen en cola **APROBADO_NO_INSTALAR**; el pack QA13.2 conserva los nombres anteriores.

| Código | Item ID | Nombre | Asset | Estado de imagen |
|---|---|---|---|---|
| DEF-01 | `HADEF01Makun0001` | Makün — Manta Mapuche | COM-03 | Limpieza v01 aprobada |
| DEF-02 | `HADEF02Selkn0001` | Capa Selk'nam | COM-05 | Limpieza v01 aprobada |
| DEF-03 | `HADEF03Nordic001` | Escudo nórdico | COM-06 | Limpieza v01 aprobada |
| DEF-05 | `HADEF05ChiuCh001` | Peto de Chiu-Chiu | COM-08 | Limpieza v01 aprobada |
| DEF-07 | `HADEF07Celad0001` | Celada — Casquete de cuero mapuche | COM-10 | Aprobada; no necesitaba cambio de píxeles |
| DEF-08 | `aa9YXJm5fD4UF6oK` | Coraza de Lasana — Alto Loa | COM-11 | Nueva principal aprobada; variante B preservada |
| DEF-09 | `HADEF09Chimu0001` | Armadura acolchada Chimú | COM-12 | Limpieza v01 aprobada |
| H01 | `Id2dCZ4s4TPTMr8R` | Casco rígido de Pica (renombre aprobado, no instalado) | Histórico | Limpieza v01 aprobada |
| H04 | `pe9Bb6kzCsr5IUx1` | Capucha de fibra (renombre aprobado, no instalado) | Histórico | Limpieza v01 aprobada |
| H06 | `gftm3lDJ8r4YbOjh` | Peto de cuero (renombre aprobado, no instalado) | Histórico | Limpieza v01 aprobada |
| H07 | `6z2oWVl5FstIDJKB` | Espaldar de cuero (renombre aprobado, no instalado) | Histórico | Limpieza v01 aprobada |

Los seis Items COM-03/05/06/08/10/12 conservan sus IDs y rutas `img`; la intervención aprobada reemplaza únicamente bytes de imagen en la ruta existente. COM-10 no requiere reemplazo binario porque no cambió ningún píxel. H01/H04/H06/H07 siguen el mismo criterio en sus rutas históricas. No se cambian descripciones ni propiedades mecánicas.

### Caso COM-11

El Item existente `aa9YXJm5fD4UF6oK` conserva su ID y nombre **Coraza de Lasana — Alto Loa**. COM-11 es la imagen principal; `COM-11b` es la imagen histórica de Lasana como variante B del mismo Item, no un segundo Item.

**Advertencia de ruta:** el archivo principal se llama actualmente `COM-11_CORAZA_CHIU_CHIU_256.webp`, aunque corresponde a la Coraza de Lasana. La discrepancia de nombre debe resolverse antes de promover rutas; no renombrar silenciosamente.

## 4. Variantes y banco: fuera del catálogo activo

| Código / ID | Pieza | Destino |
|---|---|---|
| `H01b` · `uM1FCC5l7Lbx8sRa` | Casco emplumado de Pica | Variante gráfica de H01; no Defensa independiente |
| `COM-03b` · `bMbwzRsasVa6zxAM` | Manta densa surandina | Banco misceláneo; representación puesta sobre el personaje, no Defensa |
| `COM-07` · `HADEF04Casco0001` | Casco con insignia | Banco de recursos; fuera del catálogo de Defensas |
| `ThGITBgBJNBwJ6o2` | Casco sobre capucha tejida | La imagen parece representar un individuo; no clasificar como Defensa ni como variante H01c. Familia/destino pendiente |

Se preservan los IDs históricos y los binarios. Esta auditoría no los borra ni los mueve. La futura integración deberá impedir que reaparezcan como Defensas activas o acumulen protección por duplicado.

## 5. Pendientes

1. **DEF-06 / COM-09 Tañaña:** falta el binario exacto aprobado. No crear placeholder, no regenerar y no asignar ID.
2. **COM-11:** resolver la discrepancia entre el nombre del archivo y la identidad de la Coraza de Lasana.
3. **Variantes:** definir representación técnica de H01/H01b y COM-11/COM-11b sin inventar un campo o subsistema.
4. **H03:** definir familia/destino de la ilustración del individuo.
5. **Implementación:** preparar delta por ID y ruta sólo después de recuperar y cotejar el último pack/Bridge candidato; D3 Foundry real sigue pendiente.

## 6. Armas a dos manos y Escudo

- Único escudo de mano identificado en QA13.2: **Escudo nórdico**, `HADEF03Nordic001`, COM-06.
- Arma explícitamente a dos manos: **ARM-11 Hacha de dos manos**, `utacTITGbR2IGTqs`; la descripción fuente exige ambas manos.
- Pendientes de confirmar como dos manos: ARM-07 Bastón de combate, ARM-14 Lanza larga y ARM-16 Arco. Sus descripciones recuperadas no bastan para imponer esa marca sin decisión expresa.
- ARM-17 Flecha es LEGADO/excluida según el checkpoint de armas, aunque QA13.2 todavía conserva el registro antiguo. No reincorporarla.
- Regla registrada: las armas confirmadas de dos manos no suman Escudo mientras se emplean; no impide poseer o transportar ambos, no añade acciones ni penalizadores y no se extiende a otras Defensas.
- No se encontró todavía una propiedad de dos manos en los JSON fuente. No elegir nombre de campo ni tocar Bridge antes de revisar su esquema vigente.

## 7. Renombres aprobados, aún no instalados

La cola editorial `ED_CI137_ARMAS_DEFENSAS_RENOMBRES_APROBADOS_v01.json` mantiene 12 renombres del lote Armas/Defensas con estado APROBADO_NO_INSTALAR. Para las Defensas, los nombres aprobados son: Casco rígido de Pica; Casco emplumado de Pica; Casco con capucha; Casco con insignia; Capucha de fibra; Espaldar de cuero; Peto de cuero; Manta defensiva; Coraza de Lasana. La clasificación autoral posterior prevalece para decidir cuáles siguen como Defensas, variantes o banco.

## 8. Decisiones / Pendientes / Fuentes / Cambios

**Decisiones:** 11 Items objetivo; COM-07 al banco; COM-03b al banco como recurso puesto; H01b variante; COM-11b variante B; H03 fuera de Defensas. Se conserva el único Escudo identificado en COM-06.

**Pendientes:** Tañaña; nombre de archivo COM-11; representación técnica de variantes; destino de H03; confirmación de ARM-07/14/16 como armas a dos manos; integración acumulativa y D3.

**Fuentes:** Estado Maestro ACTUAL 29-11; `ED_CI137_ARMAS_DEFENSAS_RENOMBRES_APROBADOS_v01.json` (APROBADO_NO_INSTALAR); QA13.2 exacto y su QA report; auditoría v05; manifiesto de altas y actualización de Lasana; ocho JSON históricos de Defensas; seis limpiezas aprobadas v21; paquetes aprobados H01/H04/H06/H07 y variantes Lasana v11; checkpoint CORE/CI137 de armas a dos manos y Escudo v01; JSON fuente de armas.

**Cambios al Estado Maestro, Items, packs, Foundry, Bridge y main:** **NINGUNO**.