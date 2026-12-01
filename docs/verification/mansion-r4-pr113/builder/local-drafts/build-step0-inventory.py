"""Static byte inventory only. Reads repo files; writes only this local-drafts folder.
Does not import product modules or execute simulation/tests/builds.
"""
from pathlib import Path
import json, hashlib, subprocess, datetime

ROOT = Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
OUT = Path(__file__).resolve().parent
def sha(data): return hashlib.sha256(data).hexdigest()
def read(path): return (ROOT / path).read_bytes().decode('utf-8')
def lines(path): return read(path).splitlines()
changes = []
def replace_line(path, line, old, new, reason):
    current = lines(path)[line - 1]
    assert old in current, (path, line, old, current)
    changes.append(dict(path=path,line=line,before=current,after=current.replace(old,new),
                        encoding='UTF-8',newline='preserve existing',reason=reason))

catalog_path = 'packages/core/src/data/mansion.json'
catalog = json.loads(read(catalog_path))
cl = lines(catalog_path)
roomlines = [50,119,183,247,308,371,427,513]
roomChanges=[]
for (rid, config), line in zip(catalog['roomTypes'].items(), roomlines):
    assert config['upkeepMilli']==[0,100,200]
    old='\n'.join(cl[line-1:line+4])
    new=old.replace('        100,','        200,').replace('        200\n','        400\n')
    assert old != new and '400' in new
    roomChanges.append(dict(path=catalog_path,line=line,jsonPath=f'roomTypes.{rid}.upkeepMilli',
        before=old,after=new,afterValue=[0,200,400],reason='Correction19 item4'))

prices={'single-bed':10000,'bookshelf':2000,'armchair':4000,'sofa':6000,'sex-toys':8000,
    'mini-shrine':4000,'cooking-tools':6000,'pen-and-quill':6000,'incense-jar':4000,
    'weapon-rack':2000,'medicine-cabinet':4000,'tool-bench':2000,'lute':2000,
    'game-table':2000,'telescope':2000,'shackles':4000}
amounts={('armchair','npcStress'):-2,('sofa','npcStress'):-2,('sex-toys','sexExpGrowth'):2,
    ('sex-toys','playerArousalRelief'):2,('cooking-tools','comfort'):2,
    ('pen-and-quill','skillGrowth:negotiation'):2,('shackles','npcObedience'):2}
effectText={
 'single-bed':'Adds 1 bed; up to 3 per Bedroom; uses no furniture slot.',
 'bookshelf':'Management growth +1/week; Reading hobby bonus.',
 'armchair':'NPC Stress −2/week.', 'sofa':'NPC Stress −2/week; Joy +1/week.',
 'sex-toys':'sexExp growth +2/week; Player Arousal relief 2/week. Part and tier behavior awaits owner decision3.',
 'mini-shrine':'Mind 1 toward Light/week; Hope +1/week.',
 'cooking-tools':'Nutrition +1/week; Comfort +2; Cooking hobby bonus.',
 'pen-and-quill':'Negotiation growth +2/week; role effect +10%. Recipient and cap await owner decisions2/5.',
 'incense-jar':'NPC Stress −1/week; Shame −1/week.', 'weapon-rack':'Combat growth +1/week.',
 'medicine-cabinet':'Medical growth +1/week; Player regen +1/week.', 'tool-bench':'Technical growth +1/week.',
 'lute':'Joy +1/week; Music hobby bonus.', 'game-table':'Joy +1/week; Board Games hobby bonus.',
 'telescope':'Joy +1/week; Stargazing hobby bonus.', 'shackles':'Obedience +2/week.'}
furniture=[]
for fid, config in catalog['furniture'].items():
    start=cl.index(f'    "{fid}": {{', cl.index('  "furniture": {'))
    priceLine=start+3
    assert '"priceMoneyMilli": 1000,' in cl[priceLine-1]
    replace_line(catalog_path,priceLine,'1000,',f'{prices[fid]},','Correction19 item1/2 price')
    after=json.loads(json.dumps(config))
    after['priceMoneyMilli']=prices[fid]
    for effect in after['effects']:
        key=(fid,effect['kind'])
        if key in amounts:
            idx=cl.index(f'          "kind": "{effect["kind"]}",',start)
            line=idx+3
            assert '"amount":' in cl[line-1]
            replace_line(catalog_path,line,str(effect['amount']),str(amounts[key]),'Correction19 item2 amount')
            effect['amount']=amounts[key]
    furniture.append(dict(id=fid,path=catalog_path,line=start+1,before=config,after=after,
        status='price/amount fragments proposed; fitRooms/hobby/addsBed byte-identical',
        englishEffectText=effectText[fid],BP=prices[fid]//2000,
        resaleMilli=prices[fid]//2))

p='packages/simulation/src/__tests__/mansion-week.test.ts'
repls=[(84,'[[2835, true, 0], [2834, false, 1834]]','[[2970, true, 0], [2969, false, 1969]]'),
 (85,'2835','2970'),(91,'2835','2970'),(92,'2835','2970'),(100,'1890','1980'),
 (265,'2000 + 100 *','2000 + 200 *'),(278,'2100','2200'),(282,'2100','2200')]
for line, old, new in repls: replace_line(p,line,old,new,'Correction19 room upkeep; full assertion retained')
p='packages/ui/src/__tests__/mansion-roles-view.test.ts'
for line,old,new in [(72,'0.1 Gold','0.2 Gold'),(73,'0.2 Gold','0.4 Gold'),(74,'6.3 Gold','6.6 Gold')]:
    replace_line(p,line,old,new,'Correction19 room upkeep; full ledger equality retained')

for p,line in [('packages/simulation/src/__tests__/character-life-command.test.ts',58),
 ('packages/simulation/src/__tests__/npc-life-week.test.ts',229),
 ('packages/simulation/src/__tests__/npc-acquisition.test.ts',115),
 ('packages/simulation/src/__tests__/mansion-week.test.ts',47)]:
    replace_line(p,line,'graceActive: true }','graceActive: true, training: [] }','Decision7 report shape only; existing values unchanged')
p='packages/simulation/src/__tests__/mansion-needs-week.test.ts'
for line in [18,24,149,163,191]:
    current=lines(p)[line-1]
    assert current.rstrip().endswith('graceActive: true,') or current.rstrip().endswith('graceActive: false,')
    changes.append(dict(path=p,line=line,before=current,after=current+' training: [],',
                        reason='Decision7 report shape only; all numeric fields unchanged'))

p='tests/e2e/character-life-navigation.helpers.ts'
changes.append(dict(path=p,line=645,before=lines(p)[644],
    after=lines(p)[644]+'\n      training: [],',reason='Known empty-training legacy scenarios only; preserve complete report comparison'))
changes.append(dict(path=p,line=634,before=lines(p)[633],
    after='    expect(expected.mansion!.training).toEqual([]);\n'+lines(p)[633],
    reason='Explicitly restrict helper to empty-training reports; never silently use it to check a nonempty report'))
p='scripts/mansion-calibration.ts'
replace_line(p,103,lines(p)[102],
    "      if (netGold === null || netGold < (difficulty === 'normal' ? 2 : 6)) misses.push('net-gold');",
    'Correction19 Good lower bound; preserve Average/Bad rules and diagnostics')

unchanged=[]
for p in sorted((ROOT/'packages/persistence/src/__tests__/fixtures/society-v15').glob('*.json')):
    unchanged.append(dict(path=p.relative_to(ROOT).as_posix(),status='byte-identical intended; verify replay after implementation',
        beforeSha256=sha(p.read_bytes()),afterSha256=sha(p.read_bytes()),
        reason='Only starter level1 rooms, empty furniture/training; saved state contains no transient report'))
for p, reason in [
 ('packages/simulation/src/__tests__/fixtures/catalog-golden.json','Starter level1 rooms, no furniture/training; generator/comparison/mutation guard frozen; any replay difference HOLD'),
 ('packages/core/src/world/__tests__/npc-generator.test.ts','No generator/schema edit; every digest literal frozen'),
 ('packages/simulation/src/__tests__/craft-week.test.ts','City-only whole-state digests frozen'),
 ('packages/simulation/src/__tests__/items-week.test.ts','City-only report digest frozen'),
 ('packages/core/src/mansion/__tests__/needs.test.ts','NeedsResult report is not MansionWeekReport'),
 ('packages/simulation/src/__tests__/catalog-golden.test.ts','Full equality, generator and Hospital mutation guard frozen'),
 ('packages/simulation/src/__tests__/fixtures/make-catalog-golden.ts','Golden generator unchanged'),
 ('packages/ui/src/report-letters.ts','Keep four-row rules and current Mansion/Needs copy exactly; no Furniture/Training row'),
 ('packages/ui/src/__tests__/mansion-needs-view.test.ts','Level1 no furniture; complete four-row expected array unchanged'),
 ('tests/e2e/mansion-roles.spec.ts','Level1 rooms; upkeep text3Gold unchanged'),
 ('tests/e2e/mansion-needs.spec.ts','Starter upkeep2Gold unchanged'),
 ('packages/simulation/src/__tests__/difficulty-week.test.ts','Building upkeep pins unrelated to room upkeep'),
 ('packages/simulation/src/__tests__/mansion-intimate-roles.test.ts','Existing upkeep equality and no-furniture effects unchanged'),
 ('packages/simulation/src/__tests__/item-effects.test.ts','Effective skill input tests unchanged without trainees/furniture'),
 ('packages/simulation/src/__tests__/world-npc.test.ts','Posted NPC skill tests unchanged for untrained control'),
 ('packages/simulation/src/__tests__/society-life.test.ts','Preserve SET_TRAINING target legacy payload behavior'),
 ('packages/simulation/src/__tests__/society-plots.test.ts','Preserve city-only cohort command behavior')]:
    raw=(ROOT/p).read_bytes()
    unchanged.append(dict(path=p,status='byte-identical intended',beforeSha256=sha(raw),afterSha256=sha(raw),reason=reason))

outside={
 'packages/core/src/mansion/effects.ts':'Shared furniture Comfort/role/Player terms and Decision7 training report type; opening/closing quote consistency',
 'packages/core/src/mansion/rules.ts':'Expose/reuse shared contract-ended/pending-renewal predicate',
 'packages/core/src/mansion/invariants.ts':'NPC training legality and no-Yard boundary without new saved fields',
 'packages/core/src/character/validate.ts':'Cross-state trainee count includes Player; real codec rejects over-cap',
 'packages/core/src/mansion/catalog.ts':'Validate data-only furnitureStatCap scalar5; existing amounts remain data-driven',
 'packages/core/src/index.ts':'Export pure furniture and shared training eligibility helpers',
 'packages/core/src/trial/items.ts':'Shared active-post exclusion for Hall trainees at skill/trait context creation',
 'packages/simulation/src/character-life-command.ts':'Exact payload overload routing, Hall weekly projection, early paid furniture regen and clear',
 'packages/simulation/src/household-week.ts':'Training clears before expired/pending renewal notice is erased, departure exclusion',
 'packages/simulation/src/world-npc.ts':'Clear training on home changes, same guard policy',
 'packages/simulation/src/npc-life-week.ts':'City-post work stress respects shared training exclusion',
 'packages/simulation/src/workshop-operation.ts':'Forecast uses same active-post input as End Week',
 'packages/ui/src/CharacterLifeCity.svelte':'Pass Player to MansionPanel for Money and Player training',
 'packages/ui/src/TileManagement.svelte':'Recognize R4 refusal codes and route inline furniture errors',
 'packages/ui/src/items-view.ts':'Workshop/skill previews respect trainee post exclusion',
 'packages/ui/src/CharacterLifeCharacters.svelte':'Display reserved Hall post inactive for this training week',
 'scripts/mansion-calibration.ts':'Correction19 route columns, Good lower bound, report-only affordability/purchases',
 'packages/simulation/src/__tests__/mansion-calibration.test.ts':'Add exact scorer boundary cases1999/2000 and5999/6000, preserve existing expectations',
 'future docs/verification/mansion-r4-pr<N>/perf scripts':'New adapted accepted paired runner/rule, base3c956f7, reset all R4-mutated fields; no historical evidence edit'
}
for c in changes:
    if '/__tests__/' in c['path'] or c['path'].startswith('tests/'):
        outside.setdefault(c['path'],'Exact existing expectation/helper substitutions listed in existingByteChanges; no blanket changes')
deferred=[dict(
    path='C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/correction-12/calibration-retune-2.json',
    beforeSha256='40859627bb07771471c31e65e0cd11a57c6b60581629b08aedc0d5dd309f8cc0',
    beforeBytes=1708766,afterBytes=None,afterSha256=None,
    status='Historical R3 original stays byte-identical. New R4 artifact expected to differ, cannot be generated under Step0 no-run restriction.',
    requiredProof='After implementation record complete R4 output/raw rows, full hash, semantic path diff vs R3 and replay attribution. Unexpected changes require owner HOLD; no v15 projection exception for economics.'),
 dict(path='New R4 calibration/performance fixtures and results',before=None,after=None,
      status='Not generated or measured. Freeze any adapted fixture bytes/hashes and pass-rule script before execution; no replacement of historical fixtures.')]

payload={
 'title':'MANSION R4 Step0 static byte inventory — proposals only, HOLD',
 'schemaVersion':1,'createdUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'baseHead':'3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9',
 'baseTree':'2809ad0ecab5d01de194ce1ee618cc97c5558f07',
 'repoEditsPerformed':False,'productOrTestRunsPerformed':False,
 'bindingInputs':[dict(path=f.name,sha256=sha(f.read_bytes())) for f in [OUT/'binding-plan-10b0b8d.md',OUT/'binding-spec-150131e.md']],
 'hashRule':'Correction3 exception only shape additions plus projection proof; no R4 economics/hash bypass. Every unexpected pin change HOLD.',
 'roomUpkeepChanges':roomChanges,'furnitureCatalogBeforeAfter':furniture,'existingByteChanges':changes,
 'unchangedPins':unchanged,'deferredExistingByteChanges':deferred,
 'newCatalogScalarProposal':dict(path=catalog_path,jsonPath='furnitureStatCap',before=None,after=5,
   exactInsertionAfter='  "furnitureFitMultiplierBps": 15000,',exactInsertedLine='  "furnitureStatCap": 5,',
   status='Owner decision5; catalog schema validator additions listed outside allowlist; no save field'),
 'outsideAllowlist':[dict(path=p,reason=r) for p,r in outside.items()],
 'conditionalOutsideAllowlist':[
   dict(path='packages/simulation/src/character-life-observation.ts',reason='Only if approved to expose new furniture commands; old Mansion actions already omitted, do not silently expand API'),
   dict(path='scripts/money-calibration.ts',reason='Only if existing opt-in hooks insufficient; default Money output must stay byte-identical')],
 'researchFiles':['research-pins.md','research-effects.md','research-commands.md'],
 'limitations':['Static proposed after-fragments, not implemented or executed.',
   'No new R4 runtime/calibration/digest after-bytes can truthfully exist before product implementation and authorized runs.',
   'New helper tests must prove diagnostics using mutations, existing controls not misreported as baseline RED.',
   'All historical docs evidence and older v1-v14 fixtures stay immutable; manifests get new R4 entries only.']
}
# Check verified deferred original without executing product code.
for d in deferred:
    p=Path(d['path'])
    if p.is_file(): assert sha(p.read_bytes())==d['beforeSha256']
target=OUT/'STEP0-byte-inventory.json'
target.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(dict(output=str(target),sha256=sha(target.read_bytes()),
    exactLineSubstitutions=len(changes),roomArrays=len(roomChanges),furnitureRows=len(furniture),
    unchangedPins=len(unchanged),outsideFiles=len(outside)),ensure_ascii=False))
