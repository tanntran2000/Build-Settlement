import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { runNtrStep } from '../npc-ntr-week.js';
import { populate, stock, town } from './acquisition-fixture.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
type Part = core.SexPart;
type Tally = { cityGain: number; harassed: Map<string, Part>; encounters: Set<string> };
const parts: readonly Part[] = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
const tally = (): Tally => ({ cityGain: 0, harassed: new Map(), encounters: new Set() });
function fixture(seed = 42, count = 1): S {
  const s = town(seed); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1_000_000_000, food: 1_000_000_000, wheat: 1_000_000_000, wood: 1_000_000_000, iron: 1_000_000_000 });
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); s.player.purse.moneyMilli = 1_000_000;
  s.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  for (const n of s.npcs) {
    n.condition = core.freshCondition(); n.body = {}; n.ntr = core.emptyNtr(); n.interaction = core.createNpcInteraction();
    (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); n.household.notice = null; n.household.obedience = 100;
    if (n.household.contract) n.household.contract.weeksLeft = 1000;
    Object.assign(n.character.relationshipToPlayer, { affection: 39, attraction: 39, trust: 80, resentment: 0 });
    Object.assign(n.life, { stress: 20, mind: 39, working: true, arousal: 0, lust: 0 });
    n.character.needs.intimacy = 100; n.character.needs.recognition = 100;
    n.life.history = { counters: {}, recent: [] }; n.life.hobbies = ['reading', 'cooking'];
  }
  expect(core.isLiveCharacterLifeSessionState(s), 'valid adult Planning fixture').toBe(true);
  return s;
}
// A work set has exposure 0: only the base rate and city Corruption remain.
function dress(s: S): S {
  const items = s.city.society!.items;
  for (const n of s.npcs) items.equipped[n.character.id] = { set: { id: items.nextItemId++, defId: 'common-set-npc' } };
  expect(core.isLiveCharacterLifeSessionState(s), 'valid dressed fixture').toBe(true);
  return s;
}
const input = (s: S, worked?: ReadonlySet<string>) => ({ week: s.city.world.week + 1, seed: s.city.world.worldMetadata.worldSeed, worked });
async function body(s: S, worked?: ReadonlySet<string>, facts = tally()) {
  const { runBodyStep } = await import('../npc-body-week.js');
  return runBodyStep(s, input(s, worked), facts);
}
function wear(part: core.PartCondition, harassments = 0, rest = true): core.PartCondition {
  const fn = Reflect.get(core, 'applyWearWeek'); expect(typeof fn, 'D2a applyWearWeek export').toBe('function');
  return fn(part, harassments, rest);
}
function rolls(values: (salt: string) => readonly number[] | undefined) {
  const draws = new Map<string, number>();
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const selected = values(salt), real = original.random!(seed, salt);
    return () => { const index = draws.get(salt) ?? 0; draws.set(salt, index + 1); return selected?.[index] ?? (selected ? 0.999999 : real()); };
  });
  return draws;
}
function command(s: S, type: string, fields: Record<string, unknown> = {}) {
  return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
}
function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  const r = command(s, type, fields); expect(r.success, type + (r.success ? '' : ': ' + r.error.code)).toBe(true);
  if (!r.success) throw Error(r.error.message); return r;
}
const end = (s: S) => ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
function saved(s: S) {
  const r = serializeCharacterLifeSave(s); expect(r.success).toBe(true); if (!r.success) throw Error(r.error.message); return r.text;
}
function loaded(s: S) {
  const r = deserializeCharacterLifeSave(saved(s)); expect(r.success).toBe(true); if (!r.success) throw Error(r.error.message); return r.state;
}
function pending(s: S, action: 'date' | 'intimacy', part: Part | null) {
  const id = s.npcs[0].character.id;
  s.player.actions.entries = [{ seq: 0, action, npcId: id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, action, npcId: id, part }; return s;
}
function due(s: S, kind: core.NtrEventKind, part: Part) {
  const n = s.npcs[0]; Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  n.ntr.planned = { week: s.city.world.week, kind, part, laneId: 'strangers', venue: kind === 'harassment' ? 'post' : 'slum', absent: kind === 'encounter' };
}
function closing(s: S) { const next = structuredClone(s); next.city.world.week++; next.city.phase = 'report'; return next; }
function expectedForced(s: S, seq = 0): core.NpcMark {
  const draw = original.random!(s.city.world.worldMetadata.worldSeed, `mark-forced:${s.city.world.week}:${seq}`);
  const { regions, kinds, weeks: [min, max] } = core.NPC_CONDITION.marks;
  return { region: regions[Math.floor(draw() * regions.length)], kind: kinds[Math.floor(draw() * kinds.length)],
    untilWeek: s.city.world.week + min + Math.floor(draw() * (max - min + 1)) - 1 };
}
beforeEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it.each([[0, 0, true, 38], [0, 0, false, 40], [2, 0, true, 40], [3, 0, true, 43], [10, 0, true, 64], [0, 1, false, 50], [10, 1, false, 74]] as const)(
  'D2_W01 wear40 load %s harassment %s rest %s gives %s', (load, harassment, rest, expected) => {
    const p = { wear: 40, worn: 0, permanent: false, load, careWeek: 1 };
    expect(wear(Object.freeze(p), harassment, rest)).toStrictEqual({ ...p, wear: expected, load: 0 });
  });
it.each([[80, 0, false, 79], [75, 0, true, 75], [99, 10, false, 100], [0, 0, false, 0], [40, Number.MAX_SAFE_INTEGER, false, 100]] as const)(
  'D2_W02 wear %s load %s permanent %s clamps to %s', (value, load, permanent, expected) => {
    const result = wear({ wear: value, worn: 0, permanent, load, careWeek: null });
    expect(result).toStrictEqual({ wear: expected, worn: load > 0 ? 1 : 0, permanent, load: 0, careWeek: null });
  });
it('D2_W03 four touched weeks warn once, then permanent; four more touched weeks give no row', async () => {
  const s = fixture(), n = s.npcs[0]; n.condition.parts.mouth.wear = 75;
  for (let week = 1; week <= 8; week++) {
    n.condition.parts.mouth.load = 2;
    const rows = await body(s); const p = n.condition.parts.mouth;
    expect([p.wear, p.worn, p.permanent, p.load]).toStrictEqual([75, week < 4 ? week : 0, week >= 4, 0]);
    expect(rows).toStrictEqual(week === 3 ? [{ npcId: n.character.id, line: 'warn', text: `${n.character.name}: one more week without rest and her mouth will not recover by itself.` }]
      : week === 4 ? [{ npcId: n.character.id, line: 'permanent', text: `${n.character.name}: her mouth will not recover without strong medicine or surgery.` }] : []);
    s.city.world.week++;
  }
});
it('D2_W04 untouch resets count; harassment elsewhere blocks rest without touching this part', async () => {
  const s = fixture(), n = s.npcs[0]; Object.assign(n.condition.parts.mouth, { wear: 80, worn: 2 });
  await body(s); expect(n.condition.parts.mouth).toMatchObject({ wear: 79, worn: 0 });
  Object.assign(n.condition.parts.mouth, { wear: 80, worn: 2 });
  const facts = tally(); facts.harassed.set(n.character.id, 'ass');
  await body(s, undefined, facts); expect(n.condition.parts.mouth).toMatchObject({ wear: 80, worn: 0 });
});
it.each(['voluntary', 'request', 'force'] as const)('D2_W05 %s adds load 2 or 3 using the existing extra draw, without writing the input', mode => {
  for (const extra of [false, true]) {
    const s = fixture(), n = s.npcs[0], week = s.city.world.week;
    n.condition.parts.mouth.load = 7; n.household.notice = mode === 'request' ? 'request' : null;
    if (mode === 'force') pending(s, 'intimacy', 'mouth');
    const draws = rolls(salt => salt.startsWith('act:') ? [0] : salt.startsWith('ntr-extra:') ? [0.9, extra ? 0 : 0.3] : undefined);
    const bytes = JSON.stringify(s); core.deepFreeze(s);
    const r = mode === 'force' ? ok(s, 'ANSWER_REFUSAL', { choice: 'force' }) : mode === 'request'
      ? ok(s, 'ANSWER_NOTICE', { npcId: n.character.id, choice: 'accept', part: 'mouth' })
      : ok(s, 'NPC_ACTION', { npcId: n.character.id, action: 'intimacy', part: 'mouth' });
    expect(r.next.npcs[0].condition.parts.mouth.load).toBe(extra ? 10 : 9);
    expect(r.next.npcs[0].condition.marks).toStrictEqual(mode === 'force' ? [expectedForced(s)] : []);
    expect(draws.get(`ntr-extra:${week}:${n.character.id}`)).toBe(2); expect(JSON.stringify(s)).toBe(bytes);
  }
});
it.each([false, true])('D2_W06 resolved Encounter extra=%s adds load before one body closure', async extra => {
  const s = fixture(); due(s, 'encounter', 'mouth'); const next = closing(s), facts = tally();
  const draws = rolls(salt => salt.startsWith('ntr-extra:') ? [0, extra ? 0 : 0.3] : salt.startsWith('ntr-plan:') ? [0.999999] : undefined);
  runNtrStep(next, { week: next.city.world.week, seed: 42 }, facts);
  expect(next.npcs[0].condition.parts.mouth.load).toBe(extra ? 3 : 2); expect(facts.encounters.has(s.npcs[0].character.id)).toBe(true);
  const { runBodyStep } = await import('../npc-body-week.js'); runBodyStep(next, { week: next.city.world.week, seed: 42 }, facts);
  expect(next.npcs[0].condition.parts.mouth).toMatchObject({ wear: extra ? 3 : 0, load: 0 });
  expect(parts.map(part => next.npcs[0].condition.parts[part].load)).toStrictEqual([0, 0, 0, 0, 0]);
  expect(draws.get(`ntr-extra:${s.city.world.week}:${s.npcs[0].character.id}`)).toBe(2);
});
it('D2_W06 resolved NTR harassment adds wear, no act load; stopped and cancelled events add neither', async () => {
  for (const kind of ['harassment', 'encounter'] as const) for (const outcome of ['resolved', 'stopped', 'cancelled'] as const) {
    const s = fixture(); due(s, kind, kind === 'harassment' ? 'vagina' : 'hand');
    if (outcome === 'stopped') s.npcs[0].ntr.choice = 'intervene';
    const next = closing(s), facts = tally();
    if (outcome === 'cancelled') { next.npcs[0].household.home = 'estate-1'; next.npcs[0].household.room = 'room-3'; }
    rolls(salt => salt.startsWith('ntr-intervene:') ? [0] : salt.startsWith('ntr-plan:') ? [0.999999] : salt.startsWith('mark:') ? [0.25, 0, 0] : undefined);
    runNtrStep(next, { week: next.city.world.week, seed: 42 }, facts);
    expect(facts.harassed.size).toBe(outcome === 'resolved' && kind === 'harassment' ? 1 : 0);
    expect(facts.encounters.size).toBe(outcome === 'resolved' && kind === 'encounter' ? 1 : 0);
    expect(parts.map(part => next.npcs[0].condition.parts[part].load)).toStrictEqual(outcome === 'resolved' && kind === 'encounter' ? [2, 0, 0, 0, 0] : [0, 0, 0, 0, 0]);
    const { runBodyStep } = await import('../npc-body-week.js'); runBodyStep(next, { week: next.city.world.week, seed: 42 }, facts);
    expect(next.npcs[0].condition.parts.vagina.wear).toBe(outcome === 'resolved' && kind === 'harassment' ? 10 : 0);
    expect(parts.every(part => next.npcs[0].condition.parts[part].load === 0)).toBe(true);
  }
});
it.each(['date', 'intimacy'] as const)('D2_W07 forced %s dates one catalog-derived mark; failed force and refusal mark nothing', action => {
  for (const success of [false, true]) {
    const s = pending(fixture(), action, action === 'intimacy' ? 'hand' : null);
    const draws = rolls(salt => salt.endsWith(':force') ? [success ? 0 : 0.999999] : undefined), before = JSON.stringify(s);
    const r = ok(s, 'ANSWER_REFUSAL', { choice: 'force' });
    expect(r.next.npcs[0].condition.marks).toStrictEqual(success ? [expectedForced(s)] : []);
    expect(draws.get(`mark-forced:${s.city.world.week}:0`) ?? 0).toBe(success ? 3 : 0); expect(JSON.stringify(s)).toBe(before);
  }
  const s = fixture(); rolls(salt => salt.endsWith(':consent') ? [0.999999] : undefined);
  const refused = ok(s, 'NPC_ACTION', { npcId: s.npcs[0].character.id, action: 'intimacy', part: 'hand' }).next;
  expect(refused.player.actions.pending).not.toBeNull(); expect(refused.npcs[0].condition).toStrictEqual(s.npcs[0].condition);
});
it('D2_W08 marks evict the first insertion, not the shortest duration', () => {
  const condition = core.freshCondition(), add = Reflect.get(core, 'addMark'); expect(typeof add).toBe('function');
  const marks: core.NpcMark[] = [9, 3, 8, 5, 7, 6].map((untilWeek, i) => ({ region: core.NPC_CONDITION.marks.regions[i], kind: 'bruise', untilWeek }));
  for (const mark of marks) add(condition, mark);
  expect(condition.marks).toStrictEqual(marks.slice(1));
});
it.each([0, 0.5, 0.999999])('D2_W08 NTR marks keep inclusive duration 2–4, own region, expiry and perfume draw %s', async draw => {
  const s = fixture(), n = s.npcs[0], week = s.city.world.week;
  n.condition.marks = [{ region: 'hand', kind: 'bruise', untilWeek: week }, { region: 'belly', kind: 'scratch', untilWeek: week + 1 }];
  n.condition.perfume = { kind: 'rose', untilWeek: week }; const facts = tally(); facts.harassed.set(n.character.id, 'vagina');
  const draws = rolls(salt => salt.startsWith('mark:') ? [0.249999, 0.999999, draw] : undefined);
  await body(s, new Set([n.character.id]), facts);
  expect(n.condition.marks).toStrictEqual([{ region: 'belly', kind: 'scratch', untilWeek: week + 1 },
    { region: 'leg', kind: 'scratch', untilWeek: week + 1 + Math.floor(draw * 3) }]);
  expect(n.condition.perfume).toBeNull(); expect(draws.get(`mark:${week}:${n.character.id}`)).toBe(3);
  expect(vi.mocked(core.npcLifeRandom).mock.calls.some(([, salt]) => salt.startsWith('harass:'))).toBe(false);
});
it.each([0, 1, 42, 2026])('D2_W09 seed %s replays real commands through both persistence boundaries', seed => {
  const s = fixture(seed), id = s.npcs[0].character.id;
  rolls(salt => salt.endsWith(':consent') ? [0] : undefined);
  const acted = ok(s, 'NPC_ACTION', { npcId: id, action: 'intimacy', part: 'mouth' }).next;
  (acted.npcs[0].postTileId = 'field-1', Reflect.set(acted.npcs[0], 'postLead', acted.npcs[0].postTileId !== null), acted.npcs[0].postTileId); const before = saved(acted), a = end(acted), b = end(loaded(acted));
  const c = end(recordsToSession(structuredClone(sessionToRecords('d2a', acted))));
  expect(b).toStrictEqual(a); expect(c).toStrictEqual(a); expect(saved(acted)).toBe(before);
  const planning = (r: ReturnType<typeof end>) => saved(ok(r.next, 'NEXT_WEEK').next);
  expect(planning(b)).toBe(planning(a)); expect(planning(c)).toBe(planning(a));
  expect(parts.every(part => a.next.npcs[0].condition.parts[part].load === 0)).toBe(true);
});
it('D2_W09 frozen aliased conditions detach on action and weekly writes without reordering storage', async () => {
  const s = fixture(42, 2), shared = core.freshCondition();
  Object.assign(shared.parts.mouth, { wear: 80, worn: 2, load: 2 });
  s.npcs[0].condition = shared; s.npcs[1].condition = shared; const before = JSON.stringify(s); core.deepFreeze(s);
  rolls(salt => salt.endsWith(':consent') ? [0] : undefined);
  const r = ok(s, 'NPC_ACTION', { npcId: s.npcs[0].character.id, action: 'intimacy', part: 'mouth' });
  expect(r.next.npcs[1].condition).toStrictEqual(shared); expect(r.next.npcs[0].condition).not.toBe(shared);
  const forward = structuredClone(s), reverse = structuredClone(s); reverse.npcs.reverse(); reverse.profiles.reverse();
  const ids = reverse.npcs.map(n => n.character.id);
  const first = await body(forward), second = await body(reverse);
  expect(second).toStrictEqual(first); expect(reverse.npcs.map(n => n.character.id)).toStrictEqual(ids);
  expect(Object.fromEntries(reverse.npcs.map(n => [n.character.id, n.condition]))).toStrictEqual(Object.fromEntries(forward.npcs.map(n => [n.character.id, n.condition])));
  expect(forward.npcs[0].condition.parts.mouth).not.toBe(forward.npcs[1].condition.parts.mouth); expect(JSON.stringify(s)).toBe(before);
});
it.each(['load', 'counter'] as const)('D2_W09 %s overflow aborts after partial detached writes and preserves input bytes', failure => {
  const s = pending(fixture(), 'intimacy', 'hand');
  if (failure === 'load') s.npcs[0].condition.parts.hand.load = Number.MAX_SAFE_INTEGER;
  else s.npcs[0].life.history.counters['player.intimacy'] = Number.MAX_SAFE_INTEGER;
  const before = saved(s), raw = JSON.stringify(s); core.deepFreeze(s); rolls(salt => salt.endsWith(':force') ? [0] : undefined);
  expect(command(s, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual({ success: false, error: { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' } });
  expect(saved(s)).toBe(before); expect(JSON.stringify(s)).toBe(raw);
});
it('D2_W09 Mansion load clears and an empty body report stays absent', () => {
  const s = fixture(); s.npcs[0].household.home = 'estate-1'; s.npcs[0].household.room = 'room-3';
  for (const part of parts) s.npcs[0].condition.parts[part].load = 2;
  const r = end(s); expect(parts.map(part => r.next.npcs[0].condition.parts[part].load)).toStrictEqual([0, 0, 0, 0, 0]);
  expect(Object.hasOwn(r.report?.interactions ?? {}, 'body')).toBe(false);
});

it('D2_H01 formula in a work set; 60% cap uses clearly artificial Corruption 500', () => {
  const s = dress(fixture()), n = s.npcs[0], fn = Reflect.get(core, 'harassmentPercent'); expect(typeof fn).toBe('function');
  for (const [corruption, expected] of [[0, 10], [50, 15], [100, 20], [500, 60], [1000, 60]]) {
    s.city.society!.corruption = corruption;
    expect(fn(s, n)).toBe(expected);
  }
});
it('D2_H01 exact happens threshold takes all six draws on hits and misses', async () => {
  for (const [corruption, percent] of [[0, 10], [50, 15], [100, 20]]) for (const hit of [false, true]) {
    const s = dress(fixture()), id = s.npcs[0].character.id; s.city.society!.corruption = corruption;
    const draws = rolls(salt => salt.startsWith('harass:') ? [percent / 100 - (hit ? 0.000001 : 0), 0, 0.25, 0.9, 0, 0] : undefined);
    const rows = await body(s, new Set([id])); expect(rows.length).toBe(hit ? 1 : 0);
    expect(draws.get(`harass:${s.city.world.week}:${id}`)).toBe(6); expect(s.npcs[0].condition.marks).toStrictEqual([]);
  }
});
it('D2_H02 2000 independent seeded closed weeks at 20% give 340–460 hits without seed selection', async () => {
  const s = dress(fixture()), n = s.npcs[0]; expect(n.character.id).toBe('npc_w1_guild_0');
  s.city.world.week = 10; s.city.society!.corruption = 100; const worked = new Set([n.character.id]); let hits = 0;
  for (let seed = 0; seed < 2000; seed++) {
    s.city.world.worldMetadata.worldSeed = seed; n.condition = core.freshCondition(); n.life.stress = 20; n.life.history.counters = {};
    if ((await body(s, worked)).length) hits++;
  }
  expect(hits).toBeGreaterThanOrEqual(340); expect(hits).toBeLessThanOrEqual(460);
});
it.each([['mouth', 0], ['breast', 0.25], ['vagina', 0.5], ['ass', 0.75]] as const)(
  'D2_H03 %s hit writes wear, one counter and road stress, preserving complete NTR and body', async (part, draw) => {
    for (const mind of [39, 59, 60]) {
      const s = fixture(), n = s.npcs[0], id = n.character.id;
      n.life.mind = mind; n.life.history.counters['harassed-' + part] = 4; n.body = core.bodyFromCounters({ 'withPlayer.hand': 7 });
      for (const key of parts) n.condition.parts[key].wear = 40;
      const ntr = JSON.stringify(n.ntr), oldBody = JSON.stringify(n.body);
      const draws = rolls(salt => salt.startsWith('harass:') ? [0, draw, 0, 0.999999, 0.999999, 0.5] : undefined);
      expect(await body(s, new Set([id]))).toStrictEqual([{ npcId: null, line: 'harassment', text: `Men bothered ${n.character.name} at work this week.` }]);
      expect(parts.map(key => n.condition.parts[key].wear)).toStrictEqual(parts.map(key => key === part ? 50 : 40));
      expect(n.life.stress).toBe(mind >= 60 ? 21 : 23); expect(n.life.history.counters['harassed-' + part]).toBe(5);
      expect(n.condition.marks).toStrictEqual([{ region: part === 'vagina' ? 'leg' : part, kind: 'scratch', untilWeek: s.city.world.week + 2 }]);
      expect(JSON.stringify(n.ntr)).toBe(ntr); expect(JSON.stringify(n.body)).toBe(oldBody);
      expect(draws.get(`harass:${s.city.world.week}:${id}`)).toBe(6);
    }
  });
it('D2_H04 omitted worked, no worked, Mansion and resolved NTR harassment never open everyday streams', async () => {
  for (const reason of ['omitted', 'empty', 'mansion', 'ntr'] as const) {
    const s = fixture(), n = s.npcs[0], facts = tally();
    if (reason === 'mansion') { n.household.home = 'estate-1'; n.household.room = 'room-3'; }
    if (reason === 'ntr') facts.harassed.set(n.character.id, 'mouth');
    vi.mocked(core.npcLifeRandom).mockClear(); await body(s, reason === 'omitted' ? undefined : new Set(reason === 'empty' ? [] : [n.character.id]), facts);
    expect(vi.mocked(core.npcLifeRandom).mock.calls.filter(([, salt]) => salt.startsWith('harass:'))).toStrictEqual([]);
  }
});
it.each(['enabled', 'staff-short', 'materials-short', 'paused', 'demolished', 'no-post', 'not-working', 'rest', 'training', 'encounter', 'skip', 'exhausts', 'recovers'] as const)(
  'D2_H04 real END_WEEK captures opening worked for %s and reuses absence context', mode => {
    let s = fixture(), n = s.npcs[0]; (n.postTileId = 'field-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
    if (mode === 'training') { s = ok(s, 'BUILD_ROOM', { typeId: 'training-yard' }).next; s = ok(s, 'SET_TRAINING', { npcId: n.character.id, skill: 'technical' }).next; n = s.npcs[0]; }
    const tile = (id: string) => s.city.tiles.find(t => t.id === id)!;
    if (mode === 'staff-short') tile('field-1').building!.workers = 0;
    if (mode === 'materials-short') {
      // A staffed processor with no wheat in stock and no farm to bring any this week.
      s = ok(s, 'REPLACE', { tileId: 'plain-1', typeId: 'processor' }).next; n = s.npcs[0]; (n.postTileId = 'plain-1', Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
      for (const t of s.city.tiles) if (t.building?.typeId === 'farm') t.building = null;
      Object.assign(tile('plain-1').building!, { workers: 1, enabled: true }); stock(s).wheat = 0;
    }
    if (mode === 'paused') { s = ok(s, 'SET_ENABLED', { tileId: 'field-1', enabled: false }).next; n = s.npcs[0]; expect(n.postTileId).toBe('field-1'); }
    if (mode === 'demolished') {
      s = ok(s, 'REPLACE', { tileId: 'field-1', typeId: 'farm' }).next; n = s.npcs[0]; expect(n.postTileId).toBeNull();
    }
    expect(core.isLiveCharacterLifeSessionState(s), mode + ' opening fixture').toBe(true);
    if (mode === 'no-post') (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
    if (mode === 'not-working' || mode === 'recovers') { n.life.working = false; n.life.stress = mode === 'recovers' ? 0 : 100; }
    if (mode === 'rest') n.interaction.orderedRest = true;
    if (mode === 'encounter') due(s, 'encounter', 'hand');
    if (mode === 'skip') { Object.assign(n.character.relationshipToPlayer, { affection: 80, attraction: 80 }); n.ntr.letGo = true; }
    if (mode === 'exhausts') { n.life.stress = 99; n.character.relationshipToPlayer.affection = 0; s.city.society!.order.authority = 0; }
    const draws = rolls(salt => salt.startsWith('harass:') ? [0, 0, 0.999999, 0, 0, 0] : salt.startsWith('ntr-skip:') ? [0] : salt.startsWith('ntr-plan:') ? [0.999999] : undefined);
    const bytes = JSON.stringify(s), r = end(s), hit = ['enabled', 'staff-short', 'materials-short', 'exhausts'].includes(mode);
    const salt = `harass:${s.city.world.week}:${n.character.id}`;
    expect(draws.get(salt) ?? 0).toBe(hit ? 6 : 0);
    expect(r.next.npcs[0].life.history.counters['harassed-mouth'] ?? 0).toBe(hit ? 1 : 0);
    if (mode === 'skip') expect(draws.get(`ntr-skip:${s.city.world.week}:${n.character.id}`)).toBe(1);
    if (mode === 'exhausts') expect(r.report?.npcLife?.exhausted).toContain(n.character.id);
    if (mode === 'recovers') expect(r.next.npcs[0].life.working).toBe(true);
    expect(JSON.stringify(s)).toBe(bytes);
  });
it.each([1, 2, 3])('D2_H05 %s names aggregate first, then stable id/part rows; report body is frozen', count => {
  const s = fixture(42, count); s.npcs.forEach((n, i) => { n.character.name = ['A', 'B', 'C'][i]; n.condition.parts.hand = { wear: 80, worn: 2, permanent: false, load: 2, careWeek: null }; });
  const worked = new Set(s.npcs.map(n => n.character.id)), next = closing(s); next.npcs.reverse(); next.profiles.reverse();
  rolls(salt => salt.startsWith('harass:') ? [0, 0, 0.999999, 0, 0, 0] : undefined);
  const r = runInteractionWeek(next, { week: next.city.world.week, seed: 42, worked });
  const names = ['A', 'A and B', 'A, B and C'][count - 1];
  expect(r.report?.body).toStrictEqual([{ npcId: null, line: 'harassment', text: `Men bothered ${names} at work this week.` },
    ...s.npcs.map(n => ({ npcId: n.character.id, line: 'warn', text: `${n.character.name}: one more week without rest and her hand will not recover by itself.` }))]);
  expect([r.report, r.report?.body, ...r.report!.body!].every(Object.isFrozen)).toBe(true);
  expect(next.npcs.map(n => n.character.id)).toStrictEqual([...worked].reverse());
});
type Basics = core.NpcCondition['basics'];
const allOn: Basics = { rags: true, bra: true, panties: true };
function outfitted(ids: readonly string[], basics: Basics, mind = 50, status: core.NpcStatus = 'servant'): S {
  const s = fixture(), n = s.npcs[0], { items } = s.city.society!;
  if (ids.length) items.equipped[n.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  n.condition.basics = { ...basics }; Object.assign(n.life, { mind, stress: 50, arousal: 20 }); n.household.obedience = 60;
  if (status === 'lifelong') Object.assign(n.household, { status, contract: null });
  expect(core.isLiveCharacterLifeSessionState(s), 'valid outfit fixture').toBe(true); return s;
}
const change = (s: S) => { const n = s.npcs[0], r = n.character.relationshipToPlayer;
  return { stress: n.life.stress - 50, obedience: n.household.obedience - 60, arousal: n.life.arousal - 20, trust: r.trust - 80, affection: r.affection - 39 }; };
const same = { stress: 0, obedience: 0, arousal: 0, trust: 0, affection: 0 };
const undressed = { naked: [[], { rags: false, bra: false, panties: false }], braless: [['common-set-npc'], { ...allOn, bra: false }],
  pantieless: [['common-set-npc'], { ...allOn, panties: false }], both: [['common-set-npc'], { ...allOn, bra: false, panties: false }] } as const;
it.each([
  ['naked', 39, { stress: 8, obedience: -2 }], ['naked', 40, { stress: 4 }], ['naked', 59, { stress: 4 }], ['naked', 60, { arousal: 5 }],
  ['braless', 39, { stress: 2 }], ['braless', 40, {}], ['braless', 59, {}], ['braless', 60, { stress: 2, obedience: -1 }],
  ['pantieless', 39, { stress: 3 }], ['pantieless', 40, { stress: 2 }], ['pantieless', 59, { stress: 2 }], ['pantieless', 60, { stress: 2, obedience: -1, arousal: 5 }],
  ['both', 39, { stress: 5 }], ['both', 40, { stress: 2 }], ['both', 60, { stress: 2, obedience: -1, arousal: 5 }],
] as const)('D3_U01 %s at Mind %i, and a lifelong servant pays trust 2 and affection 1 once', async (state, mind, effect) => {
  const text = { naked: 'naked', braless: 'without a bra', pantieless: 'without panties', both: 'without a bra or panties' }[state];
  for (const status of ['servant', 'lifelong'] as const) {
    const [ids, basics] = undressed[state], s = outfitted(ids, basics, mind, status), rows = await body(s), n = s.npcs[0];
    expect(change(s)).toStrictEqual({ ...same, ...effect, ...(status === 'lifelong' ? { trust: -2, affection: -1 } : {}) });
    expect(rows).toStrictEqual([{ npcId: n.character.id, line: 'exposed', text: `${n.character.name} spent the week ${text}.` }]);
    expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  }
});
it.each([[39, { stress: 4, obedience: -1 }], [40, {}], [59, {}], [60, {}]] as const)('D3_U02 a lewd outfit at Mind %i', async (mind, effect) => {
  for (const status of ['servant', 'lifelong'] as const) {
    const s = outfitted(['common-lewd-set'], allOn, mind, status);
    expect(await body(s)).toStrictEqual([]); expect(change(s)).toStrictEqual({ ...same, ...effect });
  }
});
it('D3_U03 a dressed NPC has no row and no effect; comfort lowers Stress', async () => {
  for (const [ids, stress] of [[[], 0], [['common-set-npc'], 0], [['common-top-npc', 'common-bottom-npc', 'common-shoes-npc'], -1],
    [['rare-top', 'rare-bottom', 'rare-shoes'], -2], [['epic-top-npc', 'epic-bottom-npc', 'epic-shoes-npc'], -3]] as const) {
    const s = outfitted(ids, allOn); expect(await body(s)).toStrictEqual([]); expect(change(s)).toStrictEqual({ ...same, stress });
  }
  const low = outfitted(['epic-top-npc', 'epic-bottom-npc', 'epic-shoes-npc'], allOn); low.npcs[0].life.stress = 1; await body(low); expect(low.npcs[0].life.stress).toBe(0);
  const high = outfitted([], undressed.naked[1], 10); Object.assign(high.npcs[0].life, { stress: 97 }); high.npcs[0].household.obedience = 1; await body(high);
  expect([high.npcs[0].life.stress, high.npcs[0].household.obedience]).toStrictEqual([100, 0]);
});
it('D3_U04 a piece taken off and put on again before End Week changes nothing', () => {
  const s = outfitted(['common-set-npc'], allOn, 39), npcId = s.npcs[0].character.id; let toggled = s;
  for (const piece of ['rags', 'bra', 'panties']) for (const on of [false, true]) toggled = ok(toggled, 'SET_BASIC', { npcId, piece, on }).next;
  const plain = end(s), touched = end(toggled); touched.next.city.revision -= 6;
  expect(touched.next).toStrictEqual(plain.next); expect(touched.report).toStrictEqual(plain.report);
  const bare = end(ok(s, 'SET_BASIC', { npcId, piece: 'bra', on: false }).next);
  expect(bare.report!.interactions!.body).toStrictEqual([{ npcId, line: 'exposed', text: `${s.npcs[0].character.name} spent the week without a bra.` }]);
  expect(bare.next.npcs[0].life.stress - plain.next.npcs[0].life.stress).toBe(2);
});
