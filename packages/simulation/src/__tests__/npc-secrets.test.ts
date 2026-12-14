import { afterEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import * as simulation from '../index.js';
import { createMemoryGameStore, deserializeCharacterLifeSave, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { populate, stock, town } from './acquisition-fixture.js';

const random = vi.hoisted(() => ({ original: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('@haven/core', async original => { const actual = await original<typeof import('@haven/core')>(); random.original = actual.npcLifeRandom; return { ...actual, npcLifeRandom: vi.fn(actual.npcLifeRandom) }; });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(random.original!); });
type S = core.CharacterLifeSessionState;
type Reveal = (s: S, input: { week: number; seed: number }) => string[];
const n = (s: S, i = 0) => s.npcs[i];
const secretIds = ['spy', 'debtor', 'noble', 'thief'] as const;
const answers = ['accept', 'punish', 'use'] as const;
const MESSAGE = {
  INVALID_COMMAND: 'Choose Accept, Punish or Use for a revealed secret.', STALE_COMMAND: 'The plan changed. Refresh the action before retrying.',
  FORBIDDEN: 'Read the report, then choose Plan next week.', UNKNOWN_NPC: 'Select a known NPC.', REFUSAL_OPEN: 'Answer the pending refusal first.',
  NO_SECRET: 'This NPC has no revealed secret.', ALREADY_ANSWERED: 'This secret has already been answered.', NO_MONEY: 'Not enough Money.', EXECUTION_ERROR: 'The action failed validation; the original session was preserved.',
} as const;
function api<T>(name: string): T { const value: unknown = Reflect.get(simulation, name); expect(typeof value, 'Missing simulation export ' + name).toBe('function'); return value as T; }
const revealApi = () => api<Reveal>('runSecretStep');
function clock(s: S, week: number) { s.city.world.week = week; s.player.actions.week = week; for (const npc of s.npcs) { npc.arc.stageWeek = Math.min(npc.arc.stageWeek, week); npc.intent = null; } return s; }
function fixture(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2')); s.city.world.week = 30; s.player.actions = core.createPlayerActionLog(30, false); s.player.needs.arousal = 0;
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 }); s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  for (const npc of s.npcs) {
    Object.assign(npc.household, { home: 'estate-2', room: null, role: null, training: null, obedience: 50, notice: null }); npc.household.contract = { weeksLeft: 1000, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) npc.character.relationshipToPlayer[key] = 0;
    Object.assign(npc.character.needs, { intimacy: 100, recognition: 100 }); Object.assign(npc.character.emotions, { joy: 0, sadness: 0, jealousy: 0, shame: 0 });
    Object.assign(npc.life, { mind: 50, stress: 0, working: true, lust: 0, arousal: 0, hobbies: ['reading', 'cooking'] });
    npc.life.history = { counters: {}, recent: [] }; npc.interaction = core.createNpcInteraction(); npc.arc = { stage: 0, stageWeek: 30, road: null }; npc.secret = null; npc.intent = null;
  }
  return s;
}
function bytes(s: S): string { const result = serializeCharacterLifeSave(s); expect(result.success, 'Fixture exports through real codec').toBe(true); if (!result.success) throw Error(result.error.message); return result.text; }
function imported(s: S): S { const result = deserializeCharacterLifeSave(bytes(s)); expect(result.success, 'Fixture imports through real codec').toBe(true); if (!result.success) throw Error(result.error.message); expect(result.state).toStrictEqual(s); return result.state; }
function call(s: S, type: string, fields: Record<string, unknown> = {}) { return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); }
function ok(s: S, type: string, fields: Record<string, unknown> = {}) { const result = call(s, type, fields); expect(result.success, `${type} succeeds`).toBe(true); if (!result.success) throw Error(result.error.message); return result; }
const end = (s: S) => ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
function withSecret(s = fixture(), id: core.SecretId = 'spy', revealed = true, index = 0) { n(s, index).secret = { id, sinceWeek: 1, revealed, answer: null }; return s; }
function ready(id: core.SecretId = 'spy', count = 1): S {
  const s = withSecret(fixture(count), id); s.player.purse.moneyMilli = 10000;
  for (const npc of s.npcs) { for (const key of core.REQUIRED_RELATIONSHIP) npc.character.relationshipToPlayer[key] = 50; npc.household.obedience = 50; }
  return s;
}
function deny(s: S, code: keyof typeof MESSAGE, fields: Record<string, unknown> = {}) {
  const before = serializeCharacterLifeSave(s), raw = JSON.stringify(s);
  expect(call(s, 'ANSWER_SECRET', { npcId: n(s).character.id, answer: 'accept', ...fields })).toStrictEqual({ success: false, error: { code, message: MESSAGE[code] } });
  expect(serializeCharacterLifeSave(s)).toStrictEqual(before); expect(JSON.stringify(s)).toBe(raw);
}
function roll(value: number) { vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => salt.startsWith('secret-reveal:') ? () => value : random.original!(seed, salt)); }
function eligible(count = 1): S { const s = clock(fixture(count), 12); s.player.character.skills.negotiation = 100; for (const npc of s.npcs) { npc.character.relationshipToPlayer.trust = 40; npc.secret = { id: 'spy', sinceWeek: 9, revealed: false, answer: null }; } return imported(s); }
const fields = (s: S, answer: core.SecretAnswer = 'accept', i = 0) => ({ npcId: n(s, i).character.id, answer });

it('reveals each secret at eight weeks but not seven', () => { // S001
  const fn = revealApi();
  for (const id of secretIds) for (const week of [11, 12]) {
    const s = clock(withSecret(fixture(), id, false), week); n(s).secret!.sinceWeek = 4; s.player.character.skills.negotiation = 0;
    const next = imported(s); vi.mocked(core.npcLifeRandom).mockClear(); expect(fn(next, input(next))).toStrictEqual(week === 12 ? [n(next).character.id] : []);
    expect(n(next).secret).toStrictEqual({ id, sinceWeek: 4, revealed: week === 12, answer: null }); expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([]);
  }
});
it('requires the third week and Trust40 for skill reveal', () => { // S002
  const fn = revealApi(); roll(0);
  for (const id of secretIds) for (const age of [2, 3]) for (const trust of [39, 40]) {
    const s = eligible(); n(s).secret = { id, sinceWeek: 12 - age, revealed: false, answer: null }; n(s).character.relationshipToPlayer.trust = trust;
    const next = imported(s), passes = age === 3 && trust === 40; vi.mocked(core.npcLifeRandom).mockClear();
    expect(fn(next, input(next))).toStrictEqual(passes ? [n(s).character.id] : []); expect(n(next).secret!.revealed).toBe(passes);
    expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual(passes ? [[42, `secret-reveal:12:${n(s).character.id}`]] : []);
  }
});
it('uses negotiation divided by four percent without early rounding', () => { // S003
  const fn = revealApi();
  for (const [skill, draw, revealed] of [[100, 0.249999, true], [100, 0.25, false], [1, 0.00249999, true], [1, 0.0025, false], [0, 0, false]] as const) {
    const s = eligible(); s.player.character.skills.negotiation = skill; roll(draw); const next = imported(s), expected = structuredClone(s); n(expected).secret!.revealed = revealed;
    expect(fn(next, input(next))).toStrictEqual(revealed ? [n(s).character.id] : []); expect(next).toStrictEqual(expected);
  }
});
it('uses the stored Player negotiation source', () => { // S004
  const fn = revealApi(), s = eligible(); s.player.character.skills.negotiation = 40;
  const pair = Object.entries(core.ITEM_CATALOG).find(([, def]) => def.kind === 'player' && def.mainStat === 'negotiation' && !def.exclusiveClass && def.slot !== undefined && core.isOpenItemSlot(def.slot));
  expect(pair === undefined).toBe(false); if (!pair) throw Error('No shipped Player negotiation item');
  s.city.society!.items.inventory = [{ id: 1, defId: pair[0] }]; s.city.society!.items.nextItemId = 2;
  const equipped = ok(imported(s), 'EQUIP_ITEM', { itemId: 1, characterId: s.player.character.id }).next;
  expect(core.buildItemWeekContext(equipped).playerSkills.negotiation).toBeGreaterThan(40);
  for (const state of [s, equipped]) for (const [draw, revealed] of [[0.099999, true], [0.1, false]] as const) {
    const next = imported(state); roll(draw); expect(fn(next, input(next))).toStrictEqual(revealed ? [n(next).character.id] : []); expect(n(next).secret!.revealed).toBe(revealed); expect(next.player.character.skills.negotiation).toBe(40);
  }
});
it('draws only the reveal stream in ordinal NPC order', () => { // S005
  const fn = revealApi(), s = eligible(2), ids = s.npcs.map(npc => npc.character.id).sort(); s.npcs.reverse(); s.profiles.reverse(); const order = s.npcs.map(npc => npc.character.id);
  roll(0); vi.mocked(core.npcLifeRandom).mockClear(); expect(fn(s, input(s))).toStrictEqual(ids);
  expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual(ids.map(id => [42, `secret-reveal:12:${id}`])); expect(s.npcs.map(npc => npc.character.id)).toStrictEqual(order);
});
it('skips absent revealed answered and automatic secrets without draws', () => { // S006
  const fn = revealApi(), s = eligible(4); n(s).secret = null; n(s, 1).secret!.revealed = true; n(s, 2).secret = { id: 'thief', sinceWeek: 9, revealed: true, answer: 'use' }; n(s, 3).secret!.sinceWeek = 4;
  const next = imported(s); vi.mocked(core.npcLifeRandom).mockClear(); expect(fn(next, input(next))).toStrictEqual([n(s, 3).character.id]); expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual([]); expect(n(next, 2).secret).toStrictEqual(n(s, 2).secret);
});
it('replays the same reveal after a real codec round trip', () => { // S007
  const fn = revealApi(), s = eligible(), before = bytes(s); roll(0);
  const live = structuredClone(s), decoded = imported(s), first = fn(live, input(live)); expect(first).toStrictEqual([n(s).character.id]); expect(fn(decoded, input(decoded))).toStrictEqual(first); expect(bytes(live)).toBe(bytes(decoded));
  clock(live, 13); expect(fn(live, input(live))).toStrictEqual([]);
  vi.mocked(core.npcLifeRandom).mockImplementation(random.original!); const a = structuredClone(s), b = imported(s), passes = random.original!(42, `secret-reveal:12:${n(s).character.id}`)() < 0.25;
  expect(fn(a, input(a))).toStrictEqual(passes ? [n(s).character.id] : []); expect(fn(b, input(b))).toStrictEqual(passes ? [n(s).character.id] : []); expect(bytes(a)).toBe(bytes(b)); expect(bytes(s)).toBe(before);
});
it('leaves every established seeded stream unchanged by reveals', () => { // S008
  const fn = revealApi();
  const snapshot = () => ({ generated: [0, 42, 2026].map(seed => core.generateNpc(seed, 7, 'guild', 0)), rivals: core.auctionRivals(42, 12, 'auction-house'), item: core.itemRandom(42, 12, 'find')(), crime: core.crimeRandom(42, 12)(), robbery: core.homeRobberyRoll(42, 12, 'home-robbery'), consent: core.actionRoll(42, 12, 0, 'consent'), force: core.actionRoll(42, 12, 0, 'force'), experience: random.original!(42, 'act:12:0:sexExp')() });
  const before = snapshot(), s = eligible(2); vi.mocked(core.npcLifeRandom).mockClear(); fn(s, input(s)); expect(vi.mocked(core.npcLifeRandom).mock.calls).toStrictEqual(s.npcs.map(npc => [42, `secret-reveal:12:${npc.character.id}`])); expect(snapshot()).toStrictEqual(before);
});
it('applies all twelve secret answers exactly once', () => { // S009
  const cases: [core.SecretId, core.SecretAnswer, Record<string, number>, number, number, number][] = [
    ['spy', 'accept', { trust: 60 }, 50, 50, 10000], ['spy', 'punish', { fear: 60, resentment: 60 }, 50, 50, 10000], ['spy', 'use', { resentment: 55 }, 53, 50, 14000],
    ['debtor', 'accept', { trust: 65, affection: 55 }, 50, 50, 4000], ['debtor', 'punish', { fear: 58, resentment: 58 }, 50, 50, 10000], ['debtor', 'use', { resentment: 55 }, 50, 65, 10000],
    ['noble', 'accept', { trust: 60, respect: 55 }, 50, 50, 10000], ['noble', 'punish', { fear: 60, resentment: 62 }, 50, 50, 10000], ['noble', 'use', { resentment: 60 }, 53, 50, 18000],
    ['thief', 'accept', { trust: 58 }, 50, 50, 10000], ['thief', 'punish', { fear: 58, resentment: 58 }, 50, 55, 10000], ['thief', 'use', {}, 55, 50, 13000],
  ];
  expect(core.P7B_TRIAL.wageMilli[0]).toBe(1000);
  for (const [id, answer, relationship, mind, obedience, money] of cases) {
    const s = imported(ready(id)), before = bytes(s), expected = structuredClone(s);
    Object.assign(n(expected).character.relationshipToPlayer, relationship); n(expected).life.mind = mind; n(expected).household.obedience = obedience;
    expected.player.purse.moneyMilli = money; n(expected).secret!.answer = answer; n(expected).life.history.counters['secret.' + answer] = 1; expected.city.revision++;
    const result = ok(s, 'ANSWER_SECRET', fields(s, answer)); expect(result).toStrictEqual({ success: true, next: expected }); expect(bytes(s)).toBe(before);
    expect(result.next.player.actions).toStrictEqual(s.player.actions); expect(result.next.city.world.week).toBe(30); expect(n(result.next).life.history.recent).toStrictEqual([]);
    deny(result.next, 'ALREADY_ANSWERED', fields(result.next, answer));
  }
});
it('refuses debtor payment below six wages and accepts exactly six', () => { // S010
  const low = ready('debtor'); low.player.purse.moneyMilli = 5999; deny(imported(low), 'NO_MONEY');
  const exact = ready('debtor'); exact.player.purse.moneyMilli = 6000; const saved = imported(exact), before = bytes(saved), result = ok(saved, 'ANSWER_SECRET', fields(saved));
  expect([result.next.player.purse.moneyMilli, n(result.next).character.relationshipToPlayer.trust, n(result.next).character.relationshipToPlayer.affection]).toStrictEqual([0, 65, 55]); expect(n(result.next).secret!.answer).toBe('accept'); expect(n(result.next).life.history.counters).toStrictEqual({ 'secret.accept': 1 }); expect(bytes(saved)).toBe(before);
});
it('keeps robbery Money reserved when accepting a debtor', () => { // S011
  const s = ready('debtor'); s.player.purse.robbery = { id: 'debt-reserve', week: 30, excessMilli: 2000 }; s.player.purse.moneyMilli = 6000;
  deny(imported(s), 'NO_MONEY'); s.player.purse.moneyMilli = 8000; const saved = imported(s), before = bytes(saved), result = ok(saved, 'ANSWER_SECRET', fields(saved));
  expect(result.next.player.purse.moneyMilli).toBe(2000); expect(result.next.player.purse.robbery).toStrictEqual(s.player.purse.robbery); expect(stock(result.next)).toStrictEqual(stock(s)); expect(bytes(saved)).toBe(before);
});
it('refuses unknown absent hidden and answered secrets atomically', () => { // S012
  const s = imported(ready()), rows = JSON.stringify(sessionToRecords('main', s)); deny(s, 'UNKNOWN_NPC', { npcId: 'unknown-npc' });
  for (const hidden of [null, { id: 'spy', sinceWeek: 1, revealed: false, answer: null }] as const) { const state = fixture(); n(state).secret = hidden; deny(imported(state), 'NO_SECRET'); }
  for (const answer of answers) { const state = ready(); n(state).secret!.answer = answer; deny(imported(state), 'ALREADY_ANSWERED'); }
  expect(JSON.stringify(sessionToRecords('main', s))).toBe(rows);
});
it('pins secret revision phase and error precedence', () => { // S013
  const s = imported(ready()); for (const npcId of [n(s).character.id, 'unknown-npc']) deny(s, 'STALE_COMMAND', { npcId, expectedRevision: s.city.revision - 1 });
  const report = end(s).next; deny(report, 'FORBIDDEN'); deny(s, 'INVALID_COMMAND', { answer: 'invalid', expectedRevision: s.city.revision - 1 }); deny(s, 'UNKNOWN_NPC', { npcId: 'unknown-npc' });
});
it('captures secret fields once through the public boundary', () => { // S014
  const s = imported(ready('spy', 2));
  deny(s, 'INVALID_COMMAND', { answer: 'invalid' }); deny(s, 'INVALID_COMMAND', { extra: true });
  const before = bytes(s), missing = { type: 'ANSWER_SECRET', expectedRevision: s.city.revision, npcId: n(s).character.id };
  expect(executeCharacterLifeCommand(s, missing)).toStrictEqual({ success: false, error: { code: 'INVALID_COMMAND', message: MESSAGE.INVALID_COMMAND } });
  let getterReads = 0;
  const accessor = { type: 'ANSWER_SECRET', expectedRevision: s.city.revision, get npcId() { getterReads++; return n(s).character.id; }, answer: 'accept' };
  expect(executeCharacterLifeCommand(s, accessor)).toStrictEqual({ success: false, error: { code: 'INVALID_COMMAND', message: 'Command must contain plain data fields.' } }); expect(getterReads).toBe(0);
  let reads = 0; const command = new Proxy({ type: 'ANSWER_SECRET', expectedRevision: s.city.revision, npcId: n(s).character.id, answer: 'accept' }, { get(target, key, receiver) { return key === 'npcId' ? (++reads === 1 ? n(s).character.id : n(s, 1).character.id) : Reflect.get(target, key, receiver); } });
  const result = executeCharacterLifeCommand(s, command); expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  expect(n(result.next).secret!.answer).toBe('accept'); expect(n(result.next).character.relationshipToPlayer.trust).toBe(60); expect(n(result.next, 1)).toStrictEqual(n(s, 1)); expect(bytes(s)).toBe(before);
});
it('blocks only a pending refusal target secret answer', () => { // S015
  const s = ready('spy', 2); withSecret(s, 'spy', true, 1);
  s.player.actions.entries = [{ seq: 0, action: 'date', npcId: n(s).character.id, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: n(s).character.id, action: 'date', part: null };
  const saved = imported(s); deny(saved, 'REFUSAL_OPEN'); const before = bytes(saved), next = ok(saved, 'ANSWER_SECRET', fields(saved, 'accept', 1)).next;
  expect(next.player.actions).toStrictEqual(saved.player.actions); expect(n(next)).toStrictEqual(n(saved)); expect(n(next, 1).character.relationshipToPlayer.trust).toBe(60); expect(n(next, 1).secret!.answer).toBe('accept'); expect(bytes(saved)).toBe(before);
  const orphan = structuredClone(saved); orphan.player.actions.entries[0].npcId = 'departed-npc'; orphan.player.actions.pending!.npcId = 'departed-npc'; deny(imported(orphan), 'UNKNOWN_NPC', { npcId: 'departed-npc' });
});
it('answers a revealed secret with no action points left', () => { // S016
  const s = ready(); s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: n(s).character.id, outcome: 'done' as const })); n(s).interaction.consentLocked = true;
  const saved = imported(s), before = bytes(saved), result = ok(saved, 'ANSWER_SECRET', fields(saved));
  expect(result.next.player.actions).toStrictEqual(saved.player.actions); expect(core.actionPointsLeft(result.next)).toBe(0); expect(n(result.next).character.relationshipToPlayer.trust).toBe(60); expect(n(result.next).secret!.answer).toBe('accept'); expect(result.next.city.world.week).toBe(30); expect(result.next.city.revision).toBe(saved.city.revision + 1); expect(bytes(saved)).toBe(before);
});
it('advertises secret answers only when Planning has an unanswered reveal', () => { // S017
  const s = imported(withSecret(fixture(), 'spy', false)), baseline = simulation.observeCharacterLife(s, null).actionTypes;
  n(s).secret!.revealed = true; expect(simulation.observeCharacterLife(s, null).actionTypes).toStrictEqual([...baseline, 'ANSWER_SECRET']);
  for (const secret of [null, { id: 'spy', sinceWeek: 1, revealed: false, answer: null }, { id: 'spy', sinceWeek: 1, revealed: true, answer: 'accept' }] as const) {
    const state = structuredClone(s); n(state).secret = secret; expect(simulation.observeCharacterLife(imported(state), null).actionTypes).toStrictEqual(baseline);
  }
  const none = imported(fixture(0)); expect(simulation.observeCharacterLife(none, null).actionTypes).toStrictEqual(baseline.filter(type => type !== 'RELEASE_NPC' && type !== 'NPC_ACTION'));
  const notices = structuredClone(s); n(notices).household.notice = 'request'; notices.player.actions.entries = [{ seq: 0, action: 'date', npcId: n(notices).character.id, outcome: 'refused' }]; notices.player.actions.pending = { seq: 0, npcId: n(notices).character.id, action: 'date', part: null };
  expect(simulation.observeCharacterLife(imported(notices), null).actionTypes).toStrictEqual([...baseline, 'ANSWER_REFUSAL', 'ANSWER_NOTICE', 'ANSWER_SECRET']);
  const report = end(s); expect(simulation.observeCharacterLife(report.next, report.report!).actionTypes).toStrictEqual(['NEXT_WEEK']);
});
it('does not lock End Week for an unanswered revealed secret', () => { // S018
  const s = imported(withSecret(fixture())), before = bytes(s), result = end(s);
  expect(n(result.next).secret).toStrictEqual({ id: 'spy', sinceWeek: 1, revealed: true, answer: null }); expect(result.report!.interactions?.secrets).toBe(undefined);
  const planning = ok(result.next, 'NEXT_WEEK').next; expect(planning.city.phase).toBe('planning'); expect(n(planning).secret).toStrictEqual(n(result.next).secret); expect(bytes(s)).toBe(before);
});
it('clamps every secret stat write and preserves integer results', () => { // S019
  for (const id of secretIds) for (const answer of answers) for (const start of [99, 100]) {
    const s = ready(id); for (const key of core.REQUIRED_RELATIONSHIP) n(s).character.relationshipToPlayer[key] = start; n(s).life.mind = start; n(s).household.obedience = start;
    const saved = imported(s), result = ok(saved, 'ANSWER_SECRET', fields(saved, answer)).next;
    for (const [key, delta] of Object.entries(core.NPC_BONDS.secrets.answers[id][answer])) {
      if (key === 'wages') continue;
      const value = key === 'mind' ? n(result).life.mind : key === 'obedience' ? n(result).household.obedience : Reflect.get(n(result).character.relationshipToPlayer, key) as number;
      expect(value).toBe(Math.min(100, start + delta)); expect(Number.isInteger(value)).toBe(true);
    }
  }
  for (const [id, answer, key, expected] of [['spy', 'accept', 'trust', 60], ['noble', 'accept', 'respect', 55], ['spy', 'punish', 'resentment', 60]] as const) {
    const s = ready(id); n(s).character.relationshipToPlayer[key] = 50.5; n(s).character.relationshipToPlayer.familiarity = 12.5;
    const next = ok(imported(s), 'ANSWER_SECRET', fields(s, answer)).next; expect(n(next).character.relationshipToPlayer[key]).toBe(expected); expect(Number.isInteger(n(next).character.relationshipToPlayer[key])).toBe(true); expect(n(next).character.relationshipToPlayer.familiarity).toBe(12.5);
  }
});
it('keeps the corrected End Week roster detachment contract', () => { // S020
  const s = fixture(2); n(s).secret = { id: 'spy', sinceWeek: 30, revealed: false, answer: null };
  n(s, 1).arc = n(s).arc; n(s, 1).secret = n(s).secret; n(s, 1).interaction = n(s).interaction; n(s, 1).character.needs = n(s).character.needs; n(s, 1).character.emotions = n(s).character.emotions; n(s, 1).life.history = n(s).life.history;
  const before = structuredClone(s), text = bytes(s), result = end(s), control = end(imported(s)); expect(result).toStrictEqual(control); expect(s).toStrictEqual(before); expect(bytes(s)).toBe(text);
  expect(n(result.next).arc).not.toBe(n(result.next, 1).arc); expect(n(result.next).secret).not.toBe(n(result.next, 1).secret); expect(n(result.next).interaction).not.toBe(n(result.next, 1).interaction); expect(n(result.next).character.needs).not.toBe(n(result.next, 1).character.needs); expect(n(result.next).character.emotions).not.toBe(n(result.next, 1).character.emotions); expect(n(result.next).life.history).not.toBe(n(result.next, 1).life.history);
});
it('owns secret answer records independently of other NPCs', () => { // S021
  const s = ready('spy', 2); n(s, 1).secret = n(s).secret; n(s, 1).character.relationshipToPlayer = n(s).character.relationshipToPlayer; n(s, 1).life.history.counters = n(s).life.history.counters;
  const before = structuredClone(s), text = bytes(s), result = ok(s, 'ANSWER_SECRET', fields(s)), control = ok(imported(s), 'ANSWER_SECRET', fields(s));
  expect(result).toStrictEqual(control); expect(n(result.next).character.relationshipToPlayer.trust).toBe(60); expect(n(result.next).secret!.answer).toBe('accept'); expect(n(result.next).life.history.counters).toStrictEqual({ 'secret.accept': 1 });
  expect(n(result.next, 1)).toStrictEqual(n(s, 1)); expect(n(result.next, 1).character.relationshipToPlayer.trust).toBe(50); expect(n(result.next, 1).secret!.answer).toBe(null); expect(n(result.next, 1).life.history.counters).toStrictEqual({}); expect(s).toStrictEqual(before); expect(bytes(s)).toBe(text);
});
it('refuses counter and Money overflow without partial effects', () => { // S022
  const counter = ready(); n(counter).life.history.counters['secret.accept'] = Number.MAX_SAFE_INTEGER;
  const money = ready(); money.player.purse.moneyMilli = Number.MAX_SAFE_INTEGER;
  for (const [state, answer] of [[counter, 'accept'], [money, 'use']] as const) {
    const saved = imported(state), beforeRows = JSON.stringify(sessionToRecords('main', saved)); deny(saved, 'EXECUTION_ERROR', { answer }); expect(JSON.stringify(sessionToRecords('main', saved))).toBe(beforeRows);
  }
});
it('reports reveals after arcs and omits empty optional fields', () => { // S023
  revealApi(); const s = withSecret(fixture(), 'spy', false); n(s).arc.stageWeek = 20; n(s).character.relationshipToPlayer.familiarity = 20;
  const saved = imported(s), result = end(saved), report = result.report!.interactions!, npcId = n(s).character.id;
  expect(report).toStrictEqual({ actions: [], requests: [], expired: [], arcs: [{ npcId, stage: 1, road: null }], secrets: [npcId] });
  expect(Object.keys(report)).toStrictEqual(['actions', 'requests', 'expired', 'arcs', 'secrets']); expect([report, report.actions, report.requests, report.expired, report.arcs, report.arcs![0], report.secrets].map(Object.isFrozen)).toStrictEqual([true, true, true, true, true, true, true]);
  const next = end(ok(result.next, 'NEXT_WEEK').next); expect(next.report!.interactions).toBe(undefined);
  const completion = withSecret(fixture(), 'spy', false); n(completion).arc = { stage: 4, stageWeek: 20, road: 'dark' }; n(completion).life.mind = 60; n(completion).character.relationshipToPlayer.affection = 75;
  const full = end(imported(completion)).report!.interactions!; expect(Object.keys(full)).toStrictEqual(['actions', 'requests', 'expired', 'arcs', 'trait', 'secrets']); expect(full.trait).toStrictEqual({ road: 'dark', tier: 1 }); expect(Object.isFrozen(full.trait)).toBe(true);
});
it('reads Trust and Mind from the completed earlier steps', () => { // S024
  revealApi();
  for (const expiry of [false, true]) {
    const s = withSecret(fixture(2), 'spy', false); n(s).arc = { stage: 3, stageWeek: 20, road: null }; n(s).life.mind = 41; n(s, 1).life.mind = 39; n(s).household.obedience = 0; n(s).character.relationshipToPlayer.affection = 65;
    n(s).household.notice = expiry ? 'request' : null; const [a, b] = s.npcs.map(npc => npc.character.id).sort(); s.bonds = [{ a, b, closeness: 61, rivalry: 0, lovers: false, since: 1 }];
    const result = end(imported(s)); expect(n(result.next).character.relationshipToPlayer.affection).toBe(expiry ? 62 : 65); expect(n(result.next).life.mind).toBe(40);
    expect(n(result.next).arc).toStrictEqual({ stage: expiry ? 3 : 4, stageWeek: expiry ? 20 : 31, road: expiry ? null : 'light' }); expect(result.report!.interactions!.secrets).toStrictEqual([n(s).character.id]);
  }
  const s = ready(); n(s).character.relationshipToPlayer.trust = 30; s.player.purse.moneyMilli = 0; s.player.character.skills.negotiation = 100;
  const accepted = ok(imported(s), 'ANSWER_SECRET', fields(s)).next; expect(n(accepted).character.relationshipToPlayer.trust).toBe(40); expect(n(accepted).secret).toStrictEqual({ id: 'spy', sinceWeek: 1, revealed: true, answer: 'accept' });
  // An answered secret cannot reveal again. This separate, valid imported
  // unrevealed probe carries the command's resulting Trust into the next tick.
  const probe = structuredClone(accepted); n(probe).secret = { id: 'spy', sinceWeek: 28, revealed: false, answer: null }; roll(0);
  const result = end(imported(probe)); expect(result.report!.interactions!.secrets).toStrictEqual([n(probe).character.id]);
  n(probe).character.relationshipToPlayer.trust = 39; expect(end(imported(probe)).report!.interactions?.secrets).toBe(undefined);
  expect(n(accepted).secret!.answer).toBe('accept');
});
it('keeps complete debtor diagnostics and original stored bytes', async () => { // S025
  const s = ready('debtor'); s.player.purse.moneyMilli = 5999; const saved = imported(s), before = bytes(saved), rows = JSON.stringify(sessionToRecords('main', saved)), store = createMemoryGameStore();
  await store.replaceSlot('main', sessionToRecords('main', saved)); const stored = JSON.stringify(await store.read('main'));
  expect(call(saved, 'ANSWER_SECRET', fields(saved))).toStrictEqual({ success: false, error: { code: 'NO_MONEY', message: 'Not enough Money.' } });
  expect(bytes(saved)).toBe(before); expect(JSON.stringify(sessionToRecords('main', saved))).toBe(rows); expect(JSON.stringify(await store.read('main'))).toBe(stored);
});

it('AstraC28: secret effects preserve counters shared with the opening relationship', () => { // S026
  const s = ready('spy');
  n(s).life.history.counters = n(s).character.relationshipToPlayer as unknown as Record<string, number>;
  const before = structuredClone(s), text = bytes(s), decoded = imported(s);
  const live = ok(s, 'ANSWER_SECRET', fields(s)), reloaded = ok(decoded, 'ANSWER_SECRET', fields(decoded));
  expect(s).toStrictEqual(before); expect(bytes(s)).toBe(text);
  expect(n(live.next).life.history.counters.trust).toBe(50);
  expect(n(live.next).life.history.counters).toStrictEqual({ ...before.npcs[0].life.history.counters, 'secret.accept': 1 });
  expect(n(live.next).character.relationshipToPlayer.trust).toBe(60);
  expect(live).toStrictEqual(reloaded); expect(bytes(live.next)).toBe(bytes(reloaded.next));
});
