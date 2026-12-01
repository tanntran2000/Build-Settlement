from pathlib import Path
import json,subprocess,sys
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01');out=Path(r'C:/Users/Admin/.t3/local-drafts/mansion-r4/delivery')
probes=[('held-money','packages/ui/src/mansion-view.ts','canSpendMoney(player.purse, piece.priceMoneyMilli)','player.purse.moneyMilli >= piece.priceMoneyMilli','debit'),('renewal-mask','packages/ui/src/mansion-view.ts','skill: npcTrainingSkill(npc)','skill: npc.household.training','shared'),('furniture-regen','packages/ui/src/items-view.ts','charge.paid ? terms.paid : terms.plain','false ? terms.paid : terms.plain','boundary'),('training-post','packages/ui/src/items-view.ts','n.postTileId===tileId&&npcCityPostActive(n)','n.postTileId===tileId','removes')]
results=[]
for name,path,before,after,pattern in probes:
 p=root/path;raw=p.read_bytes();s=raw.decode('utf-8');assert s.count(before)==1,(name,s.count(before))
 try:
  p.write_text(s.replace(before,after),encoding='utf-8',newline='\n')
  command=f'npm exec -- vitest run packages/ui/src/__tests__/mansion-furniture-view.test.ts -t {pattern}'
  r=subprocess.run([sys.executable,str(out/'run-command.py'),'R4.3-mutation-'+name,command],stdout=subprocess.DEVNULL,cwd=root)
  assert r.returncode==1,(name,r.returncode)
  results.append(dict(name=name,path=path,before=before,mutation=after,detected=True,exitCode=r.returncode))
 finally:p.write_bytes(raw)
 assert p.read_bytes()==raw
 print(name+': detected; restored',flush=True)
(out/'R4.3-mutation-results.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8',newline='\n')
