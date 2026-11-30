# CI137 — Reconciliación de referencias e IDs · v01

**Fecha:** 29-11-2026  
**Estado:** DIAGNÓSTICO LEÍDO · MATRIZ DE RECONCILIACIÓN · NO INSTALAR / NO MIGRAR  
**Rama:** `work/ci137-armas-transparencia-20261128`

## Dictamen ejecutivo

El preflight de Hipera 7 permite cerrar la primera matriz de identidad, pero no autoriza escrituras:

- El entorno ejecuta Foundry 14.370, CSB 6.1.2 y Bridge LAB 0.24.206-lab.6.23. **No** está ejecutando LAB 6.25.1.
- El único compendio Item registrado en el diagnóstico es `hiperaustralis-compendios-prototype.ha-proto-items`, con 220 documentos. No equivale por sí solo a una lectura completa del ZIP QA13.2 (227 Items).
- Los 20 IDs candidatos de Armas existen en ese compendio; ARM-17 Flecha permanece legado/excluida y no se reincorpora.
- De las 15 entradas candidatas de Defensa, ocho IDs están en el compendio: cinco de los once Items objetivo y tres registros que no forman parte del catálogo activo. Faltan seis altas activas y un registro de banco.
- Hay 28 pares duplicados en `game.items`: 20 pares de Armas y ocho de Defensas. En los 28 pares, la única diferencia serializada detectada es `system.uniqueId`.
- Cinco pares tienen uno de sus IDs citado por `system.uniqueId` en Items incrustados de `01 MONO`. Se preservan esos IDs; no se elimina ninguna copia.
- Se detectan 19 referencias `_stats.compendiumSource` a 12 IDs QA en dos Actors. El path conservado es `Compendium.world.hiperaustralis-rituales.Item.<id>`; el diagnóstico sólo registra un compendio Item activo, con otro namespace. Debe probarse la resolución antes de remapearlo.
- Los 19 hits de `Macro (4)` son coincidencias dentro del código de una macro de rescate, no referencias de documento a Items.
- La prueba de rutas cargó 79/79 imágenes sin error, pero no midió transparencia alfa. Sigue vigente el checkpoint gráfico v01.

## 1. Entorno observado

| Componente | Estado |
|---|---|
| Mundo | `hipera-7` · Hipera 7 |
| Foundry | 14.370 |
| Sistema | custom-system-builder 6.1.2 |
| Bridge LAB | 0.24.206-lab.6.23 · activo |
| Bridge productivo | 0.24.203 · inactivo |
| Compendios prototype | 0.1.7-ci137qa.12.1 · activo |
| Rituales | 0.4.103 · inactivo |
| SocketLib | v1.1.4 · activo |
| Compendio Item registrado | `hiperaustralis-compendios-prototype.ha-proto-items` · 220 Items · unlocked |
| `world.armas` | No presente |

El candidato LAB 6.25.1/CORE3 sigue siendo candidato no instalado. No asumir equivalencia entre el Bridge activo y el ZIP de entrega.

## 2. Recuento de documentos

| Fuente | Armas | Defensas | Sin clasificar | Total relevante |
|---|---:|---:|---:|---:|
| Items del mundo | 40 | 16 | 2 | 58 |
| Items incrustados en Actors | 33 | 17 | 2 | 52 |
| Compendio Item activo | 20 | 8 | 1 | 29 |

Se inspeccionaron 97 Actors. Los dos registros sin clasificar del mundo, el compendio y el Actor Lican son la ruta de Equipo de **Arpón**. No se deben convertir en Armas ni fusionar con la ruta de Arpón de pesca/Arma. El checkpoint Trokeros v08 establece una sola identidad lógica con dos rutas.

## 3. Cotejo por familia

### Armas

- 20/20 IDs de la lista QA13.2 presentes en el compendio prototype.
- 19 pertenecen al repertorio activo; Flecha es LEGADO_EXCLUIDO.
- 40 Items del mundo: dos copias por cada uno de los 20 nombres.
- 33 Items incrustados en Actors.
- Las copias del mundo no usan los IDs QA del compendio: sus IDs Foundry y `system.uniqueId` son distintos.

### Defensas

El cotejo autoral v23 mantiene once Items objetivo y cuatro registros fuera del catálogo activo. La presencia actual en el compendio prototype es:

| Estado | IDs presentes |
|---|---|
| Objetivo, presentes (5/11) | Coraza de Lasana `aa9YXJm5fD4UF6oK`; Casco rígido de Pica `Id2dCZ4s4TPTMr8R`; Capucha de fibra `pe9Bb6kzCsr5IUx1`; Peto de cuero `gftm3lDJ8r4YbOjh`; Espaldar de cuero `6z2oWVl5FstIDJKB` |
| Objetivo, ausentes (6/11) | Makün `HADEF01Makun0001`; Capa Selk'nam `HADEF02Selkn0001`; Escudo nórdico `HADEF03Nordic001`; Peto de Chiu-Chiu `HADEF05ChiuCh001`; Celada mapuche `HADEF07Celad0001`; Armadura acolchada Chimú `HADEF09Chimu0001` |
| Fuera de catálogo, presentes (3/4) | H01b / Casco emplumado `uM1FCC5l7Lbx8sRa`; COM-03b / Manta densa `bMbwzRsasVa6zxAM`; H03 / Casco sobre capucha `ThGITBgBJNBwJ6o2` |
| Fuera de catálogo, ausente (1/4) | COM-07 / Casco con insignia `HADEF04Casco0001` |

La diferencia del compendio activo frente a los 15 registros físicos de QA13.2 es de siete IDs ausentes: seis altas objetivo y un recurso de banco. La Coraza de Lasana existe por ID y requiere la actualización prevista, no una ficha nueva. Tañaña permanece pendiente por falta de binario aprobado y no se inventa.

## 4. Pares duplicados del mundo

Los 28 pares tienen igual tipo, imagen y flags. La única diferencia reportada está en `system.uniqueId`. Los IDs que aparecen en la columna «Referencia actor» se conservan obligatoriamente durante la migración.

| Familia | Nombre | ID A | ID B | Referencia actor |
|---|---|---|---|---|
| arma | Arco simple | `LgOVL74MPnT9nqif` | `fgo5nNivAof5KVHx` | — |
| arma | Arpón | `2n0J1CBzjIwcisS3` | `2o77HkTJPuFGdWa7` | — |
| arma | Bastón de combate | `45selQZ0WhTlfpq0` | `pImt9Vgzrm6O7gVg` | — |
| defensa | Capucha protectora de fibra de camélido — Pica–Tarapacá | `KrQc9qrxzNWxEqby` | `NKc1goQonzXaCB1R` | A · 01 MONO |
| defensa | Casco emplumado — Pica–Tarapacá | `aKPIihcw5BIyNveJ` | `hvfwSlVXhtk1U9BF` | — |
| defensa | Casco rígido de madera y fibras — Pica–Tarapacá | `nhXJvfe58pevt7Mr` | `wGWJ882tKt4Z8EzK` | B · 01 MONO |
| defensa | Casco sobre capucha tejida — Pica–Tarapacá | `BDM7PPsdcRgk7R8G` | `t0lGcKFGRhbn8YcB` | — |
| defensa | Coraza de Lasana — Alto Loa | `B5VCD46gwo4bCwO4` | `snhvoHlWYMUJJcVT` | B · 01 MONO |
| arma | Cuchillo de hueso | `5uFFHW8h3KjZc26s` | `t3EpxjnZ5YbkFbUD` | — |
| arma | Cuchillo lítico | `SDLpmdpBBWQM9Kly` | `txmrhDxHFqTqzPfd` | — |
| arma | Cuchillo metálico | `QC62g3I8chPfIVy3` | `UIgXoxKQ1XPbu5Z0` | — |
| arma | Espada sencilla | `RHK98IS5Fbr5JO1x` | `fJue0mx11IPqhHak` | — |
| defensa | Espaldar grueso de cuero surandino | `hJ0UgyiNxKS6FRaw` | `w1DfNFH8rSPyaBOC` | — |
| arma | Flecha | `V04JKwwWvBFeBuiB` | `w5onaDGdiAKj0vyv` | — |
| arma | Garrote | `LDEeKqx2yzPdHi1I` | `gv7JswLTb0TqnOgU` | — |
| arma | Hacha barbada | `OjvqyZzQmOkr2fGr` | `iNNZyYbNmELRrihC` | — |
| arma | Hacha de dos manos | `EBgtmqPlxsdhcHF4` | `Ju8bcKQAxmCSKhQk` | — |
| arma | Hacha lítica | `IgXLnds2q0pc9JsL` | `kh4INGPb9FWtz1ra` | — |
| arma | Hacha metálica | `XoGR0g3NgZpAH2zt` | `bStMyrZxJ7EYOaFf` | — |
| arma | Honda | `Id6xxayQm8SP6tYQ` | `zltIb9SvCVb4e8dH` | — |
| arma | Jabalina | `A1sohYNIuXQhFdiZ` | `jc2CBhVY5KvMW6fq` | — |
| arma | Lanza corta | `5rI0YHX7RcbcF1c0` | `ILV2Y4AKPFelLwhQ` | — |
| arma | Lanza larga | `QolJNxi0Q84cfLk6` | `pnINdPVJt0tcrXS2` | — |
| defensa | Manta densa defensiva surandina | `7bKERzfRQzn2msPV` | `AluuLf5iPZWRIHfl` | B · 01 MONO |
| arma | Mata’a | `GpXXZpnFYlamL5zC` | `cl71g3mcbmEn8jhs` | — |
| arma | Maza pétrea | `SfPldnU5AS9qkvk4` | `tzNnoVyPkSQS4x7W` | — |
| defensa | Peto grueso de cuero surandino | `Pg0IrUvYxOnNZzqL` | `crH4rpdqDkL6uPih` | A · 01 MONO |
| arma | Seax / cuchillo largo | `WVpNPC42I39mJJHk` | `pwpzlgjUDjyqBqiB` | — |

**Lectura:** A/B sólo identifica el orden entregado por el diagnóstico; no significa antiguo/nuevo ni canónico/no canónico. Los cinco pares marcados tienen una referencia directa desde `system.uniqueId` en `01 MONO`. Los otros 23 no mostraron referencias directas en los documentos escaneados; eso no basta para borrarlos.

## 5. Referencias de Items incrustados

Los Actors `01 MONO` y `Ayüm` contienen 19 ocurrencias `_stats.compendiumSource` hacia 12 IDs QA:

| ID QA | Item | Ocurrencias |
|---|---|---:|
| `pe9Bb6kzCsr5IUx1` | Capucha protectora / H04 | 3 |
| `6z2oWVl5FstIDJKB` | Espaldar de cuero / H07 | 3 |
| `aa9YXJm5fD4UF6oK` | Coraza de Lasana | 2 |
| `c2L6T5w4S9OcgkDt` | Cuchillo de piedra | 2 |
| `gf8C98EdlQSYUQh4` | Garrote | 2 |
| `gftm3lDJ8r4YbOjh` | Peto de cuero / H06 | 1 |
| `Id2dCZ4s4TPTMr8R` | Casco rígido / H01 | 1 |
| `bMbwzRsasVa6zxAM` | Manta densa / banco COM-03b | 1 |
| `8D8YGQR5iuPKMqo0` | Arco simple | 1 |
| `ThGITBgBJNBwJ6o2` | Casco sobre capucha / H03 pendiente | 1 |
| `Ri1XmMCXqdIJbK3s` | Cuchillo metálico | 1 |
| `18MnPw0iJrmMtvgV` | Honda | 1 |

Además, ocho Items incrustados de `01 MONO` conservan `system.uniqueId` hacia cinco IDs del mundo: Peto de cuero `Pg0IrUvYxOnNZzqL`; Casco rígido `wGWJ882tKt4Z8EzK`; Capucha `KrQc9qrxzNWxEqby`; Coraza `snhvoHlWYMUJJcVT`; Manta densa `AluuLf5iPZWRIHfl`.

La métrica `exactActorSourceRefs: 0` del primer script es **incorrecta**: sólo buscaba `flags.core.sourceId`, pero no consideraba `_stats.compendiumSource` ni `system.uniqueId`. Se corrige con el cruce de referencias descrito aquí.

El escaneo total informó 46 coincidencias: 27 referencias en Actors y 19 apariciones de IDs dentro del código de `Macro (4)`. Estas últimas son texto de una macro de rescate y no deben contarse como referencias documentales a Items.

## 6. Arpón: dos rutas, una identidad

- Ruta Arma: `1uesBUeTeGjo9JQT`.
- Ruta Equipo: `U4ON2BsjM4Y0t5nD`.
- En el mundo hay dos registros de Equipo sin clasificar: `2vrN0Ph6s0vp9Flh` y `HZNs9OOzo1Ch3n3j`.
- En el Actor Lican hay dos Items incrustados de esa ruta: `oYUSCzAo2bN3EkYe` y `fW70jB60nWZKKFBj`.

Conservar la distinción de rutas y el criterio de una identidad lógica. No duplicar mercancía ni stock; no fusionar registros en esta pasada técnica.

## 7. Imágenes

El asset probe cargó 79 rutas únicas, con 79 cargas correctas y cero errores/timeout. Este resultado sólo prueba resolución/carga de rutas, no alfa.

El checkpoint gráfico vigente indica:
- 20 iconos `img` de Armas con alfa.
- 20 fondos `flags.hiperaustralis-sheet.background` RGB 512×512 sin alfa.
- Cuchillo de hueso: candidato alfa aprobado visualmente, aún no integrado.
- Cuchillo metálico: candidato alfa v01 pendiente de aprobación.
- La intervención corresponde al fondo de ficha; no sustituye los iconos `img`.

## 8. Plan seguro de integración

1. Mantener todos los 28 pares del mundo, sin borrar ni renombrar.
2. Preservar los cinco IDs de pares citados por Actors.
3. No modificar Items incrustados en Actors ni sus `system.uniqueId` en esta fase.
4. Resolver en entorno aislado el destino correcto de los 19 `_stats.compendiumSource` que apuntan al namespace legado.
5. Construir el delta por ID sobre el pack QA13.2 exacto: 20 Armas (Flecha excluida del catálogo activo) y 15 registros físicos de Defensa según v23, manteniendo la clasificación de 11 objetivo + 4 fuera de catálogo.
6. Actualizar la Coraza de Lasana en su ID existente; agregar los siete IDs ausentes del pack activo sólo desde binarios y JSON fuente verificados.
7. Resolver la discrepancia de nombre de archivo COM-11 antes de promover rutas.
8. Ejecutar D3 en mundo aislado con Bridge candidato y revisar actores, fichas, imágenes y referencias antes de cualquier instalación.

## Decisiones / Pendientes / Fuentes / Cambios

**Decisiones:** los 28 pares son duplicados estructurales salvo `system.uniqueId`; no se borran. Se preservan los cinco IDs usados por Actors. Arpón conserva sus dos rutas. Flecha sigue excluida del catálogo activo. Los 11 Items objetivo y los cuatro registros excluidos de Defensas siguen la clasificación v23.

**Pendientes:** resolver namespace `compendiumSource`; identificar cuál de las dos copias no referenciadas puede quedar como remanente después de D3; actualizar la Coraza en su ID; agregar los siete IDs ausentes; resolver COM-11; Tañaña sigue sin binario; continuar aprobación visual de fondos; QA D3 aislado.

**Fuentes:**  
- `HIPERA7_CI137_REFERENCIAS_IDS_PREFLIGHT_READONLY.json` — lectura de Hipera 7, 2026-11-29 23:40:22Z.  
- `HIPERA7_CI137_WORLD_DUPLICATES_DIFF_READONLY.json`.  
- `HIPERA7_CI137_ARMAS_DEFENSAS_PREFLIGHT_READONLY.json`.  
- `HIPERA7_CI137_ASSET_PROBE_READONLY.json`.  
- `00_ESTADO_MAESTRO_HIPERAUSTRALIS_RPG_ACTUAL.md` — ACTUAL 2026-11-29, consultado; sin cambios.  
- `CI137_DEFENSAS_INTEGRACION_COTEJO_v23_2026-11-29.md` — autoridad de clasificación; NO INSTALAR.  
- `CI137_ARMAS_TRANSPARENCIA_CHECKPOINT_2026-11-29_v01.md` — arte; sin integración.  
- `CHECKPOINT_TROKEROS_IDENTIDAD_CI137_v08.md` — Arpón, dos rutas y una identidad.

**Cambios al Estado Maestro:** NINGUNO.  
**Cambios al mundo, pack, Bridge o main:** NINGUNO.


## Addendum v02 — reconciliación aplicada al candidato acumulativo

**29-11-2026 · CANDIDATO V44 · NO-INSTALL · D3 PENDIENTE**

Se corrige el plan inicial: los siete IDs ausentes del compendio activo no son altas nuevas; ya existen en el pack QA13.2 exacto de 227 Items. No se crean Items ni duplicados.

Se construyó el candidato acumulativo sobre el QA13.2 exacto, combinando:
- **Defensas v23:** nueve reemplazos gráficos aprobados, con sus tres archivos QA de procedencia.
- **Armas v43:** 18 iconos aprobados aplicados en sus rutas existentes. ARM-01 ya coincidía byte por byte y se conserva. ARM-17 Flecha permanece legado/excluida.
- **Transparencia de fondos:** sólo el fondo del Cuchillo de hueso, expresamente aprobado, se reemplaza. Los otros 19 fondos permanecen intactos: no se trasladan candidatos de transparencia sin aprobación visual.

### QA acumulativo

| Control | Resultado |
|---|---:|
| Base QA13.2 | 378 miembros |
| Imágenes reemplazadas | 28 |
| Archivos QA añadidos | 5 |
| Miembros originales intactos | 350 |
| Total candidato | 383 |
| Cambios a Items/Actors/Journals | 0 |
| Cambios a module.json / LevelDB | 0 |
| CRC ZIP completo | PASS |
| CRC overlay | PASS |

Todos los 28 assets sustituidos se verificaron en el ZIP final: WebP RGBA; 18 iconos de Armas a 256×256; fondo del Cuchillo de hueso a 512×512; cinco assets COM de Defensas a 256×256; cuatro históricos de Defensas a 512×512. Se verificaron hashes exactos de las 18 fuentes v43 y del fondo aprobado. En los nueve reemplazos de Defensas, los canales RGB permanecen idénticos y sólo cambia alfa.

### Artefactos generados

- Candidato completo: `HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V44_NO_INSTALL.zip`
  - SHA-256: `278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48`
  - 19.540.405 bytes · 383 miembros.
- Overlay acumulativo: `CI137_QA13_2_ARMAS_DEFENSAS_V44_DELTA_ONLY_NO_INSTALL.zip`
  - SHA-256: `0cad75c4f2e3736a24a026e266699c9863f07755583e496f7bf131794b5d3c93`
  - 1.162.541 bytes · 33 miembros.

### Alcance y bloqueos

El candidato sólo sustituye bytes en rutas gráficas existentes y añade trazabilidad QA. No cambia rutas de Items, documentos, IDs, nombres, descripciones, propiedades, flags, referencias, carpetas, Actors, Journals, packs LevelDB, module.json, Bridge, mundo Foundry, Estado Maestro ni main.

La integración runtime y D3 siguen pendientes. No instalar ni importar Bridge: la puerta Forge del candidato 6.25.1 CORE3 sigue bloqueada por alcance cuenta completa, respaldo H7 incompleto y revisión pendiente de otros mundos que usan el mismo module ID. Preservar H6.

### Fuentes de autoridad

- QA13.2 exacto: SHA-256 `a0edf01a87ea28285c5e821bc7fd55f4a7ca7dcf8e8a699696444194c105750b`.
- Defensas v23: SHA-256 `701886012254d1b58e1f91e667255de083562cd6db3134d0310da90acb2170b1`; QA delta previo `CI137_QA13_2_DEFENSAS_V23_DELTA.json`.
- Armas v43: `CI137_ARMAS19_APROBADAS_v43_NO_INSTALAR.zip`; manifiesto `MANIFEST.json`, 19 aprobadas, ARM-17 excluida.
- Fondo Cuchillo de hueso: `02_CUCHILLO_HUESO_ALPHA_CANDIDATO_v01.webp`, SHA-256 `8fb81d2a6be510edb529e065f6dc2d92d8eaa7274939121b383573da842adb8b`, aprobado por el autor el 29-11.
- Transparencia Armas v02: 20 fondos candidatos; sólo Cuchillo de hueso aprobado; 12 sin fallo evidente no equivalen a aprobación, cuatro requieren revisión fina y tres siguen bloqueados.
- Preflight Hipera 7 de referencias e IDs; checkpoint de reconciliación v01.

**Estado Maestro:** sin cambios.  
**Foundry / Bridge / instalación:** sin cambios.  
**CI137:** candidato acumulativo V44 generado; NO-INSTALL.
