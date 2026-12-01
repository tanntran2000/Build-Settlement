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
head='39539437c15fece178b8a20032e6c0cb56d0df97';tree='f82129b478cffad56f2657a56937f4ca8ce68f07'
assert git('rev-parse','HEAD')==head and git('rev-parse','HEAD^{tree}')==tree and git('status','--porcelain')==''
assert git('show','-s','--format=%s','HEAD')=='fix(mansion): resolve R4 round-two review findings'
assert git('ls-remote','--heads','origin','refs/heads/feat/mansion-furniture').split()==['781cff895bc0b5aa82571a995e1e41963fc372bb','refs/heads/feat/mansion-furniture']
subprocess.run([sys.executable,str(p/'audit.py')],cwd=r,check=True)
assert json.loads((p/'DELIVERY.json').read_text(encoding='utf-8'))['stage']=='HOLD-correction30-perf'
assert json.loads((p/'status.json').read_text(encoding='utf-8-sig'))['stage']=='HOLD-perf'
assert 'released' in (p/'keep-awake-r4-output.txt').read_text(encoding='utf-8-sig')
assert hashlib.sha256((p.parent.parent/'binding-plan-6dde375.md').read_bytes()).hexdigest()=='7298d6ac399b8e86ad87b16a1ee926240c098b9fa4b258ca6dc8ca47de174df0'
assert hashlib.sha256((p/'HOLD.md').read_bytes()).hexdigest()=='8ece4585aa79df7f2238104907e9af1534760f5741866efc127a6da70d80112e'
assert hashlib.sha256((p/'pinned/measure-mansion-week.mjs').read_bytes()).hexdigest()=='c6fc26466a05b7cb752349d8bfa8ff6871407b57d198ee8087abd9e82e62ea90'
assert (p/'proof-baseline.json').read_bytes()==(p/'proof-working.json').read_bytes()
for name in ['README.md','PERF-HOLD.md']:
 text=(p/name).read_text(encoding='utf-8');assert 'Tân' in text and 'Sửa cả 4' in text and 'Cho sửa thêm' in text
extensions={'.md','.txt','.json','.py','.mjs','.ts','.svelte','.patch','.ps1','.ndjson','.html','.css','.js'}
manifest=p/'SHA256SUMS.txt';checked=[]
for path in sorted(p.rglob('*')):
 if path.is_file() and path!=manifest and path.suffix.lower() in extensions:
  text=path.read_bytes().decode('utf-8-sig',errors='strict');assert '\ufffd' not in text and '\x00' not in text,str(path)
  checked.append(path.relative_to(p).as_posix())
(p/'utf8-current.json').write_text(json.dumps({'utc':dt.datetime.now(dt.timezone.utc).isoformat(),'head':head,'tree':tree,'result':'PASS','method':'Strict UTF-8, optional BOM, no replacement character or NUL; exact Vietnamese owner quotes verified','checkedInputs':checked},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
files=sorted((path for path in p.rglob('*') if path.is_file() and path!=manifest),key=lambda path:path.relative_to(p).as_posix())
manifest.write_text(''.join(hashlib.sha256(path.read_bytes()).hexdigest()+'  '+path.relative_to(p).as_posix()+'\n' for path in files),encoding='utf-8',newline='\n')
for line in manifest.read_text(encoding='utf-8').splitlines():
 sha,relative=line.split('  ',1);assert hashlib.sha256((p/relative).read_bytes()).hexdigest()==sha
print(json.dumps({'stage':'HOLD-perf-sealed','head':head,'tree':tree,'files':len(files),'textInputs':len(checked),'manifestSha256':hashlib.sha256(manifest.read_bytes()).hexdigest()},indent=2))
