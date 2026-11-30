# Bootstrap inicial del pipeline MELIAZ LAB 6.25.4

Este paso se realiza una sola vez para incorporar la fuente runtime a la rama LAB existente.

1. Abrir la página de carga de archivos de la rama `work/meliaz-lab6254-actuar-lvdm-round-20261130`.
2. Subir únicamente `MELIAZ_LAB_6_25_4_CORE5_GITHUB_BOOTSTRAP_v01.zip` con esta ruta dentro del repositorio: `source-archives/MELIAZ_LAB_6_25_4_CORE5_GITHUB_BOOTSTRAP_v01.zip`.
3. Confirmar el commit directamente en esa rama, nunca en `main`.

El workflow valida el ZIP, extrae la fuente runtime y la registra en GitHub. Después ejecuta el constructor, las pruebas Node y publica el ZIP reproducible como artefacto de GitHub Actions.

El proceso no instala en Forge, no importa con Summon Import Wizard, no modifica mundos, no toca Bridge estable ni Compendios y no promueve la versión. El ZIP de bootstrap queda como respaldo de procedencia; las siguientes actualizaciones se hacen sobre los archivos fuente versionados en `module/meliaz-bridge-lab/`.

El workflow no sobrescribe una fuente ya existente. Si el directorio `module/meliaz-bridge-lab/` ya existe, omite el bootstrap y construye desde la fuente versionada actual.
