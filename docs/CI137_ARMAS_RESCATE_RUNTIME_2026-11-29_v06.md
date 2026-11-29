# CI137 — Rescate de armas en uso · v06

Fuente: ZIP entregado por el autor 29-11, ejecución de macro de sólo lectura en hipera-7 / Foundry 14.370. SHA-256 03ac681ff26ead6d1f4b238fdf2027789c2faacbcf47481e8e16b04efe86eb0e. Biblioteca privada /Hiperaustralis/CI137/Armas/Transparencia/CI137_ARMAS_EN_USO_2026-11-29.zip (libfile_772810e8bef08191a6ecf9d36fb3bd31).
CRC OK, 63/63 binarios SHA-256 coinciden con manifiesto; 40 contenidos únicos. 64 referencias de Items: 42 documentos mundo, 22 pack. 0 errores descarga. Ocho intentos de listado de directorio fallaron por storage inaccesible, no equivalen a directorios vacíos.

## Hallazgo
Módulo activo hiperaustralis-compendios-prototype 0.1.7-ci137qa.12.1: 20 imágenes propias RGB512 históricas, recuperadas por dos rutas equivalentes por arma (40 referencias), todas idénticas a QA13.2 históricos. Además Arco y flechas y Arpón genéricos sin background.
Módulo legado hiperaustralis-rituales 0.4.103 inactivo: 19 imágenes referenciadas por Items de mundo; 18 RGBA256 coinciden exactamente con los candidatos QA13.2; Cuchillo de hueso RGB512 coincide con histórico. El ZIP no contiene los iconos QA13.2 de Cuchillo de hueso RGBA256 y Cuchillo de piedra aprobado. Dos iconos genéricos core aparecen por rutas duplicadas.
Garrote 06 cc6aa20795a1…, Maza pétrea 08 0eeb3a15e8c8…, Hacha lítica 09 a14c2209f681… coinciden con los candidatos rechazados como definitivos. No se ha recuperado arte más reciente por rutas referenciadas.

## Siguiente acción
Localizar archivos no referenciados por Items en Forge Asset Library (directorio modules/hiperaustralis-rituales/assets/armas) o copia local del módulo posterior a limpieza manual. Revisar aliases previstos arma_garrote.webp, arma_maza_petrea.webp, arma_hacha_litica.webp y nombres 01_cuchillo_piedra.webp / 02_daga_hueso.webp, no asumir existencia. Si se recupera carpeta, cotejar por hash, apariencia, fecha y versión; conservar originales y limpiar halos sólo en arte vigente.

Sin cambios a Items, runtime, main, Bridge ni Maestro. No generar ni integrar. v05 sigue vigente en autoridad artística.
