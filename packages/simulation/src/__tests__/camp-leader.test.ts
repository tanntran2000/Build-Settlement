import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';
import { takeNpc } from '../camp-move.js';
import { orderFacts } from '../order-week.js';
import { homeFixture, command, success, person, advanceCamp } from './camp-home-fixture.js';

const rolls = vi.hoisted(() => ({ salts: [] as string[] }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  return { ...real, npcLifeRandom: (seed: number, salt: string) => {
    if (salt.startsWith('camp-')) rolls.salts.push(salt);
    return salt.startsWith('camp-attack:') ? () => 0 : real.npcLifeRandom(seed, salt);
  } };
});
beforeEach(() => { rolls.salts = []; });
function capture(futureCall = false) {
  let { s, id } = homeFixture();
  takeNpc(s, s.npcs.find(n => n.character.id !== id)!.character.id);
  if (futureCall) s.camp.call = { npcId: id, week: 2 };
  s = success(s, 'CAMP_ANSWER', { answer: { kind: 'attack', guards: 4, soldiers: 0, npcId: null, sell: [] } });
  s = success(s, 'END_WEEK', { expectedWeek: 1 });
  s = success(s, 'NEXT_WEEK');
  if (s.player.purse.robbery) s = success(s, 'ANSWER_ROBBERY', { option: 'let-go' });
  expect(s.camp.caught).not.toBeNull(); expect(core.isCharacterLifeSessionState(s)).toBe(true);
  return { s, id };
}
it.each([[20, 0, 4, 5], [20, 3, 8, 36], [0, 3, 24, 60]])('leader capture chance crime%i scout%i force%i is%i', (crime, scouting, guards, chance) => {
  const { s } = homeFixture(); s.city.society!.order.crime = crime; s.camp.scouting = scouting as core.Camp['scouting'];
  expect(core.rescueFacts(s, { kind: 'attack', guards, soldiers: 0, npcId: null, sell: [] }).leaderChance).toBe(chance);
});
it.each([['execute', 16], ['jail', 12], ['ransom', 8]] as const)('%s answers the card for %i quiet weeks and round trips', (choice, weeks) => {
  const { s, id } = capture(), name = s.camp.leader!.name, money = s.player.purse.moneyMilli;
  const next = success(s, 'ANSWER_LEADER', { choice });
  expect(next.camp.caught).toBeNull(); expect(next.camp.quietUntil).toBe(s.city.world.week + weeks); expect(next.camp.leader!.name).toBe(name);
  expect(next.camp.executed).toBe(choice === 'execute'); expect(next.camp.jailed).toEqual(choice === 'jail' ? { name } : null);
  expect(next.player.purse.moneyMilli).toBe(money + (choice === 'ransom' ? 50000 : 0));
  if (choice === 'execute') {
    expect(person(next, id).ntr.lanes.some(l => l.id === 'leader')).toBe(false);
    const ids = new Set(next.city.tiles.map(t => t.id));
    expect(orderFacts(next.city, ids, undefined, core.buildItemWeekContext(next)).lawSecurity - orderFacts(next.city, ids).lawSecurity).toBe(5);
  }
  const saved = serializeCharacterLifeSave(next); expect(saved.success).toBe(true);
  if (saved.success) expect(deserializeCharacterLifeSave(saved.text).success).toBe(true);
});
it('capture closes a future call immediately, before it can resolve or replan', () => {
  const { s } = capture(true); expect(s.camp.call).toBeNull(); expect(s.camp.plan).toBeNull(); expect(s.camp.event).toBeNull();
});
it('an unanswered leader card stays in the cells through End Week and consumes no call draw', () => {
  const { s } = capture(), before = structuredClone(s.camp); rolls.salts = [];
  advanceCamp(s); expect(s.camp).toEqual(before);
  expect(rolls.salts.some(s => s.startsWith('camp-call:'))).toBe(false);
});
it.each(['own', 'hospital', 'both'] as const)('jail costs two and adds three once to %s treatment', mode => {
  let { s, id } = capture(); s = success(s, 'ANSWER_LEADER', { choice: 'jail' });
  if (mode !== 'own') {
    s.city.tiles.find(t => t.id === 'service-2')!.building = { typeId: 'hospital', level: 1, workers: core.buildingWorkerCap('hospital', 1), enabled: true };
    s = success(s, 'ADMIT_NPC', { npcId: id, tileId: 'service-2' });
  }
  if (mode !== 'hospital') s = success(s, 'NPC_ACTION', { npcId: id, action: 'talk' });
  const money = s.player.purse.moneyMilli; advanceCamp(s);
  expect(s.player.purse.moneyMilli).toBe(money - (mode === 'own' ? 2000 : 14000));
  expect(person(s, id).raiders!.hold).toBe(mode === 'own' ? 76 : mode === 'hospital' ? 69 : 68);
  expect(person(s, id).raiders!.healed).toBe(0); expect(s.camp.call).toBeNull();
});
it('unpaid jail takes no partial Money and grants no extra treatment', () => {
  let { s, id } = capture(); s = success(s, 'ANSWER_LEADER', { choice: 'jail' });
  s = success(s, 'NPC_ACTION', { npcId: id, action: 'talk' }); s.player.purse.moneyMilli = 1999;
  const report = advanceCamp(s); expect(s.player.purse.moneyMilli).toBe(1999); expect(person(s, id).raiders!.hold).toBe(79);
  expect(report!.lines.join(' ')).toContain('Money');
});
it.each([['execute', 16], ['jail', 12], ['ransom', 8]] as const)('%s expiry after%i weeks keeps hold and replaces the man only when required', (choice, weeks) => {
  let { s, id } = capture(); const name = s.camp.leader!.name;
  s = success(s, 'ANSWER_LEADER', { choice });
  for (let i = 0; i < weeks - 1; i++) { advanceCamp(s); expect(s.camp.quietUntil).not.toBeNull(); expect(s.camp.call).toBeNull(); }
  advanceCamp(s); expect(s.camp.quietUntil).toBeNull(); expect(s.camp.jailed).toBeNull(); expect(s.camp.executed).toBe(false);
  expect(person(s, id).raiders!.hold).toBe(80);
  if (choice === 'ransom') expect(s.camp.leader!.name).toBe(name); else expect(s.camp.leader!.name).not.toBe(name);
  expect(serializeCharacterLifeSave(s).success).toBe(true);
});
it('load rejects a caught or jailed leader together with incompatible fields', () => {
  const { s, id } = capture();
  for (const corrupt of [(a: typeof s) => { a.camp.call = { npcId: id, week: 2 }; },
    (a: typeof s) => { a.camp.plan = { npcId: id, week: 2, guarded: false }; },
    (a: typeof s) => { a.camp.jailed = { name: a.camp.leader!.name }; },
    (a: typeof s) => { a.camp.leader = null; }]) {
    const bad = structuredClone(s); corrupt(bad); expect(serializeCharacterLifeSave(bad).success).toBe(false);
  }
});
