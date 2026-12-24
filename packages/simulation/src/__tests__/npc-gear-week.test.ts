import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { runBodyStep } from '../npc-body-week.js';
import { populate, stock, town } from './acquisition-fixture.js';

const mocks = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number), boredom: false }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); mocks.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
vi.mock('../../../core/src/condition/catalog.js', async load => {
  const real = await load<Pick<typeof import('@haven/core'), 'NPC_CONDITION'>>(), { boredom } = real.NPC_CONDITION;
  return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...boredom, get enabled() { return mocks.boredom || boredom.enabled; } } } };
});
type S = core.CharacterLifeSessionState;
const casual = ['common-top-npc', 'common-bottom-npc', 'common-shoes-npc'];
function fixture(ids: readonly string[] = [], life: Partial<core.NpcLife> = {}, count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2'));
  Object.assign(stock(s), { gold: 1_000_000_000, food: 1_000_000_000, wheat: 1_000_000_000, wood: 1_000_000_000, iron: 1_000_000_000 });
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); s.player.purse.moneyMilli = 0;
  for (const n of s.npcs) {
    n.body = {}; n.ntr = core.emptyNtr(); n.interaction = core.createNpcInteraction(); n.postTileId = null; n.household.notice = null; n.household.obedience = 50;
    if (n.household.contract) n.household.contract.weeksLeft = 1000;
    Object.assign(n.character.relationshipToPlayer, { affection: 39, attraction: 39, trust: 80, resentment: 0 });
    Object.assign(n.life, { stress: 20, mind: 50, working: true, arousal: 0, lust: 30, lustBase: 30, ...life });
    n.condition = core.freshCondition(n.life.lust); n.character.needs.intimacy = 100; n.character.needs.recognition = 100;
    n.life.history = { counters: {}, recent: [] }; n.life.hobbies = ['reading', 'cooking'];
  }
  if (ids.length) wearing(s, ids);
  expect(core.isLiveCharacterLifeSessionState(s), 'valid adult Planning fixture').toBe(true); return s;
}
const items = (s: S) => s.city.society!.items, her = (s: S) => s.npcs[0], idOf = (s: S) => her(s).character.id;
const worn = (s: S) => Object.values(items(s).equipped[idOf(s)] ?? {}).map(item => item.defId);
function wearing(s: S, ids: readonly string[]): void {
  items(s).equipped[idOf(s)] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items(s).nextItemId++, defId }]));
}
function ok(s: S, type: string, fields: Record<string, unknown> = {}) {
  const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields });
  if (!r.success) throw Error(type + ': ' + r.error.code + ' ' + r.error.message); return r;
}
const refused = (s: S, type: string, fields: Record<string, unknown>) => { const r = executeCharacterLifeCommand(s, { type, expectedRevision: s.city.revision, ...fields }); return r.success ? null : r.error; };
const end = (s: S) => ok(s, 'END_WEEK', { expectedWeek: s.city.world.week });
const week = (s: S) => ok(end(s).next, 'NEXT_WEEK').next;
const lines = (r: ReturnType<typeof end>) => (r.report!.interactions?.body ?? []).filter(row => ['takeOff', 'bored', 'pheromone'].includes(row.line));
// Fixed draws for the salts that start like one of these; every other stream stays real. 'never' is a draw that refuses.
function rolls(fixed: Record<string, readonly number[]>): string[] {
  const seen: string[] = [];
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => {
    const key = Object.keys(fixed).find(start => salt.startsWith(start + ':')), real = mocks.random!(seed, salt); let index = 0;
    if (/^(takeoff|bored|pheromone):/.test(salt)) seen.push(salt);
    return key ? () => fixed[key][index++] ?? 0 : real;
  });
  return seen;
}
const never = { takeoff: [0.999999], bored: [0.999999], pheromone: [0.999999] };
beforeEach(() => { mocks.boredom = false; vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(mocks.random!); });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(mocks.random!); });

it('C2_W01 End Week adds what she wears: a Dark and a Light NPC against the same week without it', () => {
  rolls(never);
  const change = (ids: readonly string[], mind: number) => { const bare = her(end(fixture([], { mind })).next), dressed = her(end(fixture(ids, { mind })).next);
    return [dressed.life.arousal - bare.life.arousal, dressed.life.stress - bare.life.stress, dressed.household.obedience - bare.household.obedience]; };
  expect(change(['buttplug', 'dildo', 'mouth-gag'], 70)).toStrictEqual([7, 0, 1]); expect(change(['buttplug', 'dildo', 'mouth-gag', 'lace-bra'], 20)).toStrictEqual([4, 7, 1]);
});
it('C2_W02 the gain comes after the horny rule of that week', () => {
  const s = fixture(['gem-buttplug'], { mind: 70, arousal: 75 }); her(s).character.relationshipToPlayer.affection = 90;
  const first = end(s).next; expect(her(first).life.arousal).toBe(82); expect(her(first).life.history.counters['self-relief']).toBeUndefined();
  const second = end(ok(first, 'NEXT_WEEK').next).next; expect(her(second).life.history.counters['self-relief']).toBe(1); expect(her(second).life.arousal).toBe(46);
});
it('C2_W03 a Date counts the beauty of the outfit and of the underwear together', () => {
  const affection = (ids: readonly string[]) => { const s = fixture(ids); Object.assign(her(s).character.relationshipToPlayer, { affection: 60, attraction: 100 }); s.city.tiles.find(t => t.id === 'slum-1')!.building = { typeId: 'brothel', level: 1, workers: 0, enabled: true };
    rolls({ act: [0] }); const r = ok(s, 'NPC_ACTION', { npcId: idOf(s), action: 'date', venue: 'brothel' }).next; expect(r.player.actions.entries[0].outcome).toBe('done'); return her(r).character.relationshipToPlayer.affection; };
  const bare = affection([]), outfit = ['rare-top', 'rare-bottom', 'rare-shoes']; expect([affection(outfit) - bare, affection([...outfit, 'silk-bra', 'silk-panties']) - bare]).toStrictEqual([1, 3]);
});
it('C2_W04 with the gag on, Talk and Intimacy with the mouth are refused and nothing changes', () => {
  const gagged = { code: 'GAGGED', message: 'She cannot answer with the gag on.' }, s = fixture(['mouth-gag']), npcId = idOf(s), before = JSON.stringify(s);
  expect(refused(s, 'NPC_ACTION', { npcId, action: 'talk' })).toStrictEqual(gagged); expect(refused(s, 'NPC_ACTION', { npcId, action: 'intimacy', part: 'mouth' })).toStrictEqual(gagged); expect(JSON.stringify(s)).toBe(before);
  for (const part of ['hand', 'breast', 'vagina', 'ass']) expect(refused(s, 'NPC_ACTION', { npcId, action: 'intimacy', part }), part).toBeNull();
  expect(refused(s, 'NPC_ACTION', { npcId, action: 'praise' })).toBeNull();
  const other = fixture(['buttplug', 'dildo', 'nipple-ring']); expect(refused(other, 'NPC_ACTION', { npcId, action: 'intimacy', part: 'vagina' })).toBeNull(); expect(refused(other, 'NPC_ACTION', { npcId, action: 'talk' })).toBeNull();
  // Put on while a refusal is open: it cannot be forced, but it can be accepted.
  s.player.actions.entries = [{ seq: 0, action: 'intimacy', npcId, outcome: 'refused' }]; s.player.actions.pending = { seq: 0, action: 'intimacy', npcId, part: 'mouth' };
  expect(core.canForce(her(s))).toBe(true);
  expect(refused(s, 'ANSWER_REFUSAL', { choice: 'force' })).toStrictEqual(gagged); expect(refused(s, 'ANSWER_REFUSAL', { choice: 'accept' })).toBeNull();
});
it('C2_W16 her own request with the mouth is refused under a gag, and every other answer stays open', () => {
  const s = fixture(['mouth-gag']), npcId = idOf(s), answer = (choice: string, part?: string) => refused(s, 'ANSWER_NOTICE', { npcId, choice, ...(part && { part }) }); her(s).household.notice = 'request';
  expect(answer('accept', 'mouth')).toStrictEqual({ code: 'GAGGED', message: 'She cannot answer with the gag on.' }); expect([answer('accept', 'hand'), answer('decline')]).toStrictEqual([null, null]);
  items(s).equipped = {}; expect(answer('accept', 'mouth')).toBeNull();
});
it('C2_W05 a Light NPC takes off exactly one piece, drawn at random, and it lies in the inventory with its id', () => {
  const pieces = ['buttplug', 'lace-bra', 'nipple-ring', 'used-condom'], chance = 0.25;
  for (const [index, defId] of pieces.entries()) {
    const s = fixture([...pieces, 'common-set-npc'], { mind: 39 }), item = Object.values(items(s).equipped[idOf(s)])[index]; rolls({ takeoff: [chance - 0.001, (index + 0.5) / pieces.length] });
    const r = end(s); expect(items(r.next).inventory).toStrictEqual([item]); expect(worn(r.next)).toStrictEqual([...pieces.filter(id => id !== defId), 'common-set-npc']);
    expect(lines(r)).toStrictEqual([{ npcId: idOf(s), line: 'takeOff', text: `${her(s).character.name} took off her ${core.ITEM_CATALOG[defId].name}: she hated it.` }]);
  }
  const kept = fixture(pieces, { mind: 39 }); rolls({ takeoff: [chance] }); expect(worn(end(kept).next)).toStrictEqual(pieces);
  for (const mind of [40, 80]) { const seen = rolls({ takeoff: [0] }); expect(worn(end(fixture(pieces, { mind })).next)).toStrictEqual(pieces); expect(seen).toStrictEqual([]); }
  const seen = rolls({ takeoff: [0] }); expect(worn(end(fixture(['common-set-npc'], { mind: 10 })).next)).toStrictEqual(['common-set-npc']); expect(seen).toStrictEqual([]);
});
it('C2_W06 at 25 % she takes a piece off in 22 to 28 % of 2,000 seeded weeks', () => {
  const npc = her(fixture()); let hits = 0; npc.household.obedience = 50; const percent = core.takeOffPercent(npc, 'takeOff'); expect(percent).toBe(25);
  for (let at = 0; at < 2000; at++) if (mocks.random!(42, `takeoff:${at + 1}:${npc.character.id}`)() < percent / 100) hits++;
  expect(hits / 2000).toBeGreaterThan(0.22); expect(hits / 2000).toBeLessThan(0.28);
});
it('C2_W07 a bored NPC takes off all Casual pieces together, only over her rags, and never a Work set', () => {
  mocks.boredom = true; const always = { bored: [0] }; rolls(always); const s = fixture([...casual, 'buttplug'], { mind: 60 }), r = end(s);
  expect(worn(r.next)).toStrictEqual(['buttplug']); expect(items(r.next).inventory.map(item => item.defId)).toStrictEqual(casual);
  expect(lines(r)).toStrictEqual([{ npcId: idOf(s), line: 'bored', text: `${her(s).character.name} took off her Casual clothes: they bored her.` }]);
  const bare = fixture(casual, { mind: 60 }); her(bare).condition.basics.rags = false; expect(worn(end(bare).next)).toStrictEqual(casual);
  for (const ids of [['common-set-npc'], [...casual, 'lace-bra'], ['epic-top-npc', 'common-bottom-npc']]) expect(worn(end(fixture(ids, { mind: 60 })).next)).toStrictEqual(ids);
  rolls({ bored: [0.2] }); expect(worn(end(fixture(casual, { mind: 60 })).next)).toStrictEqual(casual);
});
it('C2_W08 with a full inventory a piece goes to the storage; with both full she keeps it on and nobody hears of it', () => {
  rolls({ takeoff: [0, 0] }); const fill = (storage: number) => { const s = fixture(['buttplug'], { mind: 10 }), rows = items(s);
    rows.inventory = Array.from({ length: core.ITEM_TRIAL.inventoryCap }, () => ({ id: rows.nextItemId++, defId: 'common-ring' }));
    rows.storage = Array.from({ length: storage }, () => ({ item: { id: rows.nextItemId++, defId: 'common-ring' }, expiresWeek: s.city.world.week + 9 })); return s; };
  const s = fill(core.ITEM_TRIAL.storageCap - 1), stored = end(s); expect(worn(stored.next)).toStrictEqual([]); expect(lines(stored)).toHaveLength(1);
  // Three planning weeks, as for a found or crafted item: she took it off in the closed week.
  const plug = { item: { id: 1, defId: 'buttplug' }, expiresWeek: s.city.world.week + core.ITEM_TRIAL.storageWeeks }; expect(items(stored.next).storage[0]).toStrictEqual(plug);
  let later = ok(stored.next, 'NEXT_WEEK').next; for (let i = 1; i < core.ITEM_TRIAL.storageWeeks; i++) { expect(items(later).storage).toContainEqual(plug); later = week(later); }
  expect(items(later).storage).toContainEqual(plug); const room = structuredClone(later); items(room).inventory.pop();
  expect(items(ok(room, 'CLAIM_STORED_ITEM', { itemId: 1 }).next).inventory).toContainEqual(plug.item);
  const gone = end(later); expect(gone.report!.items.expired).toContain('buttplug'); expect(items(gone.next).storage).not.toContainEqual(plug);
  const full = fill(core.ITEM_TRIAL.storageCap), r = end(full); expect(worn(r.next)).toStrictEqual(['buttplug']); expect(lines(r)).toStrictEqual([]); expect(items(r.next).inventory).toStrictEqual(items(full).inventory);
});
it('C2_W09 the weeks of a piece go on when it comes off and on inside one week, and start again after a week without it', () => {
  rolls(never); let s = fixture(['buttplug']); const npcId = idOf(s), [plug] = Object.values(items(s).equipped[npcId]), record = () => her(s).condition.gear.anus;
  for (let closed = 1; closed <= 3; closed++) { s = week(s); expect(record()).toStrictEqual({ itemId: plug.id, weeks: closed }); }
  const off = () => { s = ok(s, 'UNEQUIP_ITEM', { characterId: npcId, slot: 'anus' }).next; }, on = () => { s = ok(s, 'EQUIP_ITEM', { characterId: npcId, itemId: plug.id }).next; };
  off(); on(); off(); on(); expect(record()!.weeks).toBe(3); s = week(s); expect(record()).toStrictEqual({ itemId: plug.id, weeks: 4 }); expect(her(s).condition.parts.ass.wear).toBe(3);
  off(); s = week(s); expect(record()).toBeNull(); on(); s = week(s); expect(record()).toStrictEqual({ itemId: plug.id, weeks: 1 });
  // Another piece in the same slot has its own weeks.
  items(s).inventory.push({ id: items(s).nextItemId++, defId: 'gem-buttplug' }); s = ok(s, 'EQUIP_ITEM', { characterId: npcId, itemId: items(s).nextItemId - 1 }).next; s = week(s); expect(record()).toStrictEqual({ itemId: items(s).nextItemId - 1, weeks: 1 });
});
it('C2_W10 a Buttplug alone: nothing for 3 weeks, 3 wear from the 4th, 74 from the 28th, never permanent in 200 weeks', () => {
  rolls(never); let s = fixture(['buttplug']);
  for (let closed = 1; closed <= 200; closed++) {
    // Two weeks of the whole game, then the body step alone: a city left alone for years meets its own crises.
    if (closed <= 2) s = week(s); else { runBodyStep(s, { week: s.city.world.week + 1, seed: 42 }, { cityGain: 0, harassed: new Map(), encounters: new Set() }); s.city.world.week++; } const { ass, ...rest } = her(s).condition.parts; expect([closed, ass.wear, ass.worn, ass.permanent]).toStrictEqual([closed, closed < 4 ? 0 : Math.min(74, 3 * (closed - 3)), 0, false]);
    if (closed % 50 === 0) expect(Object.values(rest).every(part => part.wear === 0)).toBe(true);
  }
}, 30_000);
it('C2_W11 each slot wears its own part, and a part worn by people does not rest under a piece', () => {
  rolls(never); const s = fixture(['nipple-ring', 'dildo', 'buttplug', 'mouth-gag', 'lace-bra']), npc = her(s);
  for (const [slot, item] of Object.entries(items(s).equipped[idOf(s)])) if (slot !== 'bra') npc.condition.gear[slot as core.GearSlot] = { itemId: item.id, weeks: 3 };
  const next = her(end(s).next).condition.parts; expect(Object.entries(next).map(([part, row]) => [part, row.wear])).toStrictEqual([['hand', 0], ['mouth', 3], ['breast', 3], ['vagina', 3], ['ass', 3]]);
  const used = fixture(['buttplug']); her(used).condition.gear.anus = { itemId: 1, weeks: 9 }; Object.assign(her(used).condition.parts.ass, { wear: 80, worn: 2 });
  expect(her(end(used).next).condition.parts.ass).toStrictEqual({ wear: 80, worn: 0, permanent: false, load: 0, careWeek: null });
});
it('C2_W12 Lust: back to her base without stimulation, still in weeks 1 to 3 with a toy, up from the 4th', () => {
  rolls(never); const lust = (s: S) => her(end(s).next).life.lust;
  expect([lust(fixture([], { lust: 50 })), lust(fixture([], { lust: 30 })), lust(fixture([], { lust: 20 })), lust(fixture(['silk-bra'], { lust: 50 })), lust(fixture(['used-condom'], { lust: 50 }))]).toStrictEqual([49, 30, 20, 49, 50]);
  let s = fixture(['buttplug'], { lust: 50 }); for (const expected of [50, 50, 50, 51, 52]) { s = week(s); expect(her(s).life.lust).toBe(expected); }
  const top = fixture(['buttplug', 'nipple-ring'], { lust: 100 }); for (const [slot, itemId] of [['anus', 1], ['nipple', 2]] as const) her(top).condition.gear[slot] = { itemId, weeks: 8 }; expect(lust(top)).toBe(100); her(top).life.lust = 60; expect(lust(top)).toBe(61);
  const dosed = fixture([], { lust: 50 }); her(dosed).condition.doses.lust = dosed.city.world.week; expect(lust(dosed)).toBe(50); her(dosed).condition.doses.lust!--; expect(lust(dosed)).toBe(49);
  const act = fixture([], { lust: 50 }); rolls({ ...never, act: [0] }); const after = ok(act, 'NPC_ACTION', { npcId: idOf(act), action: 'intimacy', part: 'hand' }).next; expect(her(after).life.lust).toBe(52); expect(lust(after)).toBe(52);
});
it('C2_W13 pheromone: 10 % for each point from 5 on, at most 60 %, measured against the start of the week', () => {
  const smells = (rise: number, draw: number) => { const s = fixture([], { lust: 50, lustBase: 50 }); her(s).condition.lustOpen = 50 - rise; const seen = rolls({ pheromone: [draw] }), r = end(s);
    expect(seen).toHaveLength(rise < 5 ? 0 : 1); expect(her(r.next).condition.lustOpen).toBe(50); return lines(r).length === 1; };
  expect([smells(4, 0), smells(5, 0.499), smells(5, 0.5), smells(6, 0.599), smells(6, 0.6), smells(10, 0.599), smells(10, 0.6)]).toStrictEqual([false, true, false, true, false, true, false]);
});
it('C2_W14 pheromone makes a Mind 20 NPC Alluring for the two weeks that open, not the third', () => {
  const opened = (wear: number) => { rolls({ pheromone: [0] }); let s = fixture([], { lust: 50, lustBase: 50, mind: 20 }); her(s).condition.lustOpen = 40; for (const part of Object.values(her(s).condition.parts)) part.wear = wear;
    const r = end(s); expect(lines(r)).toStrictEqual([{ npcId: idOf(s), line: 'pheromone', text: `${her(s).character.name} smells of desire: her Lust rose fast.` }]); s = ok(r.next, 'NEXT_WEEK').next;
    const scents = [core.npcScent(her(s), false)]; for (let i = 0; i < 2; i++) { s = week(s); scents.push(core.npcScent(her(s), false)); } return scents; };
  expect(opened(0)).toStrictEqual(['alluring', 'alluring', 'pleasant']); expect(opened(60)[0]).toBe('heavy');
});
it('C2_W15 the same commands give the same state, also from a save made before End Week, and nobody else changes', () => {
  const pieces = ['buttplug', 'nipple-ring', 'lace-bra', ...casual], s = fixture(pieces, { mind: 20, lust: 50 }, 3); her(s).condition.lustOpen = 40; her(s).household.obedience = 0;
  const saved = serializeCharacterLifeSave(s); if (!saved.success) throw Error(saved.error.message); const loaded = deserializeCharacterLifeSave(saved.text); if (!loaded.success) throw Error(loaded.error.message);
  let one = s, two = structuredClone(s), three = loaded.state as S; for (let i = 0; i < 8; i++) { one = week(one); two = week(two); three = week(three); expect(two).toStrictEqual(one); expect(three).toStrictEqual(one); }
  const own = Object.values(items(s).equipped[idOf(s)]).map(item => item.id), off = items(one).inventory.filter(item => own.includes(item.id)); expect(off.length).toBeGreaterThan(0); expect(off.length + worn(one).length).toBe(pieces.length);
  const bare = structuredClone(s); items(bare).equipped = {}; const others = (state: S) => state.npcs.slice(1); expect(others(end(s).next)).toStrictEqual(others(end(bare).next));
});
