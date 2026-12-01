from pathlib import Path
import hashlib,json,subprocess,datetime
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');out=Path(__file__).resolve().parent
def sha(data):return hashlib.sha256(data).hexdigest()
def git(*args):return subprocess.check_output(['git',*args],cwd=root)
proposals=json.loads((out/'R4.2-extra-byte-proposals.json').read_text(encoding='utf-8'))
for p in proposals: assert sha((root/p['path']).read_bytes())==p['beforeSha256'],'Proposal applied without approval'
current=json.loads((out/'R4.2-codec-attribution.json').read_text(encoding='utf-8'))
base=json.loads((out/'R4.2-codec-attribution-base.json').read_text(encoding='utf-8'))
def delta(a,b,path='$'):
 if type(a)!=type(b):return [dict(path=path,before=a,after=b)]
 if isinstance(a,dict):return [r for k in sorted(a.keys()|b.keys()) for r in delta(a.get(k),b.get(k),path+'.'+k)]
 if isinstance(a,list):return [r for i in range(max(len(a),len(b))) for r in delta(a[i] if i<len(a) else None,b[i] if i<len(b) else None,f'{path}[{i}]')]
 return [] if a==b else [dict(path=path,before=a,after=b)]
proof=[]
for old,new in zip(base,current):
 assert old['before']['state']==new['before']['state']
 assert old['before']['codec']['success'] and old['before']['command']['success']
 assert not new['before']['codec']['success'] and not new['before']['command']['success']
 assert new['proposed']['codecRoundtrip']
 proof.append(dict(name=new['name'],originalInputsByteIdentical=True,
  originalRuleChange=delta(old['before']['codec'],new['before']['codec']),fixtureDelta=delta(new['before']['state'],new['proposed']['state'])))
(out/'R4.2-semantic-path-diff.json').write_text(json.dumps(proof,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
(out/'R4.1-committed.patch').write_bytes(git('show','--format=fuller','--binary','HEAD'))
(out/'R4.2-working-tree.patch').write_bytes(git('diff','--binary'))
for path in git('ls-files','--others','--exclude-standard').decode().splitlines():
 target=out/'r42-wip-untracked'/path;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes((root/path).read_bytes())
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
pins=[]
for pin in inv['unchangedPins']:
 actual=sha((root/pin['path']).read_bytes());assert actual==pin['beforeSha256'],pin['path']
 pins.append(dict(path=pin['path'],sha256=actual,status='byte-identical'))
(out/'R4.2-unchanged-pins.json').write_text(json.dumps(pins,indent=2)+'\n',encoding='utf-8',newline='\n')
state=dict(status='HOLD R4.2',utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
 head=git('rev-parse','HEAD').decode().strip(),tree=git('rev-parse','HEAD^{tree}').decode().strip(),branch=git('branch','--show-current').decode().strip(),
 workingStatus=git('status','--short').decode(),completedTask='R4.1',incompleteTask='R4.2',
 tests=dict(r41UnitPassed=3648,r41Files=170,r42ActualFocusedPassed=63,r42ActualFocusedFailed=2,r42ActualFocusedTotal=65,
  r42NewTrainingPassed=16,r42ProposedFocusedPassed=65,r42ProposedFullUnitPassed=3664,r42ProposedFullFiles=171),
 calibration='not run',perf='not run',smoke='not run',quietFinalGates='not run',pushed=False,prCreated=False,
 sourceFilesProposedButUnchanged=[p['path'] for p in proposals])
(out/'R4.2-HOLD-status.json').write_text(json.dumps(state,indent=2)+'\n',encoding='utf-8',newline='\n')
files=[]
for p in sorted(out.rglob('*')):
 if not p.is_file() or p.name=='SHA256SUMS.txt':continue
 if p.suffix in ['.md','.json','.txt','.py','.mjs','.ts']:
  text=p.read_bytes().decode('utf-8');assert '\ufffd' not in text,str(p)
 files.append(sha(p.read_bytes())+'  '+p.relative_to(out).as_posix())
hold=(out/'R4.2-HOLD.md').read_text(encoding='utf-8');assert 'T\u00e2n' in hold and '\u2192' in hold
(out/'SHA256SUMS.txt').write_text('\n'.join(files)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(dict(status=state['status'],head=state['head'],tree=state['tree'],files=len(files),pins=len(pins),
 holdSha256=sha((out/'R4.2-HOLD.md').read_bytes()),proposalsSha256=sha((out/'R4.2-extra-byte-proposals.json').read_bytes()),
 manifestSha256=sha((out/'SHA256SUMS.txt').read_bytes()))))
