#!/usr/bin/env python3
"""RIVAL v28: offline Actor-pack correction from exact V45; NO INSTALL.
Use the V45 official CLI helpers. Never write to Foundry or Forge.
"""
from __future__ import annotations
import argparse, copy, json, sys, tempfile, zipfile
from pathlib import Path
from ci137_build_v45_reproducible import (
    V45_SHA, MODULE_ID, file_sha, collect, semantic, cli_command,
    run_cli, clean_pack
)

PACK = "ha-proto-actors"
PREFIX = "packs/" + PACK + "/"
TEMPLATE = "HipRivalTpl00001"
HOSTILE = {
    "1911d58042f44382", "1ad8f2de41a35138", "4b9f621a9edd4de5",
    "a09f3b40b9414588", "ec547af88c2e43ab",
}
TARGETS = {
    "1j2IdqIefYVmdjU8", "1nAObZRVJtrDjg8l", "5KTErdwgVENf1dwn",
    "Dkabns46N07iK9ph", "EuSbBbRWpyR4sc63", "HmxNtPIpubUjWWrw",
    "Pm7WRaZA8kAa49IQ", "Uq5wazXjptC8WxvC", "WnDrzRXoPpZdUAIk",
    "cUpbmbg9VSg6uMnI", "d64s3aT9JKD0hCg9", "dy3dsoYy8xnCIR2S",
    "iEs5Kvbosau0cujM", "npdPcNTKe9KJ4m78", "r0PDzwkvx9QvZTic",
}

def require(ok, msg):
    if not ok:
        raise RuntimeError(msg)

def plan(before):
    folders = {i for i,d in before.items() if d.get("type") == "Actor"}
    actors = set(before) - folders
    require(len(actors)==69 and len(folders)==19, "Expected 69 Actors + 19 Folders")
    rivals = {i for i in actors if before[i].get("system",{}).get("template")==TEMPLATE}
    require(rivals == HOSTILE | TARGETS, "Rival ID/template set mismatch")
    expected = copy.deepcopy(before)
    changed = []
    for i in sorted(rivals):
        proto = before[i].get("prototypeToken", {})
        disposition = proto.get("disposition")
        require(type(disposition) is int and disposition in (0,-1), "Unexpected disposition: "+i)
        require(i not in HOSTILE or disposition==-1, "Previously hostile source mismatch: "+i)
        if disposition==0:
            require(i in TARGETS, "Unapproved target: "+i)
            expected[i]["prototypeToken"]["disposition"] = -1
            changed.append(i)
    return expected, changed

def verify(actual, expected):
    require(set(actual)==set(expected), "Readback ID set changed")
    for i in expected:
        require(semantic(actual[i])==semantic(expected[i]), "Readback mismatch: "+i)
    require(all(actual[i]["prototypeToken"]["disposition"]==-1 for i in HOSTILE|TARGETS), "20/20 hostile failed")

def self_test():
    fixture = {}
    for i in HOSTILE | TARGETS:
        fixture[i] = {"_id":i,"type":"character","system":{"template":TEMPLATE},
                      "prototypeToken":{"disposition":-1 if i in HOSTILE else 0,"width":1}}
    for n in range(49):
        fixture["other"+str(n)]={"_id":"other"+str(n),"type":"character",
                               "prototypeToken":{"disposition":0}}
    for n in range(19):
        fixture["folder"+str(n)]={"_id":"folder"+str(n),"type":"Actor"}
    original = copy.deepcopy(fixture)
    expected, changes = plan(fixture)
    require(set(changes)==TARGETS and fixture==original, "Plan test failed")
    verify(expected,expected)
    require(all(expected[i]==fixture[i] for i in set(fixture)-TARGETS), "Non-target mutation")
    for bad in ("template", "count", "hostile", "readback"):
        corrupted = copy.deepcopy(fixture)
        try:
            if bad=="template":
                corrupted[next(iter(TARGETS))]["system"]["template"]="wrong"
            elif bad=="count":
                del corrupted["other0"]
            elif bad=="hostile":
                corrupted[next(iter(HOSTILE))]["prototypeToken"]["disposition"]=0
            else:
                corrupted = copy.deepcopy(expected)
                corrupted["other0"]["prototypeToken"]["disposition"]=-1
                verify(corrupted,expected)
                raise AssertionError("Readback guard accepted corruption")
            plan(corrupted)
        except RuntimeError:
            continue
        raise AssertionError("Guard accepted "+bad)
    print("RIVAL28_SYNTHETIC_PASS (not real pack QA)")

def build(base, out):
    require(base.is_file() and file_sha(base)==V45_SHA, "Exact V45 SHA-256 required")
    require(not out.exists(), "Refuse overwrite")
    receipt = out.with_suffix(".json")
    require(not receipt.exists(), "Receipt exists")
    with zipfile.ZipFile(base) as z:
        require(z.testzip() is None, "Base CRC")
        names=z.namelist()
        require(len(names)==len(set(names)), "Duplicate ZIP members")
        m=json.loads(z.read("module.json"))
        require(m.get("id")==MODULE_ID and m.get("version")=="0.1.7-ci137qa.13.2", "Wrong module/version")
        require({p["name"] for p in m["packs"]}=={"ha-proto-items",PACK,"ha-proto-journals"}, "Pack set")
        require(all(not Path(n).is_absolute() and ".." not in Path(n).parts and "\\" not in n for n in names), "Unsafe ZIP path")
        with tempfile.TemporaryDirectory(prefix="rival28-") as tmp:
            root=Path(tmp); module=root/"module"; module.mkdir()
            z.extractall(module)
            source=root/"source"; source.mkdir()
            cli=cli_command()
            run_cli(cli,["package","unpack","-n",PACK,"--inputDirectory",module/"packs","--outputDirectory",source,"--folders"],root)
            before,paths=collect(source)
            expected,changed=plan(before)
            require(bool(changed), "Already 20/20: no rebuild needed")
            for i in changed:
                paths[i].write_text(json.dumps(expected[i],ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
            rebuilt=root/"rebuilt"; rebuilt.mkdir()
            run_cli(cli,["package","pack","-n",PACK,"--inputDirectory",source,"--outputDirectory",rebuilt,"--recursive"],root)
            check=root/"readback"; check.mkdir()
            run_cli(cli,["package","unpack","-n",PACK,"--inputDirectory",rebuilt,"--outputDirectory",check,"--folders"],root)
            actual,_=collect(check)
            verify(actual,expected)
            pack=rebuilt/PACK
            members=clean_pack(pack)
            candidate=root/"candidate.zip"
            with zipfile.ZipFile(candidate,"w",compression=zipfile.ZIP_DEFLATED) as target:
                for info in z.infolist():
                    if not info.filename.startswith(PREFIX):
                        target.writestr(copy.copy(info),z.read(info.filename))
                for rel in members:
                    target.writestr(PREFIX+rel,(pack/rel).read_bytes())
            with zipfile.ZipFile(candidate) as target:
                require(target.testzip() is None,"Candidate CRC")
                outside={n for n in names if not n.startswith(PREFIX)}
                require(outside=={n for n in target.namelist() if not n.startswith(PREFIX)},"Non-Actor member set changed")
                require(all(z.read(n)==target.read(n) for n in outside),"Non-Actor member bytes changed")
            result={"status":"RIVAL28_OFFLINE_READBACK_PASS_NO_INSTALL",
                    "base_sha256":V45_SHA,"candidate_sha256":file_sha(candidate),
                    "actors":69,"folders":19,"hostile":20,"changed_ids":changed,
                    "outside_pack_members_identical":len(outside),"module_manifest_unchanged":True,
                    "foundry_runtime_qa":"PENDING","install":False}
            out.parent.mkdir(parents=True,exist_ok=True)
            with out.open("xb") as dest:
                dest.write(candidate.read_bytes())
            with receipt.open("x",encoding="utf-8") as dest:
                json.dump(result,dest,ensure_ascii=False,indent=2)
            print(json.dumps(result,ensure_ascii=False))

if __name__=="__main__":
    ap=argparse.ArgumentParser()
    ap.add_argument("--base",type=Path)
    ap.add_argument("--out",type=Path)
    ap.add_argument("--self-test",action="store_true")
    args=ap.parse_args()
    try:
        if args.self_test:
            self_test()
        else:
            require(args.base and args.out,"--base and --out required")
            build(args.base,args.out)
    except Exception as e:
        print("RIVAL28_BLOCKED:",e,file=sys.stderr)
        sys.exit(2)
