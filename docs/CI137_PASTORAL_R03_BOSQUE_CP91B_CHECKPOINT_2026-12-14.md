# CI137 — Pastoral R03 · Bosque Turiano
2026-12-14 CL · TRA AMARILLO · CANDIDATO · QA runtime pendiente.

## Autoridad y delta
- Base R02 exacta SHA-256 2755f19196a5edcb6ada62501c78b73599209bdc3dbb8642ef76eea7fb6dcd90. Recepción efectiva R02 no acreditada; último diagnóstico del usuario R01 inactivo.
- LAB CP91B ratificado, Drive https://drive.google.com/file/d/1eMUMvgyO_Jcgta3FXu9gg2J9iWhP8hFL/view ; SHA-256 e09303ec813982884a82f490a7d316eb05ecbd36871892c1142cea523b23b155, verificado.
- Entrega CI137_V45_PASTORAL_R03_BOSQUE_FORGE_CANDIDATE.zip · 26.712.067 B · SHA-256 99bec70fd15c674016516300846838d8978cd7841b5d98d9d7fefee0af0a714b.
- Mismo ID hiperaustralis-compendios-prototype; versión 0.1.7-ci137qa.13.2.pastoral.3. Nueve escenas; ocho documentos R02 intactos; 424 miembros R02 idénticos; tres packs originales intactos. Único cambio al controlador R02: guarda de versión .3.
- Escena a0df20080939a866, nivel 1e1ce5ed012aa6e9, 1900x720, sin cuadrícula. Fondo compuesto de fuente CP91B mediante captura a escala natural sin actores. Cuatro postes B1-B4, dos Tiles anteriores, tres haces y chispa B2 independientes. Siete WebP únicos añadidos. Haces y chispa ocultos en reposo, activación manual por GM. Postes y anteriores bloqueados. Sin regeneración de arte. Sin nueva autoridad de tránsito, daño, física, Picardía, patrulla ni reloj; Gate C/A2 HOLD. Duraciones históricas 650 ms / 30 s sólo documentadas.
- Cotas de soporte de postes [160,398], [630,398], [1100,398], [1570,398]. Elevación de anterior 1 como orden visual candidato, no cota física. Fondo integra Posterior/Central de la fuente; anteriores independientes.

## QA
CRC, compilación y readback de ZIP final mediante Foundry CLI 3.0.5 PASS. Overlap y costura exactos. Recomposición en navegador: 36.339 píxeles difieren de la captura de referencia con máximo 1 nivel por canal; 0 fuera de cajas de los seis recursos visibles. Vista con FX inspeccionada. No equivale a validación Foundry/GPU/multicliente; orden de Tiles y visibilidad por comprobar en instancia aislada.

## Recepción
Forge Wizard, servidor de prueba detenido, desmarcar Install found packages from the Bazaar, importar R03 acumulativo; activar módulo y comprobar versión .3, pack ha-proto-scenes (9). Importar al mundo LDO | Bosque Turiano: pasillo de los cuatro postes. Usar Tiles/Placeables para mostrar u ocultar los haces y chispa; no se instala motor de contacto. Comprobar también API de iluminación R02 conservada en Aldea/Lavadero. No tocar CORE/Bridge/Maestro.

## ECO / TRA
ZIP R03 y CP91B protegidos; R01/R02 protegidos como históricos/rollback. Binario R03 aún pendiente de respaldo en GitHub. Copias de lectura, capturas y herramientas temporales sólo LIBERABLES tras respaldo verificado de fuentes, ZIP y QA. No borrar. No instalación efectiva realizada desde el chat.
