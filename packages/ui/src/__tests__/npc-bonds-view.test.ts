import { expect, it, vi } from 'vitest';
import { createRequire } from 'node:module';
import { compile } from 'svelte/compiler';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';
import type { Component } from 'svelte';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../../../simulation/src/character-life-command.js';
import { populate, stock, succeeded, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import * as letters from '../report-letters.js';

const readGuard = vi.hoisted(() => ({ active: false }));
vi.mock('@haven/core', async importOriginal => {
  const actual = await importOriginal<typeof import('@haven/core')>();
  return { ...actual, npcLifeRandom: vi.fn((seed: number, salt: string) => { if (readGuard.active) throw Error('A view must not draw random numbers.'); return actual.npcLifeRandom(seed, salt); }) };
});

type S = core.CharacterLifeSessionState;
type SecretView = { text: string; answered: string | null; choices: { answer: core.SecretAnswer; effect: string; enabled: boolean; reason: string | null }[] };
type View = { intent: { label: string; reasons: string[] } | null; arc: { template: string; stage: string; road: string | null; next: string | null }; bonds: { name: string; band: string; closeness: number; rivalry: number }[]; secret: SecretView | null };
type LordView = { name: string; tier: number | null; benefit: string | null; downside: string | null; counts: string };
type Context = { character: { id: string; name: string }; household?: { status: core.NpcStatus }; secret?: core.NpcSecret | null; intent?: core.NpcIntent | null };
type Group = { npcId: string; name: string; lines: string[] };
const modules = import.meta.glob<{ npcBondsView(s: S, id: string): View | null }>('../npc-bonds-view.ts', { eager: true });
const lordModules = import.meta.glob<{ lordTraitView(road: core.LordRoad): LordView }>('../lord-trait-view.ts', { eager: true });
const cardSources = import.meta.glob<string>('../NpcSecretCard.svelte', { eager: true, query: '?raw', import: 'default' });
const npc = (s: S, index = 0) => s.npcs[index];
const answers = ['accept', 'punish', 'use'] as const;
const secrets = ['spy', 'debtor', 'noble', 'thief'] as const;
const effects = {
  spy: ['Trust +10', 'Fear +10 · Resentment +10', 'Money +4 · Resentment +5 · Mind +3'],
  debtor: ['Money −6 · Trust +15 · Affection +5', 'Fear +8 · Resentment +8', 'Obedience +15 · Resentment +5'],
  noble: ['Trust +10 · Respect +5', 'Fear +10 · Resentment +12', 'Money +8 · Resentment +10 · Mind +3'],
  thief: ['Trust +8', 'Fear +8 · Resentment +8 · Obedience +5', 'Money +3 · Mind +5'],
} as const;
function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
function imported(s: S) { expect(core.isCharacterLifeSessionState(s)).toBe(true); const text = bytes(s), r = deserializeCharacterLifeSave(text); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); expect(bytes(r.state)).toBe(text); return r.state; }
function fixture(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
  s.player.road = { light: 0, dark: 0, trait: null }; s.player.purse.moneyMilli = 10000; s.player.purse.robbery = null;
  s.npcs.forEach((n, i) => {
    n.character.name = ['Rhea', 'Sela', 'Tamar', 'Nora', 'Una', 'Vera', 'Wren', 'Ylva'][i];
    Object.assign(n.household, { status: 'servant', home: 'estate-2', room: null, role: null, training: null, notice: null, obedience: 40 });
    n.household.contract = { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 };
    n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    for (const key of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[key] = 50;
    for (const key of core.REQUIRED_EMOTIONS) n.character.emotions[key] = 0;
    Object.assign(n.character.needs, { intimacy: 100, recognition: 100 });
    Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 0, arousal: 0 });
    n.life.history = { counters: {}, recent: [] }; (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId); n.interaction = core.createNpcInteraction();
    n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
  }); s.bonds = []; return imported(s);
}
function boughtSlave(): { state: S; index: number } {
  const market = succeeded(fixture(6), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
  const state = imported(succeeded(market, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next);
  return { state, index: state.npcs.findIndex(n => n.household.source === 'slave-market') };
}
function reading<T>(read: () => T): T { const previous = readGuard.active; readGuard.active = true; try { return read(); } finally { readGuard.active = previous; } }
function view(s: S, id = npc(s).character.id) { const fn = modules['../npc-bonds-view.ts']?.npcBondsView; expect(typeof fn, 'npcBondsView export is required').toBe('function'); const before = JSON.stringify(s); const result = reading(() => fn!(s, id)); expect(JSON.stringify(s)).toBe(before); return result; }
function lord(road: core.LordRoad) { const fn = lordModules['../lord-trait-view.ts']?.lordTraitView; expect(typeof fn, 'lordTraitView export is required').toBe('function'); const before = JSON.stringify(road), result = reading(() => fn!(road)); expect(JSON.stringify(road)).toBe(before); return result; }
function base(): View { return { intent: null, arc: { template: 'Retainer', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, bonds: [], secret: null }; }
function revealed(s: S, id: core.SecretId = 'spy') { npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
function secret(id: core.SecretId): SecretView { return { text: core.NPC_BONDS.secrets.reveal[id], answered: null, choices: answers.map((answer, i) => ({ answer, effect: effects[id][i], enabled: true, reason: null })) }; }
function pending(s: S, index = 0) { const id = npc(s, index).character.id; s.player.actions.entries = [{ seq: 0, npcId: id, action: 'date', outcome: 'refused' }]; s.player.actions.pending = { seq: 0, npcId: id, action: 'date', part: null }; return imported(s); }
function closed(s: S) { const r = executeCharacterLifeCommand(s, { type: 'END_WEEK', expectedRevision: s.city.revision, expectedWeek: s.city.world.week }); expect(r.success, 'END_WEEK setup succeeds').toBe(true); if (!r.success) throw Error(r.error.message); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); return r; }
function report(interactions?: core.InteractionReport): core.TileTrialReport {
  return { week: 2, before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 }, after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 }, taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0, upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0, foodDemandMilli: 1000, foodConsumedMilli: 1000, happinessBefore: 50, happinessAfter: 50, goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 }, items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 }, activities: [], ...(interactions ? { interactions } : {}) };
}
function groups(r: core.TileTrialReport, names: readonly Context[]) { const before = JSON.stringify({ r, names }); const value = reading(() => (letters.interactionReportGroups as (r: core.TileTrialReport, names: readonly Context[]) => Group[])(r, names)); expect(JSON.stringify({ r, names })).toBe(before); return value; }
function traitLine(r: core.TileTrialReport) { const fn: unknown = Reflect.get(letters, 'interactionTraitLine'); expect(typeof fn, 'interactionTraitLine export is required').toBe('function'); return reading(() => (fn as (r: core.TileTrialReport) => string | null)(r)); }
function frozen<T>(value: T): T { if (value && typeof value === 'object') { for (const child of Object.values(value)) frozen(child); Object.freeze(value); } return value; }
const context = (id: string, name: string, status: core.NpcStatus = 'servant'): Context => ({ character: { id, name }, household: { status } });
const blankInteractions = (): core.InteractionReport => ({ actions: [], requests: [], expired: [] });
const reasons: [string, string, string] = ['high Arousal', 'fond of you', 'longs for closeness'];

it('projects a fresh household without inventing an intent', () => { // V001
  const s = fixture(); expect(view(s)).toStrictEqual(base());
});
it('names all six stored intents and preserves three reasons', () => { // V002
  for (const [id, label] of [['rest', 'Rest'], ['hobby', 'Hobby'], ['seekPlayer', 'Seek Player'], ['socialise', 'Socialise'], ['seekNpcPartner', 'Seek NPC partner'], ['seekMan', 'Seek man in the city']] as const) {
    const s = fixture(); npc(s).intent = { id, week: s.city.world.week, hobby: null, factors: [...reasons] };
    expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label, reasons: [...reasons] } });
  }
});
it('names the stored hobby without inventing a venue visit', () => { // V003
  const s = fixture(); npc(s).intent = { id: 'hobby', week: s.city.world.week, hobby: 'music', factors: ['low Stress', 'a venue is open', 'high Arousal'] };
  expect(s.city.tiles.some(t => t.building?.typeId === 'tavern')).toBe(false);
  expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Hobby — Music', reasons: ['low Stress', 'a venue is open', 'high Arousal'] } });
  npc(s).intent!.hobby = null; expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Hobby', reasons: ['low Stress', 'a venue is open', 'high Arousal'] } });
});
it('copies stored factor labels without rescoring them', () => { // V004
  const s = fixture(); npc(s).intent = { id: 'rest', week: s.city.world.week, hobby: null, factors: ['high Arousal', 'high Stress', 'sad'] }; npc(s).life.stress = 0;
  expect(view(imported(s))).toStrictEqual({ ...base(), intent: { label: 'Rest', reasons: ['high Arousal', 'high Stress', 'sad'] } });
});
it('writes every next gate and singular plural and ready time', () => { // V005
  const rows = [
    [0, 'Not started', 'familiarity 20', 2, null],
    [1, 'Stranger', 'trust 30 or obedience 40', 3, null],
    [2, 'Trusted', 'affection 50 or obedience 60', 4, null],
    [3, 'Confidant', 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60', 4, null],
    [4, 'Loyal', 'affection 75 or obedience 80; stay on the Light road', 5, 'light'],
  ] as const;
  for (const [stage, stageName, gate, minimum, road] of rows) for (const left of [2, 1, 0]) {
    const s = fixture(6); npc(s).arc = { stage, stageWeek: s.city.world.week - minimum + left, road };
    const time = left === 0 ? 'ready this week' : left === 1 ? '1 more week' : '2 more weeks';
    expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: stageName, road: road ? 'Light' : null, next: gate + '; ' + time } });
  }
});
it('switches the current template without resetting the stage', () => { // V006
  const s = fixture(6); npc(s).arc = { stage: 3, stageWeek: 5, road: null };
  const expected = { template: 'Retainer', stage: 'Confidant', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' };
  expect(view(imported(s))).toStrictEqual({ ...base(), arc: expected });
  npc(s).household.status = 'lifelong'; npc(s).household.contract = null;
  expect(view(imported(s))).toStrictEqual({ ...base(), arc: { ...expected, template: 'Beloved', stage: 'Intimate' } }); expect(npc(s).arc).toStrictEqual({ stage: 3, stageWeek: 5, road: null });
});
it('distinguishes Devoted from Broken on the Bound arc', () => { // V007
  for (const [road, stage, label] of [['light', 'Devoted', 'Light'], ['dark', 'Broken', 'Dark']] as const) {
    const bought = boughtSlave(), s = bought.state, target = npc(s, bought.index); target.arc = { stage: 4, stageWeek: s.city.world.week - 2, road };
    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage, road: label, next: 'affection 75 or obedience 80; stay on the ' + label + ' road; 3 more weeks' } });
  }
});
it('completes each five-stage arc without another gate', () => { // V008
  for (const [status, template, stage] of [['servant', 'Retainer', 'Sworn'], ['slave', 'Bound', 'Yours'], ['lifelong', 'Beloved', 'Bound for life']] as const) {
    const bought = status === 'slave' ? boughtSlave() : null, s = bought ? bought.state : fixture(), target = npc(s, bought?.index ?? 0);
    if (status === 'lifelong') { target.household.status = 'lifelong'; target.household.contract = null; } target.arc = { stage: 5, stageWeek: 1, road: 'light' };
    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template, stage, road: 'Light', next: null } });
  }
});
it('uses shipped bond band boundaries and precedence', () => { // V009
  for (const [closeness, rivalry, lovers, band] of [[39, 59, false, 'Acquaintance'], [40, 59, false, 'Friend'], [60, 59, false, 'Close friend'], [39, 60, false, 'Rival'], [40, 60, false, 'Friend and rival'], [80, 100, true, 'Lover']] as const) {
    const s = fixture(2); s.bonds = [{ a: npc(s).character.id, b: npc(s, 1).character.id, closeness, rivalry, lovers, since: 1 }];
    expect(view(imported(s))).toStrictEqual({ ...base(), bonds: [{ name: 'Sela', band, closeness, rivalry }] });
  }
});
it('shows five bonds in other-id order from either endpoint', () => { // V010
  const s = fixture(6), target = npc(s, 2), others = s.npcs.filter(n => n !== target);
  s.bonds = others.map((other, i) => { const pair = [target.character.id, other.character.id].sort(); return { a: pair[0], b: pair[1], closeness: 40 + i, rivalry: i, lovers: false, since: 1 }; }).reverse();
  expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), bonds: [
    { name: 'Rhea', band: 'Friend', closeness: 40, rivalry: 0 }, { name: 'Sela', band: 'Friend', closeness: 41, rivalry: 1 },
    { name: 'Nora', band: 'Friend', closeness: 42, rivalry: 2 }, { name: 'Una', band: 'Friend', closeness: 43, rivalry: 3 }, { name: 'Vera', band: 'Friend', closeness: 44, rivalry: 4 },
  ] });
});
it('returns null for an unknown NPC id', () => { // V011
  expect(view(fixture(), 'missing')).toBe(null);
});
it('hides absent and unrevealed secrets completely', () => { // V012
  const s = fixture(); expect(view(s)).toStrictEqual(base());
  for (const id of secrets) { npc(s).secret = { id, sinceWeek: 1, revealed: false, answer: null }; expect(view(imported(s))).toStrictEqual(base()); }
});
it('exposes all twelve answer effects in data order', () => { // V013
  for (const id of secrets) expect(view(revealed(fixture(), id))).toStrictEqual({ ...base(), secret: secret(id) });
});
it('uses spendable Money at the exact debtor boundary', () => { // V014
  for (const money of [5999, 6000]) {
    const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money;
    const expected = secret('debtor'); if (money === 5999) expected.choices[0] = { ...expected.choices[0], enabled: false, reason: 'Not enough Money' };
    expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
    stock(s).gold = 0; expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
  }
});
it('reserves robbery Money when displaying debtor Accept', () => { // V015
  for (const money of [7999, 8000]) {
    const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money; const week = s.city.world.week;
    s.player.purse.robbery = { id: 'home-robbery-w' + week, week, excessMilli: 2000 };
    const expected = secret('debtor'); if (money === 7999) expected.choices[0] = { ...expected.choices[0], enabled: false, reason: 'Not enough Money' };
    expect(view(imported(s))).toStrictEqual({ ...base(), secret: expected });
  }
});
it('matches phase and target refusal precedence for secret choices', () => { // V016
  const s = revealed(fixture(2)), reported = closed(s).next;
  const reportExpected = secret('spy'); reportExpected.choices = reportExpected.choices.map(c => ({ ...c, enabled: false, reason: 'Read the report, then choose Plan next week.' }));
  expect(view(reported)!.secret).toStrictEqual(reportExpected);
  const target = pending(revealed(fixture(2))); target.player.purse.moneyMilli = 0;
  const targetExpected = secret('spy'); targetExpected.choices = targetExpected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' }));
  expect(view(imported(target))).toStrictEqual({ ...base(), secret: targetExpected });
  const other = pending(revealed(fixture(2)), 1); expect(view(other)).toStrictEqual({ ...base(), secret: secret('spy') });
});
it('does not charge points or reuse the consent lock for secrets', () => { // V017
  const s = revealed(fixture()); s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, npcId: npc(s).character.id, action: 'talk' as const, outcome: 'done' as const })); npc(s).interaction.consentLocked = true;
  const state = imported(s), before = bytes(state); expect(view(state)).toStrictEqual({ ...base(), secret: secret('spy') }); expect(core.actionPointsLeft(state)).toBe(0); expect(bytes(state)).toBe(before);
});
it('replaces all answered cards with one exact sentence', () => { // V018
  const verbs = { accept: 'accepted it', punish: 'punished her', use: 'used it' };
  for (const id of secrets) for (const answer of answers) {
    const s = revealed(fixture(), id); npc(s).secret!.answer = answer;
    expect(view(imported(s))).toStrictEqual({ ...base(), secret: { text: core.NPC_BONDS.secrets.reveal[id], answered: 'Secret: ' + id + ' — you ' + verbs[answer] + '.', choices: [] } });
  }
});
it('reads frozen NPC records without drawing or mutating', () => { // V019
  const s = frozen(fixture(6)), before = JSON.stringify(s); const draw = vi.mocked(core.npcLifeRandom); draw.mockClear();
  const first = view(s), second = view(s); expect(first).toStrictEqual(base()); expect(second).toStrictEqual(first); expect(second).not.toBe(first);
  expect(second!.bonds).not.toBe(first!.bonds); expect(draw.mock.calls).toStrictEqual([]); expect(JSON.stringify(s)).toBe(before);
});
it('shows no lord trait and exact zero road counts', () => { // V020
  expect(lord({ light: 0, dark: 0, trait: null })).toStrictEqual({ name: 'None', tier: null, benefit: null, downside: null, counts: 'Road completions: Light 0 · Dark 0.' });
});
it('describes the Light trait at tiers one and three', () => { // V021
  for (const tier of [1, 3] as const) expect(lord({ light: tier, dark: 0, trait: { road: 'light', tier } })).toStrictEqual({
    name: 'Beloved Lord', tier, benefit: tier === 1 ? 'New NPCs: Trust +5 · Affection +5.' : 'New NPCs: Trust +15 · Affection +15. Neglect rises on even weeks only.',
    downside: tier === 1 ? 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +2.' : 'Discipline and successful Force: other NPCs with Affection ≥ 60 gain Resentment +6.', counts: 'Road completions: Light ' + tier + ' · Dark 0.',
  });
});
it('describes the Dark trait at tiers one and three', () => { // V022
  for (const tier of [1, 3] as const) expect(lord({ light: 0, dark: tier, trait: { road: 'dark', tier } })).toStrictEqual({
    name: 'Feared Master', tier, benefit: tier === 1 ? 'Slaves: Consent +5 · Obedience +1/week.' : 'Slaves: Consent +15 · Obedience +3/week.',
    downside: tier === 1 ? 'Jealousy gain +50%. Praise Respect and Gift Affection −10%.' : 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.', counts: 'Road completions: Light 0 · Dark ' + tier + '.',
  });
});
it('honors the stored trait road and preserves both counters', () => { // V023
  expect(lord({ light: 5, dark: 3, trait: { road: 'dark', tier: 3 } })).toStrictEqual({ name: 'Feared Master', tier: 3, benefit: 'Slaves: Consent +15 · Obedience +3/week.', downside: 'Jealousy gain +150%. Praise Respect and Gift Affection −30%.', counts: 'Road completions: Light 5 · Dark 3.' });
});
it('names arc events from their stage and current status', () => { // V024
  for (const [status, stage, road, line] of [['servant', 3, null, 'Retainer — now Confidant.'], ['lifelong', 3, null, 'Beloved — now Intimate.'], ['slave', 4, 'light', 'Bound — now Devoted.'], ['slave', 4, 'dark', 'Bound — now Broken.']] as const) {
    const bought = status === 'slave' ? boughtSlave() : null, target = bought ? npc(bought.state, bought.index) : context('a', 'Rhea', status);
    const { id, name } = target.character, r = report({ ...blankInteractions(), arcs: [{ npcId: id, stage, road }] });
    expect(groups(r, [target])).toStrictEqual([{ npcId: id, name, lines: [line] }]);
  }
  expect(groups(report({ ...blankInteractions(), arcs: [{ npcId: 'a', stage: 3, road: null }] }), [{ character: { id: 'a', name: 'Rhea' } }])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Bond arc — now stage 3.'] }]);
});
it('writes every bond event for both named endpoints', () => { // V025
  for (const [kind, suffix] of [['friend', 'now Friend.'], ['closeFriend', 'now Close friend.'], ['rival', 'now Rival.'], ['lovers', 'now Lover.'], ['loversEnded', 'no longer Lover.']] as const) {
    expect(groups(report({ ...blankInteractions(), bonds: [{ a: 'a', b: 'b', kind }] }), [context('b', 'Sela'), context('a', 'Rhea')])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Sela — ' + suffix] }, { npcId: 'b', name: 'Sela', lines: ['Rhea — ' + suffix] }]);
  }
});
it('reports all secret reveals without exposing hidden records', () => { // V026
  for (const id of secrets) {
    const names: Context[] = [{ ...context('a', 'Rhea'), secret: { id, sinceWeek: 1, revealed: false, answer: null } }, { ...context('b', 'Sela'), secret: { id: 'spy', sinceWeek: 1, revealed: false, answer: null } }];
    expect(groups(report({ ...blankInteractions(), secrets: ['a'] }), names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [core.NPC_BONDS.secrets.reveal[id]] }]);
  }
  expect(groups(report({ ...blankInteractions(), secrets: ['missing'] }), [])).toStrictEqual([{ npcId: 'missing', name: 'Unknown NPC', lines: ['Secret revealed.'] }]);
});
it('says Wanted you did not ask without inventing a request', () => { // V027
  const r = report({ ...blankInteractions(), unasked: ['a'] }); expect(groups(r, [context('a', 'Rhea')])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Wanted you; did not ask.'] }]); expect(r.interactions!.requests).toStrictEqual([]);
});
it('keeps a changed lord trait global and omits absent events', () => { // V028
  expect(traitLine(report())).toBe(null); expect(traitLine(report({ ...blankInteractions(), trait: null }))).toBe(null);
  for (const [road, tier, line] of [['light', 1, 'Lord trait: Beloved Lord — Tier 1.'], ['dark', 3, 'Lord trait: Feared Master — Tier 3.']] as const) {
    const r = report({ ...blankInteractions(), trait: { road, tier } }); expect(traitLine(r)).toBe(line); expect(groups(r, [])).toStrictEqual([]);
  }
});
it('reports only the closing week intent including intent-only weeks', () => { // V029
  const name: Context = { ...context('a', 'Rhea'), intent: { id: 'rest', week: 3, hobby: null, factors: ['high Stress', 'sad', 'high Arousal'] } };
  expect(groups(report(), [name])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Rested: high Stress, sad, high Arousal.'] }]);
  for (const week of [1, 2, 4]) expect(groups(report(), [{ ...name, intent: { ...name.intent!, week } }])).toStrictEqual([]);
  expect(groups(report(), [{ ...name, intent: null }])).toStrictEqual([]);
});
it('appends new report rows without disturbing old categories', () => { // V030
  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'], unasked: ['c'], bonds: [{ a: 'a', b: 'b', kind: 'friend' }], arcs: [{ npcId: 'a', stage: 3, road: null }], secrets: ['b'], trait: { road: 'light', tier: 1 } });
  const names = frozen([context('c', 'Tamar'), { ...context('b', 'Sela'), secret: { id: 'spy' as const, sinceWeek: 1, revealed: true, answer: null } }, context('a', 'Rhea')]); frozen(r);
  const oldLetters = JSON.stringify(letters.reportLetters(report())), oldStamps = JSON.stringify(letters.reportStamps(report()));
  expect(groups(r, names)).toStrictEqual([
    { npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired', 'Sela — now Friend.', 'Retainer — now Confidant.'] },
    { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Request made', 'Rhea — now Friend.', 'was a spy for a rival house.'] },
    { npcId: 'c', name: 'Tamar', lines: ['Request made', 'Wanted you; did not ask.'] },
  ]); expect(traitLine(r)).toBe('Lord trait: Beloved Lord — Tier 1.'); expect(JSON.stringify(letters.reportLetters(r))).toBe(oldLetters); expect(JSON.stringify(letters.reportStamps(r))).toBe(oldStamps);
});
it('formats every stored report intent without leaking a hidden secret', () => { // V031
  for (const [id, hobby, line] of [['rest', null, 'Rested: high Arousal, fond of you, longs for closeness.'], ['hobby', 'music', 'Pursued a hobby — Music: high Arousal, fond of you, longs for closeness.'], ['hobby', null, 'Pursued a hobby: high Arousal, fond of you, longs for closeness.'], ['seekPlayer', null, 'Wanted you: high Arousal, fond of you, longs for closeness.'], ['socialise', null, 'Socialised: high Arousal, fond of you, longs for closeness.'], ['seekNpcPartner', null, 'Sought her NPC partner: high Arousal, fond of you, longs for closeness.'], ['seekMan', null, 'Sought a man in the city: high Arousal, fond of you, longs for closeness.']] as const) {
    const name: Context = { ...context('a', 'Rhea'), intent: { id, week: 3, hobby, factors: [...reasons] }, secret: { id: 'spy', sinceWeek: 1, revealed: false, answer: null } };
    expect(groups(report(), [name])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [line] }]);
  }
});
it('renders codec-valid imported late-stage and answered states', () => { // V032
  const complete = fixture(); npc(complete).arc = { stage: 5, stageWeek: 1, road: 'light' };
  expect(view(imported(complete))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: 'Sworn', road: 'Light', next: null } });
  const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null };
  expect(view(imported(lifelong))).toStrictEqual({ ...base(), arc: { template: 'Beloved', stage: 'Intimate', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' } });
  const bought = boughtSlave(), answered = bought.state, target = npc(answered, bought.index); target.secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: 'use' };
  expect(view(imported(answered), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, secret: { text: 'fled a debt she cannot pay.', answered: 'Secret: debtor — you used it.', choices: [] } });
  const locked = pending(revealed(fixture())); npc(locked).interaction.consentLocked = true;
  const expected = secret('spy'); expected.choices = expected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' })); expect(view(imported(locked))).toStrictEqual({ ...base(), secret: expected });
});
it('does not offer secret commands in a display-only sheet', () => { // V033
  const source = cardSources['../NpcSecretCard.svelte']; expect(typeof source, 'NpcSecretCard module is required').toBe('string');
  const nativeRequire = createRequire(import.meta.url), render = nativeRequire('svelte/server').render as typeof import('svelte/server').render;
  const js = compile(source, { filename: 'NpcSecretCard.svelte', generate: 'server' }).js;
  const code = transpileModule(js.code, { compilerOptions: { module: ModuleKind.CommonJS, target: ScriptTarget.ES2022 } }).outputText;
  const component = { exports: {} as { default: Component<Record<string, unknown>> } };
  const dependencies: Record<string, unknown> = { '@haven/core': core, './npc-bonds-view.js': modules['../npc-bonds-view.ts'] };
  new Function('require', 'module', 'exports', code)((id: string) => dependencies[id] ?? nativeRequire(id), component, component.exports);
  const projected = secret('spy'), before = JSON.stringify(projected);
  const html = reading(() => render(component.exports.default, { props: { npcId: 'a', name: 'Rhea', secret: projected } })).body;
  const text = (body: string) => body.replace(/<!--.*?-->/gs, '').replace(/<[^>]*>/g, '').trim();
  expect([...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)].map(([, attrs, body]) => ({ name: text(body), ariaDisabled: /aria-disabled="([^"]*)"/.exec(attrs)?.[1] ?? null, nativeDisabled: /(?:^|\s)disabled(?:\s|=|$)/.test(attrs) }))).toStrictEqual(answers.map(answer => ({ name: { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer], ariaDisabled: 'true', nativeDisabled: false })));
  expect([...new Set([...html.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)].map(([, body]) => text(body)).filter(value => value === 'Actions unavailable.'))]).toStrictEqual(['Actions unavailable.']); expect(JSON.stringify(projected)).toBe(before);
});
it('preserves all existing action request and expiry report rows', () => { // V034 control
  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'] });
  expect(groups(frozen(r), frozen([{ character: { id: 'c', name: 'Tamar' } }, { character: { id: 'b', name: 'Sela' } }, { character: { id: 'a', name: 'Rhea' } }]))).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired'] }, { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Request made'] }, { npcId: 'c', name: 'Tamar', lines: ['Request made'] }]);
});
it('round trips every proposed imported fixture before rendering', () => { // V035 control
  for (const id of secrets) {
    for (const answer of [null, ...answers]) { const s = revealed(fixture(), id); npc(s).secret!.answer = answer; expect(bytes(imported(s))).toBe(bytes(s)); }
    const hidden = fixture(); npc(hidden).secret = { id, sinceWeek: 1, revealed: false, answer: null }; imported(hidden);
  }
  const bonds = fixture(6); bonds.bonds = bonds.npcs.slice(1).map((n, i) => ({ a: npc(bonds).character.id, b: n.character.id, closeness: 40 + i, rivalry: 0, lovers: i === 0, since: 1 })); imported(bonds);
  for (const [road, tier] of [['light', 1], ['light', 3], ['dark', 1], ['dark', 3]] as const) { const s = fixture(); s.player.road = { light: road === 'light' ? tier : 0, dark: road === 'dark' ? tier : 0, trait: { road, tier } }; imported(s); }
  for (const money of [7999, 8000]) { const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = money; const week = s.city.world.week; s.player.purse.robbery = { id: 'home-robbery-w' + week, week, excessMilli: 2000 }; imported(s); }
  const locked = pending(revealed(fixture(2))); npc(locked).interaction.consentLocked = true; imported(locked); pending(revealed(fixture(2)), 1);
  const late = fixture(); npc(late).arc = { stage: 5, stageWeek: 1, road: 'light' }; imported(late);
  const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null }; imported(lifelong);
  expect(core.isLiveCharacterLifeSessionState(closed(fixture()).next)).toBe(true);
}, 20_000);
it('proves the exact debtor oracle catches an enabled-choice mutation', () => { // V036
  const s = revealed(fixture(), 'debtor'); s.player.purse.moneyMilli = 5999; const state = imported(s), before = bytes(state);
  const expected = { ...base(), secret: secret('debtor') }; expected.secret.choices[0] = { ...expected.secret.choices[0], enabled: false, reason: 'Not enough Money' };
  const actual = view(state); expect(actual).toStrictEqual(expected);
  const mutant = structuredClone(actual!); mutant.secret!.choices[0].enabled = true;
  let failure: unknown; try { expect(mutant).toStrictEqual(expected); } catch (caught) { failure = caught; }
  expect(failure).toBeDefined(); const diagnostic = failure as { name: string; actual: unknown; expected: unknown };
  expect(diagnostic.name).toBe('AssertionError'); expect(diagnostic.actual).toStrictEqual(mutant); expect(diagnostic.expected).toStrictEqual(expected); expect(bytes(state)).toBe(before);
});
