# MELIAZ LAB.6.21 — Cierre directo y separación de Lenguas

**Fecha:** 2026-11-28  
**Estado:** candidato construido y QA local PASS; D3 Foundry pendiente; no instalado.  
**Base:** paquete candidato LAB.6.20, derivado byte a byte de LAB.6.18 más la prueba de Items de Lengua.  
**Versión del módulo:** `0.24.206-lab.6.21`.

## 1. Cierre del combate — comportamiento corregido

### Botón manual del marcador

El botón visible **Terminar combate** ejecuta el cierre directamente en un clic. Ya no abre una confirmación adicional.

- Requiere autoridad GM y el Combat actual activo.
- Si quedan acciones pendientes, no cierra y avisa que deben resolverse o liberarse.
- Si no hay pendientes, cierra el marcador, limpia Manifestaciones pendientes y elimina el Combat nativo.
- Si el marcador ya quedó cerrado por la cuarta ronda, completa directamente la limpieza/eliminación; no intenta cerrar una segunda vez.

### Aviso automático al GM

Al completarse la cuarta ronda, el marcador genera automáticamente un diálogo modal sólo en el cliente GM autorizado.

Texto exacto:

> Han pasado 4 rondas. El Combate ha concluído. Haz click en aceptar para cerrar el marcador.

- Un solo botón: **Aceptar**.
- Aceptar ejecuta el mismo cierre directo.
- No aparece un botón intermedio que el GM deba pulsar antes del aviso.
- Se evita abrir avisos duplicados para el mismo combate.
- Si el GM cierra el diálogo sin aceptar, el botón manual **Terminar combate** sigue disponible y cierra directamente.

El aviso contextual por incapacitación de todos los rivales identificados conserva el mismo mecanismo automático, con texto ajustado a esa condición.

El botón secundario de pie **Cerrar** conserva su función anterior; no se confunde con el botón manual **Terminar combate**.

## 2. Lenguas — dos circuitos independientes

### Recuadro/editor histórico

El antiguo diálogo de texto multilínea `MELIAZ · Lenguas` es un mecanismo de hoja heredado. Lee y escribe exclusivamente:

- `system.props.lengua_1..4`
- `flags.meliaz-bridge-lab.lenguasExtraV1`

La decisión D3 previa suspendió su acceso visible sin borrar los datos. LAB.6.21 conserva ese comportamiento. No reutilizar el recuadro para adquirir Items, no convertir automáticamente sus líneas en Items y no sobrescribir sus valores.

### Nuevos Items de Territorio

Los Items `LEN-xx` son documentos `equippableItem` independientes, seleccionados desde CI137/Territorio. Ocupan uno de los cuatro slots compartidos con Flora, Fauna, Funga y Bioma.

No existe `HipLenguaTpl00001` en el mundo auditado. Tampoco se reutiliza `HipFloraTpl00001`: su plantilla contiene campos específicos de Flora. La creación de una plantilla documental propia de Lenguas y de los cuatro Items nativos sigue pendiente.

## 3. QA local

- `node --check module/round-marker.js`: PASS.
- `node --check module/bridge.js`: PASS.
- `test_lab620.mjs`: 25 aserciones PASS; incluye separación del recuadro histórico y los Items de Territorio.
- `test_round_marker_close.mjs`: 18 aserciones PASS; cierre directo, protección de pendientes, diálogo GM, botón único Aceptar y deduplicación.
- ZIP: 136 entradas; CRC PASS.
- SHA-256 del candidato: `0511a01a5a514a998221786b2a86cfeb9267a1b8420e5e687282eee8a50c989f`.
- Cuatro WebP ERH aprobados conservados sin modificación.

Las pruebas de cierre son simuladas/locales. No equivalen a D3 en Foundry.

## 4. Pendientes

1. D3 en H7: pulsar **Terminar combate** y comprobar que no aparece diálogo; el Combat y marcador desaparecen.
2. D3 en H7: completar cuatro rondas; comprobar que aparece automáticamente el aviso sólo al GM y que Aceptar cierra todo.
3. Verificar que no aparece el aviso en clientes jugadores.
4. Crear plantilla documental propia `HipLenguaTpl00001` y cuatro Items nativos LEN-01..04 en `Territorio/Lenguas`, después de cerrar el procedimiento de importación del compendio.
5. Probar cuatro slots mixtos, quinto rechazado, duplicados, retirada y persistencia.

**No instalado. No modifica Estado Maestro ni Bridge estable.**
