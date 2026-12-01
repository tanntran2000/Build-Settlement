from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys

sys.stdout.reconfigure(encoding='utf-8')
f=Path(__file__).parent
p=f.parent
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8').strip()
c=json.loads((p/'checkpoint.json').read_text(encoding='utf-8'))
assert git('rev-parse','HEAD')==c['head'] and git('rev-parse','HEAD^{tree}')==c['tree']
assert git('status','--porcelain')=='' and git('log','-1','--format=%s')==c['subject']
assert json.loads((f/'status.json').read_text(encoding='utf-8-sig'))['stage']=='all-gates-and-smoke-passed'
assert 'keep-awake released' in (f/'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert hashlib.sha256((p/'HOLD.md').read_bytes()).hexdigest()=='d669555a3e410f34809e6e32e32405112223fca231ea3bac8e5bce9ae5d3db07'
for file in [p/'README.md',f/'README.md']:
    text=file.read_text(encoding='utf-8')
    assert 'Duy\u1ec7t guard' in text
    for quote in ['Tân','Sửa thêm 1 vòng','Duyệt sửa test','Duyệt 1 dòng']:assert quote in text,(file,quote)
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
checked=[]
for path in sorted(p.rglob('*')):
    if path.is_file() and path.name!='SHA256SUMS.txt' and path.suffix.lower() in extensions:
        text=path.read_bytes().decode('utf-8-sig',errors='strict')
        assert '\ufffd' not in text and '\x00' not in text,path
        checked.append(path.relative_to(p).as_posix())
(f/'utf8-audit.json').write_text(json.dumps(dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),head=c['head'],tree=c['tree'],result='PASS',method='Strict UTF-8; optional BOM; no replacement character or NUL; exact Vietnamese owner quotes verified',checked=checked),ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
results={}
for folder in [p/'wip-c34',f,p]:
    manifest=folder/'SHA256SUMS.txt'
    files=sorted((x for x in folder.rglob('*') if x.is_file() and x!=manifest),key=lambda x:x.relative_to(folder).as_posix())
    data=''.join(hashlib.sha256(x.read_bytes()).hexdigest()+'  '+x.relative_to(folder).as_posix()+'\n' for x in files).encode('utf-8')
    assert b'\r' not in data
    manifest.write_bytes(data)
    for line in data.decode('utf-8').splitlines():
        h,n=line.split('  ',1);assert hashlib.sha256((folder/n).read_bytes()).hexdigest()==h,n
    results[folder.name]=dict(entries=len(files),sha256=hashlib.sha256(data).hexdigest(),lineEndings='LF')
assert '  final-c36/SHA256SUMS.txt\n' in (p/'SHA256SUMS.txt').read_text(encoding='utf-8')
assert '  wip-c34/SHA256SUMS.txt\n' in (p/'SHA256SUMS.txt').read_text(encoding='utf-8')
print(json.dumps(dict(head=c['head'],tree=c['tree'],manifests=results,textFiles=len(checked)),indent=2))
