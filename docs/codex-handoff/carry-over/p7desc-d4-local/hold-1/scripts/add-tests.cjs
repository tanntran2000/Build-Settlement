'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const file='packages/simulation/src/__tests__/npc-care-command.test.ts';
let s=fs.readFileSync(file,'utf8');
function replace(a,b){assert(s.includes(a),a);s=s.replace(a,b);}
replace("  const s = clinic(2); part(s, 'hand', 80); part(s, 'ass', 75, true); const [ointment, strong, perfume, potion] = hold(s, 'ointment-1', 'ointment-3', 'fresh-perfume', 'heal-potion-1');", "  const s = clinic(2); part(s, 'hand', 80); part(s, 'hand', 80, false, 0, 1); part(s, 'ass', 75, true); const [ointment, strong, perfume, potion, weakII] = hold(s, 'ointment-1', 'ointment-3', 'fresh-perfume', 'heal-potion-1', 'ointment-2');");
replace("refused(now, 'APPLY_CARE', { ...apply, part: 'ass' }, 'NO_NEED');", "refused(now, 'APPLY_CARE', { ...apply, part: 'ass' }, 'NO_NEED');\n  refused(now, 'APPLY_CARE', { ...apply, itemId: weakII, part: 'ass' }, 'NO_NEED');");
replace("ok(pending, 'BUY_CARE', { tileId: 'service-1', defId: 'ointment-1' });", "ok(pending, 'BUY_CARE', { tileId: 'service-1', defId: 'ointment-1' });\n  ok(pending, 'SURGERY', { tileId: 'service-1', npcId: id(pending, 1), part: 'hand' });");
replace("  expect(ok(held, 'APPLY_CARE', { itemId: weak, npcId, part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 80, worn: 3 });", "  expect(ok(held, 'APPLY_CARE', { itemId: weak, npcId, part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 80, worn: 3 });\n  const edge = clinic(); part(edge, 'ass', 95, false, 3); const [edgeItem] = hold(edge, 'ointment-2');\n  expect(ok(reload(edge), 'APPLY_CARE', { itemId: edgeItem, npcId: id(edge), part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 75, worn: 3 });");
const added=String.raw`
it.each(['harassment', 'encounter'] as const)('D4_S06 surgery keeps and resolves an already planned %s that week (Correction 4.7)', kind => {
  const s = clinic(), npc = s.npcs[0], npcId = id(s), week = s.city.world.week;
  Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  npc.body = {}; npc.ntr = core.emptyNtr(); npc.ntr.boundaries.strangers = { harassment: true, encounter: true };
  npc.ntr.planned = { week, kind, laneId: 'strangers', venue: kind === 'harassment' ? 'post' : 'slum', part: 'mouth', absent: kind === 'encounter' };
  part(s, 'hand', 100, true); tile(s, 'field-1').building = { typeId: 'farm', level: 1, workers: 1, enabled: true };
  npc.postTileId = 'field-1'; npc.life.working = true;
  const now = reload(s), planned = structuredClone(now.npcs[0].ntr.planned);
  const patient = ok(now, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  expect(patient.npcs[0].ntr.planned).toStrictEqual(planned);
  expect(core.buildItemWeekContext(patient).postSkills['field-1']).toBeUndefined();
  const rolled: string[] = [];
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => { rolled.push(salt); return salt.startsWith('ntr-plan:') || salt.startsWith('ntr-extra:') ? () => 0.999999 : original.random!(seed, salt); });
  const after = endWeek(patient).next.npcs[0], act = kind === 'harassment' ? core.NPC_NTR.body.harassmentParts.mouth : core.NPC_NTR.body.intimacyAct.mouth;
  expect(after.body.mouth?.acts[act]?.strangers).toBe(1);
  expect(after.body.mouth?.how).toStrictEqual({ together: 0, cheating: 0, shared: 1 });
  expect(after.ntr.planned).toBeNull();
  expect(rolled).not.toContain('harass:' + week + ':' + npcId);
});
it('D4_S07 releasing a perfumed patient returns equipment and frees the next week Hospital place (Review Focus 2)', () => {
  const s = clinic(2, ['service-1'], false), npcId = id(s), other = id(s, 1);
  for (const index of [0, 1]) part(s, 'hand', 80, false, 0, index);
  const [perfume] = hold(s, 'rose-perfume'); items(s).equipped[npcId] = { ring: { id: items(s).nextItemId++, defId: 'common-ring-npc' } };
  let now = ok(reload(s), 'APPLY_CARE', { itemId: perfume, npcId, part: null });
  now = ok(now, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  const gold = stock(now).gold, released = ok(now, 'RELEASE_NPC', { npcId });
  expect(stock(released).gold).toBe(gold);
  expect(released.npcs.map(npc => npc.character.id)).toStrictEqual([other]);
  expect(released.profiles.some(profile => profile.id === npcId)).toBe(false);
  expect(items(released).equipped).toStrictEqual({});
  expect(items(released).storage.map(row => row.item.defId)).toStrictEqual(['common-ring-npc']);
  expect(released.npcs.every(npc => npc.condition.perfume === null && npc.condition.surgeryWeek === null)).toBe(true);
  ok(endWeek(released).next, 'SURGERY', { tileId: 'service-1', npcId: other, part: 'hand' });
});
`;
s=s.trimEnd()+'\n'+added.trim()+'\n';
fs.writeFileSync(file,s);
console.log('Added 3 cases (D4_S06 x2, D4_S07) and extended D4_A03/A05. No product, limit, rule or existing expectation changes.');
