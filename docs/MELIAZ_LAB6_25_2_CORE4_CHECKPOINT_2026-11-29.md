# MELIAZ LAB 6.25.2 CORE4 — Actuar: dos celdas de recursos

**29-11-2026 · CANDIDATO TÉCNICO · NO INSTALAR**  
**Autoridad CORE:** Estado Maestro ACTUAL v61.  
**Continuidad:** CORE/LAB interfaces v04, traspaso MELIAZ v02 y checkpoint LAB 6.25.1 CORE3.  
**Alcance:** presentación central de Actuar y ayuda para marcar objetivos. Sin cambios al Estado Maestro.

## Cambios

- Newén y Aguante aparecen como dos celdas independientes, lado a lado.
- Cada celda muestra rótulo y valor actual, sin máximo ni denominador.
- Cada celda conserva su propio recuadro; no existe un marco exterior adicional.
- El contenedor común es transparente, sin borde, fondo ni sombra.
- El conjunto permanece centrado y con pointer-events desactivado: no intercepta las cuatro capacidades.
- El diálogo de oposición explica que un Rival no controlado se marca con T o doble clic derecho antes de declarar la acción.
- El Bridge sigue leyendo game.user.targets y escuchando targetToken. No se añade un gesto propio de doble clic.
- LVDM mantiene hiperaLvdm GM-only con Combate, Descanso y Kawín. kawin.js queda byte a byte idéntico.
- No se incorporan Territorio/Temporada, Trokeros, generador, minijuegos ni cambios mecánicos.

## Trazabilidad

Base recuperada: MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.1_CORE3_FORGE_CANDIDATE_RECONSTRUCTED.zip  
SHA-256 base: fcd17f4aa6523ce042030d012270ede6535182f1bdd8926a825e792f1fa157e9

Advertencia: el checkpoint 6.25.1 registró otro SHA para el ZIP Forge v03 (0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9). Ese binario exacto no fue recuperado en este corte; no se afirma identidad binaria con él.

Candidato: MELIAZ_BRIDGE_LAB_0.24.206-lab.6.25.2_CORE4_ACTUAR_DOS_RECURSOS_NO_INSTALAR_20261129.zip  
SHA-256: 276ca057df652e912ac2055e7893e32015cd71a4a3f9b37a8ce02b5839d7ac40  
80 entradas · module.json en raíz · CRC PASS. Tres archivos modificados; 77 permanecen byte-idénticos frente a la base reconstruida.

## QA

- Sintaxis JavaScript: 7/7 PASS.
- Actuar / objetivo nativo / LVDM / manifiesto: 4/4 grupos PASS.
- Regresión del marcador: 16/16 PASS en simulación local.
- ZIP: 80 entradas y CRC PASS.
- Foundry D3, inspección visual, no solapamiento, callbacks y multicliente: PENDIENTES.

## Puerta de instalación

**BLOQUEADA. NO IMPORTAR EN FORGE.** Summon Import Wizard reemplaza el paquete del mismo ID para toda la cuenta. Antes de importar: export de rollback, respaldo integral H7 con compendios externos y Assets Library, revisión de otros mundos que usan el ID y preservación de H6.

No se modificaron Estado Maestro, Bridge estable, CI137, mundo ni compendios. No se instaló.
