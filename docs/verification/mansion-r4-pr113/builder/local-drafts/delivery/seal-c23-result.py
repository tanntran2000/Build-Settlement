from pathlib import Path
import json,hashlib,subprocess,datetime
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');out=Path(__file__).resolve().parent
def sha(b):return hashlib.sha256(b).hexdigest()
def git(*args):return subprocess.check_output(['git',*args],cwd=root)
fixture=json.loads((out/'R4.3-fixture-proposal.json').read_text(encoding='utf-8'))
p=root/fixture['path'];raw=p.read_bytes();assert sha(raw)==fixture['afterSha256']
(out/'R4.3-c23-applied-view-test.ts.txt').write_bytes(raw)
path='packages/ui/src/items-view.ts';raw=(root/path).read_bytes();s=raw.decode('utf-8')
fragments=[dict(before='import { CRAFT_TRIAL, mansionResidentRole,',after='import { CRAFT_TRIAL, npcCityPostActive, mansionResidentRole,'),
 dict(before='const npc=npcs.find(n=>n.postTileId===tileId),',after='const npc=npcs.find(n=>n.postTileId===tileId&&npcCityPostActive(n)),')]
for c in fragments:assert s.count(c['before'])==1;s=s.replace(c['before'],c['after'],1)
proposal=dict(path=path,fragments=fragments,beforeSha256=sha(raw),afterSha256=sha(s.encode('utf-8')),applied=False,tested=False,
 reason='Use the same effective active-post predicate as weekly item/workshop context; fixture is now valid and exposes expected missing R4.3 UI behavior.')
(out/'R4.3-c23-forecast-proposal.json').write_text(json.dumps(proposal,indent=2)+'\n',encoding='utf-8',newline='\n')
(out/'R4.3-c23-before-items-view.ts.txt').write_bytes(raw);(out/'R4.3-c23-proposed-items-view.ts.txt').write_text(s,encoding='utf-8',newline='\n')
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
for pin in inv['unchangedPins']:assert sha((root/pin['path']).read_bytes())==pin['beforeSha256'],pin['path']
state=dict(status='HOLD correction23 explicit case gate',utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
 head=git('rev-parse','HEAD').decode().strip(),tree=git('rev-parse','HEAD^{tree}').decode().strip(),branch=git('branch','--show-current').decode().strip(),
 workingStatus=git('status','--short').decode(),fixtureApplied=True,fixtureAfterSha256=fixture['afterSha256'],
 caseResult=dict(failed=1,skipped=4,total=5,exitCode=1,expectedCapacity=1,actualCapacity=3,setupCompleted=True),
 testsAtCommittedHead=dict(passed=3667,files=171),calibration='not run',perf='not run',smoke='not run',quietFinalGates='not run',pushed=False,prCreated=False)
(out/'R4.3-c23-HOLD-status.json').write_text(json.dumps(state,indent=2)+'\n',encoding='utf-8',newline='\n')
rows=[]
for f in sorted(out.rglob('*')):
 if not f.is_file() or f.name=='SHA256SUMS.txt':continue
 if f.suffix in ['.md','.json','.txt','.py','.mjs','.ts']:
  text=f.read_bytes().decode('utf-8');assert '\ufffd' not in text,str(f)
 rows.append(sha(f.read_bytes())+'  '+f.relative_to(out).as_posix())
(out/'SHA256SUMS.txt').write_text('\n'.join(rows)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(dict(status=state['status'],head=state['head'],tree=state['tree'],files=len(rows),frozenPins=27,
 holdSha256=sha((out/'R4.3-C23-RESULT-HOLD.md').read_bytes()),proposalSha256=sha((out/'R4.3-c23-forecast-proposal.json').read_bytes()),
 manifestSha256=sha((out/'SHA256SUMS.txt').read_bytes()))))
