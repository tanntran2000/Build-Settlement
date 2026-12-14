import { afterEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import * as simulation from '../index.js';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runInteractionWeek } from '../npc-interaction-week.js';
import { market, populate, stock, town } from './acquisition-fixture.js';

vi.mock('@haven/core', async original => {
  const actual = await original<typeof import('@haven/core')>();
  return { ...actual, actionRoll: vi.fn(actual.actionRoll),
    arcTemplate: Reflect.get(actual, 'arcTemplate'), arcStageName: Reflect.get(actual, 'arcStageName'), nextGate: Reflect.get(actual, 'nextGate') };
});
afterEach(() => { vi.mocked(core.actionRoll).mockReset(); vi.mocked(core.actionRoll).mockImplementation((seed, week, seq, kind) => Math.floor(core.npcLifeRandom(seed, `act:${week}:${seq}:${kind}`)() * 100)); });

type S = core.CharacterLifeSessionState;
type N = core.WorldNpc;
type ArcStep = (s: S, input: { week: number; seed: number }) => { arcs: NonNullable<core.InteractionReport['arcs']>; trait: core.InteractionReport['trait'] };
type Gate = { any: [string, number][]; weeksLeft: number; road: boolean } | null;
function api<T>(owner: object, name: string, source: string): T {
  const value: unknown = Reflect.get(owner, name);
  expect(typeof value, `Missing ${source} export ${name}`).toBe('function');
  return value as T;
}
const arcApi = () => api<ArcStep>(simulation, 'runArcStep', 'simulation');
const n = (s: S, i = 0) => s.npcs[i];
function fixture(count = 1, status: core.NpcStatus = 'servant'): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  if (status === 'slave') { const generated = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = generated.npc; s.profiles[0] = generated.profile; }
  else if (status === 'lifelong') n(s).household.status = status;
  s.city.world.week = 30; s.player.actions = core.createPlayerActionLog(30, false); s.player.needs.arousal = 0;
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.road = { light: 0, dark: 0, trait: null };
  for (const npc of s.npcs) {
    Object.assign(npc.household, { home: 'estate-2', room: null, role: null, training: null, obedience: 0, notice: null });
    npc.household.contract = npc.household.status === 'servant' ? { weeksLeft: 1000, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null;
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) npc.character.relationshipToPlayer[key] = 0;
    Object.assign(npc.character.needs, { intimacy: 100, recognition: 100 });
    Object.assign(npc.character.emotions, { joy: 0, sadness: 0, jealousy: 0, shame: 0 });
    Object.assign(npc.life, { mind: 50, stress: 0, working: true, lust: 0, arousal: 0, hobbies: ['reading', 'cooking'] });
    npc.life.history = { counters: {}, recent: [] }; npc.interaction = core.createNpcInteraction();
    npc.intent = null; npc.arc = { stage: 0, stageWeek: 30, road: null }; npc.secret = null;
  }
  return s;
}
function bytes(s: S): string { const out = serializeCharacterLifeSave(s); expect(out.success, 'Fixture exports through real codec').toBe(true); if (!out.success) throw Error(out.error.message); return out.text; }
function imported(s: S): S { const out = deserializeCharacterLifeSave(bytes(s)); expect(out.success, 'Fixture imports through real codec').toBe(true); if (!out.success) throw Error(out.error.message); expect(out.state).toStrictEqual(s); return out.state; }
function call(s: S, type: string, fields: Record<string, unknown> = {}) { return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); }
function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  const result = call(s, type, fields); expect(result.success, `${type} succeeds`).toBe(true); if (!result.success) throw Error(result.error.message); return result;
}
const end = (s: S) => ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
function trait(s: S, road: 'light' | 'dark', tier: 1 | 2 | 3) { s.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } }; return s; }
function staged(s: S, stage: core.NpcArc['stage'], age = 10, road: core.NpcArc['road'] = stage >= 4 ? 'light' : null, i = 0) {
  n(s, i).arc = { stage, stageWeek: s.city.world.week - age, road }; n(s, i).life.mind = road === 'dark' ? 60 : 40; return s;
}
function setGate(npc: N, key: string, value: number) { if (key === 'obedience') npc.household.obedience = value; else Reflect.set(npc.character.relationshipToPlayer, key, value); }
const input = (s: S) => ({ week: s.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
function entry(s: S, i: number, action: core.LogAction = 'talk', outcome: core.ActionOutcome = 'done') { s.player.actions.entries.push({ seq: s.player.actions.entries.length, action, npcId: n(s, i).character.id, outcome }); }
function step(s: S, week = s.city.world.week + 1) {
  const saved = imported(s), before = bytes(saved), next = structuredClone(saved); next.city.world.week = week; next.city.phase = 'report';
  const result = runInteractionWeek(next, { week, seed: next.city.world.worldMetadata.worldSeed }); expect(bytes(saved)).toBe(before); return result;
}
function gift(s: S, rarity: core.Rarity = 'common') {
  const defId = Object.keys(core.ITEM_CATALOG).find(id => core.ITEM_CATALOG[id].rarity === rarity && core.isWearable(core.ITEM_CATALOG[id]));
  expect(typeof defId).toBe('string'); if (!defId) throw Error('Missing shipped gift');
  s.city.society!.items.storage = [{ item: { id: 1, defId }, expiresWeek: s.city.world.week + 2 }]; s.city.society!.items.nextItemId = 2; return s;
}
function pending(s: S) { entry(s, 0, 'date', 'refused'); s.player.actions.pending = { seq: 0, npcId: n(s).character.id, action: 'date', part: null }; return imported(s); }
const acted = (s: S, action: string, fields: Record<string, unknown> = {}) => ok(s, 'NPC_ACTION', { npcId: n(s).character.id, action, ...fields }).next;
const row = (s: S, stage: number, road: core.NpcArc['road'] = null, i = 0) => ({ npcId: n(s, i).character.id, stage, road });

it('selects arc templates from current household status', () => { // A001
  const fn = api<(npc: N) => core.NpcStatus>(core, 'arcTemplate', 'core');
  for (const status of ['slave', 'servant', 'lifelong'] as const) { const s = imported(fixture(1, status)), before = bytes(s); expect(fn(n(s))).toBe(status); expect(bytes(s)).toBe(before); }
});
it('names all five stages and the two slave roads', () => { // A002
  const fn = api<(npc: N) => string>(core, 'arcStageName', 'core');
  const names = { slave: ['Wary', 'Compliant', 'Attached', 'Devoted', 'Yours'], servant: ['Stranger', 'Trusted', 'Confidant', 'Loyal', 'Sworn'], lifelong: ['Fond', 'Close', 'Intimate', 'Beloved', 'Bound for life'] };
  for (const status of ['slave', 'servant', 'lifelong'] as const) {
    const s = fixture(1, status); expect(fn(n(s))).toBe('Not started');
    for (const stage of [1, 2, 3, 4, 5] as const) { staged(s, stage); expect(fn(n(imported(s)))).toBe(names[status][stage - 1]); }
  }
  expect(fn(n(imported(staged(fixture(1, 'slave'), 4, 10, 'dark'))))).toBe('Broken');
});
it('projects the exact next gate and elapsed weeks', () => { // A003
  const fn = api<(npc: N, week: number) => Gate>(core, 'nextGate', 'core');
  const s = fixture(); s.city.world.week = 12; s.player.actions.week = 12; n(s).arc.stageWeek = 11; n(s).life.mind = 40;
  const before = structuredClone(s), catalog = JSON.stringify(core.NPC_BONDS);
  expect(fn(n(s), 12)).toStrictEqual({ any: [['familiarity', 20]], weeksLeft: 1, road: false });
  staged(s, 4, 2); expect(fn(n(s), 12)).toStrictEqual({ any: [['affection', 75], ['obedience', 80]], weeksLeft: 3, road: true });
  expect(fn(n(s), 30)).toStrictEqual({ any: [['affection', 75], ['obedience', 80]], weeksLeft: 0, road: true });
  staged(s, 5); expect(fn(n(s), 12)).toBe(null); expect(JSON.stringify(core.NPC_BONDS)).toBe(catalog);
  s.npcs[0].arc = before.npcs[0].arc; expect(s).toStrictEqual(before);
});
it('checks every arc threshold below and at its shipped edge', () => { // A004
  const fn = arcApi();
  const cases = [[0, 'familiarity', 20], [1, 'trust', 30], [1, 'obedience', 40], [2, 'affection', 50], [2, 'obedience', 60], [3, 'affection', 65], [3, 'fear', 60], [4, 'affection', 75], [4, 'obedience', 80]] as const;
  for (const [stage, key, edge] of cases) for (const value of [edge - 1, edge]) {
    const s = staged(fixture(), stage); setGate(n(s), key, value); const next = imported(s), old = structuredClone(n(next).arc);
    const got = fn(next, input(next)), passed = value === edge;
    expect(n(next).arc).toStrictEqual(passed ? { stage: stage + 1, stageWeek: 30, road: stage >= 3 ? 'light' : null } : old);
    expect(got.arcs).toStrictEqual(passed ? [row(next, stage + 1, stage >= 3 ? 'light' : null)] : []);
  }
});
it('waits the exact minimum weeks at every gate', () => { // A005
  const fn = arcApi();
  for (const [stage, weeks, key, value] of [[0, 2, 'familiarity', 20], [1, 3, 'trust', 30], [2, 4, 'affection', 50], [3, 4, 'affection', 65], [4, 5, 'affection', 75]] as const) {
    for (const age of [weeks - 1, weeks]) {
      const s = staged(fixture(), stage, age); setGate(n(s), key, value); const next = imported(s), old = structuredClone(n(next).arc), got = fn(next, input(next));
      expect(n(next).arc).toStrictEqual(age === weeks ? { stage: stage + 1, stageWeek: 30, road: stage >= 3 ? 'light' : null } : old);
      expect(got.arcs).toStrictEqual(age === weeks ? [row(next, stage + 1, stage >= 3 ? 'light' : null)] : []);
    }
  }
});
it('advances once stamps the week and never regresses', () => { // A006
  const fn = arcApi(), s = fixture(); s.city.world.week = 60; s.player.actions.week = 60; n(s).arc.stageWeek = 10;
  for (const key of core.REQUIRED_RELATIONSHIP) n(s).character.relationshipToPlayer[key] = 100; n(s).household.obedience = 100;
  const next = imported(s); expect(fn(next, input(next)).arcs).toStrictEqual([row(next, 1)]);
  expect(n(next).arc).toStrictEqual({ stage: 1, stageWeek: 60, road: null }); expect(fn(next, input(next)).arcs).toStrictEqual([]);
  for (const key of core.REQUIRED_RELATIONSHIP) n(next).character.relationshipToPlayer[key] = 0; n(next).household.obedience = 0;
  next.city.world.week = 70; expect(fn(next, input(next)).arcs).toStrictEqual([]); expect(n(next).arc).toStrictEqual({ stage: 1, stageWeek: 60, road: null });
});
it('chooses stage four roads at Mind40 and Mind60 only', () => { // A007
  const fn = arcApi();
  for (const [mind, stage, road] of [[40, 4, 'light'], [41, 3, null], [59, 3, null], [60, 4, 'dark']] as const) {
    const s = staged(fixture(), 3); n(s).life.mind = mind; n(s).character.relationshipToPlayer.affection = 65;
    const next = imported(s), got = fn(next, input(next)); expect(n(next).arc).toStrictEqual({ stage, stageWeek: stage === 4 ? 30 : 20, road }); expect(got.arcs).toStrictEqual(stage === 4 ? [row(next, stage, road)] : []);
  }
});
it('requires the stored road again before stage five', () => { // A008
  const fn = arcApi();
  for (const road of ['light', 'dark'] as const) for (const mind of [40, 41, 50, 59, 60]) {
    const s = staged(fixture(), 4, 10, road); n(s).life.mind = mind; n(s).character.relationshipToPlayer.affection = 75;
    const next = imported(s), advances = road === 'light' ? mind <= 40 : mind >= 60;
    expect(fn(next, input(next)).arcs).toStrictEqual(advances ? [row(next, 5, road)] : []);
    expect(n(next).arc).toStrictEqual({ stage: advances ? 5 : 4, stageWeek: advances ? 30 : 20, road });
  }
});
it('keeps stage three when a servant becomes lifelong', () => { // A009
  const template = api<(npc: N) => string>(core, 'arcTemplate', 'core'), name = api<(npc: N) => string>(core, 'arcStageName', 'core'), fn = arcApi();
  const s = staged(fixture(), 3); n(s).household.notice = 'lifelong'; n(s).character.relationshipToPlayer.affection = 80;
  const saved = imported(s), before = bytes(saved), got = ok(saved, 'ANSWER_NOTICE', { npcId: n(saved).character.id, choice: 'accept' }).next;
  const expected = structuredClone(saved); expected.city.revision++; n(expected).household.status = 'lifelong'; n(expected).household.contract = null; n(expected).household.notice = null;
  expect(got).toStrictEqual(expected); expect(n(got).arc).toStrictEqual({ stage: 3, stageWeek: 20, road: null });
  expect(template(n(got))).toBe('lifelong'); expect(name(n(got))).toBe('Intimate'); expect(fn(got, input(got)).arcs).toStrictEqual([row(got, 4, 'light')]); expect(name(n(got))).toBe('Beloved'); expect(bytes(saved)).toBe(before);
});
it('counts completions once replaces the trait and caps tier three', () => { // A010
  const fn = arcApi(), s = fixture();
  for (const count of [1, 2, 3, 4]) {
    staged(s, 4); n(s).character.relationshipToPlayer.affection = 75;
    const got = fn(s, input(s)), tier = Math.min(3, count);
    expect(s.player.road).toStrictEqual({ light: count, dark: 0, trait: { road: 'light', tier } }); expect(got.arcs).toStrictEqual([row(s, 5, 'light')]);
    expect(got.trait).toStrictEqual(count <= 3 ? { road: 'light', tier } : undefined);
    expect(fn(s, input(s))).toStrictEqual({ arcs: [], trait: undefined }); expect(s.player.road.light).toBe(count);
  }
  staged(s, 4, 10, 'dark'); expect(fn(s, input(s)).trait).toStrictEqual({ road: 'dark', tier: 1 }); expect(s.player.road).toStrictEqual({ light: 4, dark: 1, trait: { road: 'dark', tier: 1 } });
});
it('orders simultaneous completions by id without sorting the roster', () => { // A011
  const fn = arcApi(), s = fixture(2); staged(s, 4, 10, 'light', 0); staged(s, 4, 10, 'dark', 1); for (const npc of s.npcs) npc.character.relationshipToPlayer.affection = 75;
  const expectedRows = [row(s, 5, 'light', 0), row(s, 5, 'dark', 1)]; const normal = imported(s), reversed = imported(s);
  reversed.npcs.reverse(); reversed.profiles.reverse(); const order = reversed.npcs.map(npc => npc.character.id);
  expect(fn(reversed, input(reversed))).toStrictEqual(fn(normal, input(normal))); expect(reversed.npcs.map(npc => npc.character.id)).toStrictEqual(order);
  expect(reversed.player.road).toStrictEqual({ light: 1, dark: 1, trait: { road: 'dark', tier: 1 } });
  expect(normal.npcs.map(npc => ({ npcId: npc.character.id, stage: npc.arc.stage, road: npc.arc.road }))).toStrictEqual(expectedRows);
  expect([...reversed.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : 1)).toStrictEqual(normal.npcs);
});
it('does not recount an imported completed arc', () => { // A012
  const fn = arcApi(), s = imported(staged(fixture(), 5)), before = bytes(s);
  expect(fn(s, input(s))).toStrictEqual({ arcs: [], trait: undefined }); expect(s.player.road).toStrictEqual({ light: 0, dark: 0, trait: null }); expect(bytes(s)).toBe(before);
});
it('uses this weeks bond Mind pull before choosing a road', () => { // A013
  arcApi();
  for (const [mind, partner, finalMind, stage, road] of [[41, 39, 40, 4, 'light'], [59, 61, 60, 4, 'dark'], [42, 40, 41, 3, null]] as const) {
    const s = staged(fixture(2), 3); n(s).life.mind = mind; n(s, 1).life.mind = partner; n(s).character.relationshipToPlayer.affection = 65;
    const [a, b] = s.npcs.map(npc => npc.character.id).sort(); s.bonds = [{ a, b, closeness: 61, rivalry: 0, lovers: false, since: 1 }];
    const r = end(imported(s)); expect(n(r.next).life.mind).toBe(finalMind); expect(n(r.next).arc).toStrictEqual({ stage, stageWeek: stage === 4 ? 31 : 20, road });
  }
});
it('checks arc gates before the closing Bedroom affection gain', () => { // A014
  arcApi(); const s = staged(fixture(), 2); n(s).character.relationshipToPlayer.affection = 49;
  s.city.society!.mansion.rooms.find(room => room.id === 'room-3')!.typeId = 'bedroom';
  Object.assign(n(s).household, { home: 'estate-1', room: 'room-3' }); s.city.society!.mansion.rooms.find(room => room.id === 'room-3')!.level = 3;
  const first = end(imported(s)); expect(n(first.next).character.relationshipToPlayer.affection).toBe(50); expect(n(first.next).arc).toStrictEqual({ stage: 2, stageWeek: 20, road: null });
  expect(first.report!.interactions?.arcs).toBe(undefined);
  const second = end(ok(first.next, 'NEXT_WEEK').next); expect(n(second.next).arc).toStrictEqual({ stage: 3, stageWeek: 32, road: null }); expect(second.report!.interactions!.arcs).toStrictEqual([row(second.next, 3)]);
});
it('omits empty arc events and freezes populated report fields', () => { // A015
  const fn = arcApi(), empty = fixture(); expect(fn(empty, input(empty))).toStrictEqual({ arcs: [], trait: undefined });
  expect(end(imported(empty)).report!.interactions).toBe(undefined);
  const s = staged(fixture(), 0); n(s).character.relationshipToPlayer.familiarity = 20;
  const r = end(imported(s)), report = r.report!.interactions!;
  expect(report).toStrictEqual({ actions: [], requests: [], expired: [], arcs: [row(s, 1)] });
  expect([report, report.actions, report.requests, report.expired, report.arcs, report.arcs![0]].map(Object.isFrozen)).toStrictEqual([true, true, true, true, true, true]);
  const complete = staged(fixture(), 4); n(complete).character.relationshipToPlayer.affection = 75;
  const c = end(imported(complete)).report!.interactions!; expect(c.trait).toStrictEqual({ road: 'light', tier: 1 }); expect(Object.isFrozen(c.trait)).toBe(true);
});
it('adds Dark slave consent inside the service status term', () => { // A016
  for (const tier of [1, 3] as const) for (const status of ['slave', 'servant', 'lifelong'] as const) {
    const s = trait(fixture(1, status), 'dark', tier); n(s).character.relationshipToPlayer.affection = 40;
    const saved = imported(s), before = bytes(saved), statusTerm = status === 'slave' ? 5 * tier : status === 'servant' ? 5 : 10;
    const date = core.consentChance(saved, n(saved), 'date'); expect(date.percent).toBe(40 + statusTerm);
    expect(date).toStrictEqual({ percent: 40 + statusTerm, band: 'Uncertain', factors: ['affection', 'service status'] });
    expect(core.consentChance(saved, n(saved), 'intimacy')).toStrictEqual({ percent: 25 + statusTerm, band: 25 + statusTerm >= 40 ? 'Uncertain' : 'Unlikely', factors: statusTerm === 15 ? ['affection', 'service status', 'Intimacy'] : ['affection', 'Intimacy', 'service status'] });
    expect(bytes(saved)).toBe(before); n(saved).character.relationshipToPlayer.affection = 100; expect(core.consentChance(saved, n(saved), 'date').percent).toBe(95);
  }
});
it('scales every Gift rarity once with the Dark tier', () => { // A017
  for (const tier of [1, 3] as const) {
    const expected = tier === 1 ? [11, 13, 15, 17] : [11, 12, 14, 15];
    for (const [i, rarity] of (['common', 'rare', 'epic', 'legendary'] as const).entries()) {
      const s = gift(trait(fixture(), 'dark', tier), rarity); n(s).character.relationshipToPlayer.affection = 10;
      const saved = imported(s), before = bytes(saved), next = acted(saved, 'gift', { itemId: 1 });
      expect(n(next).character.relationshipToPlayer.affection).toBe(expected[i]); expect(next.city.society!.items.storage).toStrictEqual([]);
      expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'gift', npcId: n(s).character.id, outcome: 'done' }]); expect(n(next).life.history.counters).toStrictEqual({ 'player.gift': 1 }); expect(bytes(saved)).toBe(before);
    }
    const greedy = gift(trait(fixture(), 'dark', tier)); n(greedy).character.relationshipToPlayer.affection = 10; n(greedy).household.will.flaw = { id: 'greedy', strength: 25 };
    expect(n(acted(imported(greedy), 'gift', { itemId: 1 })).character.relationshipToPlayer.affection).toBe(tier === 1 ? 12 : 11);
    const capped = gift(trait(fixture(), 'dark', tier)); n(capped).character.relationshipToPlayer.affection = 99; expect(n(acted(imported(capped), 'gift', { itemId: 1 })).character.relationshipToPlayer.affection).toBe(100);
  }
});
it('scales Praise Respect once with the Dark tier', () => { // A018
  for (const tier of [1, 3] as const) {
    const s = trait(fixture(), 'dark', tier); n(s).character.relationshipToPlayer.respect = 10;
    const next = acted(imported(s), 'praise'); expect(n(next).character.relationshipToPlayer.respect).toBe(12);
    expect([n(next).character.relationshipToPlayer.affection, n(next).life.mind, n(next).character.needs.recognition]).toStrictEqual([0, 48, 100]);
    const both = trait(fixture(), 'dark', tier); n(both).household.will = { preference: { id: 'tenderness', strength: 50 }, flaw: { id: 'proud', strength: 50 } };
    expect(n(acted(imported(both), 'praise')).character.relationshipToPlayer.respect).toBe(tier === 1 ? 4 : 3);
    const fractional = trait(fixture(), 'dark', tier); n(fractional).character.relationshipToPlayer.respect = 10.5;
    const value = n(acted(imported(fractional), 'praise')).character.relationshipToPlayer.respect;
    expect(value).toBe(tier === 1 ? 13 : 12); expect(Number.isInteger(value)).toBe(true);
  }
});
it('adds Light harsh resentment only to affectionate other NPCs', () => { // A019
  for (const tier of [1, 3] as const) {
    const s = trait(fixture(3), 'light', tier); n(s, 1).character.relationshipToPlayer.affection = 59; n(s, 2).character.relationshipToPlayer.affection = 60;
    for (const npc of s.npcs) npc.character.relationshipToPlayer.resentment = 10;
    const saved = imported(s), before = bytes(saved), next = acted(saved, 'discipline');
    expect(next.npcs.map(npc => npc.character.relationshipToPlayer.resentment)).toStrictEqual([14, 10, tier === 1 ? 12 : 16]);
    expect([n(next).character.relationshipToPlayer.fear, n(next).household.obedience, n(next).life.mind]).toStrictEqual([5, 3, 52]);
    expect(n(next, 1).character.relationshipToPlayer).not.toBe(n(next, 2).character.relationshipToPlayer); expect(bytes(saved)).toBe(before);
    n(s, 2).character.relationshipToPlayer.resentment = 98; expect(n(acted(imported(s), 'discipline'), 2).character.relationshipToPlayer.resentment).toBe(100);
  }
});
it('adds Light harsh resentment after a successful force only', () => { // A020
  vi.mocked(core.actionRoll).mockReturnValue(0);
  for (const tier of [1, 3] as const) {
    const s = trait(fixture(2), 'light', tier); n(s, 1).character.relationshipToPlayer.affection = 60; n(s, 1).character.relationshipToPlayer.resentment = 10;
    const saved = pending(s), before = bytes(saved), next = ok(saved, 'ANSWER_REFUSAL', { choice: 'force' }).next;
    expect(n(next, 1).character.relationshipToPlayer.resentment).toBe(tier === 1 ? 12 : 16);
    const plain = structuredClone(saved); plain.player.road = { light: 0, dark: 0, trait: null }; const control = ok(plain, 'ANSWER_REFUSAL', { choice: 'force' }).next;
    expect(n(next)).toStrictEqual(n(control)); expect(next.player.actions).toStrictEqual(control.player.actions);
    expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: n(s).character.id, outcome: 'forced' }]); expect(n(next).life.history.counters.forcedByPlayer).toBe(1); expect(bytes(saved)).toBe(before);
  }
});
it('keeps failed force and accepted refusal free of harsh resentment', () => { // A021
  vi.mocked(core.actionRoll).mockReturnValue(99);
  for (const tier of [1, 3] as const) for (const choice of ['force', 'accept']) {
    const s = trait(fixture(2), 'light', tier); n(s, 1).character.relationshipToPlayer.affection = 60; n(s, 1).character.relationshipToPlayer.resentment = 10;
    const saved = pending(s), before = bytes(saved), plain = structuredClone(saved); plain.player.road = { light: 0, dark: 0, trait: null };
    const result = ok(saved, 'ANSWER_REFUSAL', { choice }).next, control = ok(plain, 'ANSWER_REFUSAL', { choice }).next;
    expect(n(result, 1).character.relationshipToPlayer.resentment).toBe(10); expect(result.npcs).toStrictEqual(control.npcs); expect(result.player.actions).toStrictEqual(control.player.actions); expect(bytes(saved)).toBe(before);
    const chance = core.forceChance(n(saved)); for (const mind of [0, 50, 100]) { const npc = structuredClone(n(saved)); npc.life.mind = mind; expect(core.forceChance(npc)).toStrictEqual(chance); }
  }
});
it('adds Light acquisition bonuses at every admission source', () => { // A022
  for (const tier of [1, 3] as const) for (const source of ['guild', 'auction-house', 'slave-market'] as const) {
    const s = trait(market(), 'light', tier), offer = s.city.society!.acquisition.stock.find(o => o.source === source && o.slot === 0)!;
    const generated = core.acquisitionNpc(s.outside.seed, s.city.world.week, source, 0, offer.nameSalt), baseline = structuredClone(generated.npc);
    const next = ok(imported(s), 'BUY_NPC', { source, slot: 0, homeTileId: 'estate-1' }).next;
    expect(n(next).character.relationshipToPlayer.trust).toBe(Math.min(100, baseline.character.relationshipToPlayer.trust + 5 * tier));
    Object.assign(generated.npc.household, { home: 'estate-1', room: 'room-3' });
    generated.npc.character.relationshipToPlayer.trust = Math.min(100, baseline.character.relationshipToPlayer.trust + 5 * tier);
    generated.npc.character.relationshipToPlayer.affection = Math.min(100, baseline.character.relationshipToPlayer.affection + 5 * tier);
    expect(next.npcs).toStrictEqual([generated.npc]); expect(next.profiles).toStrictEqual([generated.profile]);
    expect(stock(next).gold).toBe(stock(s).gold - core.npcValueMilli(baseline, source, false)); expect(next.city.society!.acquisition.stock.find(o => o.source === source && o.slot === 0)!.status).toBe('bought');
  }
  for (const tier of [1, 3] as const) for (const source of ['auction-house', 'slave-market'] as const) {
    let s = trait(market(), 'light', tier); const lot = s.city.society!.acquisition.lots.find(l => l.source === source)!;
    const generated = core.acquisitionNpc(s.outside.seed, s.city.world.week, source, 'lot', lot.nameSalt), baseline = structuredClone(generated.npc), openingGold = stock(s).gold;
    while (!s.npcs.length) s = ok(imported(s), 'BID_NPC', { source, raise: 25000, homeTileId: 'estate-1' }).next;
    Object.assign(generated.npc.household, { home: 'estate-1', room: 'room-3' });
    generated.npc.character.relationshipToPlayer.trust = Math.min(100, baseline.character.relationshipToPlayer.trust + 5 * tier); generated.npc.character.relationshipToPlayer.affection = Math.min(100, baseline.character.relationshipToPlayer.affection + 5 * tier);
    expect(s.npcs).toStrictEqual([generated.npc]); expect(s.profiles).toStrictEqual([generated.profile]); const won = s.city.society!.acquisition.lots.find(l => l.source === source)!; expect(won.status).toBe('won'); expect(stock(s).gold).toBe(openingGold - won.priceMilli);
  }
});
it('leaves previews prices and no trait actions unchanged', () => { // A023
  const preview = () => ({ generated: core.generateNpc(42, 1, 'guild', 0), rivals: core.auctionRivals(42, 1, 'auction-house'), price: core.npcValueMilli(core.generateNpc(42, 1, 'guild', 0).npc, 'guild', false) });
  const before = preview();
  for (const action of ['talk', 'gift', 'praise', 'discipline'] as const) {
    const s = imported(action === 'gift' ? gift(fixture()) : fixture()), expected = structuredClone(s), npc = n(expected);
    if (action === 'talk') Object.assign(npc.character.relationshipToPlayer, { familiarity: 3, trust: 2 });
    if (action === 'gift') { npc.character.relationshipToPlayer.affection = 2; expected.city.society!.items.storage = []; }
    if (action === 'praise') { npc.character.relationshipToPlayer.respect = 3; npc.life.mind = 48; npc.character.needs.recognition = 100; }
    if (action === 'discipline') { Object.assign(npc.character.relationshipToPlayer, { fear: 5, resentment: 4 }); npc.household.obedience = 3; npc.life.mind = 52; }
    npc.interaction.lastActionWeek[action] = 30; npc.life.history = { counters: { ['player.' + action]: 1 }, recent: [{ week: 30, kind: core.NPC_INTERACTION.history[action] }] };
    expected.player.actions.entries = [{ seq: 0, action, npcId: npc.character.id, outcome: 'done' }]; expected.city.revision++;
    expect(acted(s, action, action === 'gift' ? { itemId: 1 } : {})).toStrictEqual(expected);
  }
  const s = trait(market(), 'light', 3), beforeRoster = structuredClone(s.npcs), lot = s.city.society!.acquisition.lots[0], rivals = core.auctionRivals(42, 1, lot.source);
  expect(s.npcs).toStrictEqual(beforeRoster); expect(core.auctionRivals(42, 1, lot.source)).toStrictEqual(rivals); expect(preview()).toStrictEqual(before);
  const bid = ok(s, 'BID_NPC', { source: lot.source, raise: 5000, homeTileId: 'estate-1' }).next;
  if (bid.city.society!.acquisition.lots[0].leader !== 'player') { expect(bid.npcs).toStrictEqual(beforeRoster); expect(stock(bid).gold).toBe(stock(s).gold); }
});
it('scales only positive jealousy gain with the Dark tier', () => { // A024
  for (const tier of [1, 3] as const) {
    const s = trait(fixture(2), 'dark', tier); n(s).character.relationshipToPlayer.affection = 60; n(s).character.emotions.jealousy = 20; entry(s, 1);
    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 23 : 25);
    s.player.actions.entries = []; expect(n(step(s).session).character.emotions.jealousy).toBe(15);
    entry(s, 1); n(s).character.emotions.jealousy = 99; expect(n(step(s).session).character.emotions.jealousy).toBe(100);
  }
});
it('combines rival halving and jealous trait before one rounding', () => { // A025
  for (const tier of [1, 3] as const) {
    const s = trait(fixture(2), 'dark', tier); n(s).character.relationshipToPlayer.affection = 60; n(s).character.emotions.jealousy = 20; entry(s, 1);
    const [a, b] = s.npcs.map(npc => npc.character.id).sort(); s.bonds = [{ a, b, closeness: 0, rivalry: 60, lovers: false, since: 1 }];
    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 26 : 30);
    s.bonds = []; entry(s, 0); n(s).household.will.flaw = { id: 'jealous', strength: 50 };
    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 22 : 23);
    s.player.actions.entries = []; n(s).household.will.flaw = { id: 'impatient', strength: 0 }; for (let i = 0; i < 5; i++) entry(s, 1);
    expect(n(step(s).session).character.emotions.jealousy).toBe(tier === 1 ? 35 : 45);
  }
});
it('slows Light tier three neglect on closing odd weeks only', () => { // A026
  for (const tier of [1, 2, 3] as const) for (const week of [3, 4]) {
    const s = trait(fixture(), 'light', tier); s.city.world.week = week - 1; s.player.actions.week = week - 1; n(s).arc.stageWeek = week - 1; n(s).interaction.weeksNeglected = 3;
    expect(n(step(s, week).session).interaction.weeksNeglected).toBe(tier === 3 && week % 2 ? 3 : 4);
    entry(s, 0); expect(n(step(s, week).session).interaction.weeksNeglected).toBe(0);
  }
  const odd = trait(fixture(), 'light', 3); odd.city.world.week = 2; odd.player.actions.week = 2; n(odd).arc.stageWeek = 2; n(odd).interaction.weeksNeglected = Number.MAX_SAFE_INTEGER;
  expect(n(step(odd, 3).session).interaction.weeksNeglected).toBe(Number.MAX_SAFE_INTEGER);
  const even = structuredClone(odd); even.city.world.week = 3; even.player.actions.week = 3; const saved = imported(even), before = bytes(saved);
  expect(call(saved, 'END_WEEK', { expectedWeek: 3 })).toStrictEqual({ success: false, error: { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' } }); expect(bytes(saved)).toBe(before);
});
it('raises only Dark slaves obedience each week', () => { // A027
  for (const tier of [1, 3] as const) for (const status of ['slave', 'servant', 'lifelong'] as const) {
    const s = trait(fixture(1, status), 'dark', tier); n(s).household.obedience = 50;
    const got = step(s), value = n(got.session).household.obedience;
    expect(value).toBe(status === 'slave' ? 50 + tier : 50); expect(Number.isInteger(value)).toBe(true); expect(got.report).toBe(undefined); expect(n(got.session).life.history).toStrictEqual(n(s).life.history);
    if (status === 'slave') { n(s).household.obedience = 99; expect(n(step(s).session).household.obedience).toBe(100); }
  }
});
it('lets this weeks Dark obedience satisfy an arc gate', () => { // A028
  arcApi();
  for (const [tier, obedience, expected, stage] of [[1, 39, 40, 2], [3, 37, 40, 2], [1, 38, 39, 1]] as const) {
    const s = trait(staged(fixture(1, 'slave'), 1), 'dark', tier); n(s).household.obedience = obedience;
    const r = step(s); expect(n(r.session).household.obedience).toBe(expected); expect(n(r.session).arc).toStrictEqual({ stage, stageWeek: stage === 2 ? 31 : 20, road: null });
    const publicResult = end(imported(s)); expect(n(publicResult.next).household.obedience).toBe(expected); expect(n(publicResult.next).arc.stage).toBe(stage);
  }
});
it('does not apply a newly earned trait to earlier weekly hooks', () => { // A029
  arcApi(); const s = staged(fixture(2, 'slave'), 4, 10, 'dark'); n(s).household.obedience = 50; n(s).character.relationshipToPlayer.affection = 75; n(s).character.emotions.jealousy = 20; entry(s, 1);
  const first = step(s); expect(n(first.session).household.obedience).toBe(50); expect(n(first.session).character.emotions.jealousy).toBe(22);
  expect(first.session.player.road).toStrictEqual({ light: 0, dark: 1, trait: { road: 'dark', tier: 1 } }); expect(n(first.session).interaction.weeksNeglected).toBe(1);
  first.session.city.phase = 'planning'; const second = step(first.session); expect(n(second.session).household.obedience).toBe(51);
});
it('keeps new arc secret and harsh writes on owned NPC records', () => { // A030
  arcApi(); const s = staged(fixture(2), 0); n(s).character.relationshipToPlayer.familiarity = 20;
  n(s, 1).arc = n(s).arc; n(s).secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; n(s, 1).secret = n(s).secret; n(s, 1).character.relationshipToPlayer = n(s).character.relationshipToPlayer;
  const snapshot = structuredClone(s), originalBytes = bytes(s), live = end(s), reloaded = end(imported(s));
  expect(live).toStrictEqual(reloaded); expect(live.next.npcs.map(npc => npc.arc.stage)).toStrictEqual([1, 1]); expect(s).toStrictEqual(snapshot); expect(bytes(s)).toBe(originalBytes);
  expect(n(live.next).arc).not.toBe(n(live.next, 1).arc); expect(n(live.next).secret).not.toBe(n(live.next, 1).secret);
  const harsh = trait(fixture(4), 'light', 1); n(harsh, 1).character.relationshipToPlayer.affection = 60; n(harsh, 1).character.relationshipToPlayer.resentment = 10;
  n(harsh, 2).character.relationshipToPlayer = n(harsh, 1).character.relationshipToPlayer; Object.assign(n(harsh, 3).character.relationshipToPlayer, { affection: 59, resentment: 10 }); n(harsh, 3).character.emotions = n(harsh, 1).character.emotions;
  const old = structuredClone(harsh), got = acted(harsh, 'discipline'); expect(got.npcs.slice(1).map(npc => npc.character.relationshipToPlayer.resentment)).toStrictEqual([12, 12, 10]); expect(n(got, 1).character.relationshipToPlayer).not.toBe(n(got, 2).character.relationshipToPlayer); expect(harsh).toStrictEqual(old);
});
it('rejects overflowing road completion atomically', () => { // A031
  arcApi(); const s = staged(fixture(), 4); n(s).character.relationshipToPlayer.affection = 75; s.player.road = { light: Number.MAX_SAFE_INTEGER, dark: 0, trait: { road: 'light', tier: 3 } };
  const saved = imported(s), before = bytes(saved);
  expect(call(saved, 'END_WEEK', { expectedWeek: 30 })).toStrictEqual({ success: false, error: { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' } }); expect(bytes(saved)).toBe(before);
});
it('preserves deterministic full weeks with generated arcs and secrets', () => { // A032
  arcApi(); const s = fixture(2); staged(s, 4, 10, 'light'); staged(s, 4, 10, 'dark', 1);
  for (const npc of s.npcs) { npc.character.relationshipToPlayer.affection = 75; npc.secret = { id: 'spy', sinceWeek: 1, revealed: false, answer: null }; }
  const saved = imported(s), before = bytes(saved);
  function replay() { let state = imported(saved); const reports: unknown[] = []; for (let i = 0; i < 3; i++) { const r = end(state); reports.push(r.report); state = ok(r.next, 'NEXT_WEEK').next; } return { bytes: bytes(state), reports }; }
  const first = replay(); expect(replay()).toStrictEqual(first); const report = (first.reports[0] as core.TileTrialReport).interactions!;
  expect(report.arcs).toStrictEqual([row(saved, 5, 'light'), row(saved, 5, 'dark', 1)]); expect(report.secrets).toStrictEqual(saved.npcs.map(npc => npc.character.id)); expect(bytes(saved)).toBe(before);
});

it('AstraC28: Light gates bystanders on opening affection before a forced Date', () => { // A033
  vi.mocked(core.actionRoll).mockReturnValue(0);
  const s = trait(fixture(2, 'slave'), 'light', 1);
  n(s).character.relationshipToPlayer.affection = 59;
  n(s, 1).character.relationshipToPlayer = n(s).character.relationshipToPlayer;
  entry(s, 0, 'date', 'refused');
  s.player.actions.pending = { seq: 0, npcId: n(s).character.id, action: 'date', part: null };
  const increments: number[] = [];
  for (const state of [s, imported(s)]) {
    const before = structuredClone(state), text = bytes(state), plain = structuredClone(state);
    plain.player.road = { light: 0, dark: 0, trait: null };
    const light = ok(state, 'ANSWER_REFUSAL', { choice: 'force' }).next;
    const control = ok(plain, 'ANSWER_REFUSAL', { choice: 'force' }).next;
    expect(light.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: n(state).character.id, outcome: 'forced' }]);
    expect(n(light).character.relationshipToPlayer.affection).toBe(64);
    expect(n(light).character.relationshipToPlayer).toStrictEqual(n(control).character.relationshipToPlayer);
    increments.push(n(light, 1).character.relationshipToPlayer.resentment - n(control, 1).character.relationshipToPlayer.resentment);
    expect(state).toStrictEqual(before); expect(bytes(state)).toBe(text);
  }
  expect(increments).toStrictEqual([0, 0]);
});
