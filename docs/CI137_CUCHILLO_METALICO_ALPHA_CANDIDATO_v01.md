# CI137 — Cuchillo metálico · transparencia candidata v01

**Estado:** CANDIDATO TÉCNICO · pendiente de aprobación visual. No integrado ni instalado.

- Item: `Ri1XmMCXqdIJbK3s` · Cuchillo metálico.
- Fuente exacta: `assets/historico/armas/03_cuchillo_metalico.webp`.
- Paquete fuente: `HIPERAUSTRALIS_CI137_QA13_DEFENSAS_ICONOS_LAB.zip`.
- SHA-256 del paquete: `e15adea668c5e12da8626d5dc784451613c915f93119e01acac941d54252eb62`.
- SHA-256 de la fuente: `22af104de40599f45de2c867f3f49d20dffa1d244fcf8128b689a7c307d9fdb9`.
- Salida: `03_CUCHILLO_METALICO_ALPHA_CANDIDATO_v01.webp` · 512 × 512 · RGBA.
- SHA-256 de salida: `ffa42dc482afb214fcf8dc543f415ee980d556288ac8b40ec52232e4a53b16e7`.
- Peso: 50.566 bytes.
- Alfa: 233.471 píxeles transparentes; 3.681 parciales; 24.992 opacos.

## Intervención localizada
Se eliminó el negro conectado al borde del lienzo y se reconstruyó una franja antialias adaptada a la extensión del matte de esta fuente:
- umbral de fondo: máximo RGB ≤ 40;
- conectividad: 4 direcciones, desde el borde del lienzo;
- franja de transición: radio de 4 píxeles;
- color de borde: color del píxel opaco más próximo;
- alfa parcial: proyección del RGB original sobre el color de borde estimado.

Los píxeles opacos conservan exactamente sus valores RGB originales. Sólo se sustituyó el RGB de la franja de transición; no se redibujó ni regeneró el cuchillo. El original permanece intacto.

## Verificación
- Fuente recuperada del ZIP exacto y SHA-256 coincidente: PASS.
- Dimensiones 512 × 512 y RGBA: PASS.
- RGB de todos los píxeles opacos idéntico al original: PASS.
- Composición sobre blanco y gris neutro: revisada.
- Aprobación visual del usuario: pendiente.

## Integración
No se modificaron `img`, `flags.hiperaustralis-sheet.background`, Items, packs, mundo, módulo ni Bridge. El candidato queda separado para revisión.
