import fs from 'node:fs';
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8').replaceAll('\r\n','\n')));}
edit('packages/core/src/__tests__/helpers/npcs.ts',s=>s.replace(/export function withoutV23<T extends[^\n]+/,`export function withoutV23<T>(state: T): T {
  if (state && typeof state==='object') {
    const city=Reflect.get(state,'city') ?? state, society=Reflect.get(city,'society');
    if (society) Reflect.deleteProperty(society,'garrison');
    for (const npc of Reflect.get(state,'npcs') ?? []) Reflect.deleteProperty(npc,'postLead');
  }
  return state;
}`));
edit('packages/persistence/src/__tests__/upgrade-v22.test.ts',s=>s.replace('NPC_TEST_KEYS, withNpcs','NPC_TEST_KEYS, withNpcs, withoutV23').replace("expect(next,file).not.toBeNull();expect(next.city.society.rulesetId)","expect(next,file).not.toBeNull();if(!next)throw Error(file);expect(next.city.society!.rulesetId)").replace('next.city.society.garrison','next.city.society!.garrison').replace("const projected=structuredClone(next);delete projected.city.society.garrison;projected.city.society.rulesetId='tile-society-22';","const projected=withoutV23(structuredClone(next));Reflect.set(projected.city.society!,'rulesetId','tile-society-22');").replace('expect(next).not.toBeNull();expect(next.npcs','expect(next).not.toBeNull();if(!next)throw Error(\'Upgrade failed\');expect(next.npcs').replace('Object.keys(next.city.society)','Object.keys(next.city.society!)'));
edit('packages/simulation/src/__tests__/post-leads.test.ts',s=>s.replace("  const s = posted(), id = s.npcs[0].character.id; seedFixtureMansionBeds(s.city);","  let s = posted(); const id = s.npcs[0].character.id; seedFixtureMansionBeds(s.city);\n  if (type === 'MOVE_TO_ROOM') s = ok(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-1',roomId:'room-3'}).next;").replace('growing.city.world.settlements[growing.city.world.activeSettlementId!].inventory.gold = 1_000_000;','Object.assign(growing.city.world.settlements[growing.city.world.activeSettlementId!].inventory,{gold:1_000_000,wood:1_000_000,iron:1_000_000});'));
console.log('Corrected new test starting states and typed historical projections; assertions retained.');
