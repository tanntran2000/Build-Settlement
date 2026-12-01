from pathlib import Path
import subprocess,sys,json,hashlib
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
out=Path(__file__).resolve().parent
test='packages/simulation/src/__tests__/mansion-furniture.test.ts'
probes=[
 ('codec-bed','packages/core/src/mansion/invariants.ts','furniture.length - furnishings.length <= type.maxSingleBeds','true','codec control'),
 ('codec-slot','packages/core/src/mansion/invariants.ts','furnishings.length <= type.furnitureSlots[raw.level - 1]','true','codec control'),
 ('codec-duplicate','packages/core/src/mansion/invariants.ts','furnishings.length === new Set(furnishings).size','true','codec control'),
 ('diagnostic','packages/core/src/mansion/catalog.ts',"+ ': ' + rule);","+ ': ' + rule + '.');",'rejects the complete'),
 ('upgrade-preserves','packages/simulation/src/mansion-command.ts','if (room) room.level = nextLevel;','if (room) { room.level = nextLevel; room.furniture = []; }','enforces unique'),
]
results=[]
for name,path,before,after,pattern in probes:
 p=root/path;raw=p.read_bytes();text=raw.decode('utf-8');assert before in text
 try:
  p.write_text(text.replace(before,after,1),encoding='utf-8',newline='\n')
  command=f'npm exec -- vitest run {test} -t {pattern.split()[0]}'
  r=subprocess.run([sys.executable,str(out/'run-command.py'),'R4.1-mutation-'+name,command],cwd=root)
  assert r.returncode==1,(name,r.returncode)
  results.append(dict(name=name,path=path,before=before,mutation=after,exit=r.returncode,detected=True))
 finally:
  p.write_bytes(raw)
 assert hashlib.sha256(p.read_bytes()).digest()==hashlib.sha256(raw).digest()
(out/'R4.1-mutation-results.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8',newline='\n')
print('All five controls/diagnostics detect mutation; every source byte restored.')
