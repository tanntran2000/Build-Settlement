from pathlib import Path
import subprocess,sys,json
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');out=Path(__file__).resolve().parent
probes=[
 ('pending-renewal','packages/core/src/mansion/rules.ts',"notice === 'renewal' || contract?.weeksLeft === 0","contract?.weeksLeft === 0",'masks'),
 ('codec-cap','packages/core/src/mansion/rules.ts','return trainingCount(npcs, playerSkill) <= trainingLimit(city);','return true;','refuses'),
 ('hall-clear','packages/simulation/src/mansion-week.ts','if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;','// mutation removes Hall clear','suppresses'),
 ('home-clear','packages/simulation/src/mansion-command.ts','if (npc.household.home !== MANSION_TILE_ID) npc.household.training = null;','// mutation removes entry clear','clears'),
 ('contract-clear','packages/simulation/src/household-week.ts','      household.training = null;','      // mutation removes expiry clear','clears'),
 ('renew-clear','packages/simulation/src/household-week.ts','if (roleContractEnded(household)) household.training = null;','// mutation removes renewal clear','masks'),
 ('legacy-routing','packages/simulation/src/character-life-command.ts',"!(type === 'SET_TRAINING' && hasWeeklyKeys(raw, ['type', 'expectedRevision', 'target']))","true",'retains'),
 ('departing-record','packages/simulation/src/npc-acquisition.ts','next.npcs.splice(index, 1);','// mutation retains departing trainee','departure'),
]
results=[]
for name,path,before,after,pattern in probes:
 p=root/path;raw=p.read_bytes();s=raw.decode('utf-8');assert before in s,(name,path)
 try:
  p.write_text(s.replace(before,after,1),encoding='utf-8',newline='\n')
  cmd=f'npm exec -- vitest run packages/simulation/src/__tests__/mansion-training.test.ts -t {pattern}'
  r=subprocess.run([sys.executable,str(out/'run-command.py'),'R4.2-mutation-'+name,cmd],cwd=root,stdout=subprocess.DEVNULL)
  assert r.returncode==1,(name,r.returncode)
  results.append(dict(name=name,path=path,before=before,mutation=after,detected=True,exitCode=1))
 finally:p.write_bytes(raw)
 assert p.read_bytes()==raw
 print(name+': detected; restored')
(out/'R4.2-mutation-results.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8',newline='\n')
