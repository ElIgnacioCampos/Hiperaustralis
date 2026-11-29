# Bridge LAB 6.25.1 CORE3 — registro de rama

Esta rama registra el aislamiento técnico del frente Actuar + LVDM. No es un espejo completo del módulo ni un ZIP instalable.

- Paquete completo CORE3: SHA-256 `4c5d8b6133948dca8d9f5c1a4e04c5a38da8d688617ac46b41c7236a5c674699`.
- ZIP Forge candidato: SHA-256 `0600783b4607554fac744915cd422014c466b68410edbc31d95b7998f45a96a9`.
- Versión: `0.24.206-lab.6.25.1-core3`; ID `meliaz-bridge-lab`.
- Parche: `patches/MELIAZ_LAB6_25_1_CORE3.patch`.
- Corrección de ruta UTF-8: `patches/MELIAZ_LAB6_25_1_CORE3_UTF8_ASSET_PATH.patch`.
- D3 probe corregido: `tools/foundry/meliaz_lab625_d3_probe.js`.
- QA: `qa/QA_LAB6_25_1_CORE3.json`.
- Checkpoint: `docs/MELIAZ_LAB6_25_1_CORE3_CHECKPOINT_2026-11-29.md`.

**No importar todavía.** Forge reemplaza el paquete del mismo ID en toda la cuenta, no por mundo. H7 tiene un export registrado como incompleto respecto de compendios externos y Assets Library. Antes de importar: exportar el LAB actual, completar esos respaldos y revisar otros mundos que usen el ID. Preservar H6.

Foundry 14.370, CSB 6.1.2 y SocketLib 1.1.4 son los valores actuales de H7. CSB 6.1.2 figura verificado oficialmente hasta 14.369; D3 requerido. No actualizar Foundry a 14.371 simultáneamente con esta prueba.

No abrir PR a `main`, no tocar Estado Maestro ni Bridge estable. Foundry D3 pendiente.
