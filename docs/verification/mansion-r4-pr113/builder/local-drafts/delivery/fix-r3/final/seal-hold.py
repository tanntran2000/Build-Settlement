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
load=lambda x:json.loads(x.read_text(encoding='utf-8-sig'))
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8').strip()
c=load(p/'checkpoint.json')
assert git('rev-parse','HEAD')==c['head'] and git('rev-parse','HEAD^{tree}')==c['tree']
assert git('status','--porcelain')=='' and git('log','-1','--format=%s')==c['subject']
assert load(f/'status.json')['stage']=='HOLD-gate-3-typecheck'
assert load(p/'status.json')['gateExits']['3']==1
assert 'keep-awake released' in (f/'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
for row in load(p/'scope-c35.json')['files']+load(p/'scope-c35.json')['frozenPins']:
    assert hashlib.sha256((r/row['path']).read_bytes()).hexdigest()==row['sha256']
remote=git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture').split()[0]
assert remote==c['parent']
(f/'hold-remote-verification.json').write_text(json.dumps(dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),localHead=c['head'],remoteHead=remote,pushed=False),indent=2)+'\n',encoding='utf-8',newline='\n')
for name in ['gate-4-architecture.txt','gate-5-architecture-tests.txt','gate-6-unit.txt','gate-7-build.txt','full-smoke.txt','bundle-main-head.json','push.txt']:
    assert not (f/name).exists(),name
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
checked=[]
for file in sorted(p.rglob('*')):
    if file.is_file() and file.name!='SHA256SUMS.txt' and file.suffix.lower() in extensions:
        text=file.read_bytes().decode('utf-8-sig',errors='strict');assert '\ufffd' not in text and '\x00' not in text,file
        checked.append(file.relative_to(p).as_posix())
for name in ['HOLD.md','README.md','final/README.md']:
    text=(p/name).read_text(encoding='utf-8')
    for quote in ['Tân','Sửa thêm 1 vòng','Duyệt sửa test','Duyệt 1 dòng']:assert quote in text,(name,quote)
(f/'utf8-hold.json').write_text(json.dumps(dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),head=c['head'],tree=c['tree'],result='PASS',method='Strict UTF-8; optional BOM; no replacement character or NUL; exact owner quotes verified',checked=checked),ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
results={}
for folder in [p/'wip-c34',f,p]:
    manifest=folder/'SHA256SUMS.txt'
    files=sorted((x for x in folder.rglob('*') if x.is_file() and x!=manifest),key=lambda x:x.relative_to(folder).as_posix())
    data=''.join(hashlib.sha256(x.read_bytes()).hexdigest()+'  '+x.relative_to(folder).as_posix()+'\n' for x in files).encode('utf-8')
    assert b'\r' not in data;manifest.write_bytes(data)
    for line in data.decode('utf-8').splitlines():
        h,n=line.split('  ',1);assert hashlib.sha256((folder/n).read_bytes()).hexdigest()==h,n
    assert {x.relative_to(folder).as_posix() for x in files}=={line.split('  ',1)[1] for line in data.decode('utf-8').splitlines()}
    results[folder.name]=dict(entries=len(files),sha256=hashlib.sha256(data).hexdigest(),lineEndings='LF')
assert '  final/SHA256SUMS.txt\n' in (p/'SHA256SUMS.txt').read_text(encoding='utf-8')
assert '  wip-c34/SHA256SUMS.txt\n' in (p/'SHA256SUMS.txt').read_text(encoding='utf-8')
print(json.dumps(dict(stage='HOLD-gate-3-typecheck',head=c['head'],tree=c['tree'],remoteHead=remote,manifests=results,textFiles=len(checked)),indent=2))
