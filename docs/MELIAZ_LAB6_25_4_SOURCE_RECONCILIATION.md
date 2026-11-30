# MELIAZ LAB 6.25.4 CORE5 — Reconciliación de fuente y paquete

**Estado:** candidato recuperado y reconciliado localmente; no instalado; D3 Foundry pendiente.  
**Rama destino:** `work/meliaz-lab6254-actuar-lvdm-round-20261130`.  
**Repositorio:** `ElIgnacioCampos/Hiperaustralis` (público).

## Procedencia comprobada

- Base exacta: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25_ACTUAR_LVDM_TROKEROS_TDF_NO_INSTALAR.zip`.
- SHA-256 base: `15bdbed56de7d14955e05eabc13599a40b5850821bb4dce9f3fae38d5d9bf380`.
- Candidato original 6.25.4: `MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.4_CORE5_ACTUAR_LVDM_FORGE_WIZARD.zip`.
- SHA-256 candidato original: `32b793a422c1bf0fdcfbe31d739242f34fd732f29d414d80f22fee92734f4bd7`.
- La capa 6.25.3 está documentada en `MANIFEST_LAB6_25_3.json`; no existe un ZIP 6.25.3 independiente en la carpeta de entregas. Su manifiesto declara como base el ZIP 6.25 indicado arriba.

## Comparaciones reproducidas

| Comparación | Resultado |
|---|---:|
| Base 6.25 → candidato 6.25.4 | 192 → 214 archivos |
| Añadidos desde 6.25 | 23 |
| Eliminados desde 6.25 | 1 ruta antigua |
| Modificados desde 6.25 | 8 |
| Manifiesto intermedio 6.25.3 → candidato | 205 coinciden, 3 cambian, 1 ruta antigua desaparece, 6 archivos nuevos |

Los tres cambios de código frente al manifiesto intermedio son `module.json`, `bridge.js` y `round-marker.js`. La ruta gráfica reemplazada tenía bytes idénticos; sólo estaba mal codificado el nombre del directorio. La ruta canónica queda `assets/codigos/SEÑALIZAR/` y el WebP conserva SHA-256 `550a9c21666838caccfde691c1e7f0dcf1277d3df70caaf2d22395ffd8eb9f7d`.

## Alcance de la fuente pública

El repositorio GitHub es **público**. El ZIP interno original contiene, además del módulo ejecutable, documentación de trabajo y fuentes privadas de continuidad (incluido el Maestro). No se copiarán esos documentos a GitHub. Se versionan en el repositorio únicamente:

- los 84 archivos runtime del módulo (10 JS + `module.json` + 73 assets);
- documentación técnica específica de LAB 6.25.4;
- QA, pruebas y diagnóstico D3 de sólo lectura;
- manifiestos de hashes y procedencia sin el corpus interno.

El ZIP candidato original permanece preservado en Biblioteca. El paquete de instalación resultante será limpio: sólo código y recursos runtime. Ningún archivo gráfico se redibuja ni se recomprime.

## QA local reproducida

- Sintaxis JS/MJS: 19/19 PASS.
- Actuar/LVDM base: 5 PASS.
- Steppers Newén/Aguante: 5 grupos PASS; 14 casos de límites.
- LVDM/Territorio/Trokero: 16 PASS.
- Aserciones estáticas históricas: 18 PASS.
- Marcador vigente: 19 PASS.
- Prueba heredada `test_round_marker_lab622.mjs`: se conserva como antecedente, fuera de la suite activa; exige una regla anterior a 6.23 y falla por esa expectativa obsoleta.
- Foundry D3 visual/GM-jugador/multicliente: PENDIENTE.

## Puertas que siguen cerradas

No instalar ni importar mediante Wizard. El Wizard reemplaza `meliaz-bridge-lab` a escala de cuenta Forge. Primero completar respaldo global H7/Assets Library/otros mundos, preservar H6 y ejecutar D3 en una copia aislada. No activar simultáneamente Bridge estable y LAB.
