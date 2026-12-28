import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave, recordsToSession, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runNtrStep } from '../npc-ntr-week.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { resolveWorkshopOperation } from '../workshop-operation.js';
import { behaviourCheckpoint, mainFixture } from './fixtures/p7e-e2-path-diff.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
type N = core.WorldNpc;
type Lines = NonNullable<core.InteractionReport['ntr']>;
const streams = ['plan', 'regular', 'extra', 'skip', 'cover', 'caught', 'view', 'excuse', 'gossip', 'intervene'] as const;
type Stream = typeof streams[number];
type Trace = { salt: string; position: number; value: number };
const npc = (s: S, i = 0) => s.npcs[i];
function fixture(count = 1): S {
  const s = mainFixture('hall-39', count);
  s.player.needs.arousal = 0;
  for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80, respect: 60, trust: 80 });
    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
    Object.assign(n.character.emotions, { joy: 50, shame: 0, sadness: 0, jealousy: 0 });
    Object.assign(n.life, { mind: 0, stress: 20, lust: 0, arousal: 0, working: true, hobbies: ['reading', 'cooking'] });
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.interaction = core.createNpcInteraction(); n.ntr = core.emptyNtr(); n.body = {};
    n.life.history = { counters: {}, recent: [] };
    for (const part of Object.keys(n.life.sexExp) as core.SexPart[]) n.life.sexExp[part] = { level: 'novice', exp: 0 };
  }
  return s;
}
function level(n: N, live: number, tier: core.NtrTier): void {
  n.ntr.lanes[0] = { id: 'strangers', live, core: live }; n.ntr.lastTier = tier;
}
function due(s: S, index = 0, kind: core.NtrEventKind = 'encounter', venue: core.NtrVenue = 'slum'): void {
  npc(s, index).ntr.planned = { week: s.city.world.week, kind, laneId: 'strangers', venue, part: 'mouth', absent: kind === 'encounter' };
}
function situation(kind: core.NtrEventKind = 'encounter', venue: core.NtrVenue = 'slum'): S {
  const s = fixture(); level(npc(s), kind === 'encounter' ? 25 : 0, kind === 'encounter' ? 'curious' : 'pure');
  due(s, 0, kind, venue); npc(s).ntr.choice = 'peek'; return s;
}
function rolls(values: Partial<Record<Stream, readonly number[]>> = {}, trace: Trace[] = [], override?: (salt: string, key: Stream) => readonly number[] | undefined): Trace[] {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const key = streams.find(k => salt.startsWith('ntr-' + k + ':'));
    if (!key) return original.random!(seed, salt);
    const row = override?.(salt, key) ?? values[key] ?? (key === 'extra' ? [0, 0.999999] : key === 'view' ? [0, 0] : key === 'excuse' ? [0] : [0.999999]);
    let position = 0;
    return () => { const value = row[position++] ?? 0.999999; trace.push({ salt, position, value }); return value; };
  });
  return trace;
}
function closing(source: S): S {
  expect(core.isLiveCharacterLifeSessionState(source), 'E2B2 valid Planning setup').toBe(true);
  const next = structuredClone(source); next.npcs = next.npcs.map(n => structuredClone(n));
  next.city.world.week++; next.city.phase = 'report'; return next;
}
function step(source: S) {
  const before = JSON.stringify(source), next = closing(source);
  const lines = runNtrStep(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed }) ?? [];
  expect(JSON.stringify(source)).toBe(before); return { next, lines };
}
function line(n: N, kind: Lines[number]['line'], text: string): Lines[number] { return { npcId: n.character.id, line: kind, text }; }
function card(s: S, laneId: core.LaneId = 'strangers', kind: core.NtrEventKind = 'encounter') {
  return { id: 'ntr-' + s.city.world.week, laneId, kind, week: s.city.world.week };
}
function api<T>(name: string): T {
  const value: unknown = Reflect.get(core, name);
  expect(typeof value, 'E2B2 target export: ' + name).toBe('function'); return value as T;
}
function scene(s: S, view: string, identified: boolean, arousal: number) {
  const { next, lines } = step(s), after = npc(next);
  expect({ view: after.ntr.lastView, discovered: after.ntr.discovered, cards: after.ntr.confrontations,
    arousal: next.player.needs.arousal, plan: after.ntr.planned, choice: after.ntr.choice }).toStrictEqual({
    view, discovered: identified ? ['strangers'] : [], cards: [card(s)], arousal, plan: null, choice: null,
  });
  return { next, lines };
}
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it('E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls', () => {
  const cases = [
    [0, 'pure', 80, 80, 60, false, 80, 60], [25, 'curious', 80, 80, 60, false, 79, 60],
    [50, 'willing', 80, 80, 60, false, 79, 60], [75, 'corrupted', 80, 80, 60, false, 78, 59],
    [75, 'corrupted', 41, 40, 0, false, 40, 0], [75, 'corrupted', 41, 39, 60, false, 41, 59],
    [75, 'corrupted', 0, 80, 60, false, 0, 59], [75, 'corrupted', 39, 39, 60, false, 39, 60],
    [75, 'corrupted', 80, 80, 60, true, 80, 60],
  ] as const;
  rolls();
  const actual = cases.map(([live, tier, affection, attraction, respect, letGo]) => {
    const s = fixture(), n = npc(s); level(n, live, tier); n.ntr.letGo = letGo;
    Object.assign(n.character.relationshipToPlayer, { affection, attraction, respect });
    const r = step(s), a = npc(r.next);
    return [a.character.relationshipToPlayer.affection, a.character.relationshipToPlayer.respect];
  });
  expect(actual).toStrictEqual([[80, 60], [79, 60], [79, 60], [78, 59], [40, 0], [41, 59], [0, 59], [39, 60], [80, 60]]);
});

it.each([
  [54, 'privacy', 'impatient', 0, 39, false], [55, 'privacy', 'impatient', 0, 40, false],
  [64, 'privacy', 'impatient', 0, 49, false], [65, 'privacy', 'impatient', 0, 50, true],
  [39, 'novelty', 'proud', 0, 44, false], [45, 'roleplay', 'proud', 0, 45, false],
  [50, 'tenderness', 'greedy', 0, 45, false], [50, 'privacy', 'jealous', 0, 30, false],
  [50, 'privacy', 'lazy', 0, 30, false], [49, 'privacy', 'impatient', 3, 34, false],
  [50, 'privacy', 'impatient', 3, 65, true], [100, 'novelty', 'greedy', 3, 150, true],
] as const)('E2B2_STYLE Mind %i preference %s flaw %s caught %i gives score %i/public %s', (mind, preference, flaw, caught, score, visible) => {
  const s = fixture(), n = npc(s); n.life.mind = mind; n.ntr.caught = caught;
  n.household.will = { preference: { id: preference, strength: 100 }, flaw: { id: flaw, strength: 100 } };
  expect(api<(n: N) => number>('styleScore')(n)).toBe(score);
  expect(api<(n: N) => boolean>('isPublic')(n)).toBe(visible);
});

it.each([[0, 0.199999, true], [0, 0.2, false], [3, 0.499999, true], [3, 0.5, false]] as const)(
  'E2B2_COVER Light caught %i roll %s covered %s at the exact threshold', (caught, draw, covered) => {
    const s = situation(), n = npc(s); n.ntr.caught = caught; const trace = rolls({ cover: [draw] });
    const r = step(s), a = npc(r.next);
    expect({ view: a.ntr.lastView, discovered: a.ntr.discovered, cards: a.ntr.confrontations, arousal: r.next.player.needs.arousal }).toStrictEqual(
      covered ? { view: null, discovered: [], cards: [], arousal: 0 }
        : { view: 'both', discovered: ['strangers'], cards: [card(s)], arousal: 15 });
    expect(r.lines).toStrictEqual(covered
      ? [line(n, 'excuse', n.character.name + ' said she was helping at the Slum late.')]
      : [line(n, 'peeked', 'You watched through a boarded window in the alley.'),
        line(n, 'event', 'You saw ' + n.character.name + ' and a stranger clearly.'),
        line(n, 'confrontation', n.character.name + ' has an unanswered confrontation.')]);
    expect(trace.filter(t => t.salt.startsWith('ntr-cover:'))).toStrictEqual([
      { salt: 'ntr-cover:' + s.city.world.week + ':' + n.character.id, position: 1, value: draw }]);
    expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual(covered ? [] : [[1, 0], [2, 0]]);
  });

it.each([
  ['post', 0.499999, 0, 'both', true, 15], ['post', 0.5, 0, 'shadow', false, 5],
  ['tavern', 0.5, 0, 'blur', false, 10], ['brothel', 0.5, 0, 'blur', false, 10],
  ['slum', 0.5, 0, 'shadow', false, 5], ['slum', 0, 1 / 3, 'him', true, 10],
  ['slum', 0, 2 / 3, 'her', false, 15],
] as const)('E2B2_VIEW %s clear %s part %s yields %s identified %s arousal %i', (venue, clear, part, view, identified, arousal) => {
  const s = situation('encounter', venue);
  const trace = rolls({ view: [clear, part] }); scene(s, view, identified, arousal);
  expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual([[1, clear], [2, part]]);
});

it.each([[0, 0.149999, 1], [0, 0.15, 0], [3, 0, 3]] as const)(
  'E2B2_CAUGHT old %i draw %s becomes %i and does not change this events cover input', (old, draw, want) => {
    const s = situation(); npc(s).ntr.caught = old;
    const trace = rolls({ cover: [0.999999], caught: [draw] }); const r = step(s), n = npc(r.next);
    expect({ caught: n.ntr.caught, view: n.ntr.lastView }).toStrictEqual({ caught: want, view: 'both' });
    expect(r.lines.filter(row => row.line === 'caught')).toStrictEqual(draw < 0.15
      ? [line(npc(s), 'caught', npc(s).character.name + ' saw you watching.')] : []);
    expect(trace.filter(t => t.salt.startsWith('ntr-caught:'))).toStrictEqual([
      { salt: 'ntr-caught:' + s.city.world.week + ':' + n.character.id, position: 1, value: draw }]);
  });

it('E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal', () => {
  const s = situation(), n = npc(s); n.life.mind = 100; n.character.emotions.joy = 95; n.life.stress = 3; s.player.needs.arousal = 95;
  const trace = rolls({ cover: [0], caught: [0], view: [0.999999, 1 / 3] }); const r = scene(s, 'him', true, 100);
  expect([npc(r.next).character.emotions.joy, npc(r.next).life.stress, npc(r.next).ntr.caught]).toStrictEqual([100, 0, 0]);
  expect(trace.filter(t => /ntr-(cover|caught):/.test(t.salt))).toStrictEqual([]);
  expect(trace.filter(t => t.salt.startsWith('ntr-view:')).map(t => [t.position, t.value])).toStrictEqual([[1, 0.999999], [2, 1 / 3]]);
});

it.each([0, 1, 2] as const)('E2B2_HIDDEN Leave uses excuse %i with no view, identity or card', pick => {
  const s = situation(); npc(s).ntr.choice = null; rolls({ excuse: [(pick + 0.5) / 3] });
  const r = step(s), n = npc(s), copy = npc(r.next);
  expect(r.lines).toStrictEqual([line(n, 'excuse', [
    n.character.name + ' said she was helping at the Slum late.',
    n.character.name + ' said she lost track of time.', n.character.name + ' said a friend needed her.',
  ][pick])]);
  expect([copy.ntr.lastView, copy.ntr.discovered, copy.ntr.confrontations]).toStrictEqual([null, [], []]);
});

it.each(['leave', 'peek'] as const)('E2B2_APPROVED %s is open and never caught or confronted', choice => {
  const s = situation(), n = npc(s); n.ntr.choice = choice === 'peek' ? 'peek' : null;
  n.ntr.boundaries.strangers = { harassment: true, encounter: true };
  const trace = rolls({ cover: [0], caught: [0] }); const r = step(s), after = npc(r.next);
  expect(r.lines.filter(row => row.line === 'event')).toStrictEqual([line(n, 'event', choice === 'peek'
    ? 'You saw ' + n.character.name + ' and a stranger clearly.' : n.character.name + ' spent the night with a stranger at the Slum.')]);
  expect([after.ntr.lanes, after.ntr.sharing, after.ntr.confrontations, after.ntr.caught]).toStrictEqual([
    [{ id: 'strangers', live: 25, core: 25 }], { live: 6, core: 1 }, [], 0]);
  expect(trace.filter(t => /ntr-(cover|caught|gossip):/.test(t.salt))).toStrictEqual([]);
  expect(after.body.mouth).toStrictEqual({ acts: { oral: { strangers: 1 } }, how: { together: 0, cheating: 0, shared: 1 } });
});

it('E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card', () => {
  const s = situation(), n = npc(s); level(n, 75, 'corrupted'); n.ntr.letGo = true; n.ntr.choice = null;
  n.ntr.boundaries.strangers = { harassment: true, encounter: true }; rolls(); const r = step(s), after = npc(r.next);
  expect(r.lines).toStrictEqual([line(n, 'event', n.character.name + ' spent the night with a stranger at the Slum.')]);
  expect({ lane: after.ntr.lanes, sharing: after.ntr.sharing, cards: after.ntr.confrontations,
    relationship: [after.character.relationshipToPlayer.affection, after.character.relationshipToPlayer.respect] }).toStrictEqual({
    lane: [{ id: 'strangers', live: 81, core: 76 }], sharing: { live: 0, core: 0 }, cards: [], relationship: [80, 60] });
  expect(after.body.mouth).toStrictEqual({ acts: { oral: { strangers: 1 } }, how: { together: 0, cheating: 1, shared: 0 } });
});

it.each([[59, 0, false], [60, 0.249999, true], [60, 0.25, false]] as const)(
  'E2B2_GOSSIP closeness %i draw %s discovers %s once per event', (closeness, draw, found) => {
    const s = fixture(2), [a, b] = s.npcs; level(a, 25, 'curious'); due(s); a.ntr.choice = null;
    s.bonds = [{ a: a.character.id, b: b.character.id, closeness, rivalry: 0, lovers: false, since: 1 }];
    const trace = rolls({ gossip: [draw] }), r = step(s), n = npc(r.next);
    expect(r.lines.filter(row => row.npcId === a.character.id)).toStrictEqual(found
      ? [line(a, 'event', a.character.name + ' spent the night with a stranger at the Slum.'),
        line(a, 'confrontation', a.character.name + ' has an unanswered confrontation.')]
      : [line(a, 'excuse', a.character.name + ' said she was helping at the Slum late.')]);
    expect([n.ntr.discovered, n.ntr.confrontations]).toStrictEqual(found ? [['strangers'], [card(s)]] : [[], []]);
    expect(trace.filter(t => t.salt.startsWith('ntr-gossip:'))).toStrictEqual(closeness < 60 ? [] : [
      { salt: 'ntr-gossip:' + s.city.world.week + ':' + a.character.id, position: 1, value: draw }]);
  });

it('E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained', () => {
  const s = fixture(2), [a, b] = s.npcs; level(a, 25, 'curious'); due(s); a.ntr.choice = null;
  s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 59, rivalry: 0, lovers: false, since: 1 }];
  rolls({ gossip: [0] }); const next = closing(s), r = runInteractionWeek(next, { week: next.city.world.week, seed: 42 });
  expect({ cards: npc(next).ntr.confrontations, discovered: npc(next).ntr.discovered, bonds: next.bonds }).toStrictEqual({
    cards: [card(s)], discovered: ['strangers'], bonds: [{ ...s.bonds[0], closeness: 62 }],
  });
  expect(r.report!.ntr!.filter(row => row.npcId === a.character.id)).toStrictEqual([
    line(a, 'event', a.character.name + ' spent the night with a stranger at the Slum.'),
    line(a, 'confrontation', a.character.name + ' has an unanswered confrontation.')]);
});

it('E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip', () => {
  const s = fixture(3), n = npc(s); level(n, 25, 'curious'); due(s); n.ntr.choice = 'peek';
  n.ntr.confrontations = Array.from({ length: 5 }, (_, i) => ({ id: 'old-' + i, laneId: 'strangers', kind: 'encounter', week: 1 }));
  s.bonds = [{ a: n.character.id, b: npc(s, 1).character.id, closeness: 60, rivalry: 0, lovers: false, since: 1 },
    { a: n.character.id, b: npc(s, 2).character.id, closeness: 80, rivalry: 0, lovers: false, since: 1 }];
  const trace = rolls({ gossip: [0] }); const r = step(s);
  expect(npc(r.next).ntr.confrontations).toStrictEqual([...n.ntr.confrontations.slice(1), card(s)]);
  expect(r.lines.filter(row => row.line === 'confrontation')).toStrictEqual([
    line(n, 'confrontation', n.character.name + ' has an unanswered confrontation.')]);
  expect(trace.filter(t => t.salt.startsWith('ntr-gossip:')).map(t => t.position)).toStrictEqual([]);
});

it('E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions', () => {
  const s = situation('harassment', 'post'), n = npc(s); n.life.mind = 100;
  s.city.society!.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 },
    merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
  const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts;
  for (const c of cohorts) c.count = 0; cohorts[0].count = 100;
  s.city.tiles.find(t => t.id === 'field-1')!.building!.workers = 0;
  const trace = rolls({ regular: [0, 0, 0] }); const r = step(s);
  expect([npc(r.next).ntr.regulars, npc(r.next).ntr.discovered, npc(r.next).ntr.confrontations]).toStrictEqual([
    [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }], ['r1'], [card(s, 'r1', 'harassment')]]);
  expect(trace.filter(t => t.salt.startsWith('ntr-regular:')).map(t => [t.position, t.value])).toStrictEqual([[1, 0], [2, 0], [3, 0]]);
});

it('E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event', () => {
  const results = [0, 0.999999].map(draw => {
    const s = situation(); npc(s).ntr.choice = 'intervene'; const trace = rolls({ intervene: [draw] }); const r = step(s);
    return { lines: r.lines, lane: npc(r.next).ntr.lanes[0], visibility: trace.filter(t => /ntr-(cover|caught|view|gossip):/.test(t.salt)) };
  });
  const n = npc(situation());
  expect(results).toStrictEqual([
    { lines: [], lane: { id: 'strangers', live: 25, core: 25 }, visibility: [] },
    { lines: [line(n, 'excuse', n.character.name + ' said she was helping at the Slum late.')],
      lane: { id: 'strangers', live: 31, core: 26 }, visibility: [] },
  ]);
});

it('E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier', () => {
  const s = fixture(3); for (const n of s.npcs) level(n, 50, 'pure');
  Object.assign(npc(s, 2).character.relationshipToPlayer, { affection: 39, attraction: 39 });
  rolls(); const first = step(s);
  expect(first.lines).toStrictEqual(s.npcs.slice(0, 2).map(n => line(n, 'tierUp', n.character.name + ': "I don\'t need you to wait up for me."')));
  expect(first.next.npcs.map(n => n.ntr.lastTier)).toStrictEqual(['willing', 'willing', 'pure']);
  const next = structuredClone(first.next); next.city.phase = 'planning'; next.player.actions = core.createPlayerActionLog(next.city.world.week, false);
  expect(step(next).lines).toStrictEqual([]);
});

it('E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged', () => {
  const actual = [[60, 1, false, 0], [59, 1, false, 0], [60, 1, true, 0], [60, 1, false, 100], [60, 5, false, 0], [60, 0, false, 0]].map(([rivalry, count, self, strength]) => {
    const s = fixture(2), [a, b] = s.npcs; level(a, 50, 'willing'); a.character.emotions.jealousy = 20;
    a.household.will.flaw = { id: 'jealous', strength: strength as number };
    s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 10, rivalry: rivalry as number, lovers: false, since: 1 }];
    for (let i = 0; i < (count as number); i++) s.player.actions.entries.push({ seq: i, action: 'talk', npcId: b.character.id, outcome: 'done' });
    if (self) s.player.actions.entries.push({ seq: s.player.actions.entries.length, action: 'talk', npcId: a.character.id, outcome: 'done' });
    rolls(); const next = closing(s); runInteractionWeek(next, { week: next.city.world.week, seed: 42 });
    return [npc(next).character.emotions.jealousy, next.bonds[0].rivalry];
  });
  expect(actual).toStrictEqual([[22, 59], [21, 58], [21, 59], [24, 59], [25, 59], [15, 59]]);
});

it('E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits', () => {
  const actual = ['encounter', 'corrupted-skip', 'corrupted-work', 'letgo-skip', 'letgo-work', 'future', 'rest', 'training', 'closed'].map(mode => {
    const s = fixture(), n = npc(s); (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
    Object.assign(n.character.skills, { management: 81, technical: 79, medical: 61, combat: 41, negotiation: 21 });
    s.city.society!.items.equipped[n.character.id] = { necklace: { id: 1, defId: 'ledger-of-plenty' } };
    s.city.society!.items.nextItemId = 2;
    if (mode.startsWith('corrupted')) level(n, 75, 'corrupted');
    if (mode.startsWith('letgo')) { level(n, 75, 'corrupted'); n.ntr.letGo = true; }
    if (mode === 'encounter' || mode === 'future') { due(s); if (mode === 'future') n.ntr.planned!.week++; }
    if (mode === 'rest') n.life.working = false;
    if (mode === 'training') {
      s.city.society!.mansion.rooms.push({ id: 'room-4', typeId: 'training-yard', level: 1, furniture: [] });
      s.city.society!.mansion.nextRoomSeq = 5; n.household.training = 'technical';
    }
    if (mode === 'closed') { level(n, 75, 'corrupted'); Object.assign(n.character.relationshipToPlayer, { affection: 39, attraction: 39 }); }
    rolls({ skip: [mode.endsWith('skip') ? 0 : 0.999999] });
    const before = JSON.stringify(s), ctx = core.buildItemWeekContext(s);
    const again = core.buildItemWeekContext(s);
    expect(JSON.stringify(s)).toBe(before); expect(again).toStrictEqual(ctx);
    return { skills: Object.fromEntries(Object.entries(ctx.posts).map(([id,t])=>[id,t.members[0].skills])), traits: Object.fromEntries(Object.entries(ctx.posts).map(([id,t])=>[id,t.leadTraits])) };
  });
  const full = { 'field-1': { management: 85, technical: 91, medical: 61, combat: 41, negotiation: 21 } };
  expect(actual).toStrictEqual([
    { skills: {}, traits: {} }, { skills: {}, traits: {} }, { skills: full, traits: { 'field-1': ['ledger'] } },
    { skills: {}, traits: {} }, { skills: { 'field-1': { management: 59, technical: 63, medical: 42, combat: 28, negotiation: 14 } }, traits: { 'field-1': ['ledger'] } },
    { skills: full, traits: { 'field-1': ['ledger'] } }, { skills: {}, traits: {} }, { skills: {}, traits: {} },
    { skills: full, traits: { 'field-1': ['ledger'] } },
  ]);
});

it('E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling', () => {
  const actual = ['absent', 'distracted'].map(mode => {
    const s = fixture(), n = npc(s); (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
    Object.assign(n.character.skills, { management: 81, technical: 79, medical: 61, combat: 41, negotiation: 21 });
    for (const tile of s.city.tiles) if (tile.building?.typeId === 'farm') tile.building.workers = tile.id === 'field-1' ? 1 : 0;
    level(n, 75, 'corrupted'); n.ntr.letGo = true; if (mode === 'absent') due(s);
    s.city.society!.items.equipped[n.character.id] = { necklace: { id: 1, defId: 'ledger-of-plenty' } }; s.city.society!.items.nextItemId = 2;
    rolls(); const before = JSON.stringify(s), ctx = core.buildItemWeekContext(s);
    const expectedContext: core.ItemWeekContext = { ...ctx, posts: mode === 'absent' ? {} : { 'field-1': { members: [{ id: n.character.id, lead: true, skills: { management: 59, technical: 63, medical: 42, combat: 28, negotiation: 14 } }], rivals: [], leadTraits: ['ledger'] } } };
    const raw = resolveWorkshopOperation(s.city, s.npcs), prepared = resolveWorkshopOperation(s.city, expectedContext);
    expect(raw).toStrictEqual(prepared); expect(resolveWorkshopOperation(s.city, ctx)).toStrictEqual(prepared);
    expect(JSON.stringify(s)).toBe(before); return raw.stocks.wheat - raw.before.wheat;
  });
  expect(actual).toStrictEqual([2000, 2120]);
});

it('E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows', () => {
  const s = fixture(2); for (const n of s.npcs) { level(n, 25, 'curious'); n.life.mind = 100; }
  due(s); due(s, 1); npc(s).ntr.choice = 'peek'; npc(s, 1).ntr.choice = 'peek';
  const before = JSON.stringify(s); rolls();
  const moved = executeCharacterLifeCommand(s, { type: 'MOVE_NPC_HOME', npcId: npc(s).character.id,
    homeTileId: 'estate-1', roomId: 'room-3', expectedRevision: s.city.revision });
  expect(moved.success, 'Existing Mansion command setup').toBe(true); if (!moved.success) throw Error(moved.error.message);
  const r = step(moved.next);
  expect(r.lines.filter(row => row.line === 'confrontation').map(row => row.npcId)).toStrictEqual([npc(s, 1).character.id]);
  expect([npc(r.next).ntr.planned, npc(r.next).ntr.choice, npc(r.next).ntr.discovered]).toStrictEqual([null, null, []]);
  expect(JSON.stringify(s)).toBe(before);
});

it('E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher', () => {
  const s = fixture(2); level(npc(s), 25, 'curious'); due(s); npc(s).ntr.choice = 'peek';
  npc(s, 1).ntr = npc(s).ntr; npc(s, 1).body = npc(s).body;
  rolls(); const before = JSON.stringify(s), r = executeCharacterLifeCommand(s,
    { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week });
  expect(r.success, 'Existing valid aliased-state dispatch setup').toBe(true); if (!r.success) throw Error(r.error.message);
  expect(r.next.npcs.map(n => n.ntr.discovered)).toStrictEqual([['strangers'], ['strangers']]);
  expect([r.next.npcs[0].ntr === r.next.npcs[1].ntr, r.next.npcs[0].body === r.next.npcs[1].body]).toStrictEqual([false, false]);
  expect(JSON.stringify(s)).toBe(before);
});

it('E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage', () => {
  const s = fixture(2); for (const n of s.npcs) level(n, 25, 'curious'); due(s); due(s, 1);
  for (const n of s.npcs) n.ntr.choice = 'peek';
  rolls({}, [], (salt, key) => key === 'view' && salt.endsWith(npc(s, 1).character.id) ? [0, 2 / 3] : undefined);
  const r = step(s);
  expect(r.next.npcs.map(n => ({ view: n.ntr.lastView, discovered: n.ntr.discovered, cards: n.ntr.confrontations }))).toStrictEqual([
    { view: 'both', discovered: ['strangers'], cards: [card(s)] }, { view: 'her', discovered: [], cards: [card(s)] }]);
  const checkpoint = structuredClone(r.next);
  checkpoint.city.phase = 'planning'; checkpoint.player.actions = core.createPlayerActionLog(checkpoint.city.world.week, false);
  const encoded = serializeCharacterLifeSave(checkpoint); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded).toStrictEqual({ success: true, state: checkpoint });
  const stored = sessionToRecords('main', checkpoint); expect(recordsToSession(stored)).toStrictEqual(checkpoint);
  const reverse = structuredClone(s); reverse.npcs.reverse(); reverse.profiles.reverse(); reverse.bonds.reverse(); const again = step(reverse);
  again.next.npcs.reverse(); again.next.profiles.reverse(); again.next.bonds.reverse(); expect(again).toStrictEqual(r);
});

it('E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts', () => {
  const s = behaviourCheckpoint(); rolls({ cover: [0.999999], view: [0, 0] }); const r = step(s);
  expect({ peeked: r.lines.filter(row => row.line === 'peeked').length,
    cards: r.lines.filter(row => row.line === 'confrontation').length,
    letGoOpen: r.lines.filter(row => row.line === 'event' && npc(s, s.npcs.findIndex(n => n.character.id === row.npcId)).ntr.letGo).length,
  }).toStrictEqual({ peeked: 80, cards: 80, letGoOpen: 20 });
});
it.each(['collide', 'other'] as const)('E2B2_CARD_ID an older card id (%s) never suppresses the new confrontation after save/reload', mode => {
  const s = situation(), week = s.city.world.week;
  const old = { id: mode === 'collide' ? 'ntr-' + week : 'old', laneId: 'strangers' as const, kind: 'harassment' as const, week: week - 1 };
  npc(s).ntr.confrontations = [old];
  const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true); if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded).toStrictEqual({ success: true, state: s });
  if (!decoded.success) throw Error('E2B2_CARD_ID decode');
  rolls({ cover: [0.999999], view: [0, 0] });
  const { next, lines } = step(decoded.state), n = npc(next);
  expect(n.ntr.confrontations).toStrictEqual([old, { ...card(s), id: mode === 'collide' ? 'ntr-' + week + '-2' : 'ntr-' + week }]);
  expect(lines.filter(l => l.npcId === n.character.id && l.line === 'confrontation')).toHaveLength(1);
});

it('D2_Y11 affection81 protection is captured before the same-step tier loss to80', () => {
  const s = fixture(); level(npc(s), 25, 'curious'); npc(s).character.relationshipToPlayer.affection = 81;
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  const trace = rolls({ plan: [0, 0, 0, 0, 0] }), r = step(s);
  expect(npc(r.next).character.relationshipToPlayer.affection).toBe(80);
  expect(npc(r.next).ntr.planned).toMatchObject({ kind: 'harassment', laneId: 'strangers', part: 'mouth', venue: 'post', absent: false });
  expect(trace.filter(row => row.salt.startsWith('ntr-plan:')).map(row => row.position)).toStrictEqual([1, 2, 3, 4, 5]);
});
