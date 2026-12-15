#!/usr/bin/env python3
"""Add only six LDO static scenes to exact V45. No installation or runtime writes."""
import argparse, copy, hashlib, json, os, re, subprocess, tempfile, zipfile
from pathlib import Path

BASE_SHA = '92403b56c4795f0a32d6d083477e35894dccaa120968e05daf54f2e6026b5d6a'
DELTA_SHA = 'f25493bfed61a0e4cff0f0a242a0ac22d8c489825af461316ef3bb5eaf0a59b2'
MID = 'hiperaustralis-compendios-prototype'
OLD = 'hipera-adv-turianos-fondos-pastorales'
PACK = 'ha-proto-scenes'
ASSET = 'assets/adv/los-ladrones-de-orejas/'
VERSION = '0.1.7-ci137qa.13.2.pastoral.1'
QA = 'QA/CI137_V45_PASTORAL_R01/'

def sha(b): return hashlib.sha256(b).hexdigest()
def require(ok, msg):
    if not ok: raise RuntimeError(msg)
def jbytes(o): return (json.dumps(o,ensure_ascii=False,indent=2)+'\n').encode()
def docs(root):
    r = {}
    for p in root.rglob('*.json'):
        o=json.loads(p.read_bytes()); i=o['_id']; require(i not in r,'Duplicate ID: '+i); r[i]=o
    return r

def build(base, delta, out, cli):
    require(sha(base.read_bytes())==BASE_SHA,'Not exact V45')
    require(sha(delta.read_bytes())==DELTA_SHA,'Not exact LDO delta')
    require(not out.exists(),'Output exists; never overwrite')
    cli=Path(cli).resolve()
    require(cli.is_file(),'Pinned CLI executable not found')
    package=json.loads((cli.parent/'package.json').read_bytes())
    require(package.get('name')=='@foundryvtt/foundryvtt-cli' and package.get('version')=='3.0.5','Wrong CLI package/version')
    def run(*args): subprocess.run([str(cli),*map(str,args)],check=True)
    with zipfile.ZipFile(base) as b,zipfile.ZipFile(delta) as d,tempfile.TemporaryDirectory(prefix='ci137-ldo-') as tmp:
        require(b.testzip() is None and d.testzip() is None,'Input CRC failure')
        bn=b.namelist(); dn=d.namelist()
        require(len(bn)==len(set(bn)) and len(dn)==len(set(dn)),'Duplicate ZIP members')
        m=json.loads(b.read('module.json'))
        require(m['id']==MID and m['version']=='0.1.7-ci137qa.13.2','Wrong base manifest')
        require([(x['name'],x['type']) for x in m['packs']]==[('ha-proto-items','Item'),('ha-proto-actors','Actor'),('ha-proto-journals','JournalEntry')],'Wrong base packs')
        root=Path(tmp); src=root/'source'; src.mkdir(); readback=root/'readback'; readback.mkdir(); compiled=root/'compiled'; compiled.mkdir(); extracted=root/'delta'; extracted.mkdir(); unpacked=root/'unpacked'; unpacked.mkdir()
        for n in dn:
            if n.startswith(OLD+'/packs/escenas-pastorales/') and not n.endswith('/'):
                rel=Path(n).relative_to(OLD+'/packs'); require('..' not in rel.parts and len(rel.parts)==2,'Unsafe pack path'); p=extracted/rel; p.parent.mkdir(parents=True,exist_ok=True); p.write_bytes(d.read(n))
        man=json.loads(d.read(OLD+'/documentacion/MANIFIESTO_INSTALACION_v01.json'))
        visual=json.loads(d.read(OLD+'/documentacion/MANIFIESTO_VISUAL_v05.json'))
        require(len(man['scenes'])==6,'Expected six source scenes')
        vmap={x['codigo']:x for x in visual['fondos']}; require(len(vmap)==6,'Wrong visual manifest')
        run('package','unpack','-n','escenas-pastorales','--inputDirectory',extracted,'--outputDirectory',unpacked)
        old=docs(unpacked); require(set(old)=={x['sceneId'] for x in man['scenes']},'Source IDs mismatch')
        expected={}; added={}; rows=[]
        for x in man['scenes']:
            i=x['sceneId']; q=copy.deepcopy(old[i]); c=x['code']; v=vmap[c]; l=x['levelId']
            require(re.fullmatch(r'[A-Za-z0-9]{16}',i) and re.fullmatch(r'[A-Za-z0-9]{16}',l),'Invalid IDs')
            require(q['name']==x['name'] and (q['width'],q['height'])==(1672,941) and q['grid']['type']==0 and not q['navigation'] and not q['active'],'Scene mismatch')
            require(len(q['levels'])==1 and q['initialLevel']==l and q['levels'][0]['_id']==l,'Level mismatch')
            require(q['_key']=='!scenes!'+i and q['levels'][0]['_key']=='!scenes.levels!'+i+'.'+l,'Transport keys mismatch')
            require(all(not q.get(k) for k in ('tokens','tiles','walls','lights','sounds','drawings','notes','templates','regions')),'Unexpected embedded entities')
            for kind,key,hashkey,visualkey in [('fondos','background','backgroundSha256','webp_sha256'),('iconos','icon','iconSha256','icono_sha256')]:
                rel=x[key]; dest=ASSET+kind+'/'+Path(rel).name; raw=d.read(OLD+'/'+rel)
                require(sha(raw)==x[hashkey]==v[visualkey],'Asset hash mismatch: '+c)
                require(dest not in added and dest not in bn,'Asset collision')
                added[dest]=raw
                old_path='modules/'+OLD+'/'+rel; new_path='modules/'+MID+'/'+dest
                if key=='background':
                    require(q['levels'][0]['background']['src']==old_path,'Source background mismatch'); q['levels'][0]['background']['src']=new_path
                else:
                    require(q['thumb']==old_path,'Source icon mismatch'); q['thumb']=new_path
            flags=q['flags'].pop(OLD); require(flags['code']==c and flags['visualVersion']=='v05' and flags['sha256']==x['backgroundSha256'],'Flag mismatch')
            require(MID not in q['flags'],'Flag collision'); q['flags'][MID]={'ldoPastoral':flags}
            expected[i]=q; (src/(c+'.json')).write_bytes(jbytes(q))
            rows.append({'code':c,'scene_id':i,'level_id':l,'background':q['levels'][0]['background']['src'],'icon':q['thumb'],'background_sha256':x['backgroundSha256'],'icon_sha256':x['iconSha256']})
        require(len(added)==12,'Wrong asset count')
        run('package','pack','-n',PACK,'--inputDirectory',src,'--outputDirectory',compiled)
        run('package','unpack','-n',PACK,'--inputDirectory',compiled,'--outputDirectory',readback)
        got=docs(readback); require(got==expected,'Scene CLI roundtrip mismatch')
        db=compiled/PACK; current=(db/'CURRENT').read_text().strip(); require(re.fullmatch(r'MANIFEST-\d+',current) and (db/current).is_file(),'Invalid LevelDB manifest')
        tables=[p for p in db.iterdir() if p.suffix in ('.ldb','.sst') and p.stat().st_size]; require(tables,'Missing SSTables')
        for p in db.iterdir():
            require(p.is_file(),'Unexpected directory')
            if p.name in ('CURRENT',current) or p in tables: added['packs/'+PACK+'/'+p.name]=p.read_bytes()
            elif p.name in ('LOCK','LOG','LOG.old') or p.suffix=='.log':
                require(p.suffix!='.log' or p.stat().st_size==0,'Nonempty transaction log')
            else: raise RuntimeError('Unexpected pack file: '+p.name)
        m['packs'].append({'name':PACK,'label':'HA · Prototipo · Escenas','path':'packs/'+PACK,'type':'Scene','private':False})
        m.update(version=VERSION,title='Hiperaustralis · CI137 QA13.2 + Escenas pastorales (LAB)',description=m['description']+' Delta aislado: seis escenas estáticas LDO aprobadas v05. QA runtime pendiente; no instalar sin respaldo integral y prueba aislada.')
        report={'status':'STATIC_QA_PASS__RUNTIME_PENDING','base_sha256':BASE_SHA,'delta_sha256':DELTA_SHA,'module':MID,'version':VERSION,'preserved_base_pack_counts_historical':{'items':227,'actors':69,'journals':3},'new_pack':PACK,'new_scene_count':6,'new_webp_count':12,'base_member_bytes_preserved_except_module_json':len(bn)-1,'native_cli_version':'3.0.5','native_cli_source_and_target_readback':'PASS','scenes':rows,'forge_install':'NOT PERFORMED','runtime':'PENDING'}
        for c in ('MANIFIESTO_VISUAL_v05.json','INFORME_AUDITORIA_VISUAL_v05.md'):
            added[QA+c]=d.read(OLD+'/documentacion/'+c)
        added[QA+'QA.json']=jbytes(report)
        for p in src.glob('*.json'): added[QA+'source/'+p.name]=p.read_bytes()
        require(not (set(added)&set(bn)),'Unexpected path collision')
        out.parent.mkdir(parents=True,exist_ok=True)
        with zipfile.ZipFile(out,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
            for info in b.infolist():
                z.writestr(copy.copy(info),jbytes(m) if info.filename=='module.json' else b.read(info.filename))
            for n,data in sorted(added.items()):
                zi=zipfile.ZipInfo(n,date_time=(2026,12,14,0,0,0)); zi.compress_type=zipfile.ZIP_DEFLATED; z.writestr(zi,data)
        with zipfile.ZipFile(out) as z:
            require(z.testzip() is None,'Final CRC failed')
            require(set(z.namelist())==set(bn)|set(added),'Final inventory mismatch')
            for n in bn:
                if n!='module.json': require(z.read(n)==b.read(n),'Base changed: '+n)
            for n,data in added.items(): require(z.read(n)==data,'Addition mismatch: '+n)
        print(json.dumps({**report,'output_sha256':sha(out.read_bytes()),'output_bytes':out.stat().st_size},ensure_ascii=False,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('--base',type=Path,required=True); p.add_argument('--delta',type=Path,required=True); p.add_argument('--out',type=Path,required=True); p.add_argument('--cli',required=True); a=p.parse_args(); build(a.base,a.delta,a.out,a.cli)
