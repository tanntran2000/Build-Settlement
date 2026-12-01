from pathlib import Path
import json,hashlib,subprocess
root=Path(r'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01')
out=Path(__file__).resolve().parent
proposals=[
 dict(path='packages/simulation/src/__tests__/mansion-command.test.ts',line=79,
  before="  inMansion.npcs[0].household.role = 'maid';",
  after="  inMansion.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;\n  addRoom(inMansion, 'training-yard');\n  inMansion.npcs[0].household.role = 'maid';"),
 dict(path='packages/simulation/src/__tests__/mansion-roles.test.ts',line=84,
  before="  const npc = s.npcs[0];\n  Object.assign(npc.household, { role: 'accountant', training: 'management' });",
  after="  s.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = 2;\n  const mansion = s.city.society!.mansion;\n  mansion.rooms.push({ id: 'room-' + mansion.nextRoomSeq++, typeId: 'training-yard', level: 1, furniture: [] });\n  const npc = s.npcs[0];\n  Object.assign(npc.household, { role: 'accountant', training: 'management' });")
]
for p in proposals:
 raw=(root/p['path']).read_bytes();s=raw.decode('utf-8');assert s.count(p['before'])==1
 proposed=s.replace(p['before'],p['after'],1)
 stem=Path(p['path']).stem
 (out/('R4.2-before-'+stem+'.txt')).write_bytes(raw)
 (out/('R4.2-proposed-'+stem+'.txt')).write_text(proposed,encoding='utf-8',newline='\n')
 p.update(applied=False,beforeSha256=hashlib.sha256(raw).hexdigest(),afterSha256=hashlib.sha256(proposed.encode()).hexdigest(),
  reason='Provide a valid level2 Mansion and level1 Training Yard before assigning training; all original assertions unchanged.')
(out/'R4.2-extra-byte-proposals.json').write_text(json.dumps(proposals,indent=2)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(proposals,indent=2))
