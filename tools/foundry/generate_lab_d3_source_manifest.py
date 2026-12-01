#!/usr/bin/env python3
"""Generate the exact SHA-256 inventory for the MELIAZ D3 clone source tree."""
import argparse
import hashlib
import json
from pathlib import Path

PACKAGE_ID = "meliaz-bridge-lab-d3"
VERSION = "0.24.206-lab.6.25.4-core5-d3.11-context1"
PARENT_ID = "meliaz-bridge-lab"
PARENT_VERSION = "0.24.206-lab.6.25.4-core5"

def sha256(data):
    return hashlib.sha256(data).hexdigest()

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source-dir", type=Path, required=True)
    p.add_argument("--parent-manifest", type=Path, required=True)
    p.add_argument("--output", type=Path, required=True)
    a = p.parse_args()
    root = a.source_dir.resolve()
    if not root.is_dir():
        raise SystemExit("D3 source directory missing")
    module = json.loads((root / "module.json").read_text(encoding="utf-8"))
    if module.get("id") != PACKAGE_ID or module.get("version") != VERSION:
        raise SystemExit("D3 module.json identity/version mismatch")
    parent = json.loads(a.parent_manifest.read_text(encoding="utf-8"))
    if parent.get("module_id") != PARENT_ID or parent.get("module_version") != PARENT_VERSION:
        raise SystemExit("Parent CORE5 manifest identity/version mismatch")
    files = sorted(x for x in root.rglob("*") if x.is_file())
    rows = []
    for f in files:
        rel = f.relative_to(root).as_posix()
        raw = f.read_bytes()
        rows.append({"path": rel, "bytes": len(raw), "sha256": sha256(raw)})
    js = [x for x in rows if x["path"].endswith((".js", ".mjs"))]
    assets = [x for x in rows if x["path"].startswith("assets/")]
    out = dict(parent)
    out.update({
        "schema": "MELIAZ_LAB_D3_SOURCE_MANIFEST_v01",
        "module_id": PACKAGE_ID,
        "module_version": VERSION,
        "source_package": {
            "id": PARENT_ID,
            "version": PARENT_VERSION,
            "manifest": "source-manifests/SOURCE_MANIFEST_LAB6254_PARENT.json"
        },
        "runtime_file_count": len(rows),
        "runtime_javascript_count": len(js),
        "runtime_asset_count": len(assets),
        "runtime_files": rows,
        "d3_namespace_contract": {
            "package_id": PACKAGE_ID,
            "legacy_data_namespace": PARENT_ID,
            "active_data_namespace": PACKAGE_ID,
            "legacy_data_access": "raw-read-only-with-active-precedence-and-tombstones",
            "world_settings_namespace": PACKAGE_ID,
            "socketlib_namespace": PACKAGE_ID,
            "asset_namespace": PACKAGE_ID,
            "coactivation_forbidden_with": ["meliaz-bridge", PARENT_ID],
            "legacy_world_flags_migrated": False,
            "compendia_included": False
        }
    })
    a.output.parent.mkdir(parents=True, exist_ok=True)
    a.output.write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({"status":"PASS_SOURCE_MANIFEST_GENERATED","module_id":PACKAGE_ID,
        "module_version":VERSION,"files":len(rows),"javascript":len(js),"assets":len(assets),
        "output":str(a.output)}, ensure_ascii=False))

if __name__ == "__main__":
    main()
