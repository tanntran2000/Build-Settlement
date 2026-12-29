import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runIntentStep } from '../npc-bonds-week.js';
import { runBodyStep } from '../npc-body-week.js';
import * as ntrWeek from '../npc-ntr-week.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { populate, stock, town } from './acquisition-fixture.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
const parts: readonly core.SexPart[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
const tally = (): ntrWeek.NtrWeekTally => ({ cityGain: 0, harassed: new Map(), encounters: new Set() });
function fixture(count = 1, seed = 42): S {
  const s = town(seed); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1_000_000_000, food: 1_000_000, wheat: 1_000_000, wood: 1_000_000, iron: 1_000_000 });
  s.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); s.player.purse.moneyMilli = 1_000_000;
  for (const n of s.npcs) {
    n.condition = core.freshCondition(); n.body = {}; n.ntr = core.emptyNtr(); n.interaction = core.createNpcInteraction();
    (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); n.household.notice = null; n.household.obedience = 100;
    n.household.contract = { weeksLeft: 1000, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 20;
    Object.assign(n.character.relationshipToPlayer, { trust: 80, resentment: 0, fear: 0 });
    for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
    Object.assign(n.life, { stress: 100, mind: 20, working: false, arousal: 90, lust: 0, hobbies: ['reading', 'cooking'] });
    n.character.needs.intimacy = 100; n.character.needs.recognition = 100;
    n.life.history = { counters: {}, recent: [] }; n.intent = null; n.arc = { stage: 0, stageWeek: 1, road: null }; n.secret = null;
    for (const part of parts) n.life.sexExp[part] = { level: 'novice', exp: 0 };
  }
  valid(s); return s;
}
function valid(s: S) { expect(core.isLiveCharacterLifeSessionState(s), 'complete adult Planning checkpoint').toBe(true); }
function rolls(select: (salt: string) => readonly number[] | undefined = () => undefined) {
  const opened: string[] = [], draws = new Map<string, number>();
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    opened.push(salt); const values = select(salt), real = original.random!(seed, salt); let index = 0;
    return () => { draws.set(salt, (draws.get(salt) ?? 0) + 1); return values ? values[index++] ?? 0.999999 : real(); };
  }); return { opened, draws };
}
const input = (s: S) => ({ week: s.city.world.week + 1, seed: s.city.world.worldMetadata.worldSeed });
function body(s: S, facts = tally(), attended?: ReadonlySet<string>, worked?: ReadonlySet<string>) {
  valid(s); return runBodyStep(s, { ...input(s), attended, worked } as Parameters<typeof runBodyStep>[1], facts);
}
function interaction(s: S) {
  valid(s); const next = structuredClone(s); next.city.world.week++; next.city.phase = 'report';
  return runInteractionWeek(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed });
}
function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  valid(s); const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  expect(r.success, type + (r.success ? '' : ': ' + r.error.code)).toBe(true);
  if (!r.success) throw Error(r.error.message); return r;
}
function due(s: S, kind: core.NtrEventKind = 'encounter') {
  const n = s.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  n.ntr.planned = { week: s.city.world.week, kind, part: 'mouth', laneId: 'strangers', venue: kind === 'encounter' ? 'slum' : 'post', absent: kind === 'encounter' };
}
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it('D2_Y01 classifies the exact arousal and affection edges', () => {
  const fn = Reflect.get(core, 'hornyBand') as ((n: core.WorldNpc) => string | null) | undefined;
  expect(typeof fn, 'D2b hornyBand export').toBe('function'); const s = fixture(), n = s.npcs[0];
  for (const [arousal, affection, expected] of [[79, 100, null], [80, 81, 'loyal'], [80, 80, 'asks'], [80, 40, 'asks'], [80, 39, 'drifts']] as const) {
    n.life.arousal = arousal; n.character.relationshipToPlayer.affection = affection; expect(fn!(n)).toBe(expected);
  }
});
it.each([90, 91])('D2_Y02 loyal arousal %s halves once and changes no act, wear, body or report', arousal => {
  const s = fixture(), n = s.npcs[0]; n.life.arousal = arousal; n.character.relationshipToPlayer.affection = 81; n.interaction.weeksNeglected = 20;
  valid(s); expect(runIntentStep(s, { ...input(s), week: s.city.world.week })).toStrictEqual({ requests: [n.character.id], unasked: [] });
  const trace = rolls(), before = structuredClone(n); expect(body(s)).toStrictEqual([]);
  const wanted = structuredClone(before); wanted.life.arousal = 45; wanted.life.history.counters['self-relief'] = 1;
  expect(n).toStrictEqual(wanted); expect(trace.opened.some(salt => salt.startsWith('stray:'))).toBe(false);
});
it('D2_Y03 one remaining place goes to loyal before asks and normal, then old score and id', () => {
  const s = fixture(5), ids = s.npcs.map(n => n.character.id);
  for (const [i, n] of s.npcs.entries()) {
    Object.assign(n.character.relationshipToPlayer, { affection: [81, 40, 100, 100, 100][i], attraction: 100 });
    n.life.arousal = [80, 100, 79, 100, 100][i];
    if (i > 0) { n.life.working = true; n.life.stress = 50; n.character.needs.intimacy = 0; }
  }
  const reversed = structuredClone(s); reversed.npcs.reverse(); reversed.profiles.reverse();
  for (const candidate of [s, reversed]) {
    valid(candidate); const trace = rolls(); const r = runIntentStep(candidate, input(candidate));
    expect(r).toStrictEqual({ requests: [ids[3], ids[4], ids[0]], unasked: [ids[1], ids[2]] });
    expect(candidate.npcs.find(n => n.character.id === ids[0])!.intent!.id).toBe('rest');
    expect(trace.opened.filter(salt => salt.startsWith('intent:'))).toStrictEqual([]);
  }
});
it('D2_Y04 skips notices, consent lock and let-go; drifts keeps only an ordinary candidate', () => {
  for (const mode of ['renewal', 'lifelong', 'request', 'locked', 'letGo', 'drifts', 'ordinary', 'mansion'] as const) {
    const s = fixture(), n = s.npcs[0]; n.life.arousal = 100; n.character.relationshipToPlayer.affection = 81;
    if (['renewal', 'lifelong', 'request'].includes(mode)) { n.household.notice = mode as 'renewal' | 'lifelong' | 'request'; if (mode === 'renewal') n.household.contract!.weeksLeft = 0; }
    if (mode === 'locked') n.interaction.consentLocked = true;
    if (mode === 'letGo') n.ntr.letGo = true;
    if (mode === 'drifts' || mode === 'ordinary') n.character.relationshipToPlayer.affection = 39;
    if (mode === 'ordinary') { n.life.working = true; n.life.stress = 50; n.character.needs.intimacy = 0; n.character.relationshipToPlayer.attraction = 100; }
    if (mode === 'mansion') Object.assign(n.household, { home: 'estate-1', room: 'room-3' });
    valid(s); const r = runIntentStep(s, input(s));
    expect(r).toStrictEqual({ requests: mode === 'ordinary' ? [n.character.id] : [], unasked: [] });
    expect(n.intent!.id).toBe(mode === 'ordinary' ? 'seekPlayer' : 'rest');
  }
});
it('D2_Y04 reads the request band before a lover intent halves her arousal', () => {
  const s = fixture(2), [a, b] = s.npcs; for (const n of s.npcs) { n.life.working = true; n.life.stress = 0; n.life.arousal = 80; n.character.relationshipToPlayer.affection = 81; n.interaction.weeksNeglected = 3; }
  s.bonds = [{ a: a.character.id, b: b.character.id, closeness: 100, rivalry: 0, lovers: true, since: 1 }]; valid(s);
  const r = runIntentStep(s, input(s)); expect(r.requests).toStrictEqual([a.character.id, b.character.id]);
  expect(s.npcs.map(n => [n.intent!.id, n.life.arousal])).toStrictEqual([['seekNpcPartner', 40], ['seekNpcPartner', 40]]);
});
it.each([[5, 0, false], [6, 0.299999, true], [6, 0.3, false], [7, 0.349999, true], [7, 0.35, false], [14, 0.699999, true], [14, 0.7, false], [20, 0.699999, true], [20, 0.7, false]] as const)(
  'D2_Y05 neglect %s draw %s stray=%s with exactly four draws', (neglect, draw, hit) => {
    const s = fixture(), n = s.npcs[0]; n.interaction.weeksNeglected = neglect;
    const trace = rolls(salt => salt.startsWith('stray:') ? [draw, 0, 0, 0] : undefined); body(s);
    expect(n.ntr.strayed).toBe(hit); const salt = 'stray:' + s.city.world.week + ':' + n.character.id;
    expect(trace.draws.get(salt) ?? 0).toBe(neglect < 6 ? 0 : 4);
    expect(trace.opened.some(salt => salt.startsWith('ntr-extra:'))).toBe(false);
  });
it('D2_Y06 excludes Mansion, let-go and a resolved Encounter from stray draws', () => {
  for (const mode of ['mansion', 'letGo', 'encounter'] as const) {
    const s = fixture(), n = s.npcs[0], facts = tally(); n.interaction.weeksNeglected = 20;
    if (mode === 'mansion') Object.assign(n.household, { home: 'estate-1', room: 'room-3' });
    if (mode === 'letGo') n.ntr.letGo = true;
    if (mode === 'encounter') facts.encounters.add(n.character.id);
    const trace = rolls(() => [0, 0, 0, 0]); body(s, facts);
    expect(n.life.arousal).toBe(90); expect(n.ntr.strayed).toBe(false); expect(trace.opened).toStrictEqual([]);
  }
});
it('D2_Y06 updated neglect five becomes six; a stopped Encounter still permits a stray', () => {
  for (const stopped of [false, true]) {
    const s = fixture(), n = s.npcs[0]; n.interaction.weeksNeglected = 5;
    if (stopped) { due(s); n.ntr.choice = 'intervene'; }
    rolls(salt => salt.startsWith('stray:') ? [0, 0, 0, 0] : salt.startsWith('ntr-intervene:') ? [0] : salt.startsWith('ntr-plan:') ? [0.999999] : undefined);
    const r = interaction(s); expect(r.session.npcs[0].interaction.weeksNeglected).toBe(6); expect(r.session.npcs[0].ntr.strayed).toBe(true);
  }
});
it('D2_Y07 one silent Tavern act uses Strangers and no extra, even with all regulars occupied', () => {
  const s = fixture(), n = s.npcs[0]; s.city.tiles.find(t => t.id === 'service-1')!.building = { typeId: 'tavern', level: 1, workers: 0, enabled: true };
  n.ntr.regulars = [{ id: 'r1', name: 'Aldric', socialClass: 'makers' }, { id: 'r2', name: 'Bram', socialClass: 'free' }, { id: 'r3', name: 'Corwin', socialClass: 'merchants' }];
  n.ntr.lanes.push(...n.ntr.regulars.map(man => ({ id: man.id, live: 0, core: 0 })));
  valid(s); const before = structuredClone(n), facts = tally(), trace = rolls(salt => salt.startsWith('stray:') ? [0, 0, 0, 0] : undefined);
  const stray = Reflect.get(ntrWeek, 'runStray') as (s: S, n: core.WorldNpc, week: number, percent: number, seed: number, tally: ntrWeek.NtrWeekTally) => void;
  expect(typeof stray, 'D2b shared stray outcome entry point').toBe('function'); stray(s, n, s.city.world.week, 30, 42, facts);
  expect(n.ntr).toStrictEqual({ ...before.ntr, strayed: true, lanes: before.ntr.lanes.map(lane => lane.id === 'strangers' ? { ...lane, live: 6, core: 1 } : lane) });
  expect(n.life.arousal).toBe(0); expect(n.character.needs.intimacy).toBe(100); expect(n.character.emotions.shame).toBe(5);
  expect(n.body).toStrictEqual({ hand: { acts: { handjob: { strangers: 1 } }, how: { together: 0, cheating: 1, shared: 0 } } });
  expect(n.life.sexExp.hand).toStrictEqual({ level: 'novice', exp: core.NPC_NTR.outcomes.encounter.sexExp[0] });
  expect(n.life.history).toStrictEqual({ counters: { 'sex.hand.outsider': 1, strayed: 1 }, recent: [{ week: s.city.world.week, kind: 'Went looking for a man at the Tavern' }] });
  expect(parts.map(part => n.condition.parts[part].load)).toStrictEqual([2, 0, 0, 0, 0]);
  expect(trace.opened).toStrictEqual(['stray:' + s.city.world.week + ':' + n.character.id]); expect([...trace.draws.values()]).toStrictEqual([4]);
  expect(body(s, facts)).toStrictEqual([]); expect(parts.map(part => n.condition.parts[part].load)).toStrictEqual([0, 0, 0, 0, 0]);
});
it('D2_Y07 Dark stray shares the already used weekly Corruption cap', () => {
  for (const used of [0, 2, 3]) {
    const s = fixture(), n = s.npcs[0], facts = tally(); n.life.mind = 100; n.interaction.weeksNeglected = 6; facts.cityGain = used; s.city.society!.corruption = 10;
    rolls(salt => salt.startsWith('stray:') ? [0, 0, 0, 0] : undefined); body(s, facts);
    expect(n.ntr.strayed).toBe(true); expect(s.city.society!.corruption).toBe(10 + (used < 3 ? 1 : 0)); expect(facts.cityGain).toBe(used < 3 ? used + 1 : used);
  }
});
it('D2_Y07 a stray settles before harassment, so its Corruption raises that same week\'s chance', () => {
  for (const strays of [false, true]) {
    const s = fixture(2), [worker, dark] = s.npcs; s.city.society!.corruption = 9; worker.life.arousal = 0; dark.life.mind = 100; dark.interaction.weeksNeglected = 6;
    expect(worker.character.id < dark.character.id).toBe(true);
    const { items } = s.city.society!; items.equipped[worker.character.id] = { set: { id: items.nextItemId++, defId: 'common-set-npc' } };
    rolls(salt => salt.startsWith('stray:') ? [strays ? 0 : 0.999999, 0, 0, 0] : salt.startsWith('harass:') ? [0.1095, 0, 0, 0, 0, 0] : undefined);
    const rows = body(s, tally(), undefined, new Set([worker.character.id]));
    expect(s.city.society!.corruption).toBe(strays ? 10 : 9); expect(rows.length).toBe(strays ? 1 : 0);
  }
});
it('D2_Y08 preserves the same-End-Week next plan and warning after a stray', () => {
  const s = fixture(), n = s.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 40, attraction: 40 }); n.interaction.weeksNeglected = 5;
  rolls(salt => salt.startsWith('ntr-plan:') ? [0, 0, 0, 0, 0] : salt.startsWith('stray:') ? [0, 0, 0, 0] : undefined);
  const r = interaction(s), after = r.session.npcs[0]; expect(after.ntr.strayed).toBe(true);
  expect(after.ntr.planned).toStrictEqual({ week: s.city.world.week + 1, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false });
  expect(r.report!.ntr).toStrictEqual([{ npcId: n.character.id, line: 'warning', text: 'Someone keeps lingering near ' + n.character.name + " at the Retainers' Hall." }]);
  expect(r.report!.body).toBeUndefined(); expect(r.report!.ntr!.some(row => /Went looking/.test(row.text))).toBe(false);
});
it('D2_Y08 stray leaves full production and absence reports byte-identical', () => {
  const s = fixture(); Object.assign(s.npcs[0].life, { working: true, stress: 0 }); (s.npcs[0].postTileId = 'field-1', Reflect.set(s.npcs[0], 'postLead', s.npcs[0].postTileId !== null), s.npcs[0].postTileId); s.npcs[0].interaction.weeksNeglected = 6;
  const reports: string[] = [];
  for (const hit of [false, true]) {
    rolls(salt => salt.startsWith('stray:') ? [hit ? 0 : 0.999999, 0, 0, 0] : salt.startsWith('harass:') ? [0.999999] : undefined);
    const r = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }); expect(r.next.npcs[0].ntr.strayed).toBe(hit);
    reports.push(JSON.stringify(r.report)); expect(r.next.npcs[0].postTileId).toBe('field-1');
  }
  expect(reports[1]).toBe(reports[0]);
});
it('D2_Y09 strayed opens bond 20 and 39 through both save codecs; bond40 already opens', () => {
  for (const [bond, strayed, route] of [[20, true, true], [39, true, true], [39, false, false], [40, false, true]] as const) {
    const s = fixture(), n = s.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: bond, attraction: bond }); n.ntr.strayed = strayed;
    expect(core.onRoute(s, n)).toBe(route);
    n.ntr.planned = { week: s.city.world.week, kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'mouth', absent: false };
    expect(core.isLiveCharacterLifeSessionState(s)).toBe(route);
    if (route) { const saved = serializeCharacterLifeSave(s); expect(saved.success).toBe(true); if (!saved.success) throw Error(saved.error.message);
      expect(deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
      expect(recordsToSession(sessionToRecords('d2b', s))).toStrictEqual(s);
    }
    Object.assign(n.household, { home: 'estate-1', room: 'room-3' }); expect(core.onRoute(s, n)).toBe(false); expect(core.isLiveCharacterLifeSessionState(s)).toBe(false);
  }
});
it('D2_Y10 below-gate tier loss never raises affection', () => {
  const s = fixture(), n = s.npcs[0]; n.life.arousal = 0; n.ntr.strayed = true; n.ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 }; n.ntr.lastTier = 'curious';
  rolls(salt => salt.startsWith('ntr-plan:') ? [0.999999] : undefined); valid(s);
  ntrWeek.runNtrStep(s, input(s)); expect(n.character.relationshipToPlayer.affection).toBeLessThanOrEqual(20);
});
it('D2_Y10 clears only below25 in every lane plus completed attention, then clears stale plan', () => {
  for (const [live, outcome, clear] of [[24, 'done', true], [25, 'done', false], [24, 'refused', false], [24, null, false]] as const) {
    const s = fixture(), n = s.npcs[0]; n.life.arousal = 0; n.ntr.strayed = true; n.ntr.lanes[0] = { id: 'strangers', live, core: live }; n.ntr.lastTier = live < 25 ? 'pure' : 'curious';
    if (outcome) s.player.actions.entries = [{ seq: 0, action: outcome === 'refused' ? 'date' : 'talk', npcId: n.character.id, outcome }];
    rolls(salt => salt.startsWith('ntr-plan:') ? [0, 0.999999, 0, 0, 0] : undefined);
    const r = interaction(s), after = r.session.npcs[0]; expect(after.ntr.strayed).toBe(!clear);
    const warnings = (r.report?.ntr ?? []).filter(row => row.line === 'warning').map(row => row.npcId);
    if (clear) expect([after.ntr.planned, after.ntr.choice, warnings]).toStrictEqual([null, null, []]);
    else { expect(after.ntr.planned).not.toBeNull(); expect(warnings).toStrictEqual([n.character.id]); }
  }
});
it('D2_Y10 a cancelled plan takes only its own warning out of the report', () => {
  const s = fixture(2), [cleared, other] = s.npcs, week = s.city.world.week;
  for (const n of s.npcs) { n.life.arousal = 0; n.ntr.strayed = true; }
  cleared.ntr.planned = { week, kind: 'harassment', part: 'mouth', laneId: 'strangers', venue: 'post', absent: false };
  s.player.actions.entries = [{ seq: 0, action: 'talk', npcId: cleared.character.id, outcome: 'done' }];
  rolls(salt => salt.startsWith('ntr-plan:') ? [0, 0.999999, 0, 0, 0] : undefined);
  const r = interaction(s), rows = r.report!.ntr!;
  expect(r.session.npcs.map(n => [n.ntr.strayed, n.ntr.planned === null])).toStrictEqual([[false, true], [true, false]]);
  expect(rows.filter(row => row.line === 'warning').map(row => row.npcId)).toStrictEqual([other.character.id]);
  expect(rows.some(row => row.npcId === cleared.character.id), 'the row of the resolved event stays').toBe(true);
});
it('D2_Y11 500 fixed seeds forbid unapproved Encounter from affection81 at NTR entry', () => {
  const template = fixture(); template.npcs[0].life.arousal = 0; Object.assign(template.npcs[0].character.relationshipToPlayer, { affection: 81, attraction: 80 });
  template.npcs[0].ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 }; template.npcs[0].ntr.lastTier = 'curious';
  const open = structuredClone(template); open.npcs[0].ntr.boundaries.strangers = { harassment: false, encounter: true };
  // Every seed starts from the same two sessions, so each is validated once.
  valid(template); valid(open);
  const trace = rolls(); let allowedEncounters = 0;
  for (let seed = 0; seed < 500; seed++) for (const allowed of [false, true]) {
    const s = structuredClone(allowed ? open : template), n = s.npcs[0];
    ntrWeek.runNtrStep(s, { ...input(s), seed }); expect(n.character.relationshipToPlayer.affection).toBe(80);
    if (!allowed) expect(n.ntr.planned?.kind).not.toBe('encounter'); else if (n.ntr.planned?.kind === 'encounter') allowedEncounters++;
  }
  expect(allowedEncounters).toBeGreaterThan(0);
  expect([...trace.draws.values()].every(count => count % 5 === 0)).toBe(true);
});
it('D2_Y11 protected Encounter draw becomes harassment by the same selected lane and five draws', () => {
  const s = fixture(), n = s.npcs[0]; n.life.arousal = 0; Object.assign(n.character.relationshipToPlayer, { affection: 81, attraction: 80 });
  n.ntr.lanes[0] = { id: 'strangers', live: 25, core: 25 }; n.ntr.lastTier = 'curious';
  const trace = rolls(salt => salt.startsWith('ntr-plan:') ? [0, 0, 0, 0.9, 0.999999] : undefined); valid(s); ntrWeek.runNtrStep(s, input(s));
  expect(n.ntr.planned).toMatchObject({ kind: 'harassment', laneId: 'strangers', venue: 'post', part: 'ass', absent: false });
  expect(trace.draws.get('ntr-plan:' + input(s).week + ':' + n.character.id)).toBe(5);
});
it('D2_Y12 an earlier Encounter at80 still resolves at81 with the unchanged two extra draws', () => {
  const s = fixture(); due(s); const n = s.npcs[0]; n.character.relationshipToPlayer.affection = 81;
  const trace = rolls(salt => salt.startsWith('ntr-plan:') ? [0.999999] : salt.startsWith('ntr-extra:') ? [0, 0.999999] : undefined);
  const r = interaction(s), after = r.session.npcs[0]; expect(after.life.arousal).toBe(0); expect(after.body.mouth!.acts.oral!.strangers).toBe(1);
  expect(trace.draws.get('ntr-extra:' + s.city.world.week + ':' + n.character.id)).toBe(2);
  expect(trace.opened.some(salt => salt.startsWith('stray:'))).toBe(false);
});
it('D2_Y13 real Mansion moves cancel due events; moving out resumes the rule without a cooldown', () => {
  for (const kind of ['harassment', 'encounter'] as const) {
    const s = fixture(); due(s, kind); const n = s.npcs[0]; n.ntr.strayed = true; n.interaction.weeksNeglected = 20;
    const moved = ok(s, 'MOVE_NPC_HOME', { npcId: n.character.id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
    const trace = rolls(salt => salt.startsWith('stray:') ? [0, 0, 0, 0] : salt.startsWith('ntr-plan:') ? [0.999999] : undefined);
    const r = interaction(moved), after = r.session.npcs[0];
    expect([after.ntr.planned, after.ntr.choice, after.body, after.life.arousal, after.life.history.counters['self-relief']]).toStrictEqual([null, null, {}, 90, undefined]);
    expect(trace.opened.some(salt => /^(stray|harass):/.test(salt))).toBe(false);
    let outside = ok(moved, 'MOVE_NPC_HOME', { npcId: n.character.id, homeTileId: 'estate-2' }).next;
    outside = ok(outside, 'ASSIGN_NPC', { npcId: n.character.id, tileId: 'field-1' }).next;
    expect(core.onRoute(outside, outside.npcs[0])).toBe(true); expect(interaction(outside).session.npcs[0].life.history.counters.strayed).toBe(1);
  }
});
it.each([0, 1, 42, 2026])('D2_Y09 replay, codecs and frozen ownership are deterministic at seed%s', seed => {
  const s = fixture(2, seed); for (const n of s.npcs) n.interaction.weeksNeglected = 6;
  s.npcs[1].condition = s.npcs[0].condition; s.npcs[1].body = s.npcs[0].body;
  const saved = serializeCharacterLifeSave(s); expect(saved.success).toBe(true); if (!saved.success) throw Error(saved.error.message);
  const decoded = deserializeCharacterLifeSave(saved.text); expect(decoded.success).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
  rolls(salt => salt.startsWith('stray:') ? [0, 0, 0, 0] : undefined); const bytes = JSON.stringify(s); core.deepFreeze(s);
  const a = ok(s, 'END_WEEK', { expectedWeek: s.city.world.week }), b = ok(decoded.state, 'END_WEEK', { expectedWeek: s.city.world.week });
  expect(b).toStrictEqual(a); expect(JSON.stringify(s)).toBe(bytes); expect(a.next.npcs[0].condition).not.toBe(a.next.npcs[1].condition);
  expect(a.next.npcs[0].body).not.toBe(a.next.npcs[1].body);
  const reverse = structuredClone(decoded.state); reverse.npcs.reverse(); reverse.profiles.reverse();
  const c = ok(reverse, 'END_WEEK', { expectedWeek: reverse.city.world.week });
  const byId = (npcs: core.WorldNpc[]) => [...npcs].sort((x, y) => x.character.id.localeCompare(y.character.id));
  expect(byId(c.next.npcs)).toStrictEqual(byId(a.next.npcs)); expect(c.report).toStrictEqual(a.report);
});
