from pathlib import Path
import datetime as dt
import hashlib
import json
import subprocess
import sys
sys.stdout.reconfigure(encoding='utf-8')
p=Path(__file__).parent.parent
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
head='781cff895bc0b5aa82571a995e1e41963fc372bb';tree='ec67509af2477b8109bfdc4621877559249e2e76'
git=lambda *args:subprocess.check_output(['git',*args],cwd=r,text=True,encoding='utf-8').strip()
assert git('rev-parse','HEAD')==head and git('rev-parse','HEAD^{tree}')==tree and git('status','--porcelain')==''
assert git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture').split()==[head,'refs/heads/feat/mansion-furniture']
assert json.loads((p/'DELIVERY.json').read_text(encoding='utf-8'))['stage']=='complete-pushed'
assert 'released' in (p/'final/keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert hashlib.sha256((p.parent.parent/'binding-plan-41b9267.md').read_bytes()).hexdigest()=='9651fdcbf1b2b7fe97b3ce6d1ae08f7f26d5152e3cbb43309db38dbfe9a28819'
assert hashlib.sha256((p/'HOLD.md').read_bytes()).hexdigest()=='69f2b6e04794948f43010a973ac44d2bb580b740f185487a90ad20eb0aac91dd'
assert hashlib.sha256((p/'pinned/measure-mansion-week.mjs').read_bytes()).hexdigest()=='c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90'
for quote in ['Tân','Sửa cả 10','Chấp nhận, đi tiếp','→','—']:
 assert quote in (p/'README.md').read_text(encoding='utf-8'),quote
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
manifest=p/'SHA256SUMS.txt';checked=[]
for path in sorted(p.rglob('*')):
 if path.is_file() and path!=manifest and path.suffix.lower() in extensions:
  text=path.read_bytes().decode('utf-8-sig',errors='strict');assert '\ufffd' not in text and '\x00' not in text,str(path)
  checked.append(path.relative_to(p).as_posix())
(p/'final/utf8-verification.json').write_text(json.dumps(dict(utc=dt.datetime.now(dt.timezone.utc).isoformat(),head=head,tree=tree,result='PASS',checkedInputs=checked,method='Strict UTF-8 (optional BOM), no replacement character or NUL; exact Vietnamese owner quotes preserved'),ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
files=sorted((path for path in p.rglob('*') if path.is_file() and path!=manifest),key=lambda path:path.relative_to(p).as_posix())
manifest.write_text(''.join(hashlib.sha256(path.read_bytes()).hexdigest()+'  '+path.relative_to(p).as_posix()+'\n' for path in files),encoding='utf-8',newline='\n')
for line in manifest.read_text(encoding='utf-8').splitlines():
 digest,rel=line.split('  ',1);assert hashlib.sha256((p/rel).read_bytes()).hexdigest()==digest,rel
print(json.dumps(dict(result='PASS',files=len(files),textInputs=len(checked),head=head,tree=tree,manifestSha256=hashlib.sha256(manifest.read_bytes()).hexdigest()),indent=2))
