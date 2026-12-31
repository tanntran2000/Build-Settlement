import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { seedFixtureMansionBeds } from '@haven/core/testing/npcs';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';
import { prepareCrimeWeek, resolveCrimeWeek } from '../crime-week.js';
import { runNtrStep } from '../npc-ntr-week.js';
import { takeNpc } from '../camp-move.js';
import { homeFixture, command, success, person, advanceCamp } from './camp-home-fixture.js';

const rolls = vi.hoisted(() => ({ salts: [] as string[], value: 0 }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  return { ...real, npcLifeRandom: (seed: number, salt: string) => {
    if (salt.startsWith('camp-call:') || salt.startsWith('camp-betray:')) { rolls.salts.push(salt); return () => rolls.value; }
    return real.npcLifeRandom(seed, salt);
  } };
});
beforeEach(() => { rolls.salts = []; rolls.value = 0; });
const privateState = (n: core.WorldNpc) => structuredClone({ lust: n.life.lust, arousal: n.life.arousal, sexExp: n.life.sexExp, body: n.body, condition: n.condition });
function called() { const f = homeFixture(); advanceCamp(f.s); expect(f.s.camp.call).toEqual({ npcId: f.id, week: 2 }); return f; }
function crime(s: core.CharacterLifeSessionState, pick: number) {
  s.city.society!.order.crime = 50;
  const ctx = core.buildItemWeekContext(s), ids = new Set(s.city.tiles.map(t => t.id));
  const draws = [0, pick, 0]; let index = 0;
  const prepared = prepareCrimeWeek(s.city, ids, () => draws[index++] ?? 0, ctx);
  return resolveCrimeWeek(s.city, ids, undefined, ctx, 0, prepared);
}
it('announces a call one week ahead and an unopposed meeting changes only the lane and hold', () => {
  const { s, id } = called(), n = person(s, id), before = privateState(n), player = structuredClone(s.player.prints);
  const lines = advanceCamp(s)!.lines;
  expect(n.raiders!.hold).toBe(85); expect(n.ntr.lanes.find(l => l.id === 'leader')).toMatchObject({ live: 6, core: 1 });
  expect(privateState(n)).toEqual(before); expect(s.player.prints).toEqual(player); expect(s.player.scene).toBeNull();
  expect(lines.join(' ')).toContain(n.character.name);
});
it('stop costs one point and prevents the meeting without healing or a lane gain', () => {
  const { s, id } = called(), next = success(s, 'ANSWER_CALL', { npcId: id, answer: 'stop' });
  expect(next.camp.call).toBeNull(); expect(core.actionPointsLeft(next)).toBe(4);
  expect(person(next, id).raiders!.hold).toBe(80); expect(person(next, id).ntr.lanes.find(l => l.id === 'leader')!.live).toBe(0);
});
it('repeated Follow uses the existing caught counter cap and stays loadable', () => {
  let { s, id } = called();
  for (let i = 0; i <= core.NPC_NTR.peek.caughtMax; i++) {
    s = success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' });
    const card = person(s, id).ntr.confrontations.find(c => c.laneId === 'leader')!;
    s = success(s, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'plead' });
    expect(core.isCharacterLifeSessionState(s)).toBe(true);
    if (i < core.NPC_NTR.peek.caughtMax) advanceCamp(s);
  }
  expect(person(s, id).ntr.caught).toBe(core.NPC_NTR.peek.caughtMax);
});
it('follow uses the existing leader confrontation, and allow refuses UNKNOWN_LANE atomically', () => {
  const { s, id } = called(), before = privateState(person(s, id));
  let next = success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' });
  expect(privateState(person(next, id))).toEqual(before); expect(next.player.scene).toBeNull(); expect(core.actionPointsLeft(next)).toBe(4);
  const card = person(next, id).ntr.confrontations.at(-1)!; expect(card.laneId).toBe('leader');
  const original = JSON.stringify(next);
  expect(command(next, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'allow' })).toMatchObject({ success: false, error: { code: 'UNKNOWN_LANE' } });
  expect(JSON.stringify(next)).toBe(original);
  next = success(next, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'plead' });
  expect(person(next, id).ntr.confrontations).toHaveLength(0);
});
it.each(['Mansion', 'patient', 'inside', 'no leader', 'first week', 'low hold', 'existing plan'])('no call or call draw for %s', mode => {
  const { s, id } = homeFixture(), n = person(s, id); s.city.world.week = 2; s.player.actions = core.createPlayerActionLog(2);
  if (mode === 'Mansion') { n.household.home = 'estate-1'; n.household.room = seedFixtureMansionBeds(s.city)[0]; }
  if (mode === 'patient') n.raiders!.patient = 'service-2';
  if (mode === 'inside') n.raiders!.inside = true;
  if (mode === 'no leader') s.camp.leader = null;
  if (mode === 'first week') n.raiders!.homeWeek = 2;
  if (mode === 'low hold') n.raiders!.hold = 19;
  if (mode === 'existing plan') n.ntr.planned = { week: 2, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'hand', absent: false };
  const fn = Reflect.get(core, 'planCampCall'); expect(fn).toBeTypeOf('function');
  if (fn) expect(fn(s, 2, 42)).toBeNull();
  expect(rolls.salts).toEqual([]);
});
it('keeping her inside cancels the call, costs one point and adds three Stress', () => {
  const { s, id } = called(), stress = person(s, id).life.stress;
  const next = success(s, 'KEEP_INSIDE', { npcId: id });
  expect(next.camp.call).toBeNull(); expect(person(next, id).raiders!.inside).toBe(true);
  expect(person(next, id).life.stress).toBe(Math.min(100, stress + 3)); expect(core.actionPointsLeft(next)).toBe(4);
  expect(command(next, 'KEEP_INSIDE', { npcId: id })).toMatchObject({ success: false, error: { code: 'ALREADY_DONE' } });
  advanceCamp(next); expect(person(next, id).raiders!.inside).toBe(false);
});
it('inside and call answers refuse an open refusal, no points or a stale log without mutation', () => {
  const { s, id } = called();
  for (const [type, fields] of [['KEEP_INSIDE', {}], ['ANSWER_CALL', { answer: 'stop' }]] as const) {
    const stale = structuredClone(s); stale.player.actions.week = 1;
    expect(command(stale, type, { npcId: id, ...fields })).toMatchObject({ success: false, error: { code: 'STALE_COMMAND' } });
    const full = structuredClone(s); full.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: id, action: 'talk', outcome: 'done' }));
    const text = JSON.stringify(full); expect(command(full, type, { npcId: id, ...fields })).toMatchObject({ success: false, error: { code: 'NO_ACTION_POINTS' } }); expect(JSON.stringify(full)).toBe(text);
    const refused = structuredClone(s); refused.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; refused.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null };
    expect(command(refused, type, { npcId: id, ...fields })).toMatchObject({ success: false, error: { code: 'REFUSAL_OPEN' } });
  }
});
it('serious raid betrayal kills four instead of two and saves no trained lives', () => {
  for (const trained of [0, 4]) {
    const { s, id } = called(); if (trained) s.city.society!.garrison['service-1'] = { soldiers: trained, recruits: Array(core.NPC_POSTS.training.weeks).fill(0) };
    const report = crime(s, 0.9); expect(report.event).toMatchObject({ kind: 'raid', severity: 'serious', soldiersKilled: 4 });
    expect(report.event?.soldiersSaved ?? 0).toBe(0); expect(report).toHaveProperty('betrayer', id);
  }
});
it('robbery betrayal takes 150 percent of the normal loss', () => {
  const { s } = called(), stock = s.city.world.settlements[s.city.world.activeSettlementId!].inventory, gold = stock.gold;
  const report = crime(s, 0); expect(report.event).toMatchObject({ kind: 'robbery', target: 'gold', lossMilli: 1500000 }); expect(stock.gold).toBe(gold - 1500000);
});
it('danger doubles raid weight and no first-home week betrayal draw is consumed', () => {
  const a = called(); expect(crime(a.s, 0.7).event!.kind).toBe('raid');
  rolls.salts = []; const b = homeFixture(); expect(crime(b.s, 0.9).event!.soldiersKilled).toBe(2);
  expect(rolls.salts.filter(s => s.startsWith('camp-betray:'))).toEqual([]);
});
it('a call-produced save loads, and invalid combined call fields refuse', () => {
  const { s, id } = called(), saved = serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
  if (saved.success) expect(deserializeCharacterLifeSave(saved.text).success).toBe(true);
  for (const edit of [(a: typeof s) => { a.camp.leader = null; }, (a: typeof s) => { person(a, id).raiders!.hold = 19; },
    (a: typeof s) => { person(a, id).raiders!.homeWeek = 2; }]) {
    const bad = structuredClone(s); edit(bad); expect(serializeCharacterLifeSave(bad).success).toBe(false);
  }
});
it('ordinary NTR never schedules an encounter for the leader, even with his highest lane', () => {
  const { s, id } = homeFixture(); person(s, id).ntr.lanes.find(l => l.id === 'leader')!.live = 100;
  for (let seed = 1; seed <= 40; seed++) { const next = structuredClone(s); runNtrStep(next, { week: 2, seed }); expect(person(next, id).ntr.planned?.laneId).not.toBe('leader'); }
});
it('treatment below the call gate cancels an existing call and remains loadable', () => {
  const { s, id } = called(); person(s, id).raiders!.hold = 20; person(s, id).raiders!.haunted = false;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const next = success(s, 'NPC_ACTION', { npcId: id, action: 'talk' });
  expect(person(next, id).raiders!.hold).toBe(19); expect(next.camp.call).toBeNull(); expect(serializeCharacterLifeSave(next).success).toBe(true);
});
it.each(['RELEASE_NPC', 'MOVE_NPC_HOME'])('%s closes a pending call without leaving an invalid save', type => {
  const { s, id } = called(), roomId = seedFixtureMansionBeds(s.city)[0];
  const next = success(s, type, { npcId: id, ...(type === 'MOVE_NPC_HOME' ? { homeTileId: 'estate-1', roomId } : {}) });
  expect(next.camp.call).toBeNull(); expect(serializeCharacterLifeSave(next).success).toBe(true);
});
it('return at low hold still names the danger in her first home letter', () => {
  let { s, id } = homeFixture(10); takeNpc(s, id);
  s = success(s, 'CAMP_ANSWER', { answer: { kind: 'ransom' } });
  const r = command(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(r.success).toBe(true);
  if (!r.success) throw Error(r.error.code);
  expect(r.report!.camp!.lines.some(line => line.includes(person(r.next, id).character.name) && line.includes('hold'))).toBe(true);
  expect(person(r.next, id).raiders!.homeWeek).toBe(2); expect(r.next.camp.call).toBeNull();
});
it('a leader confrontation never permits allow, including an open notice or Let her go', () => {
  const { s, id } = called(); const followed = success(s, 'ANSWER_CALL', { npcId: id, answer: 'follow' });
  const card = person(followed, id).ntr.confrontations.at(-1)!;
  for (const mode of ['request', 'letGo']) {
    let next = structuredClone(followed);
    if (mode === 'request') person(next, id).household.notice = 'request';
    else {
      const before = structuredClone(s); person(before, id).ntr.lanes.find(l => l.id === 'leader')!.live = 100;
      next = success(before, 'NTR_LET_GO', { npcId: id });
      expect(core.isCharacterLifeSessionState(next)).toBe(true);
      next = success(next, 'ANSWER_CALL', { npcId: id, answer: 'follow' });
    }
    expect(command(next, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'allow' })).toMatchObject({ success: false, error: { code: 'UNKNOWN_LANE' } });
    expect(command(next, 'NTR_CONFRONT', { npcId: id, confrontationId: card.id, answer: 'plead' }).success).toBe(true);
  }
});
it('a recovered NPC leading the attack is away from calls and betrayal that week', () => {
  const { s, id } = called(); takeNpc(s, s.npcs.find(n => n.character.id !== id)!.character.id);
  const next = success(s, 'CAMP_ANSWER', { answer: { kind: 'attack', guards: 4, soldiers: 0, npcId: id, sell: [] } });
  expect(next.camp.call).toBeNull();
  expect(core.buildItemWeekContext(next).campDangerous ?? []).toEqual([]);
});
