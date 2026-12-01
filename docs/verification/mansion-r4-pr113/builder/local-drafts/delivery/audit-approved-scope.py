from pathlib import Path
import subprocess,json,hashlib
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
out=Path(__file__).resolve().parent
inv=json.loads((out.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8'))
def git(*args):return subprocess.check_output(['git',*args],cwd=root)
base='3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9'
changes=git('diff','--name-status',base+'...HEAD').decode().splitlines()
literal={'packages/core/src/mansion/furniture.ts','packages/core/src/data/mansion.json','packages/simulation/src/mansion-command.ts','packages/simulation/src/mansion-week.ts','packages/ui/src/FurnishPanel.svelte','packages/ui/src/mansion-view.ts','packages/ui/src/MansionPanel.svelte','tests/e2e/mansion-furniture.spec.ts'}
extra={r['path'] for r in inv['outsideAllowlist']}
c22=json.loads((out/'R4.2-extra-byte-proposals.json').read_text(encoding='utf-8'))
extra.update(r['path'] for r in c22)
scope=[]
for change in changes:
 status,path=change.split('\t',1)
 allowed=path in literal or path in extra or (status=='A' and '/__tests__/' in path)
 assert allowed,('Outside approved scope',path)
 scope.append({'status':status,'path':path,'allowed':True})
group={}
for r in inv['existingByteChanges']:
 if '/__tests__/' in r['path'] or r['path'].startswith('tests/'):
  group.setdefault(r['path'],[]).append(r)
results=[]
for path,rows in group.items():
 original=git('show',base+':'+path).decode('utf-8');lines=original.splitlines(keepends=True)
 for r in sorted(rows,key=lambda r:r['line'],reverse=True):
  i=r['line']-1
  assert r['before'] in lines[i],(path,r['line'],lines[i])
  lines[i]=lines[i].replace(r['before'],r['after'],1)
 expected=''.join(lines)
 if path.endswith('/mansion-week.test.ts'):
  r=json.loads((out/'HOLD-extra-byte-proposal.json').read_text(encoding='utf-8'));assert expected.count(r['before'])==1;expected=expected.replace(r['before'],r['after'],1)
 actual=git('show','HEAD:'+path).decode('utf-8')
 assert expected==actual,('Unapproved existing-test delta',path)
 results.append({'path':path,'exactApprovedReplacementCount':len(rows),'matchesApprovedBytes':True,'canonicalGitSha256':hashlib.sha256(actual.encode()).hexdigest()})
for r in c22:
 path=r['path'];before=git('show',base+':'+path).decode('utf-8');assert before.count(r['before'])==1
 actual=git('show','HEAD:'+path).decode('utf-8');assert before.replace(r['before'],r['after'],1)==actual,path
 results.append({'path':path,'correction22Only':True,'matchesApprovedBytes':True,'canonicalGitSha256':hashlib.sha256(actual.encode()).hexdigest()})
path='packages/simulation/src/__tests__/mansion-calibration.test.ts';before=git('show',base+':'+path).decode('utf-8');actual=git('show','HEAD:'+path).decode('utf-8');assert actual.startswith(before)
results.append({'path':path,'allExistingBytesUnchanged':True,'newBoundaryCasesAppended':6})
pins=[]
for r in inv['unchangedPins']:
 actual=hashlib.sha256((root/r['path']).read_bytes()).hexdigest();assert actual==r['beforeSha256'],r['path'];pins.append({'path':r['path'],'sha256':actual,'byteIdentical':True})
result={'head':git('rev-parse','HEAD').decode().strip(),'tree':git('rev-parse','HEAD^{tree}').decode().strip(),'scope':scope,'existingTestsAndHelpers':results,'frozenPins':pins,'conditionalFilesEdited':False}
for r in inv['conditionalOutsideAllowlist']:assert r['path'] not in [s['path'] for s in scope]
(out/'approved-scope-audit.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8',newline='\n')
(out/'approved-existing-test-diff.patch').write_bytes(git('diff',base+'...HEAD','--',*[r['path'] for r in results]))
print('Approved scope:',len(scope),'files; exact existing-test/helper reconstructions:',len(results),'; unchanged frozen pins:',len(pins))
