from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys
sys.stdout.reconfigure(encoding='utf-8')
p=Path(__file__).parent
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8').strip()
assert git('rev-parse','HEAD')=='781cff895bc0b5aa82571a995e1e41963fc372bb'
assert git('rev-parse','HEAD^{tree}')=='ec67509af2477b8109bfdc4621877559249e2e76'
d=json.loads((p/'DELIVERY.json').read_text(encoding='utf-8'))
assert d['stage']=='HOLD-anti-loop-Comfort-setup' and d['productEdits'] is False and d['newCommit'] is False
for row in d['wipTests']:
 assert hashlib.sha256((r/row['path']).read_bytes()).hexdigest()==row['sha256']
 assert (r/row['path']).read_bytes()==(p/'wip'/row['path']).read_bytes()
assert hashlib.sha256((p.parent.parent/'binding-plan-09b1d81.md').read_bytes()).hexdigest()=='93e6a8011033b3874ff8f2f954c988ca24c7dac4dfc6a14d7b4c053568937c12'
for name in ['README.md','HOLD.md']:
 text=(p/name).read_text(encoding='utf-8');assert 'Sửa cả 4' in text and 'Tân' in text
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
manifest=p/'SHA256SUMS.txt';checked=[]
for path in sorted(p.rglob('*')):
 if path.is_file() and path!=manifest and path.suffix.lower() in extensions:
  text=path.read_bytes().decode('utf-8-sig',errors='strict');assert '\ufffd' not in text and '\x00' not in text,str(path)
  checked.append(path.relative_to(p).as_posix())
(p/'utf8-verification.json').write_text(json.dumps({'utc':dt.datetime.now(dt.timezone.utc).isoformat(),'result':'PASS','method':'Strict UTF-8, optional BOM, no replacement character or NUL; exact owner quote verified','checkedInputs':checked},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
files=sorted((path for path in p.rglob('*') if path.is_file() and path!=manifest),key=lambda path:path.relative_to(p).as_posix())
manifest.write_text(''.join(hashlib.sha256(path.read_bytes()).hexdigest()+'  '+path.relative_to(p).as_posix()+'\n' for path in files),encoding='utf-8',newline='\n')
for line in manifest.read_text(encoding='utf-8').splitlines():
 sha,relative=line.split('  ',1);assert hashlib.sha256((p/relative).read_bytes()).hexdigest()==sha
print(json.dumps({'stage':'HOLD-sealed','files':len(files),'textInputs':len(checked),'manifestSha256':hashlib.sha256(manifest.read_bytes()).hexdigest()},indent=2))
