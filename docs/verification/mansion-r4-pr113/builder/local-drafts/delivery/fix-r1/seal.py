from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys
sys.stdout.reconfigure(encoding='utf-8')
p=Path(__file__).parent
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
assert subprocess.check_output(['git','rev-parse','HEAD'],cwd=r,text=True).strip()=='8f0e27e3cd1438db90b7509e9c3a0d26f65dfbac'
assert subprocess.check_output(['git','rev-parse','HEAD^{tree}'],cwd=r,text=True).strip()=='ec67509af2477b8109bfdc4621877559249e2e76'
assert subprocess.check_output(['git','status','--porcelain'],cwd=r,text=True)==''
subprocess.run([sys.executable,str(p/'audit.py')],cwd=r,check=True)
assert 'released' in (p/'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert json.loads((p/'status.json').read_text(encoding='utf-8-sig'))['stage']=='HOLD-perf'
assert json.loads((p/'perf-disposition.json').read_text(encoding='utf-8'))['disposition']=='HOLD-correction28'
assert hashlib.sha256((p.parent.parent/'binding-plan-baef18a.md').read_bytes()).hexdigest()=='b1624955737eef75e32ea67d506298e39d23847f3208bea2aa8dd2e4d31618eb'
assert hashlib.sha256((p/'pinned/measure-mansion-week.mjs').read_bytes()).hexdigest()=='c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90'
for f in ['README.md','HOLD.md']:
    text=(p/f).read_text(encoding='utf-8')
    assert 'Sửa cả 10' in text and 'Tân' in text
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
checked=[]
for f in p.rglob('*'):
    if f.is_file() and f.suffix.lower() in extensions and f.name!='SHA256SUMS.txt':
        s=f.read_bytes().decode('utf-8-sig',errors='strict')
        assert '\ufffd' not in s and '\x00' not in s,str(f)
        checked.append(f.relative_to(p).as_posix())
(p/'utf8-verification.json').write_text(json.dumps({'utc':dt.datetime.now(dt.timezone.utc).isoformat(),'result':'PASS','method':'Strict UTF-8 (optional BOM), no U+FFFD or NUL; exact owner quotes preserved','checkedInputs':sorted(checked)},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
manifest=p/'SHA256SUMS.txt'
files=sorted((f for f in p.rglob('*') if f.is_file() and f!=manifest),key=lambda f:f.relative_to(p).as_posix())
manifest.write_text(''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+f.relative_to(p).as_posix()+'\n' for f in files),encoding='utf-8',newline='\n')
for line in manifest.read_text(encoding='utf-8').splitlines():
    expected,path=line.split('  ',1)
    assert hashlib.sha256((p/path).read_bytes()).hexdigest()==expected,path
print(json.dumps({'status':'HOLD-sealed','files':len(files),'textInputs':len(checked),'sha256sums':hashlib.sha256(manifest.read_bytes()).hexdigest()},indent=2))
