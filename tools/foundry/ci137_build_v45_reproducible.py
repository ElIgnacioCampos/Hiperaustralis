#!/usr/bin/env python3
"""Rebuild the exact CI137 V45 artifact from the approved V44 + V24 inputs.
Requires Python 3.10+ and the official Foundry VTT CLI 3.0.5.
Never installs or modifies Foundry, Forge, Bridge, or any world.
"""
from __future__ import annotations
import argparse, copy, hashlib, json, os, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path

BASE_NAME = "HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V44_NO_INSTALL.zip"
DELTA_NAME = "CI137_DEFENSAS_V24_ITEM_METADATA_DELTA_NO_INSTALL.zip"
BASE_SHA = "278f746bd2d6b5add2ce4600ab9bc7a3a5384e44f22a2802b270ddd4dc071e48"
DELTA_SHA = "8dcb03676d9007a1362375753593727471e9143d0dd7ad3179a71a2abb518fda"
BASE_LDB_SHA = "5a6463d45d0f7d7d8aff7ff0b0db4ac4ea54b1738ec539cd2e9a61b698a217b3"
V45_SHA = "92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a"
MODULE_ID = "hiperaustralis-compendios-prototype"
PACK = "ha-proto-items"
TARGETS = {"HADEF04Casco0001", "uM1FCC5l7Lbx8sRa", "ThGITBgBJNBwJ6o2", "bMbwzRsasVa6zxAM"}


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def file_sha(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def semantic(obj) -> str:
    if isinstance(obj, dict):
        obj = {k: v for k, v in obj.items() if k != "_key"}
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8-sig"))


def collect(root: Path):
    docs, paths = {}, {}
    for path in root.rglob("*.json"):
        try:
            obj = read_json(path)
        except Exception:
            continue
        if not isinstance(obj, dict) or not isinstance(obj.get("_id"), str):
            continue
        if obj["_id"] in docs:
            raise RuntimeError("Duplicate document ID: " + obj["_id"])
        docs[obj["_id"]], paths[obj["_id"]] = obj, path
    return docs, paths


def drop_path(obj, dotted: str):
    parts, cur = dotted.split("."), obj
    for part in parts[:-1]:
        if not isinstance(cur, dict) or part not in cur:
            raise RuntimeError("Missing approved source path: " + dotted)
        cur = cur[part]
    if parts[-1] not in cur:
        raise RuntimeError("Missing approved source path: " + dotted)
    del cur[parts[-1]]
    # V24 omits an empty flags.meliaz-bridge namespace after removing its only key.
    for n in range(len(parts) - 1, 0, -1):
        parent_path, parent = parts[:n], obj
        for part in parent_path:
            parent = parent[part]
        if isinstance(parent, dict) and not parent:
            grand = obj
            for part in parent_path[:-1]:
                grand = grand[part]
            grand.pop(parent_path[-1], None)
        else:
            break


def cli_command():
    def pkg_version(exe):
        try:
            resolved = Path(exe).resolve()
            candidates = [resolved.parent / "package.json",
                          resolved.parent.parent / "@foundryvtt" / "foundryvtt-cli" / "package.json"]
            for package_json in candidates:
                if package_json.is_file():
                    return json.loads(package_json.read_text(encoding="utf-8")).get("version")
        except Exception:
            return None
        return None
    configured = os.environ.get("FVTT_CLI_PATH")
    candidates = []
    if configured:
        p = Path(configured)
        if p.is_dir():
            p = p / "node_modules" / ".bin" / ("fvtt.cmd" if os.name == "nt" else "fvtt")
        if p.is_file(): candidates.append(str(p))
    found = shutil.which("fvtt") or shutil.which("fvtt.cmd")
    if found: candidates.append(found)
    for exe in candidates:
        if pkg_version(exe) == "3.0.5": return [exe]
        args = [exe, "--version"]
        cp = subprocess.run(subprocess.list2cmdline(args), shell=True, capture_output=True, text=True) if os.name == "nt" else subprocess.run(args, capture_output=True, text=True)
        if cp.returncode == 0 and "3.0.5" in cp.stdout + cp.stderr: return [exe]
    npx = shutil.which("npx") or shutil.which("npx.cmd")
    if npx:
        cmd = [npx, "--yes", "@foundryvtt/foundryvtt-cli@3.0.5"]
        args = cmd + ["--help"]
        cp = subprocess.run(subprocess.list2cmdline(args), shell=True, capture_output=True, text=True) if os.name == "nt" else subprocess.run(args, capture_output=True, text=True)
        if cp.returncode == 0 and "package" in (cp.stdout + cp.stderr).lower(): return cmd
    raise RuntimeError("Foundry CLI 3.0.5 unavailable; set FVTT_CLI_PATH or install pinned npx package")


def run_cli(cmd, args, cwd):
    full = cmd + [str(x) for x in args]
    if os.name == "nt":
        cp = subprocess.run(subprocess.list2cmdline(full), cwd=str(cwd), shell=True, text=True)
    else:
        cp = subprocess.run(full, cwd=str(cwd), text=True)
    if cp.returncode:
        raise RuntimeError("Foundry CLI failed: " + " ".join(full))


def clean_pack(folder: Path):
    current = folder / "CURRENT"
    if not current.is_file(): raise RuntimeError("Rebuilt pack has no CURRENT")
    manifest = current.read_text(encoding="ascii").strip()
    if not manifest.startswith("MANIFEST-") or not (folder / manifest).is_file(): raise RuntimeError("Invalid LevelDB manifest")
    tables = [p for p in folder.rglob("*") if p.is_file() and p.suffix in (".ldb", ".sst") and p.stat().st_size]
    if not tables: raise RuntimeError("Rebuilt pack has no nonempty LevelDB table")
    for p in list(folder.rglob("*")):
        if not p.is_file(): continue
        rel = p.relative_to(folder).as_posix()
        if rel in ("CURRENT", manifest) or (p.suffix in (".ldb", ".sst") and "/" not in rel): continue
        if p.name in ("LOCK", "LOG", "LOG.old") or p.suffix == ".log":
            if p.suffix == ".log" and p.stat().st_size: raise RuntimeError("Nonempty LevelDB transaction log")
            p.unlink(); continue
        raise RuntimeError("Unexpected LevelDB file: " + rel)
    return sorted(p.relative_to(folder).as_posix() for p in folder.rglob("*") if p.is_file())


def build(base: Path, delta: Path, out: Path):
    if file_sha(base) != BASE_SHA: raise RuntimeError("V44 SHA-256 mismatch")
    if file_sha(delta) != DELTA_SHA: raise RuntimeError("V24 SHA-256 mismatch")
    with zipfile.ZipFile(base) as zb, zipfile.ZipFile(delta) as zd:
        if zb.testzip() or zd.testzip(): raise RuntimeError("Input ZIP CRC failure")
        if sha(zb.read("packs/ha-proto-items/000005.ldb")) != BASE_LDB_SHA: raise RuntimeError("V44 LevelDB member mismatch")
        module_before = json.loads(zb.read("module.json"))
        if module_before.get("id") != MODULE_ID: raise RuntimeError("Unexpected module ID")
        manifest = json.loads(zd.read("MANIFEST.json"))
        if manifest.get("base", {}).get("v44_sha256") != BASE_SHA or manifest.get("base", {}).get("leveldb_pack_member_sha256") != BASE_LDB_SHA:
            raise RuntimeError("V24 patch targets a different V44/LevelDB source")
        entries = manifest.get("items", [])
        if len(entries) != 4 or {x.get("item_id") for x in entries} != TARGETS: raise RuntimeError("Unexpected V24 patch target set")
        patches, patch_bytes = {}, {}
        for entry in entries:
            iid = entry["item_id"]
            names = [n for n in zd.namelist() if n.endswith("_" + iid + ".json")]
            if len(names) != 1: raise RuntimeError("Patch JSON missing/duplicated: " + iid)
            raw = zd.read(names[0])
            if sha(raw) != entry["patch_sha256"]: raise RuntimeError("Patch SHA mismatch: " + iid)
            obj = json.loads(raw.decode("utf-8-sig"))
            if obj.get("_id") != iid: raise RuntimeError("Patch document ID mismatch: " + iid)
            patches[iid], patch_bytes[iid] = obj, raw

    out.mkdir(parents=True, exist_ok=True)
    final = out / "HIPERAUSTRALIS_CI137_QA13_2_ARMAS_DEFENSAS_V45_FORGE_WIZARD_CANDIDATE.zip"
    if final.exists(): raise RuntimeError("Output already exists; move it aside")
    fvtt = cli_command()
    with tempfile.TemporaryDirectory(prefix="ci137-v45-") as td:
        work = Path(td); module = work / "module"; module.mkdir()
        with zipfile.ZipFile(base) as z: z.extractall(module)
        module_after = copy.deepcopy(module_before)
        module_after.update({
            "title": "Hiperaustralis · CI137 QA13.2 Armas y Defensas (LAB)",
            "description": "CI137 QA13.2: catálogo de Objetos con Armas y Defensas actualizadas; cuatro registros técnicos excluidos del selector de Defensas. Candidato Forge Wizard; probar primero en copia aislada.",
            "version": "0.1.7-ci137qa.13.2"
        })
        module_after_bytes = (json.dumps(module_after, ensure_ascii=False, indent=2) + "\n").encode()
        source_pack = module / "packs" / PACK
        unpack = work / "unpacked"; unpack.mkdir()
        run_cli(fvtt, ["package", "unpack", "-n", PACK, "--inputDirectory", module / "packs", "--outputDirectory", unpack, "--folders"], work)
        before, paths = collect(unpack)
        if len(before) != 293 or sum(x.get("type") != "Item" for x in before.values()) != 227 or sum(x.get("type") == "Item" for x in before.values()) != 66:
            raise RuntimeError("V44 readback must be 227 Items + 66 folders")
        if not TARGETS.issubset(before): raise RuntimeError("One or more V24 targets missing from V44")
        expected = copy.deepcopy(before)
        for iid, patch in patches.items():
            original = before[iid]
            candidate = copy.deepcopy(original)
            for dotted in ("system.props.hipera_tipo", "flags.meliaz-bridge.kind", "flags.hiperaustralis-defensas"):
                drop_path(candidate, dotted)
            if semantic(candidate) != semantic(patch): raise RuntimeError("V24 patch differs beyond approved classification removals: " + iid)
            patch_for_pack = copy.deepcopy(patch); patch_for_pack["_key"] = original.get("_key")
            expected[iid] = patch_for_pack
            paths[iid].write_text(json.dumps(patch_for_pack, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        rebuilt_root = work / "rebuilt"; rebuilt_root.mkdir()
        run_cli(fvtt, ["package", "pack", "-n", PACK, "--inputDirectory", unpack, "--outputDirectory", rebuilt_root, "--recursive"], work)
        rebuilt_pack = rebuilt_root / PACK
        readback_root = work / "readback"; readback_root.mkdir()
        run_cli(fvtt, ["package", "unpack", "-n", PACK, "--inputDirectory", rebuilt_root, "--outputDirectory", readback_root, "--folders"], work)
        after, _ = collect(readback_root)
        if set(after) != set(expected): raise RuntimeError("V45 readback ID set differs from V44")
        for iid, doc in expected.items():
            if semantic(after[iid]) != semantic(doc): raise RuntimeError("V45 readback mismatch: " + iid)
        for iid in TARGETS:
            d = after[iid]
            if d.get("system", {}).get("props", {}).get("hipera_tipo") is not None or "meliaz-bridge" in d.get("flags", {}) or "hiperaustralis-defensas" in d.get("flags", {}):
                raise RuntimeError("Classification marker remains: " + iid)
        pack_members = clean_pack(rebuilt_pack)
        shutil.rmtree(source_pack); shutil.copytree(rebuilt_pack, source_pack)
        (module / "module.json").write_bytes(module_after_bytes)
        qa = module / "QA" / "CI137_V45"; patch_dir = qa / "CI137_DEFENSAS_V24_PATCHES"; patch_dir.mkdir(parents=True)
        (patch_dir / "MANIFEST.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        for iid, raw in patch_bytes.items(): (patch_dir / (iid + ".json")).write_bytes(raw)
        readback = {
            "schema": "CI137_V45_OFFICIAL_CLI_READBACK_v01", "status": "PASS",
            "tool": "@foundryvtt/foundryvtt-cli 3.0.5 or installed fvtt CLI", "pack": PACK,
            "documents": len(after), "items": 227, "folders": 66, "target_ids": sorted(TARGETS),
            "approved_changes": {iid: ["system.props.hipera_tipo removed", "flags.meliaz-bridge.kind removed", "flags.hiperaustralis-defensas removed"] for iid in sorted(TARGETS)},
            "all_other_documents_semantically_identical": True, "item_ids_and_names_preserved": True,
            "images_paths_descriptions_folders_preserved": True, "readback_document_set_matches_v44": True,
            "leveldb_files": pack_members
        }
        (qa / "CI137_V45_READBACK.json").write_text(json.dumps(readback, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        build_manifest = {
            "schema": "CI137_V45_BUILD_MANIFEST_v01", "status": "FORGE_WIZARD_CANDIDATE__OFFICIAL_CLI_PACKED__READBACK_PASS",
            "base": {"file": BASE_NAME, "sha256": BASE_SHA, "item_leveldb_member_sha256": BASE_LDB_SHA},
            "delta": {"file": DELTA_NAME, "sha256": DELTA_SHA, "manifest_schema": manifest.get("schema"), "patch_count": 4},
            "module_id": MODULE_ID, "module_version": module_after["version"], "module_json_changed": True,
            "module_json_metadata_only": {
                "before": {k: module_before[k] for k in ("version", "title", "description")},
                "after": {k: module_after[k] for k in ("version", "title", "description")}},
            "changed_pack": PACK, "changed_document_ids": sorted(TARGETS), "items": 227, "folders": 66,
            "other_packs_unchanged": ["ha-proto-actors", "ha-proto-journals"], "assets_unchanged": True,
            "all_non_target_documents_semantically_identical": True, "foundry_world_changed": False, "bridge_changed": False,
            "forge_installation": "NOT PERFORMED; requires account-wide backup before Wizard import", "d3": "PENDING", "readback": "PASS",
            "leveldb_pack_members": pack_members
        }
        (qa / "CI137_V45_BUILD_MANIFEST.json").write_text(json.dumps(build_manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        (qa / "CI137_V45_CHECKPOINT.md").write_text(
            "# CI137 — V45 Armas + Defensas\n\n"
            "**Estado:** CANDIDATO PARA SUMMON IMPORT WIZARD · Foundry CLI pack/readback PASS · D3 runtime pendiente\n\n"
            "## Alcance\n\n"
            "Base exacta V44. Se aplicó V24 únicamente a cuatro documentos: COM-07, H01b, H03 y COM-03b.\n"
            "En cada documento se retiraron `system.props.hipera_tipo`, `flags.meliaz-bridge.kind` y `flags.hiperaustralis-defensas`.\n"
            "Se preservan IDs, nombres, descripciones, imágenes, rutas, carpetas y el resto de las propiedades.\n"
            "El module.json sólo cambia título, descripción y versión a QA13.2.\n\n"
            "## QA\n\n"
            "- Foundry CLI oficial 3.0.5: pack + unpack de retorno.\n"
            "- 227 Items y 66 carpetas.\n"
            "- Cuatro cambios aprobados comprobados por lectura de retorno.\n"
            "- Los demás documentos permanecen semánticamente idénticos.\n"
            "- Actors, Journals y assets permanecen byte-idénticos a V44.\n"
            "- Paquete completo con module.json en raíz, preparado para Summon Import Wizard.\n\n"
            "## Restricciones\n\n"
            "El módulo conserva el ID existente `hiperaustralis-compendios-prototype`; importarlo en Forge reemplaza ese módulo para toda la cuenta, no sólo H7.\n"
            "Antes de importar: respaldo del módulo actual, H7, compendios externos y Assets Library; revisar otros mundos y preservar H6.\n"
            "D3 visual en copia aislada pendiente.\n", encoding="utf-8")
        (qa / "README_V45_NO_INSTALL.txt").write_text(
            "CI137 V45 — CANDIDATO PARA SUMMON IMPORT WIZARD.\n"
            "Base V44 + clasificación técnica V24 en cuatro Items.\n"
            "D3 Foundry en copia aislada sigue pendiente.\n"
            "El module ID es el mismo del prototipo existente; importarlo reemplaza el módulo para toda la cuenta.\n"
            "Antes de importar: respaldo integral H7, compendios externos, Assets Library, revisión de otros mundos y preservación H6.\n", encoding="utf-8")
        # Preserve every V44 member except the replaced Item pack and approved module metadata.
        with zipfile.ZipFile(base) as zb, zipfile.ZipFile(final, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as outzip:
            names = set(zb.namelist()); prefix = "packs/" + PACK + "/"
            for info in zb.infolist():
                if info.filename.startswith(prefix) or info.filename == "module.json": continue
                outzip.writestr(info, zb.read(info.filename))
            mi = zipfile.ZipInfo("module.json", date_time=(2026, 11, 30, 3, 2, 48)); mi.compress_type = zipfile.ZIP_DEFLATED
            outzip.writestr(mi, module_after_bytes)
            for p in sorted(source_pack.rglob("*")):
                if p.is_file():
                    name = prefix + p.relative_to(source_pack).as_posix()
                    zi = zipfile.ZipInfo(name, date_time=(2026, 11, 30, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED
                    outzip.writestr(zi, p.read_bytes())
            for p in sorted(qa.rglob("*")):
                if p.is_file():
                    name = p.relative_to(module).as_posix()
                    if name in names: raise RuntimeError("QA provenance path already exists in V44: " + name)
                    zi = zipfile.ZipInfo(name, date_time=(2026, 11, 30, 0, 0, 0)); zi.compress_type = zipfile.ZIP_DEFLATED
                    outzip.writestr(zi, p.read_bytes())
        if file_sha(final) != V45_SHA: raise RuntimeError("Rebuilt V45 SHA-256 differs from the approved artifact")
        with zipfile.ZipFile(final) as z:
            if z.testzip(): raise RuntimeError("V45 ZIP CRC failure")
            if z.read("module.json") != module_after_bytes: raise RuntimeError("V45 module.json mismatch")
            with zipfile.ZipFile(base) as zb:
                for n in zb.namelist():
                    if n.startswith(prefix) or n == "module.json": continue
                    if z.read(n) != zb.read(n): raise RuntimeError("Unexpected V44 member changed: " + n)
    print(json.dumps({"status":"V45_BUILT_NO_INSTALL_READBACK_PASS", "sha256":file_sha(final), "bytes":final.stat().st_size,
                      "items":227, "folders":66, "changed_ids":sorted(TARGETS), "d3":"PENDING", "forge_install":"NOT PERFORMED"}, ensure_ascii=False, indent=2))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", type=Path, default=Path(__file__).with_name(BASE_NAME))
    ap.add_argument("--delta", type=Path, default=Path(__file__).with_name(DELTA_NAME))
    ap.add_argument("--out", type=Path, default=Path(__file__).with_name("OUTPUT"))
    ap.add_argument("--self-test", action="store_true")
    args = ap.parse_args()
    if args.self_test:
        if file_sha(args.base) != BASE_SHA or file_sha(args.delta) != DELTA_SHA: raise RuntimeError("Input SHA mismatch")
        with zipfile.ZipFile(args.base) as a, zipfile.ZipFile(args.delta) as b:
            if a.testzip() or b.testzip(): raise RuntimeError("Input CRC failure")
            if sha(a.read("packs/ha-proto-items/000005.ldb")) != BASE_LDB_SHA: raise RuntimeError("V44 LevelDB member mismatch")
            manifest = json.loads(b.read("MANIFEST.json"))
            if {x["item_id"] for x in manifest["items"]} != TARGETS: raise RuntimeError("V24 target mismatch")
        print("INPUTS_AND_PATCHES_PASS")
    else:
        build(args.base, args.delta, args.out)

if __name__ == "__main__":
    try: main()
    except Exception as exc:
        print("BUILD BLOCKED:", exc, file=sys.stderr)
        sys.exit(2)
