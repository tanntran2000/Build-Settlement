from pathlib import Path
import hashlib,json,subprocess
r=Path('C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
e=Path('C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery/fix-r1')
results=[]
for name,file,old,new,cmd in [
 ('F8','packages/core/src/mansion/furniture.ts','  if (!compiled.length) return () => emptyFurnitureDeltas;','  if (!compiled.length && npcs.length === -1) return () => emptyFurnitureDeltas;','node node_modules/vitest/vitest.mjs run packages/simulation/src/__tests__/mansion-review-r1.test.ts -t F8 --no-cache'),
 ('F9','packages/ui/src/mansion-view.ts','trainingCandidateRefusal(used, limit, player.needs.trainingSkill, candidate.npc, skill)','trainingCandidateRefusal(trainingCount(npcs, player.needs.trainingSkill), limit, player.needs.trainingSkill, candidate.npc, skill)','node node_modules/vitest/vitest.mjs run packages/ui/src/__tests__/mansion-review-r1.test.ts -t F9 --no-cache')]:
 p=r/file;raw=p.read_bytes();s=raw.decode('utf-8');assert s.count(old)==1
 try:
  p.write_text(s.replace(old,new),encoding='utf-8')
  code=subprocess.run(['node',str(e/'run-command.mjs'),'mutation-'+name,cmd],cwd=r).returncode
  assert code==1, (name,code)
  results.append({'finding':name,'exit':code,'diagnostic':True,'restoredSha256':hashlib.sha256(raw).hexdigest(),'before':old,'mutation':new})
 finally:p.write_bytes(raw)
 assert p.read_bytes()==raw
(e/'mutation-results.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8')
