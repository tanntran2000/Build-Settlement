import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { runArcStep } from '../npc-arcs-week.js';
import { runBondStep, runIntentStep } from '../npc-bonds-week.js';
import { checkNtrInvariants } from './guard-bot/properties.js';
import { mainFixture } from './fixtures/p7e-e2-path-diff.js';

type S = core.CharacterLifeSessionState;
const npc = (s: S, index = 0) => s.npcs[index];
function fixture(count = 1): S {
  const s = mainFixture('hall-39', count);
  s.city.world.week = 30; s.player.actions = core.createPlayerActionLog(30); s.player.road = { light: 0, dark: 0, trait: null };
  for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, familiarity: 100, trust: 100, fear: 0, resentment: 0 });
    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
    Object.assign(n.character.emotions, { jealousy: 20, sadness: 0, joy: 0, shame: 0 });
    Object.assign(n.life, { mind: 0, stress: 0, arousal: 0, lust: 0, working: true, hobbies: ['reading', 'cooking'] });
    n.household.notice = null; n.household.obedience = 100;
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.interaction = core.createNpcInteraction(); n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
    n.ntr = core.emptyNtr();
  }
  npc(s).ntr.lanes = [{ id: 'strangers', live: 75, core: 75 }];
  npc(s).ntr.lastTier = 'corrupted'; npc(s).ntr.letGo = true; return s;
}
function bytes(s: S): string {
  const r = serializeCharacterLifeSave(s); expect(r.success, 'E3A hooks valid Planning setup').toBe(true);
  if (!r.success) throw Error(r.error.message); return r.text;
}
function reload(s: S): S {
  const r = deserializeCharacterLifeSave(bytes(s)); expect(r).toStrictEqual({ success: true, state: s });
  if (!r.success) throw Error(r.error.message); return r.state;
}
function closing(s: S): S {
  const n = structuredClone(reload(s)); n.npcs = n.npcs.map(row => structuredClone(row)); n.city.world.week++; n.city.phase = 'report'; return n;
}
function week(s: S) {
  const before = bytes(s), n = closing(s), out = runInteractionWeek(n, { week: n.city.world.week, seed: n.city.world.worldMetadata.worldSeed });
  expect(bytes(s)).toBe(before); expect(checkNtrInvariants(n)).toBe(null); return out;
}
function entry(s: S, index: number) { s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'talk', npcId: npc(s, index).character.id, outcome: 'done' }); }
const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
const LET_GO = { success: false, error: { code: 'LET_GO', message: 'She is no longer your partner.' } };

it.each([false, true])('E3A_R07 freezes neglect whether attention=%s', attended => {
  const s = fixture(); npc(s).interaction.weeksNeglected = 7; if (attended) entry(s, 0);
  expect(npc(week(s).session).interaction.weeksNeglected).toBe(7);
});
it('E3A_R07 let-go attention does not make another NPC jealous', () => {
  const s = fixture(2); entry(s, 0);
  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
});
it('E3A_R07 let-go NPC neither receives jealousy nor its ordinary Player decay', () => {
  const s = fixture(2); entry(s, 1);
  expect(week(s).session.npcs.map(n => n.character.emotions.jealousy)).toStrictEqual([20, 15]);
});
it('E3A_R07 empty attention leaves let-go jealousy unchanged', () => {
  const s = fixture(); expect(npc(week(s).session).character.emotions.jealousy).toBe(20);
});
it('E3A_R07 Player jealousy cannot raise rivalry involving let-go', () => {
  const s = fixture(2); s.npcs.forEach(n => { n.character.emotions.jealousy = 100; });
  s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness: 20, rivalry: 10, lovers: false, since: 1 }];
  const before = bytes(s), n = structuredClone(s); runBondStep(n, input(n));
  expect(n.bonds[0].rivalry).toBe(9); expect(bytes(s)).toBe(before);
});
it('E3A_R07 public intent scores omit Seek Player for let-go', () => {
  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
  const before = bytes(s);
  expect(core.intentScores(s, n).filter(row => row.id === 'seekPlayer')).toStrictEqual([]); expect(bytes(s)).toBe(before);
});
it('E3A_R07 let-go cannot consume either request or unasked capacity', () => {
  const s = fixture(), n = npc(s); n.life.arousal = 100; n.character.needs.intimacy = 0;
  const before = bytes(s), next = structuredClone(s);
  expect(runIntentStep(next, input(next))).toStrictEqual({ requests: [], unasked: [] });
  expect(npc(next).household.notice).toBe(null); expect(bytes(s)).toBe(before);
});
it('E3A_R04 imported residual request clears with no expiry loss or report', () => {
  const s = fixture(); npc(s).household.notice = 'request'; npc(s).character.emotions.sadness = 50;
  const out = week(s), n = npc(out.session);
  expect([n.character.relationshipToPlayer.affection, n.character.emotions.sadness, n.household.notice, out.report?.expired ?? []])
    .toStrictEqual([80, 45, null, []]);
});
it.each([0, 4] as const)('E3A_ARC let-go stage%s and Player road reward remain frozen', stage => {
  const s = fixture(); npc(s).arc = { stage, stageWeek: 1, road: stage === 4 ? 'light' : null };
  const before = bytes(s), next = structuredClone(s), expectedArc = structuredClone(npc(s).arc);
  expect(runArcStep(next, input(next))).toStrictEqual({ arcs: [], trait: undefined });
  expect(npc(next).arc).toStrictEqual(expectedArc); expect(next.player.road).toStrictEqual({ light: 0, dark: 0, trait: null });
  expect(bytes(s)).toBe(before);
});
it('E3A_R02 imported paid refusal cannot Force a let-go NPC', () => {
  const s = fixture(), id = npc(s).character.id;
  s.player.actions.entries = [{ seq: 0, npcId: id, action: 'intimacy', outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId: id, action: 'intimacy', part: 'hand' };
  const loaded = reload(s), stored = sessionToRecords('letgo-refusal', loaded), storedBefore = JSON.stringify(stored);
  const next = recordsToSession(stored); expect(next).toStrictEqual(loaded); expect(JSON.stringify(stored)).toBe(storedBefore);
  const before = bytes(next);
  expect(executeCharacterLifeCommand(next, { type: 'ANSWER_REFUSAL', expectedRevision: next.city.revision, choice: 'force' })).toStrictEqual(LET_GO);
  expect(bytes(next)).toBe(before); expect(core.actionPointsLeft(next)).toBe(4);
});
it('E3A_R04 imported let-go request cannot accept intimacy', () => {
  const s = fixture(); npc(s).household.notice = 'request'; const loaded = reload(s), before = bytes(loaded);
  expect(executeCharacterLifeCommand(loaded, { type: 'ANSWER_NOTICE', expectedRevision: loaded.city.revision, npcId: npc(loaded).character.id, choice: 'accept', part: 'hand' }))
    .toStrictEqual(LET_GO); expect(bytes(loaded)).toBe(before);
});
it('E3A_R04 declining an imported residual let-go request only clears it', () => {
  const s = fixture(); npc(s).household.notice = 'request'; const expected = structuredClone(s);
  expected.city.revision++; npc(expected).household.notice = null;
  const out = executeCharacterLifeCommand(s, { type: 'ANSWER_NOTICE', expectedRevision: s.city.revision, npcId: npc(s).character.id, choice: 'decline' });
  expect(out).toStrictEqual({ success: true, next: expected }); expect(npc(s).household.notice).toBe('request');
});
it('E3A_ACTIONS LetGo closes romance while Talk Praise Discipline and Order rest still work', () => {
  let s = fixture(); (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); const before = bytes(s), id = npc(s).character.id;
  for (const action of ['date', 'intimacy'] as const) {
    expect(executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action, ...(action === 'intimacy' ? { part: 'hand' } : {}) }))
      .toStrictEqual(LET_GO); expect(bytes(s)).toBe(before);
  }
  for (const action of ['talk', 'praise', 'discipline', 'orderRest']) {
    const out = executeCharacterLifeCommand(s, { type: 'NPC_ACTION', expectedRevision: s.city.revision, npcId: id, action });
    expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message); s = out.next; expect(checkNtrInvariants(s)).toBe(null);
  }
  expect(s.player.actions.entries.map(row => row.action)).toStrictEqual(['talk', 'praise', 'discipline', 'orderRest']);
  expect(core.actionPointsLeft(s)).toBe(1); expect(npc(s).ntr.letGo).toBe(true);
});
it('E3A_INTEGRATED LetGo state survives real END_WEEK without neglect or arc advancement', () => {
  const s = fixture(); npc(s).interaction.weeksNeglected = 9; const before = bytes(s);
  const out = executeCharacterLifeCommand(reload(s), { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  expect(out.success).toBe(true); if (!out.success) throw Error(out.error.message);
  expect([npc(out.next).interaction.weeksNeglected, npc(out.next).arc, npc(out.next).ntr.letGo])
    .toStrictEqual([9, { stage: 0, stageWeek: 1, road: null }, true]);
  expect(out.report?.interactions?.requests ?? []).toStrictEqual([]); expect(out.report?.interactions?.arcs ?? []).toStrictEqual([]);
  expect(checkNtrInvariants(out.next)).toBe(null); expect(bytes(s)).toBe(before);
});

// E3b feature targets and explicitly named unchanged-behavior controls.
const e3bOriginal = vi.hoisted(() => ({ random: undefined as undefined | typeof core.npcLifeRandom }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); e3bOriginal.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
const e3bDraws: { salt: string; index: number; value: number }[] = [];
beforeEach(() => { e3bDraws.length = 0; vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(e3bOriginal.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(e3bOriginal.random!); });
const e3bParts = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const e3bActs = { hand: 'handjob', mouth: 'oral', breast: 'breastPlay', vagina: 'sex', ass: 'anal' } as const;
function e3bState(count = 1): S {
  const s = fixture(count); s.player.needs.arousal = 70;
  for (const n of s.npcs) {
    n.ntr = core.emptyNtr();
    Object.assign(n.character.relationshipToPlayer, { affection: 40, attraction: 40, trust: 80, resentment: 0 });
    n.character.emotions.jealousy = 0; n.household.obedience = 0;
    Object.assign(n.life, { mind: 40, stress: 20, lust: 0, arousal: 20 });
    n.life.history = { counters: {}, recent: [] };
    for (const part of e3bParts) n.life.sexExp[part] = { level: 'novice', exp: 0 };
  }
  bytes(s); return s;
}
function e3bRoll(options: { refuse?: number; consent?: number; force?: number; extra?: [number, number] } = {}) {
  e3bDraws.length = 0;
  vi.mocked(core.npcLifeRandom).mockClear();
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const values = salt.startsWith('ntr-refuse:') ? [options.refuse ?? 0.999999]
      : salt.startsWith('ntr-extra:') ? options.extra ?? [0.999999, 0.999999]
      : salt.endsWith(':consent') ? [options.consent ?? 0]
      : salt.endsWith(':force') ? [options.force ?? 0] : salt.endsWith(':sexExp') ? [0] : undefined;
    if (!values) return e3bOriginal.random!(seed, salt);
    let cursor = 0;
    return () => { const value = values[cursor++] ?? 0.999999; e3bDraws.push({ salt, index: cursor, value }); return value; };
  });
}
function e3bRun(s: S, type: string, fields: Record<string, unknown> = {}) {
  const before = bytes(s), raw = { type, expectedRevision: s.city.revision, ...fields }, rawBefore = JSON.stringify(raw);
  const out = executeCharacterLifeCommand(core.deepFreeze(s), raw);
  expect(bytes(s)).toBe(before); expect(JSON.stringify(raw)).toBe(rawBefore); return out;
}
function e3bOk(s: S, type: string, fields: Record<string, unknown> = {}, label = 'E3B setup command') {
  const out = e3bRun(s, type, fields); expect(out.success, label + ': ' + type).toBe(true);
  if (!out.success) throw Error(out.error.code + ': ' + out.error.message);
  expect(core.isLiveCharacterLifeSessionState(out.next)).toBe(true); return out.next;
}
function e3bBuild(s: S, venue: 'tavern' | 'brothel') {
  let next = e3bOk(s, 'BUILD', { tileId: venue === 'tavern' ? 'service-1' : 'slum-1', typeId: venue });
  if (venue === 'tavern') next = e3bOk(next, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) });
  return next;
}
function e3bBody(body: core.NpcBody, part: core.SexPart, extra = false): core.NpcBody {
  const expected = structuredClone(body), row = expected[part] ?? { acts: {}, how: { together: 0, cheating: 0, shared: 0 } };
  for (const act of [e3bActs[part], ...(extra ? [part === 'mouth' ? 'swallow' : 'creampie'] : [])]) {
    row.acts[act] = { ...row.acts[act], player: (row.acts[act]?.player ?? 0) + 1 }; row.how.together++;
  }
  expected[part] = row; return expected;
}
function e3bPending(s: S, part: core.SexPart | null = 'hand'): S {
  const next = structuredClone(s), id = npc(next).character.id, action = part === null ? 'date' : 'intimacy';
  next.player.actions.entries = [{ seq: 0, npcId: id, action, outcome: 'refused' }];
  next.player.actions.pending = { seq: 0, npcId: id, action, part }; return reload(next);
}
function e3bComplete(s: S, route: 'voluntary' | 'force' | 'request', part: core.SexPart) {
  let opening = s;
  if (route === 'force') opening = e3bPending(s, part);
  if (route === 'request') { opening = structuredClone(s); npc(opening).household.notice = 'request'; }
  const type = route === 'voluntary' ? 'NPC_ACTION' : route === 'force' ? 'ANSWER_REFUSAL' : 'ANSWER_NOTICE';
  const fields = route === 'voluntary' ? { npcId: npc(opening).character.id, action: 'intimacy', part }
    : route === 'force' ? { choice: 'force' } : { npcId: npc(opening).character.id, choice: 'accept', part };
  e3bRoll(); return { opening, next: e3bOk(opening, type, fields) };
}

it.each([25, 49, 50, 74, 75, 100])('E3B_TIER exact terms at Live%s on both actions', live => {
  const s = e3bState(); npc(s).life.stress = 0; npc(s).ntr.lanes[0] = { id: 'strangers', live, core: 0 };
  const penalty = live < 50 ? 5 : live < 75 ? 10 : 20;
  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent])
    .toStrictEqual([65 - penalty, 50 - penalty]);
});
it('E3B_TIER highest regular controls the tier and factor order', () => {
  const s = e3bState(); npc(s).life.stress = 0;
  npc(s).ntr.regulars = [{ id: 'r1', name: 'Aldric', socialClass: 'free' }];
  npc(s).ntr.lanes.push({ id: 'r1', live: 75, core: 0 });
  expect(core.consentChance(s, npc(s), 'intimacy')).toStrictEqual({ percent: 30, band: 'Unlikely', factors: ['affection', 'attraction', 'outside ties'] });
});
it('E3B_TIER fractional terms retain final-only truncation', () => {
  const s = e3bState(); npc(s).life.stress = 0;
  Object.assign(npc(s).character.relationshipToPlayer, { affection: 40.5, attraction: 39.5 });
  npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 0 };
  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent]).toStrictEqual([60, 45]);
});
it('E3B_CONTROL tier applies before the existing upper clamp', () => {
  const s = e3bState(); npc(s).life.stress = 0; npc(s).household.obedience = 100;
  Object.assign(npc(s).character.relationshipToPlayer, { affection: 100, attraction: 100 });
  npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent]).toStrictEqual([95, 95]);
});
it.each(['pure', 'closed', 'letGo'] as const)('E3B_CONTROL tier exclusion %s preserves old chance and force', kind => {
  const s = e3bState(); npc(s).life.stress = 0; const oldForce = core.forceChance(npc(s));
  npc(s).ntr.lanes[0] = { id: 'strangers', live: kind === 'pure' ? 24 : 75, core: 0 };
  if (kind === 'closed') Object.assign(npc(s).character.relationshipToPlayer, { affection: 39, attraction: 39 });
  if (kind === 'letGo') npc(s).ntr.letGo = true;
  expect([core.consentChance(s, npc(s), 'date').percent, core.consentChance(s, npc(s), 'intimacy').percent])
    .toStrictEqual(kind === 'closed' ? [63, 48] : [65, 50]);
  if (kind !== 'closed') expect(core.forceChance(npc(s))).toStrictEqual(oldForce);
});
it.each([0.249999, 0.25])('E3B_REFUSAL strict 25 percent boundary at %s', draw => {
  const s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
  e3bRoll({ refuse: draw }); const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
  expect(n.player.actions.entries[0].outcome, 'E3B target: outright refusal uses paid P7-C outcome').toBe(draw < 0.25 ? 'refused' : 'done');
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:')))
    .toStrictEqual([[s.city.world.worldMetadata.worldSeed, `ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:0`]]);
  if (draw < 0.25) {
    const expected = structuredClone(s); expected.city.revision++;
    expected.player.actions.entries = [{ seq: 0, action: 'intimacy', npcId: npc(s).character.id, outcome: 'refused' }];
    expected.player.actions.pending = { seq: 0, action: 'intimacy', npcId: npc(s).character.id, part: 'hand' };
    expect(n).toStrictEqual(expected); expect(e3bDraws.map(row => row.salt)).toStrictEqual([`ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:0`]);
  }
});
it('E3B_REFUSAL seq follows paid log and replays across JSON and store', () => {
  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
  s = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'talk' });
  const records = sessionToRecords('e3b-refusal', s), recordsBefore = JSON.stringify(records);
  const copies = [s, reload(s), recordsToSession(records)]; const results: S[] = [];
  for (const copy of copies) { e3bRoll({ refuse: 0.1 }); results.push(e3bOk(copy, 'NPC_ACTION', { npcId: npc(copy).character.id, action: 'intimacy', part: 'hand' })); }
  expect(results[0].player.actions.pending, 'E3B target: saved seq is reused').toStrictEqual({ seq: 1, npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
  expect(results[1]).toStrictEqual(results[0]); expect(results[2]).toStrictEqual(results[0]); expect(JSON.stringify(records)).toBe(recordsBefore);
  expect(e3bDraws[0].salt).toBe(`ntr-refuse:${s.player.actions.week}:${npc(s).character.id}:1`);
});
it.each(['lower', 'closed', 'letGo', 'stale', 'full', 'pending', 'shape'] as const)('E3B_CONTROL refusal stream absent for %s', kind => {
  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: kind === 'lower' ? 50 : 75, core: 0 };
  if (kind === 'closed') Object.assign(npc(s).character.relationshipToPlayer, { affection: 39, attraction: 39 });
  if (kind === 'letGo') npc(s).ntr.letGo = true;
  if (kind === 'full') s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }));
  if (kind === 'pending') s = e3bPending(s);
  e3bRoll({ refuse: 0 }); const out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand',
    ...(kind === 'stale' ? { expectedRevision: -1 } : {}), ...(kind === 'shape' ? { extra: true } : {}) });
  expect(out.success).toBe(kind === 'lower' || kind === 'closed');
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
});
for (const route of ['voluntary', 'force', 'request'] as const) it.each(e3bParts)(`E3B_BODY ${route} appends exactly one %s record`, part => {
  const s = e3bState(), before = bytes(s), { opening, next } = e3bComplete(s, route, part);
  expect(npc(next).body, 'E3B target: common completion body append').toStrictEqual(e3bBody(npc(opening).body, part));
  expect(npc(next).life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 5 });
  expect(npc(next).life.history.counters['withPlayer.' + part]).toBe(1);
  expect(next.player.actions.entries).toHaveLength(1); expect(bytes(s)).toBe(before);
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => row.index)).toStrictEqual(part === 'mouth' || part === 'vagina' ? [1, 2] : []);
});
for (const part of ['mouth', 'vagina'] as const) it.each([[0.999999, 0.299999, true], [0, 0.3, false]] as const)(`E3B_EXTRA ${part} reserves first %s and uses second %s`, (first, second, extra) => {
  const s = e3bState(); e3bRoll({ extra: [first, second] });
  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part });
  expect(npc(n).body, 'E3B target: extra uses strict draw2').toStrictEqual(e3bBody(npc(s).body, part, extra));
  expect(npc(n).life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 5 });
  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => [row.index, row.value])).toStrictEqual([[1, first], [2, second]]);
});
it('E3B_EXTRA repeated same-week completions reuse the unsuffixed draw2', () => {
  const s = e3bState(); e3bRoll({ extra: [0.999999, 0] });
  const first = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'mouth' });
  const second = e3bOk(first, 'NPC_ACTION', { npcId: npc(first).character.id, action: 'intimacy', part: 'mouth' });
  expect(npc(second).body).toStrictEqual(e3bBody(e3bBody(npc(s).body, 'mouth', true), 'mouth', true));
  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:')).map(row => row.salt))
    .toStrictEqual(Array(4).fill(`ntr-extra:${s.player.actions.week}:${npc(s).character.id}`));
});
it.each(['base', 'extra'] as const)('E3B_BODY overflow in %s rolls back all effects', kind => {
  const s = e3bState(), part = kind === 'base' ? 'hand' : 'mouth';
  const count = Number.MAX_SAFE_INTEGER - (kind === 'extra' ? 1 : 0);
  npc(s).body[part] = { acts: { earlier: { player: count } }, how: { together: count, cheating: 0, shared: 0 } };
  e3bRoll({ extra: [0.999999, 0] });
  expect(e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part }))
    .toStrictEqual({ success: false, error: { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' } });
});
it.each(['voluntary', 'force', 'request'] as const)('E3B_R038 %s detaches every aliased NPC body', route => {
  const s = e3bState(2); npc(s, 1).body = npc(s).body; const originalBody = structuredClone(npc(s).body);
  const { next } = e3bComplete(s, route, 'hand');
  expect(npc(next).body).toStrictEqual(e3bBody(originalBody, 'hand')); expect(npc(next, 1).body).toStrictEqual(originalBody);
  expect(npc(next).body === npc(next, 1).body).toBe(false);
});
it('E3B_CONTROL refused accepted and failed-force paths never append body', () => {
  const s = e3bState(); e3bRoll({ consent: 0.999999 });
  const refused = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'intimacy', part: 'hand' });
  expect(refused.player.actions.entries[0].outcome).toBe('refused'); expect(npc(refused).body).toStrictEqual(npc(s).body);
  const accepted = e3bOk(refused, 'ANSWER_REFUSAL', { choice: 'accept' }); expect(npc(accepted).body).toStrictEqual(npc(s).body);
  e3bRoll({ force: 0.999999 }); const failed = e3bOk(refused, 'ANSWER_REFUSAL', { choice: 'force' });
  expect(failed.player.actions.entries[0].outcome).toBe('forceFailed'); expect(npc(failed).body).toStrictEqual(npc(s).body);
  expect(e3bDraws.filter(row => row.salt.startsWith('ntr-extra:') || row.salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
});
it('E3B_VENUE missing built Brothel returns NO_VENUE atomically', () => {
  const s = e3bState(), out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' });
  expect(out.success).toBe(false); if (out.success) throw Error('Expected NO_VENUE'); expect(out.error.code).toBe('NO_VENUE');
});
it.each([[true, 0], [false, 0]] as const)('E3B_VENUE built Brothel enabled=%s workers=%s needs no Tavern', (enabled, workers) => {
  const s = e3bBuild(e3bState(), 'brothel'); Object.assign(s.city.tiles.find(tile => tile.id === 'slum-1')!.building!, { enabled, workers });
  e3bRoll(); const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: built Brothel date');
  expect(npc(n).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.'); expect(npc(n).body).toStrictEqual(npc(s).body);
});
it.each([[0, false, 45], [0, true, 45], [100, false, 47], [100, true, 47]] as const)('E3B_VENUE roleplay%s music%s keeps Brothel affection%s', (strength, music, affection) => {
  const s = e3bBuild(e3bState(), 'brothel'); npc(s).household.will.preference = { id: 'roleplay', strength };
  npc(s).life.hobbies = music ? ['music', 'reading'] : ['reading', 'cooking']; e3bRoll();
  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: Brothel no hobby bonus');
  expect([npc(n).character.relationshipToPlayer.affection, npc(n).life.stress, npc(n).life.mind, npc(n).character.needs.intimacy])
    .toStrictEqual([affection, 10, 39, 100]);
});
it.each(['tavern', 'brothel'] as const)('E3B_VENUE explicit %s selection is supported', venue => {
  const s = e3bBuild(e3bState(), venue); e3bRoll();
  const n = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue }, 'E3B target: date venue field');
  expect(npc(n).life.history.recent.at(-1)?.kind).toBe(`You spent time together at the ${venue === 'tavern' ? 'Tavern' : 'Brothel'}.`);
});
it.each(['portable', 'store'] as const)('E3B_R05 Brothel pending %s reload and Force keep venue after building replacement', transport => {
  const s = e3bBuild(e3bState(), 'brothel'); npc(s).life.hobbies = ['music', 'reading']; e3bRoll({ consent: 0.999999 });
  const pending = e3bOk(s, 'NPC_ACTION', { npcId: npc(s).character.id, action: 'date', venue: 'brothel' }, 'E3B target: Brothel paid refusal');
  expect(pending.player.actions.pending).toStrictEqual({ seq: 0, npcId: npc(s).character.id, action: 'date', part: null, venue: 'brothel' });
  const records = sessionToRecords('e3b-date', pending), before = JSON.stringify(records);
  const loaded = transport === 'portable' ? reload(pending) : recordsToSession(records);
  expect(loaded).toStrictEqual(pending); expect(JSON.stringify(records)).toBe(before);
  const replaced = e3bOk(loaded, 'REPLACE', { tileId: 'slum-1', typeId: 'slave-market' });
  e3bRoll(); const next = e3bOk(replaced, 'ANSWER_REFUSAL', { choice: 'force' });
  expect(npc(next).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Brothel.');
  expect(npc(next).character.relationshipToPlayer.affection).toBe(40);
  const uninterrupted = e3bOk(pending, 'REPLACE', { tileId: 'slum-1', typeId: 'slave-market' });
  e3bRoll(); expect(e3bOk(uninterrupted, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual(next);
});
it('E3B_CONTROL old four-key pending remains Tavern through JSON/store and Force', () => {
  const s = e3bPending(e3bState(), null); npc(s).life.hobbies = ['music', 'reading'];
  expect(Object.keys(s.player.actions.pending!)).toStrictEqual(['seq', 'npcId', 'action', 'part']);
  const loaded = recordsToSession(sessionToRecords('e3b-old-date', reload(s))); expect(loaded).toStrictEqual(s);
  e3bRoll(); const next = e3bOk(loaded, 'ANSWER_REFUSAL', { choice: 'force' });
  expect(npc(next).life.history.recent.at(-1)?.kind).toBe('You spent time together at the Tavern.');
  expect(npc(next).character.relationshipToPlayer.affection).toBe(45);
});
it('E3B_CONTROL unknown or inapplicable venues reject atomically', () => {
  const s = e3bState();
  for (const fields of [{ action: 'date', venue: 'unknown' }, { action: 'date', venue: null },
    { action: 'intimacy', part: 'hand', venue: 'brothel' }, { action: 'talk', venue: 'tavern' }]) {
    const out = e3bRun(s, 'NPC_ACTION', { npcId: npc(s).character.id, ...fields });
    expect(out.success).toBe(false); if (!out.success) expect(out.error.code).toBe('INVALID_COMMAND');
  }
});
it.each(['date', 'force', 'request'] as const)('E3B_CONTROL Corrupted %s bypasses the direct refusal stream', route => {
  let s = e3bState(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 75, core: 0 };
  if (route === 'date') s = e3bBuild(s, 'tavern');
  if (route === 'force') s = e3bPending(s);
  if (route === 'request') npc(s).household.notice = 'request';
  e3bRoll({ refuse: 0 });
  e3bOk(s, route === 'date' ? 'NPC_ACTION' : route === 'force' ? 'ANSWER_REFUSAL' : 'ANSWER_NOTICE',
    route === 'date' ? { npcId: npc(s).character.id, action: 'date' } : route === 'force' ? { choice: 'force' }
      : { npcId: npc(s).character.id, choice: 'accept', part: 'hand' });
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-refuse:'))).toStrictEqual([]);
});
