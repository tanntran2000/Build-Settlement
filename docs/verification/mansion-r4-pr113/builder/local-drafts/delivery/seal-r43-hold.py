from pathlib import Path
import json,hashlib,subprocess,datetime,shutil
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');out=Path(__file__).resolve().parent
def sha(b):return hashlib.sha256(b).hexdigest()
def git(*args):return subprocess.check_output(['git',*args],cwd=root)
p=root/'packages/ui/src/__tests__/mansion-furniture-view.test.ts';raw=p.read_bytes();s=raw.decode('utf-8')
before="  s=succeeded(s,'SET_WORKERS',{tileId:'spec-2',workers:1}).next;"
after="  s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;\n"+before
assert s.count(before)==1
proposed=s.replace(before,after,1).encode('utf-8')
(out/'R4.3-current-view-test.ts.txt').write_bytes(raw);(out/'R4.3-proposed-view-test.ts.txt').write_bytes(proposed)
proposal=dict(path=p.relative_to(root).as_posix(),line=s[:s.index(before)].count('\n')+1,before=before,after=after,
 beforeSha256=sha(raw),afterSha256=sha(proposed),applied=False,tested=False,
 reason='Release the starting Processor workforce before staffing the new Smithy; one additional correction round requires owner authorization under anti-loop.')
(out/'R4.3-fixture-proposal.json').write_text(json.dumps(proposal,indent=2)+'\n',encoding='utf-8',newline='\n')
for path in git('ls-files','--others','--exclude-standard').decode().splitlines():
 dst=out/'r43-new-tests'/path;dst.parent.mkdir(parents=True,exist_ok=True);dst.write_bytes((root/path).read_bytes())
for folder in (root/'test-results').glob('mansion-furniture-*'):
 for artifact in folder.rglob('*'):
  if artifact.is_file():
   dst=out/'R4.3-browser-red-artifacts'/artifact.relative_to(root/'test-results');dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(artifact,dst)
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
pins=[]
for pin in inv['unchangedPins']:
 digest=sha((root/pin['path']).read_bytes());assert digest==pin['beforeSha256'],pin['path'];pins.append(dict(path=pin['path'],sha256=digest))
(out/'R4.3-unchanged-pins.json').write_text(json.dumps(pins,indent=2)+'\n',encoding='utf-8',newline='\n')
state=dict(status='HOLD R4.3 anti-loop',utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
 head=git('rev-parse','HEAD').decode().strip(),tree=git('rev-parse','HEAD^{tree}').decode().strip(),branch=git('branch','--show-current').decode().strip(),
 workingStatus=git('status','--short').decode(),completedTasks=['R4.1','R4.2'],uncommitted='Two new R4.3 test files only; product source unchanged.',
 tests=dict(committedUnitPassed=3667,committedFiles=171,newTrainingPassed=19,browserRedFailed=2,unitRedFailed=5,
  latestWorkshopSetupFailed=1,latestWorkshopSkipped=4),calibration='not run',perf='not run',smoke='not run',quietFinalGates='not run',pushed=False,prCreated=False,proposal=proposal)
(out/'R4.3-HOLD-status.json').write_text(json.dumps(state,indent=2)+'\n',encoding='utf-8',newline='\n')
(out/'R4.2-committed.patch').write_bytes(git('show','--format=fuller','--binary','HEAD'))
rows=[]
for f in sorted(out.rglob('*')):
 if not f.is_file() or f.name=='SHA256SUMS.txt':continue
 if f.suffix in ['.md','.json','.txt','.py','.mjs','.ts']:
  text=f.read_bytes().decode('utf-8');assert '\ufffd' not in text,str(f)
 rows.append(sha(f.read_bytes())+'  '+f.relative_to(out).as_posix())
hold=(out/'R4.3-AntiLoop-HOLD.md').read_text(encoding='utf-8');assert 'T\u00e2n' in hold and '\u2192' in hold
(out/'SHA256SUMS.txt').write_text('\n'.join(rows)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(dict(status=state['status'],head=state['head'],tree=state['tree'],files=len(rows),pins=len(pins),
 holdSha256=sha((out/'R4.3-AntiLoop-HOLD.md').read_bytes()),proposalSha256=sha((out/'R4.3-fixture-proposal.json').read_bytes()),
 manifestSha256=sha((out/'SHA256SUMS.txt').read_bytes()))))
