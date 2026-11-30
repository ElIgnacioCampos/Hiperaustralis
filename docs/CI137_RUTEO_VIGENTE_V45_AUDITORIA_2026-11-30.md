# CI137 — Ruteo vigente verificado del prototipo · V45

**Fecha:** 2026-11-30  
**Estado:** AUDITORÍA DE ARTEFACTO Y READBACK PASS · D3 VISUAL PENDIENTE · NO IMPORTADO  
**Módulo:** `hiperaustralis-compendios-prototype`  
**Versión del artefacto:** `0.1.7-ci137qa.13.2`  
**ZIP exacto:** `HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V45_FORGE_WIZARD_CANDIDATE.zip`  
**SHA-256:** `92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a`

## 1. Método y alcance

Se recuperó el ZIP exacto desde Biblioteca y se verificó:

- SHA-256 del ZIP: coincide con el artefacto V45 registrado.
- CRC del ZIP: PASS.
- Foundry VTT CLI 3.0.5: desempaquetado real de `ha-proto-items`.
- Readback del pack: **227 Items + 66 carpetas** (293 entradas LevelDB).
- `module.json`: un módulo y exactamente tres packs.
- Los otros packs conservan **69 Actors / 19 carpetas** y **3 Journals / 67 páginas**.
- El paquete contiene 362 archivos de Assets.
- El checkpoint V45 registra 216 referencias gráficas del pack de Items resueltas y cero faltantes.
- D3 visual en cliente Foundry: pendiente. No se ha importado en Forge.

## 2. Ruteo vigente de Items

Los 227 documentos se encuentran en un único compendio Item: `ha-proto-items`.

| Carpeta | Items | Observación |
|---|---:|---|
| Armas | 20 | Repertorio completo del corte |
| Defensas | 15 | 11 conservan clasificación Bridge `defensa`; 4 permanecen como documentos, pero sin marcadores de selector |
| Equipo común | 0 | Carpeta creada, vacía |
| Equipo cultural | 40 | 8 por cada una de cinco culturas |
| Instrumentos musicales | 21 | Familia propia |
| Parafernalia | 22 | Familia propia |
| Reliquias | 17 | 8 cotidianas + 9 legendarias; Tokicura está entre las legendarias |
| Rituales | 8 | Incluidos en este mismo pack |
| Territorio | 84 | 40 Flora + 44 Fauna |
| **Total** | **227** | |

### Defensas: documentos preservados y selector

Los cuatro documentos siguientes siguen dentro de la carpeta Defensas, pero V45 retiró sus marcadores técnicos de clasificación para que no sean interpretados por Bridge como Defensas seleccionables:

- `HADEF04Casco0001` — COM-07.
- `uM1FCC5l7Lbx8sRa` — H01b.
- `ThGITBgBJNBwJ6o2` — H03.
- `bMbwzRsasVa6zxAM` — COM-03b.

No se borraron ni se movieron. El recuento físico de la carpeta sigue siendo 15.

### Equipo cultural

Los 40 Items están distribuidos en cinco subcarpetas, ocho por cultura: Mapuche, Aymara, Nórdicos, Lickanantay y Chinchorro. La subcarpeta Selk’nam existe, pero está vacía. `Equipo común` también existe como carpeta vacía.

### Territorio

Los 84 documentos se distribuyen así:

- Flora: 40.
- Fauna: 44.
- Banco histórico sin curaduría definitiva: 33 (15 Flora + 18 Fauna).
- Asignados a los nueve territorios CORE: 51 (25 Flora + 26 Fauna).

Los nueve territorios CORE tienen subcarpetas Flora, Fauna, Funga y Recetas. En este V45, Funga y Recetas están vacías: la estructura existe, pero no acredita un catálogo integrado. El Banco histórico contiene subcarpetas Flora, Fauna y Funga; no contiene Recetas.

## 3. Arquitectura de módulos y packs

`module.json` del artefacto V45 conserva:

1. `ha-proto-items` — Item; 227 documentos y 66 carpetas.
2. `ha-proto-actors` — Actor; 69 documentos.
3. `ha-proto-journals` — JournalEntry; 3 documentos y 67 páginas.

Los ocho Rituales están en `ha-proto-items`, bajo `Rituales`. **No tienen un destino separado en `hiperaustralis-rituales` dentro del ruteo V45.** No trasladarlos ni duplicarlos.

## 4. Evolución de los conteos: 136 → 180 → 220 → 227

Los conteos corresponden a cortes acumulativos distintos, no a dos inventarios simultáneos:

| Corte | Items | Cambio documentado |
|---|---:|---|
| QA5 | 136 | Selección inicial |
| QA11 | 180 | Expansión acumulativa |
| QA12 | 220 | Integración territorial |
| QA13 / V45 | 227 | Incorporación de siete Defensas nuevas; V45 aplica después el delta técnico V24 a cuatro documentos |

El manifiesto `ci137-selected-source-137-historical-ids.json` y `ci137_pipeline.py` pertenecen a la etapa inicial de 136 Items. No son la fuente suficiente para reconstruir V45.

## 5. Aclaración sobre CI137_MAPA_RUTAS_COMPILACION_v02

El archivo de Biblioteca `CI137_MAPA_RUTAS_COMPILACION_v02.json` es un mapa de remapeo de rutas de Assets, no un mapa del destino de familias de Items.

Sus propios metadatos indican:

- `sourceRun`: `45531779657`.
- Archivo fuente: SHA-256 `7c642be75cfd32fb9c9dd05a3ce64d13e5e010ae21d788a27aafad2c7056ae22`.
- Corte de origen: 180 Items / 11 carpetas; 69 Actors / 19 carpetas; 2 Journals / 58 páginas.
- `remaps`: 227 rutas de Assets.
- `pending`: 46 rutas pendientes en ese corte anterior.

Por tanto, **227 remaps no significa 227 Items**, y las 46 rutas pendientes de ese mapa antiguo no contradicen el readback V45, que registra 216 referencias gráficas del pack de Items resueltas y cero faltantes.

## 6. Discrepancia del árbol GitHub

En la rama `work/ci137-v45-forge-wizard-20261130`, el directorio `module/` y el pipeline conservan el andamiaje QA5 / 136 Items. El artefacto V45 no fue generado desde ese árbol tal como está: el checkpoint y manifiesto V45 documentan que se construyó desde el ZIP V44 exacto, aplicando el delta V24, con Foundry CLI 3.0.5.

Consecuencia operativa: **no reconstruir V45 desde el directorio `module/` ni desde el manifiesto de 136 Items**. Para preservar el estado actual, la base binaria es el ZIP V45 exacto (o su cadena documentada V44 + V24).

## 7. V46

V46 queda **INVALIDADO · NO IMPORTAR**. Filtró V45 de 227 a 35 Items (20 Armas + 15 Defensas), omitiendo 192 documentos y 215 Assets sin autorización. Además, su manifiesto anterior asignó incorrectamente los ocho Rituales a un destino separado. El pack V45 confirma que pertenecen a `ha-proto-items`.

## 8. Registro

**Decisiones verificadas:** un módulo; tres packs; un único pack Item; 227 Items; 66 carpetas; las familias de la tabla anterior; Rituales incluidos; Equipo cultural separado de Equipo común; Territorio con Flora/Fauna presentes y Funga/Recetas aún vacías.

**Pendientes:** D3 visual aislado; reconciliar el árbol fuente GitHub QA5 con la cadena binaria V45; no construir un subconjunto ni promover rutas sin aprobación.

**Fuentes:** ZIP V45 exacto y readback; `CI137_V45_FORGE_WIZARD_CHECKPOINT_2026-11-30.md`; `QA/CI137_QA13_REPORT.json`; checkpoints QA11, QA12, QA13.1; `CI137_MAPA_RUTAS_COMPILACION_v02.json`.

**Estado Maestro:** sin cambios.  
**Foundry / Bridge / Forge:** sin cambios.
