# HIPERAUSTRALIS — MELIAZ LAB.6.23

**28-11-2026 · candidato de implementación · NO INSTALAR todavía**  
**Versión:** `0.24.206-lab.6.23`  
**Rama de checkpoint documental:** `work/meliaz-lab623-combat-ui-20261128`

## Decisiones autorales incorporadas

### Quiebre y Defensas Rivales
- Quiebre rompe una Defensa aplicable del Rival.
- Si no hay Defensa aplicable, se resuelve como Impacto.
- La rotura no produce por sí misma pérdida de Peso ni Herida.
- La tarjeta consulta al GM y permite seleccionar un Item de tipo `defensa` asociado al Actor Rival.
- La rotura queda marcada en el Item mediante `flags.meliaz-bridge-lab.rivalDefenseBroken`; las Defensas rotas no vuelven a ofrecerse.
- Sin Defensa confirmada, se vuelve a Impacto. El desgaste de Peso sigue siendo manual y depende de que la intención lo produzca.

### Prestar ropa
- Un Kona que aún no actuó consume su participación actual al ayudar.
- Un Kona que ya actuó sólo puede ayudar si la acción pendiente es la última que cierra la ronda.
- El +1 se aplica a esa acción; la participación del colaborador se reserva para la ronda siguiente como su primera participación.
- No se habilita una segunda acción en la ronda actual.

### Newén
- Newén 0 implica Incapacitación y bloquea acciones y reacciones, también fuera del combate.
- La condición se calcula desde el recurso actual; al recuperar Newén deja de cumplirse.

### Lenguas
- La lengua propia se muestra a la izquierda de Gracia y no ocupa un slot de Territorio.
- Las lenguas adicionales sí ocupan un slot de Territorio.
- El Estado Maestro ACTUAL aún contiene la regla anterior para todas las Lenguas. No se modifica en este candidato; la integración de este delta queda pendiente de autorización documental específica.

## Cambios de interfaz implementados
- N/A en accesos no disponibles; Ataque pasa a N/A si no hay Arma equipada.
- Marcador y encabezado nativo del tracker rotulados visualmente como **Combate**, no Round N / Ronda N.
- Actuar se abre automáticamente al jugador con su Kona asignado al iniciar combate y cada ronda.
- Steppers Newén/Aguante serializados por Actor, sin render completo, con recuperación de estado/foco y sin listeners duplicados.
- Manifestación sin marco y con altura duplicada hacia arriba; mantiene separación con Auspicio y Descendiente.
- Territorio vuelve a 100% y `object-fit:contain`; se elimina la escala 119,025% que recortaba arte.

## QA local
- `node --check`: PASS en los JavaScript del módulo.
- Marcador: **19 PASS** simulados, incluyendo helper diferido a la ronda siguiente y Newén 0 incapacitando.
- 17 aserciones estáticas: PASS.
- `module.json`: JSON válido.
- ZIP: 8.381.263 bytes.
- SHA-256: `ac994105e3e4a074145ad26b0af523d018a69bb20d31744573fcce267cab99d8`.
- Foundry D3 GM/jugador y comprobación visual: pendientes.

## Pendientes
1. D3 GM y jugador: autoapertura de Actuar, N/A, título Combate y sincronización.
2. D3 hoja: steppers, Manifestación y Auspicio.
3. D3 Territorio: confirmar que los iconos no se recortan.
4. Auditar Actors de compendio con Weichan/Patiperro antes de migrar a Guerrero/Viajero.
5. Aclarar el encargo de armas truncado en «sin trans…» antes de intervenir sus imágenes.
6. Integración CORE posterior; no tocar el Maestro sin autorización explícita.

## Cambios al Maestro
**Ninguno.** No se modificaron Estado Maestro, Bridge estable, mundo ni compendios. El ZIP candidato se entrega en el chat; este branch registra el checkpoint y el QA documental, no una instalación ni un merge.
