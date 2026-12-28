import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { BASELINE_KINDS, captureMainBaseline, compareMainScenario, mainFixture } from './fixtures/p7e-e2-path-diff.js';

// Only the seeded stream primitive is doubled. State, rules, codecs and the dispatcher stay real.
const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>();
  original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
// The replay pins here predate the D3 outfits; the older Market pool keeps their bytes.
vi.mock('../../../core/src/data/items.json', async load => (await import('./fixtures/legacy-outfits.js')).legacyOutfitItems(load));
vi.mock('../../../core/src/data/recipes.json', async load => (await import('./fixtures/legacy-outfits.js')).legacyOutfitRecipes(load));
const modules = import.meta.glob('../npc-ntr-week.ts', { eager: true });
const weekModule = Object.values(modules)[0] ?? {};
type S = core.CharacterLifeSessionState;
type N = S['npcs'][number];
type Line = { npcId: string; line: string; text: string };
type NtrStep = (session: S, input: { week: number; seed: number }) => Line[] | undefined;
const npc = (s: S, index = 0) => s.npcs[index];
const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
function api<T>(name: string, ...args: unknown[]): T {
  const fn = Reflect.get(core, name);
  expect(typeof fn, 'E2A target: public core rule ' + name).toBe('function');
  return (fn as (...values: unknown[]) => T)(...args);
}
function fixture(count = 1): S {
  const s = mainFixture('hall-39', count);
  for (const n of s.npcs) {
    Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    n.interaction = core.createNpcInteraction(); n.life.history = { counters: {}, recent: [] }; n.body = {};
    for (const part of Object.keys(n.life.sexExp) as core.SexPart[]) n.life.sexExp[part] = { level: 'novice', exp: 0 };
    n.ntr = core.emptyNtr();
  }
  return s;
}
function step(source: S, change?: (closing: S) => void) {
  expect(core.isLiveCharacterLifeSessionState(source), 'Complete valid Planning fixture before the NTR step').toBe(true);
  const before = JSON.stringify(source), session = structuredClone(source);
  session.npcs = session.npcs.map(n => structuredClone(n));
  session.city.world.week++; session.city.phase = 'report'; change?.(session);
  const fn = Reflect.get(weekModule, 'runNtrStep');
  expect(typeof fn, 'E2A target: runNtrStep export').toBe('function');
  const lines = (fn as NtrStep)(session, input(session)) ?? [];
  expect(JSON.stringify(source)).toBe(before);
  return { session, lines };
}
function rolls(values: Partial<Record<'plan' | 'regular' | 'extra' | 'skip', number[]>>, onDraw?: (key: string, position: number, value: number) => void) {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const key = (['plan', 'regular', 'extra', 'skip'] as const).find(prefix => salt.startsWith('ntr-' + prefix + ':'));
    if (!key) return original.random!(seed, salt);
    const row = values[key] ?? (key === 'extra' ? [0, 0.999999] : [0.999999]); let index = 0;
    return () => { const value = row[index++] ?? 0.999999; onDraw?.(key, index, value); return value; };
  });
}
function regulars(n: N, values: [number, number][]) {
  const ids = ['r1', 'r2', 'r3'] as const, names = ['Aldric', 'Bram', 'Corwin'];
  values.forEach(([live, floor], index) => {
    n.ntr.regulars.push({ id: ids[index], name: names[index], socialClass: 'makers' });
    n.ntr.lanes.push({ id: ids[index], live, core: floor });
  });
}
function due(s: S, kind: core.NtrEventKind = 'harassment', part: core.SexPart = 'mouth', laneId: core.LaneId = 'strangers') {
  npc(s).ntr.planned = { week: s.city.world.week, kind, laneId, venue: kind === 'harassment' ? 'post' : 'slum', part, absent: kind === 'encounter' };
}
function body(part: string, act: string, partner: string, how: 'cheating' | 'shared' = 'cheating', extra?: string) {
  return { [part]: { acts: { [act]: { [partner]: 1 }, ...(extra ? { [extra]: { [partner]: 1 } } : {}) },
    how: { together: 0, cheating: how === 'cheating' ? extra ? 2 : 1 : 0, shared: how === 'shared' ? extra ? 2 : 1 : 0 } } };
}
function reloaded(s: S): S {
  const encoded = serializeCharacterLifeSave(s); expect(encoded.success).toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text); expect(decoded.success).toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state).toStrictEqual(s); return decoded.state;
}
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

if (process.env.P7E_E2_CAPTURE_MAIN === '1') it('E2A_BASELINE_CAPTURE freezes complete pinned-main bytes once', () => {
  const result = captureMainBaseline(); expect(result.scenarios).toBe(4); expect(result.steps).toBe(28);
  process.stdout.write('E2A_MAIN_BASELINE ' + JSON.stringify(result) + '\n');
});
it.each(BASELINE_KINDS)('E2A_BASELINE %s gives complete main result bytes', id => {
  expect(compareMainScenario(id)).toBe(({ zero: 8, mansion: 7, 'hall-39': 7, mixed: 6 })[id]);
});
it.each([[0, 'pure'], [24, 'pure'], [25, 'curious'], [49, 'curious'], [50, 'willing'], [74, 'willing'], [75, 'corrupted'], [100, 'corrupted']] as const)(
  'E2A_TIER Live %i is %s', (live, tier) => { expect(api('ntrTier', live)).toBe(tier); });
it('E2A_LEVEL uses the highest lane and ordinal lane order for ties', () => {
  const s = fixture(); regulars(npc(s), [[10, 0], [75, 0], [75, 0]]);
  expect(api('npcLevel', npc(s).ntr)).toStrictEqual({ tier: 'corrupted', laneId: 'r2' });
});
it.each([[39, 39, false], [39, 40, false], [40, 40, true], [40, 41, true]] as const)(
  'E2A_GATE Hall bond %i/%i gives %s', (affection, attraction, want) => {
    const s = fixture(); Object.assign(npc(s).character.relationshipToPlayer, { affection, attraction });
    expect(api('onRoute', s, npc(s))).toBe(want);
  });
it('E2A_GATE Mansion closes even at bond 100', () => {
  const s = mainFixture('mansion'); Object.assign(npc(s).character.relationshipToPlayer, { affection: 100, attraction: 100 });
  expect(api('onRoute', s, npc(s))).toBe(false);
});
it.each([[0, 2, 30, 40, 21], [25, 3, 35, 75, 36.25], [75, 20, 100, 100, 70]] as const)(
  'E2A_CHANCE tier Live %i uses exact arithmetic and cap', (live, neglected, corruption, arousal, want) => {
    const s = fixture(); npc(s).ntr.lanes[0].live = live; npc(s).interaction.weeksNeglected = neglected;
    s.city.society!.corruption = corruption; npc(s).life.arousal = arousal;
    expect(api('planChancePercent', s, npc(s))).toBe(want);
  });
it('E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes', () => {
  const s = mainFixture('hall-39', 1); npc(s).ntr.lanes[0] = { id: 'strangers', live: 10, core: 4 };
  const expected = structuredClone(s); expected.city.world.week++; expected.city.phase = 'report'; expected.npcs[0].ntr.lanes[0].live = 8;
  rolls({ plan: [0, 0, 0, 0, 0] }); const result = step(s);
  expect(result).toStrictEqual({ session: expected, lines: [] });
});
it('E2A_CLOSED expired bond cancels the pending plan and choice without a gain', () => {
  const s = fixture(); due(s); npc(s).ntr.choice = 'peek'; npc(s).ntr.lanes[0] = { id: 'strangers', live: 35, core: 8 };
  const r = step(s, closing => Object.assign(npc(closing).character.relationshipToPlayer, { affection: 38, attraction: 40 }));
  expect(npc(r.session).ntr).toStrictEqual({ ...npc(s).ntr, lanes: [{ id: 'strangers', live: 33, core: 8 }], planned: null, choice: null });
  expect(npc(r.session).body).toStrictEqual({}); expect(npc(r.session).life.history).toStrictEqual(npc(s).life.history); expect(r.lines).toStrictEqual([]);
});
it('E2A_SETTLE no event settles every lane by two without lowering Core', () => {
  const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 5, core: 4 }; regulars(npc(s), [[20, 2], [8, 8]]);
  rolls({}); const r = step(s);
  expect(npc(r.session).ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 4 }, { id: 'r1', live: 18, core: 2 }, { id: 'r2', live: 8, core: 8 }]);
});
it.each([[0.099999, true], [0.1, false]] as const)('E2A_PLAN chance edge %s plans %s', (draw, yes) => {
  const s = fixture(); rolls({ plan: [draw, 0, 0, 0, 0] }); const r = step(s), n = npc(r.session);
  expect(n.ntr.planned).toStrictEqual(yes ? { week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false } : null);
  expect(r.lines).toStrictEqual(yes ? [{ npcId: n.character.id, line: 'warning', text: `Someone keeps lingering near ${n.character.name} at the Retainers' Hall.` }] : []);
});
it.each([[0, 'mouth'], [0.25, 'breast'], [0.5, 'vagina'], [0.75, 'ass']] as const)(
  'E2A_PLAN Pure reserves five draws and picks harassment part at %s', (draw, part) => {
    const s = fixture(); rolls({ plan: [0, 0, 0, 0.8, draw] }); const r = step(s);
    expect(npc(r.session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part, absent: false });
  });
it.each([[25, 0.499999, 'encounter'], [25, 0.5, 'harassment'], [50, 0.699999, 'encounter'], [50, 0.7, 'harassment'],
  [75, 0.849999, 'encounter'], [75, 0.85, 'harassment']] as const)('E2A_PLAN Live %i kind edge %s is %s', (live, draw, kind) => {
  const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live, core: live }; rolls({ plan: [0, draw, 0, 0.999999, 0] });
  expect(npc(step(s).session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind, laneId: 'strangers', venue: kind === 'encounter' ? 'slum' : 'post', part: kind === 'encounter' ? 'hand' : 'mouth', absent: kind === 'encounter' });
});
it.each([[0, 'strangers'], [10 / 120, 'r1'], [50 / 120, 'r2'], [0.999999, 'r2']] as const)(
  'E2A_PLAN Live plus ten lane weighting at %s selects %s', (draw, laneId) => {
    const s = fixture(); regulars(npc(s), [[30, 30], [60, 60]]); rolls({ plan: [0, 0.999999, draw, 0, 0] });
    expect(npc(step(s).session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'harassment', laneId, venue: 'post', part: 'mouth', absent: false });
  });
it('E2A_PLAN preserves a future event and choice without early resolution or duplicate warning', () => {
  const s = fixture(); due(s); npc(s).ntr.planned!.week++; npc(s).ntr.choice = 'peek'; rolls({ plan: [0, 0, 0, 0, 0] });
  const r = step(s); expect(npc(r.session).ntr).toStrictEqual(npc(s).ntr); expect(npc(r.session).body).toStrictEqual({}); expect(r.lines).toStrictEqual([]);
});
it('E2A_WARNING uses the actual post name, never a selected regular name', () => {
  const s = fixture(); (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); regulars(npc(s), [[50, 50]]); rolls({ plan: [0, 0.999999, 0.999999, 0, 0] });
  const r = step(s); expect(r.lines).toStrictEqual([
    { npcId: npc(s).character.id, line: 'tierUp', text: npc(s).character.name + ': "I don\'t need you to wait up for me."' },
    { npcId: npc(s).character.id, line: 'warning', text: `Someone keeps lingering near ${npc(s).character.name} at the Farm.` },
  ]);
});
it('E2B1_REGULAR unposted Live 0 uses the paired 0.099999/0.1 edge with exact history', () => {
  const actual = [0.099999, 0.1].map(draw => {
    const s = fixture(); due(s); const society = s.city.society!;
    society.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 }, merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
    for (const cohort of s.city.world.settlements[s.city.world.activeSettlementId!].cohorts) cohort.count = 0;
    s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count = 100;
    s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
    npc(s).life.history.counters['sex.mouth.outsider'] = 2;
    npc(s).body = { mouth: { acts: { earlier: { strangers: 2 } }, how: { together: 0, cheating: 2, shared: 0 } } };
    rolls({ regular: [draw, 0, 0] }); const n = npc(step(s).session);
    return { regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body };
  });
  expect(actual).toStrictEqual([
    { regulars: [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }],
      lanes: [{ id: 'strangers', live: 0, core: 0 }, { id: 'r1', live: 4, core: 1 }],
      body: { mouth: { acts: { earlier: { strangers: 2 }, kissing: { r1: 1 } }, how: { together: 0, cheating: 3, shared: 0 } } } },
    { regulars: [], lanes: [{ id: 'strangers', live: 4, core: 1 }],
      body: { mouth: { acts: { earlier: { strangers: 2 }, kissing: { strangers: 1 } }, how: { together: 0, cheating: 3, shared: 0 } } } },
  ]);
});
it('E2A_REGULAR caps named men at three without replacing their records or history', () => {
  const s = fixture(); regulars(npc(s), [[0, 0], [0, 0], [0, 0]]); due(s); rolls({ regular: [0, 0, 0] }); const n = npc(step(s).session);
  expect(n.ntr.regulars).toStrictEqual(npc(s).ntr.regulars); expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 1 }, { id: 'r1', live: 0, core: 0 }, { id: 'r2', live: 0, core: 0 }, { id: 'r3', live: 0, core: 0 }]);
  expect(n.body).toStrictEqual(body('mouth', 'kissing', 'strangers'));
});
it.each([['mouth', 'kissing'], ['breast', 'groped'], ['vagina', 'groped'], ['ass', 'groped']] as const)(
  'E2A_HARASS %s writes %s once with the cheating sum', (part, act) => {
    const s = fixture(); due(s, 'harassment', part); rolls({}); const n = npc(step(s).session);
    expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 4, core: 1 }]);
    expect([n.life.stress, n.life.arousal]).toStrictEqual([3, 10]); expect(n.body).toStrictEqual(body(part, act, 'strangers'));
    expect(n.life.history.counters).toStrictEqual({}); expect(n.life.sexExp).toStrictEqual(npc(s).life.sexExp);
    expect([n.ntr.planned, n.ntr.choice]).toStrictEqual([null, null]);
  });
it.each([[80, 3, 4], [80, 4, 6], [60, 5, 4], [60, 6, 6], [40, 9, 4], [40, 10, 6]] as const)(
  'E2A_HARASS bond %i neglected %i gains Live %i', (bond, neglected, gain) => {
    const s = fixture(); Object.assign(npc(s).character.relationshipToPlayer, { affection: bond, attraction: bond }); npc(s).interaction.weeksNeglected = neglected;
    due(s); rolls({}); expect(npc(step(s).session).ntr.lanes).toStrictEqual([{ id: 'strangers', live: gain, core: 1 }]);
  });
it('E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious', () => {
  const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 99, core: 99 }; npc(s).life.stress = 99; npc(s).life.arousal = 99; due(s); rolls({});
  const n = npc(step(s).session); expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 100, core: 100 }]); expect([n.life.stress, n.life.arousal]).toStrictEqual([99, 100]);
});
it.each([['hand', 'handjob'], ['mouth', 'oral'], ['breast', 'breastPlay'], ['vagina', 'sex'], ['ass', 'anal']] as const)(
  'E2A_ENCOUNTER %s writes %s and exact Leave outcomes', (part, act) => {
    const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 0 }; npc(s).life.arousal = 60; npc(s).character.needs.intimacy = 10; npc(s).character.emotions.shame = 0;
    due(s, 'encounter', part); rolls({ extra: [0, 0.999999] }); const r = step(s), n = npc(r.session);
    expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 31, core: 1 }]); expect([n.life.arousal, n.character.needs.intimacy, n.character.emotions.shame]).toStrictEqual([0, 100, 5]);
    expect(n.life.sexExp).toStrictEqual({ ...npc(s).life.sexExp, [part]: { level: 'novice', exp: 5 } });
    expect(n.life.history.counters).toStrictEqual({ ['sex.' + part + '.outsider']: 1 }); expect(n.body).toStrictEqual(body(part, act, 'strangers'));
    expect([n.ntr.planned, n.ntr.choice, r.session.city.society!.corruption]).toStrictEqual([null, null, 0]);
  });
it.each([['mouth', 'oral', 'swallow', 0.299999, true], ['mouth', 'oral', 'swallow', 0.3, false], ['vagina', 'sex', 'creampie', 0.299999, true], ['vagina', 'sex', 'creampie', 0.3, false]] as const)(
  'E2A_EXTRA %s %s %s edge %s creates %s', (part, act, extra, draw, yes) => {
    const s = fixture(); due(s, 'encounter', part); rolls({ extra: [0.999999, draw] }); const n = npc(step(s).session);
    expect(n.life.sexExp[part]).toStrictEqual({ level: 'novice', exp: 10 }); expect(n.body).toStrictEqual(body(part, act, 'strangers', 'cheating', yes ? extra : undefined));
    expect(n.life.history.counters).toStrictEqual({ ['sex.' + part + '.outsider']: 1 });
  });
it('E2A_DARK four encounters cap city corruption gain at three per week', () => {
  const s = fixture(4); for (const n of s.npcs) { n.life.mind = 100; n.character.emotions.shame = 0; n.ntr.planned = { week: s.city.world.week, kind: 'encounter', laneId: 'strangers', venue: 'slum', part: 'hand', absent: true }; }
  s.city.society!.corruption = 0; rolls({}); const r = step(s);
  expect(r.session.city.society!.corruption).toBe(3); expect(r.session.npcs.map(n => n.character.emotions.shame)).toStrictEqual([0, 0, 0, 0]);
});
it.each(['harassment', 'encounter'] as const)('E2A_SHARED approved %s raises Sharing and the shared body bucket', kind => {
  const s = fixture(); due(s, kind, 'mouth'); npc(s).ntr.boundaries.strangers = { harassment: true, encounter: true }; rolls({}); const n = npc(step(s).session);
  expect(n.ntr.lanes).toStrictEqual([{ id: 'strangers', live: 0, core: 0 }]); expect(n.ntr.sharing).toStrictEqual({ live: kind === 'harassment' ? 4 : 6, core: 1 });
  expect(n.body).toStrictEqual(body('mouth', kind === 'harassment' ? 'kissing' : 'oral', 'strangers', 'shared')); expect(n.ntr.confrontations).toStrictEqual([]);
});
it('E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings', () => {
  const s = fixture(3); const first = step(reloaded(s)), second = step(reloaded(s)); expect(second).toStrictEqual(first);
  const reverse = reloaded(s); reverse.npcs.reverse(); reverse.profiles.reverse(); reverse.bonds.reverse(); const actual = step(reverse);
  actual.session.npcs.reverse(); actual.session.profiles.reverse(); actual.session.bonds.reverse(); expect(actual).toStrictEqual(first);
});
it('E2A_STREAMS NTR cannot move existing seeded random cursors', () => {
  const s = fixture(); const salts = ['intent:2:x', 'bond-meet:2', 'lovers:2:a:b', 'secret-reveal:2:x', 'act:2:0:sexExp', 'item:2', 'crime:2', 'robbery:2'];
  const generatedBefore = core.generateNpc(42, 2, 'guild', 0);
  const live = salts.map(salt => original.random!(42, salt)), control = salts.map(salt => original.random!(42, salt));
  expect(live.map(draw => draw())).toStrictEqual(control.map(draw => draw())); vi.mocked(core.npcLifeRandom).mockClear(); step(s);
  expect(vi.mocked(core.npcLifeRandom).mock.calls.map(([, salt]) => salt)).toStrictEqual(['ntr-plan:' + (s.city.world.week + 1) + ':' + npc(s).character.id]);
  expect(live.map(draw => [draw(), draw(), draw()])).toStrictEqual(control.map(draw => [draw(), draw(), draw()]));
  expect(core.generateNpc(42, 2, 'guild', 0)).toStrictEqual(generatedBefore);
});
it('E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records', () => {
  const s = fixture(2); due(s); s.npcs[1].ntr = s.npcs[0].ntr; s.npcs[1].body = s.npcs[0].body;
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); const before = structuredClone(s), raw = { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week };
  const result = executeCharacterLifeCommand(s, raw); expect(result.success, 'E2A target: due plan resolves before closing-state validation').toBe(true);
  if (!result.success) throw Error(result.error.message);
  expect(s).toStrictEqual(before); expect(result.next.npcs[0].ntr === result.next.npcs[1].ntr).toBe(false); expect(result.next.npcs[0].body === result.next.npcs[1].body).toBe(false);
  expect([result.next.npcs[0].ntr.planned?.week ?? null, result.next.npcs[1].ntr.planned?.week ?? null].every(week => week === null || week === s.city.world.week + 1)).toBe(true);
});
it('E2A_REGULAR unposted Hall fallback uses Slum weights multiplied by city class population', () => {
  const s = fixture(); due(s); const society = s.city.society!;
  society.classes = { free: 10, makers: { common: 20, elite: 0 }, luminaries: { common: 30, elite: 0 }, merchants: { common: 40, elite: 0 }, bound: { free: 50, makers: 0, luminaries: 0, merchants: 0 } };
  const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts; for (const c of cohorts) c.count = 0; cohorts[0].count = 150;
  const histogram = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
  for (let i = 0; i < 29; i++) {
    rolls({ regular: [0, (i + 0.5) / 29, 0] }); const r = step(s);
    histogram[npc(r.session).ntr.regulars[0].socialClass]++;
  }
  expect(histogram).toStrictEqual({ free: 1, makers: 6, luminaries: 3, merchants: 4, bound: 15 });
});
it.each([1, 2])('E2A_REGULAR with %i existing men adds a successor without reusing a name', count => {
  const s = fixture(); regulars(npc(s), Array.from({ length: count }, () => [0, 0] as [number, number])); due(s);
  const society = s.city.society!; society.classes = { free: 0, makers: { common: 100, elite: 0 }, luminaries: { common: 0, elite: 0 }, merchants: { common: 0, elite: 0 }, bound: { free: 0, makers: 0, luminaries: 0, merchants: 0 } };
  const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts; for (const c of cohorts) c.count = 0; cohorts[0].count = 100;
  s.city.tiles.find(tile => tile.id === 'field-1')!.building!.workers = 0;
  rolls({ regular: [0, 0, 0] }); const n = npc(step(s).session), id = count === 1 ? 'r2' : 'r3';
  expect(n.ntr.regulars).toStrictEqual([...npc(s).ntr.regulars, { id, name: count === 1 ? 'Bram' : 'Corwin', socialClass: 'makers' }]);
  expect(n.body).toStrictEqual(body('mouth', 'kissing', id));
});
it('E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage', () => {
  const s = fixture(3); s.npcs.reverse(); s.profiles.reverse(); const stored = s.npcs.map(n => n.character.id); rolls({ plan: [0, 0, 0, 0, 0] });
  const r = step(s); expect(r.session.npcs.map(n => n.character.id)).toStrictEqual(stored);
  expect(r.session.npcs.map(n => n.ntr.planned)).toStrictEqual(s.npcs.map(() => ({ week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false })));
  const sorted = [...s.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0);
  expect(r.lines).toStrictEqual(sorted.map(n => ({ npcId: n.character.id, line: 'warning', text: `Someone keeps lingering near ${n.character.name} at the Retainers' Hall.` })));
});
it.each([[false, 0, 'tavern'], [false, 0.499999, 'tavern'], [false, 0.5, 'slum'], [true, 0, 'tavern'], [true, 1 / 3, 'brothel'], [true, 2 / 3, 'slum']] as const)(
  'E2A_VENUE Brothel built %s draw %s selects %s', (built, draw, venue) => {
    const s = fixture(); npc(s).ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 };
    s.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
    if (built) s.city.tiles.find(tile => tile.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
    rolls({ plan: [0, 0, 0, draw, 0] }); const r = step(s);
    expect(npc(r.session).ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'encounter', laneId: 'strangers', venue, part: 'hand', absent: true });
    const label = venue === 'tavern' ? 'Tavern' : venue === 'brothel' ? 'Brothel' : 'Slum';
    expect(r.lines).toStrictEqual([
      { npcId: npc(s).character.id, line: 'tierUp', text: npc(s).character.name + ': "Some of the men here look at me differently now."' },
      { npcId: npc(s).character.id, line: 'warning', text: `${npc(s).character.name} seems restless about the ${label}.` },
    ]);
  });
it('E2A_RELOAD a real seeded next-week plan repeats after a codec reload', () => {
  const s = fixture(); npc(s).interaction.weeksNeglected = 20;
  const first = step(reloaded(s)), second = step(reloaded(s));
  expect(npc(first.session).ntr.planned?.week).toBe(s.city.world.week + 1); expect(second).toStrictEqual(first);
});

function contactPopulation(s: S, counts: readonly [number, number, number, number, number]): void {
  const [free, makers, luminaries, merchants, bound] = counts;
  s.city.society!.classes = { free, makers: { common: makers, elite: 0 }, luminaries: { common: luminaries, elite: 0 },
    merchants: { common: merchants, elite: 0 }, bound: { free: bound, makers: 0, luminaries: 0, merchants: 0 } };
  const cohorts = s.city.world.settlements[s.city.world.activeSettlementId!].cohorts;
  for (const cohort of cohorts) cohort.count = 0;
  cohorts[0].count = free + makers + luminaries + merchants + bound;
}
const contactChances = [
  ['own post zero', 'field-1', 'post', 0, 0.249999, 0.25, 'free', 0, 4],
  ['unposted Live 4', null, 'post', 4, 0.109999, 0.11, 'makers', 2, 8],
  ['unposted Live 40', null, 'post', 40, 0.199999, 0.2, 'makers', 38, 44],
  ['unposted Live 100', null, 'post', 100, 0.349999, 0.35, 'makers', 98, 100],
  ['own post Live 4', 'field-1', 'post', 4, 0.259999, 0.26, 'free', 2, 8],
  ['own post Live 40', 'field-1', 'post', 40, 0.349999, 0.35, 'free', 38, 44],
  ['own post Live 100', 'field-1', 'post', 100, 0.499999, 0.5, 'free', 98, 100],
  ['quarter-percent stays unrounded', null, 'post', 1, 0.102499, 0.1025, 'makers', 0, 5],
  ['a real post gives no Tavern bonus', 'field-1', 'tavern', 0, 0.099999, 0.1, 'merchants', 0, 4],
] as const;
it.each(contactChances)('C16_CONTACT %s reads Live before gain with paired exact edges', (_name, post, venue, live, below, edge, socialClass, settled, gained) => {
  const actual = [below, edge].map(face => {
    const s = fixture(); contactPopulation(s, [100, 100, 100, 100, 100]);
    (npc(s).postTileId = post, Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); npc(s).ntr.lanes[0].live = live; due(s);
    npc(s).ntr.planned!.venue = venue;
    if (venue === 'tavern') s.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
    rolls({ regular: [face, 0, 0] }); const n = npc(step(s).session);
    return { regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body };
  });
  expect(actual).toStrictEqual([
    { regulars: [{ id: 'r1', name: 'Aldric', socialClass }],
      lanes: [{ id: 'strangers', live: settled, core: 0 }, { id: 'r1', live: 4, core: 1 }],
      body: body('mouth', 'kissing', 'r1') },
    { regulars: [], lanes: [{ id: 'strangers', live: gained, core: 1 }],
      body: body('mouth', 'kissing', 'strangers') },
  ]);
});
it('C16_POST_CLASSES uses basic, Makers, Merchants, Luminaries and Drug Store histograms', () => {
  const actual: Record<string, Record<string, number>> = {};
  for (const [typeId, tileId] of [['farm', 'field-1'], ['workshop', 'plain-2'], ['town-hall', 'service-1'], ['hospital', 'service-1'], ['drug-store', 'slum-1']]) {
    const s = fixture(); contactPopulation(s, [10, 20, 30, 40, 50]); (npc(s).postTileId = tileId, Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId);
    s.city.tiles.find(tile => tile.id === tileId)!.building = { typeId, level: 1, workers: 0, enabled: true }; due(s);
    const histogram = { free: 0, makers: 0, luminaries: 0, merchants: 0, bound: 0 };
    for (let i = 0; i < 29; i++) {
      rolls({ regular: [0, (i + 0.5) / 29, 0] }); const n = npc(step(s).session);
      histogram[n.ntr.regulars[0].socialClass]++;
    }
    actual[typeId] = histogram;
  }
  expect(actual).toStrictEqual({
    farm: { free: 5, makers: 0, luminaries: 0, merchants: 0, bound: 24 },
    workshop: { free: 0, makers: 29, luminaries: 0, merchants: 0, bound: 0 },
    'town-hall': { free: 0, makers: 0, luminaries: 0, merchants: 29, bound: 0 },
    hospital: { free: 0, makers: 0, luminaries: 29, merchants: 0, bound: 0 },
    'drug-store': { free: 1, makers: 6, luminaries: 3, merchants: 4, bound: 15 },
  });
});
it('C16_REGULAR_STREAM keeps face/class/name draws 1/2/3 when the new face threshold rejects', () => {
  const s = fixture(); due(s);
  const used: { position: number; value: number }[] = [];
  rolls({ regular: [0.2, 0.25, 0.75] }, (key, position, value) => {
    if (key === 'regular') used.push({ position, value });
  });
  vi.mocked(core.npcLifeRandom).mockClear(); const n = npc(step(s).session);
  expect(used).toStrictEqual([{ position: 1, value: 0.2 }, { position: 2, value: 0.25 }, { position: 3, value: 0.75 }]);
  expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('ntr-regular:'))).toStrictEqual([
    [42, 'ntr-regular:' + s.city.world.week + ':' + npc(s).character.id],
  ]);
  expect({ regulars: n.ntr.regulars, lanes: n.ntr.lanes, body: n.body }).toStrictEqual({
    regulars: [], lanes: [{ id: 'strangers', live: 4, core: 1 }], body: body('mouth', 'kissing', 'strangers'),
  });
});
