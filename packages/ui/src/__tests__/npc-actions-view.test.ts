import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../../../simulation/src/character-life-command.js';
import * as commandRules from '../../../simulation/src/npc-interaction-command.js';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { buildNpcSheetView } from '../npc-sheet-view.js';
import * as letters from '../report-letters.js';

type S = core.CharacterLifeSessionState;
type N = core.WorldNpc;
type Button = { action: core.InteractionAction; enabled: boolean; reason: string | null; band?: string; factors?: string[] };
type View = { left: number; budget: number; buttons: Button[]; refusal: { canForce: boolean; forceBand: string } | null };
type Choice = { enabled: boolean; reason: string | null };
type Requests = { parts: { id: core.SexPart; label: string }[]; accept: Choice; decline: Choice };
type Group = { npcId: string; name: string; lines: string[] };
const actionModules = import.meta.glob<{ npcActionsView(s: S, id: string): View }>('../npc-actions-view.ts', { eager: true });
const requestModules = import.meta.glob<{ requestActionsView(s: S, id: string): Requests }>('../npc-request-view.ts', { eager: true });
const parts = [{ id: 'hand', label: 'Hand' }, { id: 'mouth', label: 'Mouth' }, { id: 'breast', label: 'Breast' }, { id: 'vagina', label: 'Vagina' }, { id: 'ass', label: 'Ass' }] as const;
const npc = (s: S, i = 0) => s.npcs[i];
function bytes(s: S) { const r = serializeCharacterLifeSave(s); expect(r.success, 'Fixture exports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); return r.text; }
function imported(s: S): S { const r = deserializeCharacterLifeSave(bytes(s)); expect(r.success, 'Fixture imports through real codec').toBe(true); if (!r.success) throw Error(r.error.message); expect(r.state).toStrictEqual(s); return r.state; }
function call(s: S, type: string, fields: Record<string, unknown> = {}) { return executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); }
function ok(s: S, type: string, fields: Record<string, unknown> = {}) { const r = call(s, type, fields); expect(r.success, `${type} setup succeeds${r.success ? '' : ': ' + r.error.code}`).toBe(true); if (!r.success) throw Error(r.error.message); return r; }
function normalize(n: N, name: string) {
  n.character.name = name; Object.assign(n.household, { home: 'estate-2', room: null, role: null, training: null, obedience: 40, notice: null });
  n.household.contract = n.household.status === 'servant' ? { weeksLeft: 100, wageMilli: 1000, unpaidWeeks: 0, stressHits: 0 } : null;
  n.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
  for (const k of core.REQUIRED_RELATIONSHIP) n.character.relationshipToPlayer[k] = 0;
  Object.assign(n.character.relationshipToPlayer, { affection: 60, attraction: 20, trust: 40 });
  Object.assign(n.character.emotions, { shame: 0, jealousy: 0 });
  Object.assign(n.life, { mind: 50, stress: 20, working: true, lust: 20, arousal: 0 });
  n.life.history = { counters: {}, recent: [] }; n.interaction = core.createNpcInteraction(); (n.postTileId = null, Reflect.set(n, 'postLead', n.postTileId !== null), n.postTileId);
}
function fixture(count = 1): S {
  let s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
  s.city.society!.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
  s.player.actions = { week: s.city.world.week, entries: [], pending: null };
  s.npcs.forEach((n, i) => normalize(n, i === 0 ? 'Rhea' : 'Sela'));
  s = ok(s, 'BUILD', { tileId: 'service-1', typeId: 'tavern' }).next;
  s = ok(s, 'SET_WORKERS', { tileId: 'service-1', workers: core.buildingWorkerCap('tavern', 1) }).next;
  (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); s.city.society!.items.storage = [{ item: { id: 1, defId: 'common-ring' }, expiresWeek: s.city.world.week + 2 }];
  s.city.society!.items.nextItemId = 2; return imported(s);
}
function slave(s = fixture()): S { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; normalize(npc(s), 'Rhea'); (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); return imported(s); }
function zero(): S { const s = slave(); for (const k of core.REQUIRED_RELATIONSHIP) npc(s).character.relationshipToPlayer[k] = 0; npc(s).household.obedience = 0; npc(s).life.stress = 0; npc(s).life.lust = 0; return imported(s); }
function pending(s = fixture(), action: 'date' | 'intimacy' = 'date', part: core.SexPart | null = null): S {
  s.player.actions.entries = [{ seq: 0, action, npcId: npc(s).character.id, outcome: 'refused' }];
  s.player.actions.pending = { seq: 0, npcId: npc(s).character.id, action, part }; return imported(s);
}
function full(s: S) { s.player.actions.entries = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: npc(s).character.id, outcome: 'done' as const })); return imported(s); }
function project(s: S, id = npc(s).character.id): View { const m = actionModules['../npc-actions-view.ts']; expect(m, 'NPC actions view is required').toBeDefined(); return m.npcActionsView(s, id); }
function request(s: S, id = npc(s).character.id): Requests { const m = requestModules['../npc-request-view.ts']; expect(m, 'NPC request view is required').toBeDefined(); return m.requestActionsView(s, id); }
function button(v: View, action: core.InteractionAction) { const b = v.buttons.find(x => x.action === action); expect(b).toBeDefined(); return b!; }
function expected(s: S): View { return { left: core.actionPointsLeft(s), budget: 5, buttons: core.INTERACTION_ACTIONS.map(action => ({ action, enabled: true, reason: null, ...((action === 'date' || action === 'intimacy') ? { band: core.consentChance(s, npc(s), action).band, factors: core.consentChance(s, npc(s), action).factors } : {}) })), refusal: null }; }
function denied(s: S, action: core.InteractionAction, reason: string): Button { return { ...button(expected(s), action), enabled: false, reason }; }
function groups(r: Readonly<core.TileTrialReport>, names: readonly { character: { id: string; name: string } }[]): Group[] { const fn: unknown = Reflect.get(letters, 'interactionReportGroups'); expect(typeof fn, 'interactionReportGroups export is required').toBe('function'); return (fn as (r: Readonly<core.TileTrialReport>, n: typeof names) => Group[])(r, names); }
function report(interactions?: core.InteractionReport): core.TileTrialReport { return { week: 1, before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 }, after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 }, taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0, upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0, foodDemandMilli: 1000, foodConsumedMilli: 1000, happinessBefore: 50, happinessAfter: 50, goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 }, items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 }, activities: [], ...(interactions ? { interactions } : {}) }; }

it('projects all seven actions in the approved order without changing the session', () => { // A001
  const s = fixture(), before = bytes(s); const v = project(s);
  expect(v).toStrictEqual({ left: 5, budget: 5, buttons: [
    { action: 'talk', enabled: true, reason: null }, { action: 'gift', enabled: true, reason: null },
    { action: 'date', enabled: true, reason: null, band: 'Likely', factors: ['affection', 'attraction', 'Lust'] },
    { action: 'intimacy', enabled: true, reason: null, band: 'Likely', factors: ['affection', 'Intimacy', 'attraction'] },
    { action: 'praise', enabled: true, reason: null }, { action: 'discipline', enabled: true, reason: null }, { action: 'orderRest', enabled: true, reason: null },
  ], refusal: null }); expect(project(s)).toStrictEqual(v); expect(bytes(s)).toBe(before);
});
it('reads the five point budget and counts training as one action', () => { // A002
  const s = fixture(); s.player.actions.entries = [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }, { seq: 1, action: 'talk', npcId: npc(s).character.id, outcome: 'done' }];
  const loaded = imported(s), before = bytes(loaded); expect(project(loaded)).toStrictEqual({ ...expected(loaded), left: 3, budget: 5 }); expect(bytes(loaded)).toBe(before);
});
it('disables every action when no points remain', () => { // A003
  const s = full(fixture()); expect(project(s)).toStrictEqual({ ...expected(s), left: 0, buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'No action points remain this week.')) });
});
it('uses the report phase reason before pending and point checks', () => { // A004
  const s = ok(fixture(), 'END_WEEK', { expectedWeek: 2 }).next; expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); const before = JSON.stringify(s);
  expect(project(s)).toStrictEqual({ ...expected(s), buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'Read the report, then choose Plan next week.')) }); expect(JSON.stringify(s)).toBe(before);
});
it('disables every new action while any refusal is pending', () => { // A005
  const s = pending(fixture(2)); expect(project(s, npc(s, 1).character.id)).toStrictEqual({ ...expected(s), left: 4, buttons: core.INTERACTION_ACTIONS.map(a => denied(s, a, 'Answer the pending refusal first.')), refusal: { canForce: true, forceBand: 'Uncertain' } });
});
it('locks Date and Intimacy before checking the remaining budget', () => { // A006
  const s = fixture(); npc(s).interaction.consentLocked = true;
  for (const state of [imported(s), full(structuredClone(s))]) { const v = project(state); for (const a of core.INTERACTION_ACTIONS) expect(button(v, a)).toStrictEqual(a === 'date' || a === 'intimacy' ? denied(state, a, 'She refuses you until the week ends') : core.actionPointsLeft(state) === 0 ? denied(state, a, 'No action points remain this week.') : button(expected(state), a)); }
});
it('reads the real Tavern guard for Date', () => { // A007
  for (const setting of ['missing', 'disabled', 'understaffed', 'ready'] as const) {
    const s = fixture(), tile = s.city.tiles.find(t => t.id === 'service-1')!;
    if (setting === 'missing') tile.building = null; else if (setting === 'disabled') Object.assign(tile.building!, { enabled: false, workers: 0 }); else if (setting === 'understaffed') tile.building!.workers = 1;
    const state = imported(s), before = bytes(state); expect(button(project(state), 'date')).toStrictEqual(setting === 'ready' ? button(expected(state), 'date') : denied(state, 'date', 'An operating Tavern is required for a Date.')); expect(bytes(state)).toBe(before);
  }
});
it('reads actual storage identity for Gift', () => { // A008
  const s = fixture(); s.city.society!.items.inventory = [s.city.society!.items.storage[0].item]; s.city.society!.items.storage = [];
  expect(button(project(imported(s)), 'gift')).toStrictEqual(button(expected(fixture()), 'gift')); s.city.society!.items.inventory = [];
  const state = imported(s), before = bytes(state); expect(button(project(state), 'gift')).toStrictEqual(denied(state, 'gift', 'Select an item in storage.')); expect(bytes(state)).toBe(before);
  const ready = fixture(); expect(project(ready)).toStrictEqual(expected(ready));
});
it('checks already resting before the city post', () => { // A009
  const s = fixture(); (npc(s).postTileId = null, Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); npc(s).interaction.orderedRest = true;
  expect(button(project(imported(s)), 'orderRest')).toStrictEqual(denied(s, 'orderRest', 'This NPC is already resting this week.'));
  npc(s).interaction.orderedRest = false; expect(button(project(imported(s)), 'orderRest')).toStrictEqual(denied(s, 'orderRest', 'This NPC has no city post.'));
  (npc(s).postTileId = 'field-1', Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); expect(project(imported(s))).toStrictEqual(expected(s));
});
it('returns the core consent bands at all four edges', () => { // A010
  for (const [value, band] of [[39, 'Unlikely'], [40, 'Uncertain'], [69, 'Uncertain'], [70, 'Likely']] as const) {
    const s = zero(); npc(s).character.relationshipToPlayer.affection = value; const state = imported(s);
    expect(button(project(state), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band, factors: ['affection'] }); expect(Object.hasOwn(button(project(state), 'date'), 'percent')).toBe(false);
  }
});
it('returns three largest core factors in stable order', () => { // A011
  const s = zero(); Object.assign(npc(s).character.relationshipToPlayer, { affection: 40, attraction: 40, resentment: 20 }); npc(s).life.stress = 40; npc(s).character.emotions.jealousy = 40;
  expect(button(project(imported(s)), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band: 'Unlikely', factors: ['affection', 'attraction', 'Stress'] });
  expect(button(project(zero()), 'date')).toStrictEqual({ action: 'date', enabled: true, reason: null, band: 'Unlikely', factors: [] });
});
it('computes the Intimacy view through the same core helper', () => { // A012
  for (const trait of ['privacy', 'novelty']) {
    const s = fixture(); npc(s).household.will.preference = { id: trait, strength: 100 }; npc(s).interaction.lastActionWeek.intimacy = s.player.actions.week - 1;
    if (trait === 'privacy') { Object.assign(npc(s).household, { home: 'estate-1', room: 'room-3' }); (npc(s).postTileId = null, Reflect.set(npc(s), 'postLead', npc(s).postTileId !== null), npc(s).postTileId); }
    const state = imported(s), chance = core.consentChance(state, npc(state), 'intimacy'), before = bytes(state);
    expect(button(project(state), 'intimacy')).toStrictEqual({ action: 'intimacy', enabled: true, reason: null, band: chance.band, factors: chance.factors }); expect(bytes(state)).toBe(before);
  }
});
it('shows the pending target force band for Slave and Servant only', () => { // A013
  for (const status of ['slave', 'servant', 'lifelong'] as const) {
    let s = fixture(2); if (status === 'slave') s = slave(s); else if (status === 'lifelong') { npc(s).household.status = status; npc(s).household.contract = null; }
    s = pending(s); npc(s, 1).household.obedience = 0;
    expect(project(imported(s), npc(s, 1).character.id).refusal).toStrictEqual({ canForce: status !== 'lifelong', forceBand: 'Uncertain' });
  }
});
it('keeps Accept reachable for locked and orphan pending targets', () => { // A014
  const s = pending(); npc(s).interaction.consentLocked = true; const locked = imported(s);
  expect(project(locked).refusal).toStrictEqual({ canForce: false, forceBand: 'Uncertain' });
  const guard: unknown = Reflect.get(commandRules, 'refusalAnswerAvailability'); expect(typeof guard).toBe('function');
  expect((guard as (s: S, c: string) => unknown)(locked, 'force')).toStrictEqual({ code: 'NPC_LOCKED', message: 'She refuses you until the week ends' });
  const orphan = pending(); orphan.player.actions.pending!.npcId = 'missing'; orphan.player.actions.entries[0].npcId = 'missing';
  const state = imported(orphan); expect(project(state).refusal).toStrictEqual({ canForce: false, forceBand: 'Unavailable' });
  for (const input of [locked, state]) { const next = ok(input, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(next.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(next)).toBe(4); expect(next.player.actions.pending).toBe(null); }
});
it('does not invent a refusal card after the answer', () => { // A015
  expect(project(fixture()).refusal).toBe(null);
  for (const choice of ['accept', 'force']) { const s = pending(), next = ok(s, 'ANSWER_REFUSAL', { choice }).next; expect(project(next).refusal).toBe(null); expect(next.player.actions.entries.length).toBe(1); expect(core.actionPointsLeft(next)).toBe(4); }
});
it('keeps imported values and random streams untouched', () => { // A016
  const s = fixture(); npc(s).character.relationshipToPlayer.affection = 61; const state = imported(s), before = bytes(state);
  const snapshot = () => ({ npc: core.generateNpc(42, 1, 'guild', 0), roll: core.actionRoll(42, state.player.actions.week, 0, 'consent') }); const random = snapshot();
  const v = project(state); expect(v).toStrictEqual(expected(state)); expect(project(state)).toStrictEqual(v); expect(bytes(state)).toBe(before); expect(snapshot()).toStrictEqual(random);
});
it('projects the five request parts in the approved order', () => { // A017
  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state);
  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: true, reason: null }, decline: { enabled: true, reason: null } }); expect(bytes(state)).toBe(before);
});
it('disables request Accept at zero points but keeps Refuse free', () => { // A018
  const s = full(fixture()); npc(s).household.notice = 'request';
  expect(request(imported(s))).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'No action points remain this week.' }, decline: { enabled: true, reason: null } });
});
it('respects target and cross NPC pending request guards', () => { // A019
  const s = pending(fixture(2)); npc(s).household.notice = 'request'; npc(s, 1).household.notice = 'request'; const state = imported(s), reason = 'Answer the pending refusal first.';
  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason }, decline: { enabled: false, reason } });
  expect(request(state, npc(s, 1).character.id)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason }, decline: { enabled: true, reason: null } });
});
it('locks request Accept without blocking Refuse', () => { // A020
  const s = fixture(); npc(s).household.notice = 'request'; npc(s).interaction.consentLocked = true;
  expect(request(imported(s))).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'She refuses you until the week ends' }, decline: { enabled: true, reason: null } });
});
it('projects request report phase availability without changing the report', () => { // A021
  const s = fixture(); npc(s).life.arousal = 90; const r = ok(imported(s), 'END_WEEK', { expectedWeek: s.city.world.week }), state = r.next;
  expect(core.isLiveCharacterLifeSessionState(state)).toBe(true); expect(npc(state).household.notice).toBe('request'); const before = JSON.stringify(r);
  expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'Read the report, then choose Plan next week.' }, decline: { enabled: false, reason: 'Read the report, then choose Plan next week.' } }); expect(JSON.stringify(r)).toBe(before);
});
it('does not invent a request when the notice has gone', () => { // A022
  const s = fixture(), before = bytes(s); expect(request(s)).toStrictEqual({ parts: [...parts], accept: { enabled: false, reason: 'That NPC has no pending notice.' }, decline: { enabled: false, reason: 'That NPC has no pending notice.' } }); expect(bytes(s)).toBe(before);
});
it('shares request availability with the real answer dispatcher', () => { // A023
  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state); expect(request(state)).toStrictEqual({ parts: [...parts], accept: { enabled: true, reason: null }, decline: { enabled: true, reason: null } });
  for (const { id: part } of parts) expect(call(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'accept', part }).success).toBe(true);
  expect(call(state, 'ANSWER_NOTICE', { npcId: npc(state).character.id, choice: 'decline' }).success).toBe(true);
  const blocked = full(structuredClone(state)), encoded = bytes(blocked); expect(request(blocked).accept).toStrictEqual({ enabled: false, reason: 'No action points remain this week.' });
  expect(call(blocked, 'ANSWER_NOTICE', { npcId: npc(blocked).character.id, choice: 'accept', part: 'hand' })).toStrictEqual({ success: false, error: { code: 'NO_ACTION_POINTS', message: 'No action points remain this week.' } }); expect(bytes(blocked)).toBe(encoded); expect(bytes(state)).toBe(before);
});
it('projects every jealousy band boundary from the approved data', () => { // A024
  for (const [value, band] of [[0, 'Low'], [39, 'Low'], [40, 'Moderate'], [69, 'Moderate'], [70, 'High'], [100, 'High']] as const) { const s = fixture(); npc(s).character.emotions.jealousy = value; const state = imported(s), before = bytes(state); expect(Reflect.get(buildNpcSheetView(npc(state)), 'jealousy')).toStrictEqual({ value, band }); expect(bytes(state)).toBe(before); }
});
it('projects exact weeks without attention including zero', () => { // A025
  for (const value of [0, 3, 100]) { const s = fixture(); npc(s).interaction.weeksNeglected = value; const state = imported(s), before = bytes(state); expect(Reflect.get(buildNpcSheetView(npc(state)), 'weeksNeglected')).toBe(value); expect(bytes(state)).toBe(before); }
});
it('preserves the existing profile while adding attention fields', () => { // A026
  const s = fixture(), baseline = structuredClone(buildNpcSheetView(npc(s))); npc(s).character.emotions.jealousy = 45; npc(s).interaction.weeksNeglected = 3;
  const v = buildNpcSheetView(npc(imported(s))); expect(Reflect.get(v, 'jealousy')).toStrictEqual({ value: 45, band: 'Moderate' }); expect(Reflect.get(v, 'weeksNeglected')).toBe(3);
  const old = (value: object) => Object.fromEntries(Object.entries(value).filter(([key]) => !['jealousy', 'weeksNeglected'].includes(key))); expect(old(v)).toStrictEqual(old(baseline));
});
it('groups actions requests and expiries by NPC id with opening names', () => { // A027
  const input = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'b', action: 'intimacy', outcome: 'forced' }], requests: ['c', 'b'], expired: ['a'] });
  const names = [{ character: { id: 'b', name: 'Sela' } }, { character: { id: 'a', name: 'Rhea' } }, { character: { id: 'c', name: 'Tamar' } }], before = JSON.stringify({ input, names });
  Object.freeze(input.interactions!.actions); Object.freeze(input.interactions!.requests); Object.freeze(input.interactions!.expired); Object.freeze(input.interactions); Object.freeze(input); names.forEach(n => { Object.freeze(n.character); Object.freeze(n); }); Object.freeze(names);
  expect(groups(input, names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Date · Refusal accepted', 'Request expired'] }, { npcId: 'b', name: 'Sela', lines: ['Talk · Done', 'Intimacy · Forced', 'Request made'] }, { npcId: 'c', name: 'Tamar', lines: ['Request made'] }]); expect(JSON.stringify({ input, names })).toBe(before);
});
it('renders every saved action outcome as exact short copy', () => { // A028
  const names = [{ character: { id: 'a', name: 'Rhea' } }];
  for (const [action, label] of [['talk', 'Talk'], ['gift', 'Gift'], ['date', 'Date'], ['intimacy', 'Intimacy'], ['praise', 'Praise'], ['discipline', 'Discipline'], ['orderRest', 'Order rest'], ['request', 'Request']] as const) {
    const input = report({ actions: [{ npcId: 'a', action, outcome: 'done' }, { npcId: 'a', action, outcome: 'done' }], requests: [], expired: [] }); expect(groups(input, names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [label + ' · Done', label + ' · Done'] }]);
  }
  for (const action of ['date', 'intimacy'] as const) for (const [outcome, label] of [['done', 'Done'], ['refused', 'Refused'], ['refusalAccepted', 'Refusal accepted'], ['forced', 'Forced'], ['forceFailed', 'Force failed']] as const) expect(groups(report({ actions: [{ npcId: 'a', action, outcome }], requests: [], expired: [] }), names)).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [(action === 'date' ? 'Date' : 'Intimacy') + ' · ' + label] }]);
  expect(groups(report({ actions: [{ npcId: 'a', action: 'training', outcome: 'done' }], requests: [], expired: [] }), names)).toStrictEqual([]);
});
it('omits empty interaction groups and keeps unknown NPC ids', () => { // A029
  expect(groups(report(), [])).toStrictEqual([]); expect(groups(report({ actions: [], requests: [], expired: [] }), [])).toStrictEqual([]);
  const r = report({ actions: [], requests: ['missing'], expired: [] }), before = JSON.stringify(r); Object.freeze(r);
  expect(groups(r, [])).toStrictEqual([{ npcId: 'missing', name: 'Unknown NPC', lines: ['Request made'] }]); expect(JSON.stringify(r)).toBe(before); expect(letters.reportLetters(r)).toStrictEqual(letters.reportLetters(report()));
});
it('projects the same pending card after a real save reload', () => { // A030
  const s = pending(), loaded = imported(s); expect(project(loaded)).toStrictEqual(project(s)); expect(project(loaded).refusal).toStrictEqual({ canForce: true, forceBand: 'Uncertain' }); expect(project(loaded).left).toBe(4);
  for (const choice of ['accept', 'force']) { const a = ok(s, 'ANSWER_REFUSAL', { choice }).next, b = ok(loaded, 'ANSWER_REFUSAL', { choice }).next; expect(bytes(b)).toBe(bytes(a)); expect(b.player.actions.entries.length).toBe(1); }
});
it('control approved UI payloads preserve C2 command behavior', () => { // A031
  for (const action of core.INTERACTION_ACTIONS) {
    const s = fixture(), before = bytes(s), fields = { npcId: npc(s).character.id, action, ...(action === 'gift' ? { itemId: 1 } : {}), ...(action === 'intimacy' ? { part: 'hand' } : {}) };
    const r = ok(s, 'NPC_ACTION', fields), outcome = action === 'date' || action === 'intimacy' ? core.actionRoll(42, s.player.actions.week, 0, 'consent') < core.consentChance(s, npc(s), action).percent ? 'done' : 'refused' : 'done';
    expect(r.next.player.actions.entries).toStrictEqual([{ seq: 0, action, npcId: npc(s).character.id, outcome }]); expect(r.next.city.revision).toBe(s.city.revision + 1); expect(core.actionPointsLeft(r.next)).toBe(4); expect(bytes(s)).toBe(before);
  }
  const s = fixture(); npc(s).household.notice = 'request'; const state = imported(s), before = bytes(state), decline = ok(state, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'decline' }).next;
  expect(npc(decline).household.notice).toBe(null); expect(npc(decline).character.relationshipToPlayer.affection).toBe(57); expect(decline.player.actions.entries).toStrictEqual([]); expect(core.actionPointsLeft(decline)).toBe(5);
  for (const { id: part } of parts) { const next = ok(state, 'ANSWER_NOTICE', { npcId: npc(s).character.id, choice: 'accept', part }).next; expect(next.player.actions.entries).toStrictEqual([{ seq: 0, action: 'request', npcId: npc(s).character.id, outcome: 'done' }]); expect(npc(next).household.notice).toBe(null); expect(npc(next).character.needs.intimacy).toBe(100); expect(core.actionPointsLeft(next)).toBe(4); }
  expect(bytes(state)).toBe(before); const p = pending(), accepted = ok(p, 'ANSWER_REFUSAL', { choice: 'accept' }).next; expect(npc(accepted).character.relationshipToPlayer.trust).toBe(42); expect(accepted.player.actions.pending).toBe(null); expect(accepted.player.actions.entries).toStrictEqual([{ seq: 0, action: 'date', npcId: npc(p).character.id, outcome: 'refusalAccepted' }]); expect(core.actionPointsLeft(accepted)).toBe(4);
  const life = pending(); npc(life).household.status = 'lifelong'; npc(life).household.contract = null; const loaded = imported(life), encoded = bytes(loaded); expect(call(loaded, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual({ success: false, error: { code: 'CANNOT_FORCE', message: 'Only a Slave or Servant can be forced.' } }); expect(bytes(loaded)).toBe(encoded);
  const gift = fixture(), giftBytes = bytes(gift); expect(call(gift, 'NPC_ACTION', { npcId: npc(gift).character.id, action: 'gift', itemId: 999 })).toStrictEqual({ success: false, error: { code: 'NO_ITEM', message: 'Select an item in storage.' } }); expect(bytes(gift)).toBe(giftBytes);
});
it('control interaction notes do not change the six letter contracts', () => { // A032
  const plain = report(), input = report({ actions: [{ npcId: 'a', action: 'talk', outcome: 'done' }], requests: ['a'], expired: [] }), before = JSON.stringify(input);
  expect(letters.reportLetters(input)).toStrictEqual(letters.reportLetters(plain)); expect(letters.reportStamps(input)).toStrictEqual(letters.reportStamps(plain)); expect(letters.householdReportRows(input)).toStrictEqual(letters.householdReportRows(plain)); expect(letters.npcLifeReportRows(input, [])).toStrictEqual(letters.npcLifeReportRows(plain, [])); expect(JSON.stringify(input)).toBe(before);
});
