# MELIAZ LAB source archives

This folder holds immutable bootstrap/source snapshots for the MELIAZ LAB line.

For the one-time 6.25.4 CORE5 bootstrap, upload exactly:

`MELIAZ_LAB_6_25_4_CORE5_GITHUB_BOOTSTRAP_v01.zip`

The workflow checks the pinned SHA-256, validates the internal inventory, extracts the runtime source and QA files, commits the source tree to the existing LAB branch, and runs the reproducible build. It does not deploy to Forge or modify `main`.

Do not upload the original internal candidate ZIP or private Maestro/continuity documents here.
