from pathlib import Path
import subprocess,hashlib,json,datetime
ROOT=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
OUT=Path(__file__).resolve().parent
def sha(b): return hashlib.sha256(b).hexdigest()
def git(*args): return subprocess.check_output(['git',*args],cwd=ROOT)
base=json.loads((OUT/'HOLD-base-replay.json').read_text(encoding='utf-8'))
current=json.loads((OUT/'HOLD-current-replay.json').read_text(encoding='utf-8'))
control=json.loads((OUT/'HOLD-old-upkeep-control.json').read_text(encoding='utf-8'))
assert base==control,'Old-upkeep replay must exactly reproduce every base output'
assert all(a['portableInput']==b['portableInput'] for a,b in zip(base,current))
def diff(a,b,path='$'):
 if type(a)!=type(b): return [dict(path=path,before=a,after=b)]
 if isinstance(a,dict):
  return [row for k in sorted(a.keys()|b.keys()) for row in diff(a.get(k),b.get(k),path+'.'+k)]
 if isinstance(a,list):
  if len(a)!=len(b): return [dict(path=path,before=a,after=b)]
  return [row for i,(x,y) in enumerate(zip(a,b)) for row in diff(x,y,f'{path}[{i}]')]
 return [] if a==b else [dict(path=path,before=a,after=b)]
(OUT/'HOLD-semantic-path-diff.json').write_text(json.dumps(diff(base,current),ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
source='packages/simulation/src/__tests__/mansion-week.test.ts'
(OUT/'HOLD-before-mansion-week.test.ts.txt').write_bytes(git('show','HEAD:'+source))
actual=(ROOT/source).read_bytes()
(OUT/'HOLD-current-mansion-week.test.ts.txt').write_bytes(actual)
proposed=actual.decode('utf-8').replace('  stock(s).gold = 2500;','  stock(s).gold = 2600;',1)
assert proposed!=actual.decode('utf-8')
(OUT/'HOLD-proposed-mansion-week.test.ts.txt').write_text(proposed,encoding='utf-8',newline='\n')
delta=dict(path=source,line=280,before='  stock(s).gold = 2500;',after='  stock(s).gold = 2600;',applied=False,
    reason='Preserve original unfunded/funded pair at new room upkeep. No changed assertion, tuning, threshold, timeout or RNG.')
(OUT/'HOLD-extra-byte-proposal.json').write_text(json.dumps(delta,indent=2)+'\n',encoding='utf-8',newline='\n')
(OUT/'working-tree.patch').write_bytes(git('diff','--binary'))
for path in git('ls-files','--others','--exclude-standard').decode().splitlines():
 target=OUT/'wip-untracked'/path;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes((ROOT/path).read_bytes())
inv=json.loads((OUT.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
pins=[]
for pin in inv['unchangedPins']:
 digest=sha((ROOT/pin['path']).read_bytes());assert digest==pin['beforeSha256'],pin['path']
 pins.append(dict(path=pin['path'],sha256=digest,status='byte-identical'))
(OUT/'unchanged-pins-verification.json').write_text(json.dumps(pins,indent=2)+'\n',encoding='utf-8',newline='\n')
state=dict(status='HOLD',reason='New existing-test fixture byte not in approved 46 substitutions',utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
 head=git('rev-parse','HEAD').decode().strip(),tree=git('rev-parse','HEAD^{tree}').decode().strip(),branch=git('branch','--show-current').decode().strip(),
 workingStatus=git('status','--short').decode(),commitsMade=0,pushed=False,prCreated=False,
 testTotals=dict(initialRed=dict(passed=3,failed=23,total=26),latestFocused=dict(passed=61,failed=1,total=62),
   fullUnit=None,smoke=None),calibration='not run',perf='not run',gates='not run',
 attribution='Every replay input byte-identical; replacing only current room upkeep with base values reproduces entire base replay exactly.',proposal=delta)
(OUT/'HOLD-status.json').write_text(json.dumps(state,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
rows=[]
readme=(OUT/'README.md').read_text(encoding='utf-8')
assert '?' not in readme
assert '\u2192' in readme and 'T\u00e2n' in readme
for path in sorted(OUT.rglob('*')):
 if path.is_file() and path.name!='SHA256SUMS.txt':
  if path.suffix in ['.md','.json','.txt','.py','.mjs','.ts']:
   text=path.read_bytes().decode('utf-8');assert '\ufffd' not in text,str(path)
  rows.append(sha(path.read_bytes())+'  '+path.relative_to(OUT).as_posix())
(OUT/'SHA256SUMS.txt').write_text('\n'.join(rows)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(dict(status='HOLD preserved',head=state['head'],tree=state['tree'],files=len(rows),pins=len(pins),
    holdSha256=sha((OUT/'R4.1-HOLD.md').read_bytes()),manifestSha256=sha((OUT/'SHA256SUMS.txt').read_bytes()))))
