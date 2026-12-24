import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '../../index.js';
import { NPC_TEST_KEYS, withNpcs } from '../../__tests__/helpers/npcs.js';

// Boredom ships switched off until the shop sells underwear, so these cases switch it on.
const trial = vi.hoisted(() => ({ boredom: null as boolean | null }));
vi.mock('../catalog.js', async load => {
  const real = await load<{ NPC_CONDITION: core.NpcConditionCatalog }>(), { boredom } = real.NPC_CONDITION;
  return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...boredom, get enabled() { return trial.boredom ?? boredom.enabled; } } } };
});
beforeEach(() => { trial.boredom = null; });
type S = core.CharacterLifeSessionState;
const none = { arousal: 0, stress: 0, obedience: 0 };
function fixture(ids: readonly string[] = [], mind = 50, basics = { rags: true, bra: true, panties: true }): S {
  const made = core.createCharacterLifeSession(42, { ...structuredClone(core.DEFAULT_PLAYER_DRAFT), currentName: 'Synthetic Keeper' });
  if (!made.success) throw Error(made.error.message);
  const s = withNpcs(made.value, NPC_TEST_KEYS.slice(0, 1)), npc = s.npcs[0], items = s.city.society!.items;
  if (ids.length) items.equipped[npc.character.id] = Object.fromEntries(ids.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
  npc.condition = { ...core.freshCondition(), basics }; npc.life.mind = mind;
  expect(core.isLiveCharacterLifeSessionState(s), 'valid fixture').toBe(true);
  return s;
}
const week = (s: S) => core.gearWeek(s, s.npcs[0]);
// The piece has been on for this many closed weeks.
function wornFor(s: S, slot: core.GearSlot, weeks: number): S {
  const npc = s.npcs[0]; npc.condition.gear[slot] = weeks ? { itemId: s.city.society!.items.equipped[npc.character.id][slot]!.id, weeks } : null; return s;
}
const three = ['gem-barbell', 'gem-buttplug', 'dildo'], sensual = ['silk-bra', 'silk-panties'], casual = ['common-top-npc', 'common-bottom-npc'];

it('C2_G01 Arousal: the sum for a Dark NPC, half of it rounded up for the others, at most 8', () => {
  const totals = (mind: number) => [week(fixture(['buttplug'], mind)), week(fixture(['buttplug', 'dildo'], mind)), week(wornFor(fixture(three, mind), 'nipple', 16))].map(row => row.arousal);
  expect(totals(60)).toStrictEqual([2, 5, 8]); expect(totals(59)).toStrictEqual([1, 3, 6]); expect(totals(0)).toStrictEqual([1, 3, 6]);
  expect(week(fixture(['used-condom'], 60))).toStrictEqual({ ...none, arousal: 1 }); expect(week(fixture(sensual, 60))).toStrictEqual(none); expect(week(fixture([], 60))).toStrictEqual(none);
});
it('C2_G02 a piercing gains 1 for every 4 weeks in a row, up to its own limit; a changed piece starts again', () => {
  for (const [defId, max] of [['nipple-ring', 3], ['nipple-barbell', 4], ['gem-barbell', 5]] as const) for (let closed = 0; closed < 24; closed++)
    expect(week(wornFor(fixture([defId], 60), 'nipple', closed)).arousal, `${defId} week ${closed + 1}`).toBe(Math.min(max, 1 + Math.floor(closed / 4)));
  const s = wornFor(fixture(['nipple-ring'], 60), 'nipple', 12); s.npcs[0].condition.gear.nipple!.itemId++; expect(week(s).arousal).toBe(1);
  // The count stops at the largest exact number, as a loaded save may hold it.
  for (const [weeks, next] of [[Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER], [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]]) {
    const old = wornFor(fixture(['nipple-ring'], 60), 'nipple', weeks), { itemId } = old.npcs[0].condition.gear.nipple!;
    expect(core.gearWeeks(old.npcs[0], 'nipple', itemId)).toBe(next); expect(core.gearWeeks(old.npcs[0], 'nipple', itemId + 1)).toBe(1); expect(week(old).arousal).toBe(3);
  }
  // A toy never grows.
  expect(week(wornFor(fixture(['buttplug'], 60), 'anus', 40)).arousal).toBe(2);
});
it('C2_G03 Stress for a Light NPC only: 2 for each piece up to 6, and 1 more for each piece of underwear', () => {
  const four = ['bullet-vibrator', 'buttplug', 'mouth-gag', 'nipple-ring'], stress = (ids: readonly string[], mind = 39) => week(fixture(ids, mind)).stress;
  expect([stress(['buttplug']), stress(four), stress([...four, 'lace-bra', 'lace-panties']), stress(['used-condom']), stress(['silk-bra'])]).toStrictEqual([2, 6, 8, 2, 1]);
  for (const mind of [40, 60]) expect(stress([...four, ...sensual], mind)).toBe(0);
});
it('C2_G04 sensual underwear counts as the basic piece it lies over, and changes nothing else', () => {
  for (const rags of [true, false]) for (const bra of [true, false]) for (const panties of [true, false]) {
    const basics = { rags, bra, panties }, plain = core.npcOutfit(fixture([], 50, basics), fixture([], 50, basics).npcs[0]);
    const s = fixture(sensual, 50, basics), covered = fixture([], 50, { ...basics, bra: true });
    expect(core.npcOutfit(s, s.npcs[0])).toStrictEqual({ ...plain, braless: false, pantieless: false, exposure: core.npcOutfit(covered, covered.npcs[0]).exposure });
    expect(s.npcs[0].condition.basics).toStrictEqual(basics);
  }
  const s = fixture(['silk-bra'], 50, { rags: true, bra: false, panties: false }); expect(core.npcOutfit(s, s.npcs[0])).toMatchObject({ exposure: 2, braless: false, pantieless: true, naked: false });
});
it('C2_G05 underwear adds 2 to the consent for Intimacy for each piece, and nothing for a Date', () => {
  const chance = (ids: readonly string[], action: 'date' | 'intimacy') => { const s = fixture(ids), npc = s.npcs[0];
    Object.assign(npc.character.relationshipToPlayer, { affection: 30, attraction: 0, resentment: 0 }); Object.assign(npc.life, { lust: 20, stress: 0 }); npc.household.obedience = 0;
    Object.assign(npc.character.emotions, { shame: 0, jealousy: 0 }); return core.consentChance(s, npc, action).percent; };
  const base = chance([], 'intimacy'), date = chance([], 'date'); expect(base).toBeGreaterThan(5); expect(base).toBeLessThan(90);
  expect([chance(['lace-bra'], 'intimacy') - base, chance(sensual, 'intimacy') - base, chance(three, 'intimacy') - base]).toStrictEqual([2, 4, 0]); expect(chance(sensual, 'date')).toBe(date);
  const s = fixture(sensual); expect(core.underwear(s, s.npcs[0])).toStrictEqual({ pieces: 2, beauty: 12 });
});
it('C2_G06 a gag gives obedience and costs 20 negotiation at the posts of the Trade group only', () => {
  expect(week(fixture(['mouth-gag'], 50))).toStrictEqual({ arousal: 1, stress: 0, obedience: 1 });
  const s = fixture(['mouth-gag', 'buttplug']); expect(core.isGagged(s, s.npcs[0])).toBe(true); const other = fixture(['buttplug', 'dildo', 'nipple-ring']); expect(core.isGagged(other, other.npcs[0])).toBe(false);
  const skills = { management: 50, technical: 50, medical: 50, combat: 50, negotiation: 50 }, gag = [core.ITEM_CATALOG['mouth-gag']];
  for (const post of Object.values(core.NPC_CONDITION.workGroups).flat()) expect(core.effectiveSkills(skills, gag, null, post), post).toStrictEqual({ ...skills, negotiation: ['town-market', 'town-hall'].includes(post) ? 30 : 50 });
  expect(core.effectiveSkills(skills, gag, null)).toStrictEqual(skills); expect(core.effectiveSkills({ ...skills, negotiation: 12 }, gag, null, 'town-hall').negotiation).toBe(0);
  expect(core.effectiveSkills({ ...skills, negotiation: 98 }, [...gag, core.ITEM_CATALOG['rare-trade-set']], null, 'town-hall').negotiation).toBe(80);
});
it('C2_G07 boredom gives nothing while it is switched off', () => {
  expect(core.NPC_CONDITION.boredom.enabled).toBe(true); trial.boredom = false;
  for (const ids of [['common-set-npc'], casual, []]) { const s = fixture(ids, 100); expect(core.boredomWeek(s, s.npcs[0])).toStrictEqual({ stress: 0, obedience: 0, casual: false }); }
});
it.each<[string, readonly string[], number, boolean, [number, number, boolean]]>([
  ['a Work set', ['common-set-npc'], 60, true, [2, -1, false]], ['a Work set, Mind 59', ['common-set-npc'], 59, true, [0, 0, false]],
  ['a Work set over one sensual piece', ['common-set-npc', 'lace-panties'], 60, true, [0, 0, false]], ['a Work set and a toy', ['common-set-npc', 'dildo'], 60, true, [2, -1, false]],
  ['plain Casual', casual, 60, true, [1, 0, true]], ['Casual with an epic top', ['epic-top-npc', 'common-bottom-npc'], 60, true, [0, 0, false]],
  ['only a top over rags', ['common-top-npc'], 60, true, [0, 0, false]], ['plain Casual without a bra', casual, 60, false, [0, 0, false]],
  ['rags', [], 60, true, [0, 0, false]], ['a Lewd set', ['common-lewd-set'], 60, true, [0, 0, false]],
])('C2_G08 boredom: %s', (_name, ids, mind, bra, [stress, obedience, takesOff]) => {
  const s = fixture(ids, mind, { rags: true, bra, panties: true }); expect(core.boredomWeek(s, s.npcs[0])).toStrictEqual({ stress, obedience, casual: takesOff });
});
it('C2_G09 the chance to take a piece off falls with obedience and never goes below 10', () => {
  const npc = fixture().npcs[0], at = (rule: 'takeOff' | 'boredom') => [0, 50, 100].map(obedience => { npc.household.obedience = obedience; return core.takeOffPercent(npc, rule); });
  expect(at('takeOff')).toStrictEqual([40, 25, 10]); expect(at('boredom')).toStrictEqual([30, 20, 10]);
});
it('C2_G10 the preview shows one piece for this NPC, and the real age of a worn piercing', () => {
  const light = fixture([], 39); light.npcs[0].household.obedience = 50; const see = (s: S, defId: string) => core.gearPreview(s, s.npcs[0], defId);
  expect(see(light, 'buttplug')).toStrictEqual({ arousal: 1, stress: 2, takeOff: 25 }); expect(see(light, 'silk-bra')).toStrictEqual({ arousal: 0, stress: 1, takeOff: 25 });
  const dark = wornFor(fixture(['gem-barbell'], 60), 'nipple', 8);
  expect(see(dark, 'gem-barbell')).toStrictEqual({ arousal: 3, stress: 0, takeOff: null }); expect(see(dark, 'nipple-ring')).toStrictEqual({ arousal: 1, stress: 0, takeOff: null });
  expect(see(dark, 'common-top-npc')).toStrictEqual({ arousal: 0, stress: 0, takeOff: null });
});
it('C2_G11 long wear: no rest, 3 a week up to 74, and never a step towards permanent', () => {
  const part = (wear: number, worn = 0, load = 0) => ({ wear, worn, permanent: false, load, careWeek: null }), long = (p: core.PartCondition, harassments = 0) => core.applyWearWeek(p, harassments, true, true);
  for (const [from, to] of [[0, 3], [70, 73], [72, 74], [74, 74], [75, 75], [80, 80]]) expect(long(part(from))).toStrictEqual(part(to));
  // People first: they may reach the last level, and then the piece adds nothing.
  expect(long(part(70), 1)).toStrictEqual({ ...part(80), worn: 1 }); expect(long(part(80, 2, 2))).toStrictEqual({ ...part(80), worn: 3 }); expect(long(part(80, 2))).toStrictEqual(part(80));
  expect(long({ ...part(80), permanent: true })).toStrictEqual({ ...part(80), permanent: true });
  expect(core.applyWearWeek(part(40), 0, true)).toStrictEqual(part(38));
});
it('C2_G12 the smell of desire: after perfume and Heavy, before Mind', () => {
  const npc = fixture([], 20).npcs[0]; expect(core.npcScent(npc, false)).toBe('pleasant'); npc.condition.pheromoneUntil = 9; expect(core.npcScent(npc, false)).toBe('alluring');
  for (const part of Object.values(npc.condition.parts)) part.wear = 50; expect(core.npcScent(npc, false)).toBe('heavy');
  npc.condition.perfume = { kind: 'fresh', untilWeek: 9 }; expect(core.npcScent(npc, false)).toBe('pleasant');
});
it('C2_G13 pieces she takes off keep their id, fill the inventory first and leave the owners in order', () => {
  const s = fixture(['buttplug', 'lace-bra']), id = s.npcs[0].character.id, items = s.city.society!.items, [plug] = Object.values(items.equipped[id]);
  items.equipped = { [id]: items.equipped[id], player: { weapon: { id: plug.id + 1, defId: 'common-weapon' } } }; items.equipped[id].bra!.id = plug.id + 2; items.nextItemId = plug.id + 3;
  expect(core.isItemsState(items, ['player', id])).toBe(true); const before = structuredClone(items), next = core.takeOffItems(items, id, ['anus'], 5)!;
  expect(core.isItemsState(next, ['player', id])).toBe(true); expect(Object.keys(next.equipped)).toStrictEqual(['player', id]); expect(next.inventory).toStrictEqual([plug]); expect(items).toStrictEqual(before);
  expect(Object.keys(core.takeOffItems(items, id, ['anus', 'bra'], 5)!.equipped)).toStrictEqual(['player']);
  const cap = core.ITEM_TRIAL; items.nextItemId = 1000; items.inventory = Array.from({ length: cap.inventoryCap }, (_, i) => ({ id: 100 + i, defId: 'common-weapon' }));
  expect(core.takeOffItems(items, id, ['anus'], 5)!.storage).toStrictEqual([{ item: plug, expiresWeek: 5 + cap.storageWeeks }]);
  items.storage = Array.from({ length: cap.storageCap }, (_, i) => ({ item: { id: 200 + i, defId: 'common-ring' }, expiresWeek: 9 })); expect(core.takeOffItems(items, id, ['anus'], 5)).toBeNull();
});
