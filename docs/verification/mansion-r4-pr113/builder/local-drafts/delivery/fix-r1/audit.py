from pathlib import Path
import hashlib,json,subprocess
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');e=Path('C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1')
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8')
base='9112b09'
allowed={'packages/core/src/mansion/furniture.ts':'F1,F8','packages/core/src/mansion/rules.ts':'F9','packages/simulation/src/mansion-command.ts':'F6','packages/simulation/src/mansion-week.ts':'F8','packages/simulation/src/workshop-operation.ts':'F3','packages/ui/src/CharacterLifeCity.svelte':'F2 session inputs','packages/ui/src/TileManagement.svelte':'F2 session inputs','packages/ui/src/MansionPanel.svelte':'F2,F9','packages/ui/src/FurnishPanel.svelte':'F7,F10','packages/ui/src/items-view.ts':'F3,F4','packages/ui/src/mansion-view.ts':'F2,F7,F9','packages/ui/src/mansion-projection.ts':'F2,F4 shared detached projection','packages/simulation/src/__tests__/mansion-review-r1.test.ts':'F1,F6,F8 RED','packages/ui/src/__tests__/mansion-review-r1.test.ts':'F2,F3,F4,F7,F9 RED','tests/e2e/mansion-furniture.spec.ts':'F5,F10'}
changed=set(git('diff','--name-only',base).splitlines())|set(git('ls-files','--others','--exclude-standard').splitlines());assert changed<=allowed.keys(),changed-allowed.keys()
f='tests/e2e/mansion-furniture.spec.ts';old=git('show',base+':'+f);new=(r/f).read_text(encoding='utf-8');assert new.startswith(old),'Existing browser assertions changed'
inv=json.loads((e.parent.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8-sig'));pins=[]
for row in inv['unchangedPins']:
 actual=hashlib.sha256((r/row['path']).read_bytes()).hexdigest();assert actual==row['beforeSha256'],row['path'];pins.append({'path':row['path'],'sha256':actual})
for f in changed:
 if '/__tests__/' in f:assert f.endswith('mansion-review-r1.test.ts'),f
assert 'packages/core/src/data/mansion.json' not in changed
(e/'scope-audit.json').write_text(json.dumps({'base':base,'head':git('rev-parse','HEAD').strip(),'tree':git('rev-parse','HEAD^{tree}').strip(),'changedFiles':{f:allowed[f] for f in sorted(changed)},'unchangedExistingAssertions':True,'unchangedCatalog':True,'frozenPins':pins},indent=2)+'\n',encoding='utf-8')
(e/'review-fixes.patch').write_text(git('diff',base),encoding='utf-8')
print('Scope PASS:',len(changed),'paths;',len(pins),'unchanged pins; no existing assertion changed')
