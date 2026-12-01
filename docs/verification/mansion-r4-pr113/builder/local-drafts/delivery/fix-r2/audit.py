from pathlib import Path
import collections,hashlib,json,subprocess
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');p=Path(__file__).parent
git=lambda *a:subprocess.check_output(['git',*a],cwd=r,text=True,encoding='utf-8')
allowed={'packages/core/src/mansion/effects.ts':'F8 no empty Player preparation','packages/core/src/mansion/furniture.ts':'R2-3 remove duplicate guard','packages/simulation/src/mansion-week.ts':'F8 selected actual gain only when unfurnished','packages/ui/src/items-view.ts':'R2-1 post-wage forecast','packages/ui/src/CharacterLifeCity.svelte':'R2-1 actual session propagation','packages/ui/src/InsideCity.svelte':'R2-1 actual session propagation','packages/ui/src/PotionPanel.svelte':'R2-1 actual session propagation','packages/ui/src/WorkshopPanel.svelte':'R2-1 actual session propagation','packages/ui/src/__tests__/mansion-review-r1.test.ts':'R2-2/c31 exact control and receipt assertions','packages/ui/src/__tests__/mansion-review-r2.test.ts':'R2-1 wage-boundary RED/control table','packages/simulation/src/__tests__/mansion-review-r2.test.ts':'F8/R2-3 diagnostics'}
changed=set(git('diff','--name-only','781cff8').splitlines())|set(git('ls-files','--others','--exclude-standard').splitlines());assert changed==set(allowed),(changed,set(allowed))
f='packages/ui/src/__tests__/mansion-review-r1.test.ts';old=git('show','781cff8:'+f);new=(r/f).read_text(encoding='utf-8')
assertions=lambda s:collections.Counter(l.strip() for l in s.splitlines() if l.strip().startswith('expect('))
assert not (assertions(old)-assertions(new)),assertions(old)-assertions(new)
# All code after the corrected Comfort case is byte-for-text unchanged.
marker="it('F3 exhausted";assert old[old.index(marker):]==new[new.index(marker):]
inv=json.loads((p.parent.parent/'STEP0-byte-inventory.json').read_text(encoding='utf-8-sig'));pins=[]
for row in inv['unchangedPins']:
 h=hashlib.sha256((r/row['path']).read_bytes()).hexdigest();assert h==row['beforeSha256'];pins.append(dict(path=row['path'],sha256=h))
(p/'scope-audit-current.json').write_text(json.dumps(dict(base='781cff8',head=git('rev-parse','HEAD').strip(),tree=git('rev-parse','HEAD^{tree}').strip(),changedFiles=allowed,existingAssertionLinesRetained=sum(assertions(old).values()),existingExpectationReplacements=False,frozenPins=pins),indent=2)+'\n',encoding='utf-8')
(p/'current.patch').write_text(git('diff','781cff8'),encoding='utf-8')
print('Scope PASS:11paths; existing assertions retained;27frozen pins unchanged')
