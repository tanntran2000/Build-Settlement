import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { CHARACTER_LIFE_SAVE_FORMAT, deserializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runNtrStep } from '../npc-ntr-week.js';
import { mainFixture } from './fixtures/p7e-e2-path-diff.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
function fixture(count = 1): S {
  const s = mainFixture('hall-39', count);
  for (const npc of s.npcs) {
    Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80, trust: 80 });
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    npc.interaction = core.createNpcInteraction(); npc.ntr = core.emptyNtr(); npc.body = {};
    npc.life.history = { counters: {}, recent: [] }; npc.life.hobbies = ['reading', 'cooking'];
  }
  expect(core.isLiveCharacterLifeSessionState(s), 'C14 valid Planning fixture').toBe(true);
  return s;
}
function due(s: S, index = 0, kind: core.NtrEventKind = 'harassment', part: core.SexPart = 'mouth') {
  s.npcs[index].ntr.planned = { week: s.city.world.week, kind, laneId: 'strangers', venue: kind === 'harassment' ? 'post' : 'slum', part, absent: kind === 'encounter' };
}
function rolls(plan = [0.999999], skip = [0.999999]) {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const values = salt.startsWith('ntr-plan:') ? plan : salt.startsWith('ntr-skip:') ? skip : salt.startsWith('ntr-extra:') ? [0, 0.999999] : undefined;
    if (!values) return original.random!(seed, salt);
    let index = 0; return () => values[index++] ?? 0.999999;
  });
}
function closing(source: S) {
  const s = structuredClone(source); s.npcs = s.npcs.map(npc => structuredClone(npc));
  s.city.world.week++; s.city.phase = 'report';
  return s;
}
function skip(s: S, week = s.city.world.week): boolean {
  const fn = Reflect.get(core, 'ntrPostAbsent');
  expect(typeof fn, 'C14_F3 target: shared pure ntrPostAbsent predicate').toBe('function');
  return (fn as (session: S, npc: S['npcs'][number], week: number, seed: number) => boolean)(s, s.npcs[0], week, 42);
}
function saved(s: S): string {
  return JSON.stringify({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: core.SOCIETY_RULESET, state: s });
}
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it('C14_F1 decline closes the route gate before final validation and preserves the input', () => {
  const s = fixture(), npc = s.npcs[0];
  Object.assign(npc.character.relationshipToPlayer, { affection: 40, attraction: 40 });
  npc.household.notice = 'request'; due(s); npc.ntr.choice = 'peek';
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  const before = structuredClone(s), result = executeCharacterLifeCommand(s,
    { type: 'ANSWER_NOTICE', npcId: npc.character.id, choice: 'decline', expectedRevision: s.city.revision });
  expect(result.success, 'C14_F1 target: decline succeeds when the route gate closes').toBe(true);
  if (!result.success) throw Error(result.error.message);
  const expected = structuredClone(before), next = expected.npcs[0];
  next.character.relationshipToPlayer.affection = 37; next.interaction.lastRefusedWeek = s.city.world.week;
  next.character.emotions.sadness = Math.min(100, next.character.emotions.sadness + 10);
  next.household.notice = null; next.ntr.planned = null; next.ntr.choice = null; expected.city.revision++;
  expect(result.next).toStrictEqual(expected); expect(s).toStrictEqual(before);
});
it('C15_F1 successful force closes the Hall servant route before validation without changing the input', () => {
  const s = fixture(), npc = s.npcs[0], week = s.city.world.week;
  Object.assign(npc.character.relationshipToPlayer, { affection: 40, attraction: 40, trust: 80, fear: 10, resentment: 20 });
  Object.assign(npc.life, { mind: 20, lust: 10, arousal: 30, stress: 0 });
  npc.life.sexExp.hand = { level: 'novice', exp: 0 }; npc.character.emotions.shame = 0;
  npc.character.needs.intimacy = 12; npc.household.obedience = 100; s.player.needs.arousal = 50;
  s.player.actions = { week, entries: [{ seq: 0, action: 'intimacy', npcId: npc.character.id, outcome: 'refused' }],
    pending: { seq: 0, npcId: npc.character.id, action: 'intimacy', part: 'hand' } };
  due(s); npc.ntr.choice = 'peek';
  expect(npc.household.status).toBe('servant'); expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  expect(core.forceChance(npc).percent).toBe(80);
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) =>
    salt === `act:${week}:0:force` || salt === `act:${week}:0:sexExp` ? () => 0 : original.random!(seed, salt));
  expect(core.actionRoll(s.city.world.worldMetadata.worldSeed, week, 0, 'force')).toBe(0);
  const before = structuredClone(s), bytes = JSON.stringify(s), result = executeCharacterLifeCommand(s,
    { type: 'ANSWER_REFUSAL', choice: 'force', expectedRevision: s.city.revision });
  expect(s).toStrictEqual(before); expect(JSON.stringify(s)).toBe(bytes);
  expect(result.success, 'C15_F1 target: successful force settles after the route closes').toBe(true);
  if (!result.success) throw Error(result.error.message);
  const expected = structuredClone(before), next = expected.npcs[0];
  Object.assign(next.character.relationshipToPlayer, { affection: 35, trust: 75, fear: 15, resentment: 28 });
  Object.assign(next.life, { mind: 25, lust: 12, arousal: 0 }); next.life.sexExp.hand = { level: 'novice', exp: 5 };
  next.character.needs.intimacy = 100; next.interaction.lastActionWeek.intimacy = week; next.interaction.forcedThisTerm = 1;
  next.life.history = { counters: { 'withPlayer.hand': 1, forcedByPlayer: 1, 'player.intimacy': 1 },
    recent: [{ week, kind: 'You shared a private moment.' }] };
  next.body.hand = { acts: { handjob: { player: 1 } }, how: { together: 1, cheating: 0, shared: 0 } };
  next.condition.parts.hand.load += 2;
  const draw = original.random!(s.city.world.worldMetadata.worldSeed, `mark-forced:${week}:0`);
  const { regions, kinds, weeks: [min, max] } = core.NPC_CONDITION.marks;
  next.condition.marks = [...next.condition.marks, {
    region: regions[Math.floor(draw() * regions.length)], kind: kinds[Math.floor(draw() * kinds.length)],
    untilWeek: week + min + Math.floor(draw() * (max - min + 1)) - 1,
  }].slice(-core.NPC_CONDITION.marks.max);
  next.ntr.planned = null; next.ntr.choice = null; expected.player.needs.arousal = 25;
  expected.player.actions.entries[0].outcome = 'forced'; expected.player.actions.pending = null; expected.city.revision++;
  expect(result.next).toStrictEqual(expected); expect(result.next.npcs[0].ntr === npc.ntr).toBe(false);
});
it.each([false, true])('C14_F2 all outcomes precede planning with reversed storage %s', reversed => {
  const s = fixture(2), [early, late] = s.npcs;
  late.life.mind = 100; due(s, 1, 'encounter', 'hand');
  if (reversed) { s.npcs.reverse(); s.profiles.reverse(); }
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  rolls();
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const values = salt === `ntr-plan:${s.city.world.week + 1}:${early.character.id}` ? [0.1005, 0, 0, 0, 0]
      : salt.startsWith('ntr-extra:') ? [0, 0.999999] : [0.999999];
    if (!salt.startsWith('ntr-')) return original.random!(seed, salt);
    let index = 0; return () => values[index++] ?? 0.999999;
  });
  const before = structuredClone(s), next = closing(s), lines = runNtrStep(next, { week: next.city.world.week, seed: 42 });
  expect(next.city.society!.corruption).toBe(1);
  expect(next.npcs.find(npc => npc.character.id === early.character.id)!.ntr.planned, 'C14_F2 target: final Corruption raises 10 percent to 10.1 percent').toStrictEqual(
    { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false });
  expect(lines).toStrictEqual([
    { npcId: late.character.id, line: 'event', text: late.character.name + ' spent the night with a stranger at the Slum.' },
    { npcId: late.character.id, line: 'confrontation', text: late.character.name + ' has an unanswered confrontation.' },
    { npcId: early.character.id, line: 'warning', text: `Someone keeps lingering near ${early.character.name} at the Retainers' Hall.` },
  ]);
  expect(s).toStrictEqual(before);
});
it.each([[false, 0.249999, true], [false, 0.25, false], [true, 0.349999, true], [true, 0.35, false]] as const)(
  'C14_F3 letGo %s skip draw %s yields %s at the exact catalog boundary', (letGo, draw, absent) => {
    const s = fixture(), npc = s.npcs[0]; npc.ntr.letGo = letGo;
    if (!letGo) npc.ntr.lanes[0] = { id: 'strangers', live: 75, core: 75 };
    const before = structuredClone(s); rolls(undefined, [draw]); vi.mocked(core.npcLifeRandom).mockClear();
    expect(skip(s)).toBe(absent);
    expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([[42, `ntr-skip:${s.city.world.week}:${npc.character.id}`]]);
    expect(s).toStrictEqual(before);
  });
it.each([false, true])('C14_F3 harassment mirrors the scheduled skip for letGo %s', letGo => {
  const s = fixture(), npc = s.npcs[0]; npc.ntr.letGo = letGo;
  if (!letGo) npc.ntr.lanes[0] = { id: 'strangers', live: 75, core: 75 };
  rolls([0, 0.999999, 0, 0, 0], [0]); const next = closing(s);
  runNtrStep(next, { week: next.city.world.week, seed: 42 });
  expect(next.npcs[0].ntr.planned, 'C14_F3 target: a real harassment plan mirrors skip-only absence').toStrictEqual(
    { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: true });
});
it('C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll', () => {
  const s = fixture(); s.npcs[0].ntr.letGo = true; rolls([0.999999], [0]);
  const next = closing(s); expect(runNtrStep(next, { week: next.city.world.week, seed: 42 })).toBe(undefined);
  expect(next.npcs[0].ntr.planned).toBe(null); const before = structuredClone(next);
  expect(skip(next)).toBe(true); expect(next).toStrictEqual(before);
});
it('C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream', () => {
  const s = fixture(); rolls(undefined, [0]); vi.mocked(core.npcLifeRandom).mockClear();
  expect(skip(s)).toBe(false); s.npcs[0].ntr.letGo = true;
  Object.assign(s.npcs[0].character.relationshipToPlayer, { affection: 39, attraction: 39 });
  expect(skip(s)).toBe(false); expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([]);
});
it('C14_F4 invariant rejects a known body part incompatible with the planned event kind', () => {
  const s = fixture(); due(s, 0, 'harassment', 'hand');
  expect(core.isNpcNtr(s.npcs[0].ntr, s.city.world.week), 'C14_F4 target: harassment does not allow hand').toBe(false);
});
it('C14_F4 load recovers an otherwise valid accepted v18 plan then END_WEEK advances without a body act', () => {
  const s = fixture(); due(s, 0, 'harassment', 'hand'); s.npcs[0].ntr.choice = 'peek';
  s.npcs[0].life.history.counters = { 'withPlayer.hand': 2, 'sex.mouth.outsider': 3 };
  s.npcs[0].body = core.bodyFromCounters(s.npcs[0].life.history.counters);
  const before = structuredClone(s), text = saved(s), decoded = deserializeCharacterLifeSave(text);
  expect(decoded.success, 'C14_F4 accepted legacy v18 payload remains loadable').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  const expected = structuredClone(s); expected.npcs[0].ntr.planned = null; expected.npcs[0].ntr.choice = null;
  expect(decoded.state, 'C14_F4 target: only the incompatible plan and choice are dropped on the decoded copy').toStrictEqual(expected);
  rolls(); const result = executeCharacterLifeCommand(decoded.state,
    { type: 'END_WEEK', expectedRevision: decoded.state.city.revision, expectedWeek: decoded.state.city.world.week });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  expect(result.next.city.world.week).toBe(s.city.world.week + 1);
  expect(result.next.npcs[0].body).toStrictEqual(before.npcs[0].body);
  expect(s).toStrictEqual(before); expect(text).toBe(saved(before)); expect(decoded.state).toStrictEqual(expected);
});
const malformed: [string, (s: S) => void][] = [
  ['extra plan key', s => { Object.assign(s.npcs[0].ntr.planned!, { extra: true }); }],
  ['wrong week', s => { s.npcs[0].ntr.planned!.week = 0; }],
  ['unknown kind', s => { Reflect.set(s.npcs[0].ntr.planned!, 'kind', 'unknown'); }],
  ['unknown part', s => { Reflect.set(s.npcs[0].ntr.planned!, 'part', 'unknown'); }],
  ['unknown lane', s => { Reflect.set(s.npcs[0].ntr.planned!, 'laneId', 'unknown'); }],
  ['unknown venue', s => { Reflect.set(s.npcs[0].ntr.planned!, 'venue', 'unknown'); }],
  ['invalid absent', s => { Reflect.set(s.npcs[0].ntr.planned!, 'absent', 'yes'); }],
  ['invalid choice', s => { Reflect.set(s.npcs[0].ntr, 'choice', 'unknown'); }],
  ['letGo with choice', s => { s.npcs[0].ntr.letGo = true; }],
  ['invalid meter', s => { s.npcs[0].ntr.sharing.core = 101; }],
  ['missing NTR key', s => { Reflect.deleteProperty(s.npcs[0].ntr, 'caught'); }],
  ['closed route gate', s => { Object.assign(s.npcs[0].character.relationshipToPlayer, { affection: 0, attraction: 0 }); }],
];
it.each(malformed)('C14_F4_CONTROL recovery still rejects %s', (_name, change) => {
  const s = fixture(); due(s, 0, 'harassment', 'hand'); s.npcs[0].ntr.choice = 'peek'; change(s);
  const text = saved(s), before = structuredClone(s);
  expect(deserializeCharacterLifeSave(text)).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } });
  expect(s).toStrictEqual(before); expect(text).toBe(saved(before));
});
it('C14_F4_CONTROL compatible plans round-trip without recovery', () => {
  const s = fixture(); due(s); s.npcs[0].ntr.choice = 'peek';
  expect(deserializeCharacterLifeSave(saved(s))).toStrictEqual({ success: true, state: s });
});
it('C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation', () => {
  const s = fixture(3), [a, b] = s.npcs;
  for (const npc of s.npcs) { npc.interaction.weeksNeglected = 3; npc.secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; }
  s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 80, rivalry: 0, lovers: false, since: 1 }];
  s.player.character.skills.negotiation = 100; due(s, 0, 'encounter');
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  const trace: { seed: number; salt: string; values: number[] }[] = [];
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    if (salt.startsWith('ntr-plan:')) return () => 0.999999;
    const draw = original.random!(seed, salt);
    if (salt.startsWith('ntr-')) return draw;
    const row = { seed, salt, values: [] as number[] }; trace.push(row);
    return () => {
      const sampled = draw(), value = process.env.P7E_C14_MUTATE_LEGACY === '1' && salt.startsWith('lovers:') ? (sampled + 0.5) % 1 : sampled;
      row.values.push(value); return value;
    };
  });
  const before = structuredClone(s), result = executeCharacterLifeCommand(s,
    { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  // Constants captured from committed e762c9d FNV-1a/Mulberry32 declarations, never from the candidate.
  expect(trace, 'C14_F5 target: exact baseline legacy salts, call order and consumed outputs').toStrictEqual([
    { seed: 42, salt: 'bond-meet:5', values: [0.088946778094396] },
    { seed: 42, salt: 'lovers:5:npc_w1_guild_0:npc_w2_guild_0', values: [0.037930839229375124] },
    { seed: 42, salt: 'secret-reveal:5:npc_w1_guild_0', values: [0.4146388142835349] },
    { seed: 42, salt: 'secret-reveal:5:npc_w2_guild_0', values: [0.20174984051845968] },
    { seed: 42, salt: 'secret-reveal:5:npc_w3_guild_0', values: [0.5113143234048039] },
  ]);
  expect(result.next.bonds.find(bond => bond.a === a.character.id && bond.b === b.character.id)!.lovers).toBe(true);
  expect(result.next.npcs.map(npc => npc.secret!.revealed)).toStrictEqual([false, true, false]);
  expect(result.next.npcs[0].body.mouth!.acts.oral).toStrictEqual({ strangers: 1 });
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-plan:')).map(([, salt]) => salt)).toStrictEqual([
    'ntr-plan:5:npc_w1_guild_0', 'ntr-plan:5:npc_w2_guild_0', 'ntr-plan:5:npc_w3_guild_0',
  ]);
  expect(s).toStrictEqual(before);
});
