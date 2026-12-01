from pathlib import Path
import hashlib,json,subprocess
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');e=Path(__file__).parent
cases=[
 ('F8-preparation','packages/core/src/mansion/effects.ts','const playerFurnitureSkills = furniture.length ?','const playerFurnitureSkills = true ?','packages/simulation/src/__tests__/mansion-review-r2.test.ts','F8'),
 ('F8-application','packages/simulation/src/mansion-week.ts','if (closingTerms.furniture.length) {','if (true) {','packages/simulation/src/__tests__/mansion-review-r2.test.ts','F8'),
 ('R2-3','packages/core/src/mansion/furniture.ts','    if (!row) continue;','    if (!row) continue;\n    if (npc.household.room !== row.room.id && !(row.trainees && npcTrainingSkill(npc) !== null)\n      && !(row.intimate && isIntimateMansionRole(role)) && !(role && row.roles.includes(role))) continue;','packages/simulation/src/__tests__/mansion-review-r2.test.ts','R2-3'),
 ('R2-1','packages/ui/src/items-view.ts','const opening=session?payNpcWages(session).session:undefined;','const opening=session;','packages/ui/src/__tests__/mansion-review-r2.test.ts','R2-1')]
rows=[]
for name,file,old,new,test,pattern in cases:
 p=r/file;raw=p.read_bytes();s=raw.decode('utf-8');assert s.count(old)==1
 try:
  s=s.replace(old,new)
  if name=='F8-application':s=s.replace('closingTerms.playerFurnitureSkills[index]','(closingTerms.playerFurnitureSkills[index] ?? 0)')
  p.write_bytes(s.encode('utf-8'))
  command='node node_modules/vitest/vitest.mjs run '+test+' -t '+pattern+' --no-cache'
  result=subprocess.run(['node',str(e/'run-command.mjs'),'mutation-'+name,command],cwd=r)
  log=(e/('mutation-'+name+'.txt')).read_text(encoding='utf-8')
  assert result.returncode==1 and 'AssertionError:' in log,(name,result.returncode)
  rows.append(dict(name=name,exit=result.returncode,diagnostic=True,old=old,mutation=new,restoredSha256=hashlib.sha256(raw).hexdigest()))
 finally:p.write_bytes(raw)
 assert p.read_bytes()==raw
(e/'mutation-results.json').write_text(json.dumps(rows,indent=2)+'\n',encoding='utf-8')
print('All four mutations detected; sources restored byte-identically.')
