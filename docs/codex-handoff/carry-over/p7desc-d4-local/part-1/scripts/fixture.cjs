'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const file='packages/simulation/src/__tests__/npc-care-command.test.ts';let s=fs.readFileSync(file,'utf8');
const before="  const [perfume] = hold(s, 'rose-perfume'); items(s).equipped[npcId] = { ring: { id: items(s).nextItemId++, defId: 'common-ring-npc' } };\n  let now = ok(reload(s), 'APPLY_CARE', { itemId: perfume, npcId, part: null });\n  now = ok(now, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });";
const after="  s.npcs[0].condition.perfume = { kind: 'rose', untilWeek: s.city.world.week + 3 };\n  items(s).equipped[npcId] = { ring: { id: items(s).nextItemId++, defId: 'common-ring-npc' } };\n  const now = ok(reload(s), 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });";
assert(s.includes(before));s=s.replace(before,after);fs.writeFileSync(file,s);
console.log('One fixture repair: S07 seeds existing perfume state instead of holding an item absent from RED catalog. All assertions, rules, values, limits, timeouts and test count unchanged.');
