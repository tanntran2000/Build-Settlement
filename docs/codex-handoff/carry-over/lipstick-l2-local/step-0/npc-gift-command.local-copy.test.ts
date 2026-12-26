import { afterEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { careAvailability } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/npc-care-command.ts';
import { executeCharacterLifeCommand } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/character-life-command.ts';
import { executeGiftCommand, giftAvailability } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/npc-gift-command.ts';
import { recordNpcLifeEvent } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/npc-life-week.ts';
import { runTileTrialWeek } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/tile-trial-week.ts';
import { command, populate, stock, succeeded, town } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/acquisition-fixture.ts';
import { ALL_COMMAND_TYPES, drawCommand } from 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/simulation/src/__tests__/guard-bot/commands.ts';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/packages/core/src/world/npc-life.ts', async load => {
  const real = await load<typeof import('@haven/core')>(); original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
const { drugStore } = core.NPC_CONDITION, SHOP = 'slum-1', HOSPITAL = 'service-1';
const items = (s: S) => s.city.society!.items, her = (s: S, index = 0) => s.npcs[index], id = (s: S, index = 0) => her(s, index).character.id;
const feels = (s: S) => her(s).character.relationshipToPlayer, tile = (s: S, tileId: string) => s.city.tiles.find(row => row.id === tileId)!;
function reload(s: S): S {
  const text = serializeCharacterLifeSave(s); if (!text.success) throw Error(text.error.message);
  const loaded = deserializeCharacterLifeSave(text.text); expect(loaded).toStrictEqual({ success: true, state: s });
  if (!loaded.success) throw Error(); return loaded.state;
}
function clinic(count = 1): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2')); const { classes, stocksMilli } = s.city.society!;
  Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000, wheat: 1_000_000, wood: 1_000_000, iron: 1_000_000 });
  classes.free -= 20 - classes.luminaries.common; classes.luminaries.common = 20; stocksMilli.herbs = 1_000_000; s.player.purse.moneyMilli = 100_000;
  tile(s, HOSPITAL).building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  tile(s, SHOP).building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false);
  for (const n of s.npcs) {
    n.body = {}; n.ntr = core.emptyNtr(); n.interaction = core.createNpcInteraction(); n.household.notice = null; n.household.obedience = 50; n.household.lifelongAskWeek = null;
    if (n.household.contract) n.household.contract.weeksLeft = 1000;
    Object.assign(n.character.relationshipToPlayer, { affection: 50, trust: 50, resentment: 0 });
    Object.assign(n.life, { mind: 50, stress: 30, arousal: 0, lust: 40, lustBase: 30, working: true }); n.life.history = { counters: {}, recent: [] }; n.condition = core.freshCondition(40);
  }
  return reload(s);
}
const edit = (s: S, change: (next: S) => void): S => { const next = structuredClone(s); change(next); return reload(next); };
function hold(s: S, ...defIds: string[]): number[] {
  return defIds.map(defId => { const item = { id: items(s).nextItemId++, defId }; (core.isWearable(core.ITEM_CATALOG[defId]) ? items(s).inventory : items(s).consumables).push(item); return item.id; });
}
function ok(s: S, type: string, fields: Record<string, unknown>): S {
  const before = JSON.stringify(s), raw = { type, expectedRevision: s.city.revision, ...fields };
  if (['BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM'].includes(type)) expect(giftAvailability(s, raw)).toBeNull();
  const r = succeeded(s, type, fields); expect(JSON.stringify(s)).toBe(before); return reload(r.next);
}
function refused(s: S, type: string, fields: Record<string, unknown>, code: string): void {
  const before = JSON.stringify(s), r = command(s, type, fields);
  expect(r.success ? 'success' : r.error.code, type + JSON.stringify(fields)).toBe(code); expect(JSON.stringify(s)).toBe(before);
  if (r.success) return; expect(r.error.message).toMatch(/^[A-Z].* .*\.$/);
  if (['BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM'].includes(type)) expect(giftAvailability(s, { type, expectedRevision: s.city.revision, ...fields })).toStrictEqual(r.error);
}
// Without Money in the purse no robbery can stop the next End Week.
function end(rich: S) { const s = { ...rich, player: { ...rich.player, purse: { ...rich.player.purse, moneyMilli: 0 } } }, r = succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }); return { report: r.report!, closed: r.next, next: ok(r.next, 'NEXT_WEEK', {}) }; }
const lines = (r: ReturnType<typeof end>, line: string) => (r.report.interactions?.body ?? []).filter(row => row.line === line).map(row => row.text);
function rolls(fixed: Record<string, readonly number[]>): void {
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => { const key = Object.keys(fixed).find(start => salt.startsWith(start + ':')); let index = 0; return key ? () => fixed[key][index++] ?? 0 : original.random!(seed, salt); });
}
function become(s: S, status: 'slave' | 'servant' | 'lifelong'): void {
  if (status === 'lifelong') Object.assign(her(s).household, { status, contract: null });
  if (status !== 'slave') return;
  const { npc, profile } = core.generateNpc(s.outside.seed, 1, 'slave-market', 0); npc.household.home = 'estate-2';
  npc.condition = core.freshCondition(npc.life.lust); npc.household.obedience = 50; s.npcs[0] = npc; s.profiles[0] = profile;
}
const willing = (s: S) => edit(s, next => { Object.assign(feels(next), { affection: 90, attraction: 100 }); her(next).life.lust = 90; her(next).life.stress = 0; });
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it.each(drugStore.always)('C3_S01 the Drug Store sells %s once for its price, and only potions come from the Hospital', defId => {
  const s = clinic(), d = core.ITEM_CATALOG[defId], want = structuredClone(s); want.city.revision++; want.player.purse.moneyMilli -= d.basePriceMilli;
  if (d.category === 'material') items(want).materials[defId] = 1; else items(want).consumables.push({ id: items(want).nextItemId++, defId });
  expect(ok(s, 'BUY_DRUG', { tileId: SHOP, defId })).toStrictEqual(want);
  if (drugStore.hospital.includes(defId)) expect(ok(s, 'BUY_DRUG', { tileId: HOSPITAL, defId })).toStrictEqual(want);
  else refused(s, 'BUY_DRUG', { tileId: HOSPITAL, defId }, 'ITEM_UNKNOWN');
});
it('C3_S02 every offer of the shelf can be bought once and leaves it; the Town Market does not move', () => {
  let s = clinic(); const shelf = items(s).drugShelf, market = items(s).market; expect(shelf).toHaveLength(4);
  for (const [index, offer] of shelf.entries()) {
    const money = s.player.purse.moneyMilli; s = ok(s, 'BUY_SHELF', { tileId: SHOP, offerIndex: 0 });
    expect(items(s).drugShelf).toStrictEqual(shelf.slice(index + 1)); expect(money - s.player.purse.moneyMilli).toBe(offer.priceMilli);
    expect([...items(s).inventory, ...items(s).consumables].at(-1)!.defId || offer.defId).toBeTruthy(); expect([...items(s).inventory, ...items(s).consumables].map(item => item.defId)).toContain(offer.defId);
  }
  refused(s, 'BUY_SHELF', { tileId: SHOP, offerIndex: 0 }, 'ITEM_UNKNOWN'); expect(items(s).market).toStrictEqual(market);
  const next = end(s).next; expect(items(next).drugShelf).toStrictEqual(core.drawDrugShelf(next.city.world.worldMetadata.worldSeed, next.city.world.week)); expect(items(next).drugShelf).not.toStrictEqual(shelf);
});
it('C3_S03 a refused purchase keeps the Money, the shelf and the state', () => {
  const s = clinic(), drug = { tileId: SHOP, defId: 'condom' }, shelf = { tileId: SHOP, offerIndex: 0 };
  for (const defId of ['magic-condom', 'used-condom', 'steel', 'ointment-1', 'missing', '__proto__', 7, null]) refused(s, 'BUY_DRUG', { ...drug, defId }, 'ITEM_UNKNOWN');
  for (const offerIndex of [4, -1, 0.5, '0', null]) refused(s, 'BUY_SHELF', { ...shelf, offerIndex }, 'ITEM_UNKNOWN');
  for (const [type, fields] of [['BUY_DRUG', drug], ['BUY_SHELF', shelf]] as const) {
    refused(s, type, { ...fields, extra: 1 }, 'INVALID_COMMAND'); refused(s, type, { tileId: SHOP }, 'INVALID_COMMAND'); refused(s, type, { ...fields, expectedRevision: s.city.revision + 1 }, 'STALE_COMMAND');
    for (const tileId of ['field-1', 'missing', 7]) refused(s, type, { ...fields, tileId }, 'NO_SHOP');
    refused(edit(s, next => { tile(next, SHOP).building!.enabled = false; }), type, fields, 'NO_SHOP'); refused(edit(s, next => { next.player.purse.moneyMilli = 999; }), type, fields, 'NOT_ENOUGH_MONEY');
    refused(succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next, type, fields, 'FORBIDDEN');
  }
  refused(s, 'BUY_SHELF', { ...shelf, tileId: HOSPITAL }, 'NO_SHOP');
  refused(edit(s, next => { next.city.society!.stocksMilli.herbs = 0; }), 'BUY_DRUG', { tileId: HOSPITAL, defId: 'lust-potion' }, 'NO_SHOP');
  const full = edit(s, next => { while (items(next).consumables.length < core.ITEM_TRIAL.consumableCap) hold(next, 'condom'); while (items(next).inventory.length < core.ITEM_TRIAL.inventoryCap) hold(next, 'common-ring'); items(next).materials.water = core.ITEM_TRIAL.stackCap; });
  refused(full, 'BUY_DRUG', drug, 'INVENTORY_FULL'); refused(full, 'BUY_DRUG', { tileId: SHOP, defId: 'water' }, 'INVENTORY_FULL'); refused(full, 'BUY_SHELF', shelf, 'INVENTORY_FULL');
  expect(items(ok(full, 'BUY_DRUG', { tileId: SHOP, defId: 'purple-powder' })).materials['purple-powder']).toBe(1);
});
it('C3_S04 Steel falls in 5 to 7 % of the weeks at a Mine with a working NPC, and Silver stays exactly as common', () => {
  // Main's own rule for the other materials, from the stream that Steel must not touch.
  const metal = (seed: number, week: number) => ({ common: 'iron', rare: 'silver', epic: 'gold', legendary: 'ruby' })[core.drawItemRarity(core.ITEM_TRIAL.materialOddsBps, core.itemRandom(seed, week, 'material'))!];
  const context = { postSkills: { 'ore-1': { management: 0, technical: 0, medical: 0, combat: 0, negotiation: 0 } }, postTraits: {}, playerSkills: { management: 0, technical: 0, medical: 0, combat: 0, negotiation: 0 }, playerTraits: [], playerRegen: 0 };
  const start = town(42).city; start.tiles.find(row => row.id === 'ore-1')!.building = { typeId: 'mine', level: 1, workers: 0, enabled: true }; let steel = 0;
  for (let seed = 1; seed <= 5000; seed++) {
    if (core.itemRandom(seed, 1, 'steel')() * 10000 < drugStore.steelBps) steel++;
    if (seed > 200 && core.itemRandom(seed, 1, 'steel')() * 10000 >= drugStore.steelBps) continue;
    const city = structuredClone(start); city.world.worldMetadata.worldSeed = seed; const report = runTileTrialWeek(city, context).items!.materials.map(row => row.materialId), found = metal(seed, 1);
    expect(report, 'seed ' + seed).toStrictEqual([...(found ? [found] : []), ...(core.itemRandom(seed, 1, 'steel')() * 10000 < drugStore.steelBps ? ['steel'] : [])]);
    if (seed <= 20) { const idle = structuredClone(start); idle.world.worldMetadata.worldSeed = seed; expect(runTileTrialWeek(idle).items!.materials).toStrictEqual([]); }
  }
  expect(steel / 5000).toBeGreaterThanOrEqual(0.05); expect(steel / 5000).toBeLessThanOrEqual(0.07);
});

const POTIONS: [string, core.PotionKind, (s: S) => void][] = [
  ['lust-potion', 'lust', s => { her(s).life.arousal = 30; her(s).life.lust = 45; }],
  ['love-potion', 'love', s => { feels(s).affection = 60; her(s).condition.loveGain = 10; }],
  ['berserker-potion', 'berserker', s => { her(s).condition.berserkUntil = s.city.world.week + 1; }],
  ['mindbreak-potion', 'mindbreak', s => { her(s).household.obedience = 70; her(s).life.mind = 65; her(s).life.stress = 50; Object.assign(feels(s), { trust: 35, resentment: 10 }); }],
];
it.each(POTIONS)('C3_P01 the %s gives exactly its numbers, once a week, without an action point', (defId, kind, change) => {
  const s = edit(clinic(), next => { hold(next, defId, defId); }), [first, second] = items(s).consumables, want = structuredClone(s);
  want.city.revision++; items(want).consumables = [second]; her(want).condition.doses[kind] = s.city.world.week; change(want);
  const next = ok(s, 'GIVE_ITEM', { itemId: first.id, npcId: id(s) }); expect(next).toStrictEqual(want); expect(core.actionPointsLeft(next)).toBe(core.actionPointsLeft(s));
  refused(next, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) }, kind === 'berserker' ? 'STILL_ACTIVE' : 'DOSE_USED');
  const later = end(next).next; if (kind !== 'berserker') { ok(later, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) }); return; }
  refused(later, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) }, 'STILL_ACTIVE'); ok(end(later).next, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) });
});
it('C3_P02 potions stop at 0 and 100', () => {
  const s = edit(clinic(), next => { hold(next, 'lust-potion', 'mindbreak-potion'); Object.assign(her(next).life, { arousal: 90, lust: 98, mind: 95, stress: 95 }); her(next).condition.lustOpen = 98; her(next).household.obedience = 95; Object.assign(feels(next), { trust: 5, resentment: 95 }); });
  let now = s; for (const { id: itemId } of items(s).consumables) now = ok(now, 'GIVE_ITEM', { itemId, npcId: id(s) });
  expect(her(now).life).toMatchObject({ arousal: 100, lust: 100, mind: 100, stress: 100 }); expect([her(now).household.obedience, feels(now).trust, feels(now).resentment]).toStrictEqual([100, 0, 100]);
});
it('C3_P03 Love lifts the consent of this week by 10 and takes back only what it gave (Review Focus 3)', () => {
  const dose = (affection: number) => { const s = edit(clinic(), next => { hold(next, 'love-potion'); feels(next).affection = affection; }); return { s, now: ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }) }; };
  const { s, now } = dose(10); for (const action of ['date', 'intimacy'] as const) expect(core.consentChance(now, her(now), action).percent - core.consentChance(s, her(s), action).percent).toBe(20);
  for (const [before, after] of [[50, 60], [95, 100], [100, 100]]) { const row = dose(before), plain = edit(row.s, next => { items(next).consumables = []; });
    expect(feels(row.now).affection).toBe(after); expect(her(row.now).condition.loveGain).toBe(after - before); const ended = end(row.now); expect(feels(ended.closed).affection).toBe(feels(end(plain).closed).affection); expect(her(ended.closed).condition.loveGain).toBe(0); }
  const fight = edit(now, next => { feels(next).affection = 4; }); expect(feels(end(fight).closed).affection).toBe(0);
});
it('C3_P04 70 with a Love Potion never raises the question of lifelong service', () => {
  const s = edit(clinic(), next => { hold(next, 'love-potion'); feels(next).affection = 70; her(next).household.obedience = 90; });
  const dosed = ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }); expect(feels(dosed).affection).toBe(80); expect(her(end(dosed).closed).household.notice).toBeNull();
  expect(her(end(edit(s, next => { feels(next).affection = 80; })).closed).household.notice).toBe('lifelong');
});
it('C3_P05 the Berserker Potion adds 10 combat for two closed weeks, at most 100, then costs 15 Stress and one line', () => {
  const make = (combat: number) => edit(clinic(), next => { hold(next, 'berserker-potion'); her(next).character.skills.combat = combat; tile(next, 'service-2').building = { typeId: 'watch-house', level: 1, workers: 0, enabled: true }; });
  const post = (s: S) => core.buildItemWeekContext(s).postSkills['service-2']?.combat, drinkAt = (combat: number) => { const s = ok(make(combat), 'ASSIGN_NPC', { npcId: id(make(combat)), tileId: 'service-2' }); return ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }); };
  expect(post(drinkAt(95))).toBe(100); const first = drinkAt(60), one = end(first), two = end(one.next);
  expect([post(first), post(one.next), post(two.next)]).toStrictEqual([70, 70, 60]); expect([lines(one, 'potion'), lines(two, 'potion')]).toStrictEqual([[], [`${her(first).character.name}: the Berserker Potion wore off.`]]);
  const calm = end(edit(one.next, next => { her(next).condition.berserkUntil = null; })); expect(her(two.closed).life.stress - her(calm.closed).life.stress).toBe(15); expect(her(first).character.skills.combat).toBe(60);
});
it('C3_P06 the Mindbreak Potion works on a Slave and a Servant and never on a lifelong servant', () => {
  for (const status of ['slave', 'servant', 'lifelong'] as const) {
    const s = edit(clinic(), next => { hold(next, 'mindbreak-potion'); become(next, status); }), give = { itemId: items(s).consumables[0].id, npcId: id(s) };
    if (status === 'lifelong') refused(s, 'GIVE_ITEM', give, 'LIFELONG'); else ok(s, 'GIVE_ITEM', give);
  }
});
it('C3_P07 every refused gift keeps the item and the state', () => {
  const s = edit(clinic(2), next => { hold(next, 'lust-potion', 'magic-book', 'condom', 'heal-potion-1', 'rose-quartz'); }), [potion, book, ...other] = items(s).consumables.map(item => item.id), give = { itemId: potion, npcId: id(s) };
  for (const fields of [{ itemId: potion }, { ...give, extra: 1 }, { ...give, skill: 'combat' }, { itemId: book, npcId: id(s) }, { itemId: book, npcId: id(s), skill: 'magic' }, { itemId: book, npcId: id(s), skill: null }]) refused(s, 'GIVE_ITEM', fields, 'INVALID_COMMAND');
  for (const itemId of [...other, 999, '1', null]) refused(s, 'GIVE_ITEM', { ...give, itemId }, 'ITEM_UNKNOWN');
  for (const npcId of ['nobody', 'player', 7, null]) refused(s, 'GIVE_ITEM', { ...give, npcId }, 'UNKNOWN_NPC');
  refused(s, 'GIVE_ITEM', { ...give, expectedRevision: -1 }, 'STALE_COMMAND'); refused(succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next, 'GIVE_ITEM', give, 'FORBIDDEN');
  const open = edit(s, next => { next.player.actions.entries = [{ seq: 0, action: 'date', npcId: id(s), outcome: 'refused' }]; next.player.actions.pending = { seq: 0, action: 'date', npcId: id(s), part: null }; });
  refused(open, 'GIVE_ITEM', give, 'REFUSAL_OPEN'); ok(open, 'GIVE_ITEM', { ...give, npcId: id(s, 1) });
});

it('C3_B01 each book gives its numbers once a week, and a Light NPC pays 3 Stress for the first two', () => {
  for (const [defId, mind, change] of [
    ['lust-book', 50, (n: core.WorldNpc) => { n.life.lust = 45; n.life.sexExp.vagina.exp += 5; }], ['lust-book', 39, (n: core.WorldNpc) => { n.life.lust = 45; n.life.sexExp.vagina.exp += 5; n.life.stress = 33; }],
    ['perverse-book', 50, (n: core.WorldNpc) => { n.life.mind = 55; n.life.sexExp.ass.exp += 5; }], ['perverse-book', 39, (n: core.WorldNpc) => { n.life.mind = 44; n.life.sexExp.ass.exp += 5; n.life.stress = 33; }],
    ['magic-book', 39, (n: core.WorldNpc) => { n.character.skills.combat += 3; }],
  ] as const) {
    const s = edit(clinic(), next => { hold(next, defId, 'lust-book'); her(next).life.mind = mind; her(next).character.skills.combat = 50; }), [book, second] = items(s).consumables, want = structuredClone(s), { week } = s.city.world;
    want.city.revision++; items(want).consumables = [second]; her(want).condition.bookWeek = week; her(want).life.history.recent = [{ week, kind: `Read the ${core.ITEM_CATALOG[defId].name}` }]; change(her(want));
    const next = ok(s, 'GIVE_ITEM', { itemId: book.id, npcId: id(s), ...(defId === 'magic-book' ? { skill: 'combat' } : {}) }); expect(next).toStrictEqual(want); expect(Object.values(her(next).condition.parts).every(part => part.wear === 0 && part.load === 0)).toBe(true);
    refused(next, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) }, 'BOOK_USED'); ok(end(next).next, 'GIVE_ITEM', { itemId: second.id, npcId: id(s) });
  }
});
it('C3_B02 the Magic Book lifts 98 to 100 and has no use at 100; Sex-exp passes the old limits', () => {
  const at = (skill: number) => edit(clinic(), next => { hold(next, 'magic-book'); her(next).character.skills.medical = skill; }), give = (s: S) => ({ itemId: items(s).consumables[0].id, npcId: id(s), skill: 'medical' });
  expect(her(ok(at(98), 'GIVE_ITEM', give(at(98)))).character.skills.medical).toBe(100); refused(at(100), 'GIVE_ITEM', give(at(100)), 'NO_NEED');
  for (const [level, exp, after] of [['novice', 97, { level: 'professional', exp: 2 }], ['professional', 199, { level: 'expert', exp: 4 }], ['expert', 298, { level: 'expert', exp: 300 }]] as const) {
    const s = edit(clinic(), next => { hold(next, 'lust-book'); her(next).life.sexExp.vagina = { level, exp }; }); expect(her(ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) })).life.sexExp.vagina).toStrictEqual(after);
  }
});
it('C3_B03 only the Lust Book counts as stimulation: her Lust does not fall that week', () => {
  const after = (defId: string | null) => { const s = edit(clinic(), next => { if (defId) hold(next, defId); }); return her(end(defId ? ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }) : s).closed).life.lust; };
  expect([after(null), after('perverse-book'), after('lust-book'), after('lust-potion')]).toStrictEqual([39, 39, 45, 45]);
});

const act = (s: S, condom?: number, part = 'vagina') => { rolls({ act: [0], 'ntr-extra': [0.99, 0.99] }); return ok(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part, ...(condom === undefined ? {} : { condom }) }); };
it('C3_C01 two acts wear 6 without a condom and 0 with one each, and each leaves a Used Condom', () => {
  const s = willing(edit(clinic(), next => { hold(next, 'condom', 'condom'); })), [first, second] = items(s).consumables.map(item => item.id);
  const bare = act(act(s)), safe = act(act(s, first), second), wear = (now: S) => her(end(now).closed).condition.parts.vagina.wear;
  expect([wear(bare), wear(safe)]).toStrictEqual([6, 0]); expect(her(safe).body).toStrictEqual(her(bare).body); expect(her(safe).life).toStrictEqual(her(bare).life);
  expect(items(safe).consumables).toStrictEqual([]); expect(items(safe).inventory.map(item => item.defId)).toStrictEqual(['used-condom', 'used-condom']); expect(items(bare).consumables).toHaveLength(2);
});
it('C3_C02 a full inventory drops the Used Condom; the Magic Condom gives Lust 1 and leaves Arousal 10', () => {
  const s = willing(edit(clinic(), next => { hold(next, 'magic-condom'); while (items(next).inventory.length < core.ITEM_TRIAL.inventoryCap) hold(next, 'common-ring'); })), next = act(s, items(s).consumables[0].id), bare = act(s);
  expect(items(next).inventory).toStrictEqual(items(s).inventory); expect(items(next).nextItemId).toBe(items(s).nextItemId); expect([her(next).life.arousal, her(next).life.lust - her(bare).life.lust]).toStrictEqual([10, 1]);
});
it('C3_C03 a refused act keeps the condom, a forced one uses it, and a condom that is gone changes nothing (Review Focus 2)', () => {
  rolls({ act: [0.999] }); const s = edit(clinic(), next => { hold(next, 'condom'); become(next, 'slave'); }), condom = items(s).consumables[0].id;
  const open = ok(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'ass', condom }); expect(open.player.actions.pending).toStrictEqual({ seq: 0, npcId: id(s), action: 'intimacy', part: 'ass', condom }); expect(items(open)).toStrictEqual(items(s));
  expect(items(ok(open, 'ANSWER_REFUSAL', { choice: 'accept' }))).toStrictEqual(items(s));
  rolls({ act: [0], 'ntr-extra': [0.99, 0.99] }); const forced = ok(open, 'ANSWER_REFUSAL', { choice: 'force' }); expect(forced.player.actions.entries[0].outcome).toBe('forced');
  expect(items(forced).consumables).toStrictEqual([]); expect(items(forced).inventory.map(item => item.defId)).toStrictEqual(['used-condom']); expect(her(forced).condition.parts.ass.load).toBe(0);
  const gone = ok(ok(open, 'DESTROY_ITEM', { itemId: condom }), 'ANSWER_REFUSAL', { choice: 'force' }); expect(gone.player.actions.entries[0].outcome).toBe('forced'); expect(items(gone).inventory).toStrictEqual([]); expect(her(gone).condition.parts.ass.load).toBe(core.NPC_CONDITION.wear.actLoad);
});
it('C3_C04 a request takes a condom as well, and every wrong use is refused', () => {
  const s = edit(clinic(), next => { hold(next, 'condom', 'lust-potion'); her(next).household.notice = 'request'; }), [condom, potion] = items(s).consumables.map(item => item.id), answer = { npcId: id(s), choice: 'accept', part: 'mouth' };
  rolls({ act: [0], 'ntr-extra': [0.99, 0.99] }); const next = ok(s, 'ANSWER_NOTICE', { ...answer, condom }); expect(her(next).condition.parts.mouth.load).toBe(0); expect(items(next).inventory.map(item => item.defId)).toStrictEqual(['used-condom']);
  for (const wrong of [potion, 999, null, '1']) { refused(s, 'ANSWER_NOTICE', { ...answer, condom: wrong }, 'NO_CONDOM'); refused(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'mouth', condom: wrong }, 'NO_CONDOM'); }
  refused(s, 'ANSWER_NOTICE', { npcId: id(s), choice: 'decline', condom }, 'INVALID_COMMAND'); refused(s, 'NPC_ACTION', { npcId: id(s), action: 'talk', condom }, 'INVALID_COMMAND');
});
it('C3_G01 the gift stones move Mind by 5 and count as a rare gift, from the inventory and from the storage', () => {
  for (const [defId, mind] of [['rose-quartz', 55], ['maiden-pearl', 45]] as const) for (const stored of [false, true]) {
    const s = edit(clinic(), next => { const [itemId] = hold(next, defId); if (stored) items(next).storage = [{ item: { id: itemId, defId }, expiresWeek: next.city.world.week + 3 }]; if (stored) items(next).consumables = []; });
    const next = ok(s, 'NPC_ACTION', { npcId: id(s), action: 'gift', itemId: 1 }), plain = edit(s, row => { items(row).consumables = []; items(row).storage = []; items(row).inventory = [{ id: 1, defId: 'rare-necklace' }]; });
    expect([her(next).life.mind, items(next).consumables, items(next).storage]).toStrictEqual([mind, [], []]); expect(feels(next).affection).toBe(feels(ok(plain, 'NPC_ACTION', { npcId: id(s), action: 'gift', itemId: 1 })).affection); expect(core.actionPointsLeft(next)).toBe(core.actionPointsLeft(s) - 1);
  }
});
it('C3_G02 an NPC released while a potion works takes its effect along, and nobody else changes (Review Focus 4)', () => {
  let s = edit(clinic(2), next => { hold(next, 'love-potion', 'berserker-potion'); }); const other = her(s, 1), npcId = id(s); for (const { id: itemId } of items(s).consumables) s = ok(s, 'GIVE_ITEM', { itemId, npcId });
  const left = ok(s, 'RELEASE_NPC', { npcId }); expect(left.npcs.map(npc => npc.condition)).toStrictEqual([other.condition]); expect(lines(end(end(left).next), 'potion')).toStrictEqual([]);
});

const OWNER: [string, string[], string | null, string][] = [
  ['condom', ['rubber', 'rubber'], null, 'spec-2'], ['purple-paint', ['water', 'purple-powder'], null, 'spec-2'], ['magic-condom', ['purple-paint'], 'condom', 'spec-2'], ['dildo', ['steel', 'rubber'], null, 'spec-2'],
  ['black-paint', ['water', 'black-powder'], null, 'spec-2'], ['buttplug', ['black-paint', 'rubber'], null, 'spec-2'], ['gem-buttplug', ['amethyst'], 'buttplug', 'spec-2'], ['book', ['paper', 'paper'], null, 'spec-2'],
  ['magic-book', ['book', 'amethyst'], null, 'spec-2'], ['lust-book', ['book'], 'dildo', 'spec-2'], ['perverse-book', ['book'], 'buttplug', 'spec-2'], ['mindbreak-potion', ['purple-leaf', 'purple-leaf'], null, SHOP], ['love-potion', ['red-leaf', 'purple-leaf'], null, SHOP],
];
it.each(OWNER)('C3_R01 the recipe of %s can be ordered and is delivered', (output, materials, held, tileId) => {
  const s = edit(clinic(), next => { for (const defId of materials) items(next).materials[defId] = (items(next).materials[defId] ?? 0) + 1; if (held) hold(next, held); tile(next, 'plain-1').building!.workers = 0; tile(next, 'spec-2').building = { typeId: 'smithy', level: 1, workers: 1, enabled: true }; });
  const itemId = [...items(s).inventory, ...items(s).consumables][0]?.id; let now = ok(s, 'PLACE_CRAFT_ORDER', { tileId, recipeId: 'make-' + output, ...(held ? { itemId } : {}) });
  expect(items(now).materials).toStrictEqual({}); expect(s.player.purse.moneyMilli - now.player.purse.moneyMilli).toBe(core.CRAFT_TRIAL.fees.fixed[output]); now = end(now).next;
  expect([...items(now).inventory, ...items(now).consumables].map(item => item.defId).concat(Object.keys(items(now).materials))).toContain(output);
});
it('C3_R02 no recipe sells for more than its inputs and its fee', () => {
  const resale = (defId: string) => Math.floor(core.ITEM_CATALOG[defId].basePriceMilli * core.ITEM_TRIAL.resaleBps / 10000); expect(Object.keys(core.RECIPES).filter(key => key.startsWith('make-'))).toHaveLength(20);
  const cost = (key: string, price: (defId: string) => number) => core.RECIPES[key].feeMilli + core.RECIPES[key].inputs.reduce((sum, input) => sum + price(input.defId) * input.count, 0);
  for (const [key, { output }] of Object.entries(core.RECIPES)) {
    expect(resale(output), key).toBeLessThanOrEqual(cost(key, defId => core.ITEM_CATALOG[defId].basePriceMilli));
    // For the recipes of P6-C even inputs that were only worth their resale price give no profit.
    if (key.startsWith('make-') || core.ITEM_CATALOG[output].intimate) expect(resale(output), key).toBeLessThanOrEqual(cost(key, resale));
  }
});
it('C3_A01 five checks for a card with 100 NPCs copy nothing and take less than 5 ms', () => {
  const s = edit(clinic(), next => { hold(next, 'ointment-1', 'ointment-2', 'ointment-3', 'lust-potion'); const one = her(next); one.condition.parts.hand.wear = 80; }), [weak, middle, strong, potion] = items(s).consumables.map(item => item.id), npcId = id(s), at = { expectedRevision: s.city.revision, npcId };
  const many = { ...s, npcs: [...Array.from({ length: 99 }, (_, index) => ({ ...her(s), character: { ...her(s).character, id: 'x' + index } })), her(s)] }, copy = vi.spyOn(globalThis, 'structuredClone');
  const check = () => [weak, middle, strong].map(itemId => careAvailability(many, 'APPLY_CARE', { type: 'APPLY_CARE', ...at, itemId, part: 'hand' })).concat(careAvailability(many, 'SURGERY', { type: 'SURGERY', ...at, tileId: HOSPITAL, part: 'hand' }), giftAvailability(many, { type: 'GIVE_ITEM', ...at, itemId: potion }));
  expect(check()).toStrictEqual([null, null, null, null, null]); const times = Array.from({ length: 21 }, () => { const start = performance.now(); check(); return performance.now() - start; }).sort((a, b) => a - b);
  expect(copy).not.toHaveBeenCalled(); copy.mockRestore(); expect(times[10]).toBeLessThan(5); console.log('C3_CHECK_MS ' + times[10].toFixed(3));
});

const MAX = Number.MAX_SAFE_INTEGER, BROKEN = { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' };
it('C3_F01 a Love Potion never reaches the wages or the post of the closing week', () => {
  const s = succeeded(edit(clinic(), next => {
    hold(next, 'love-potion'); Object.assign(feels(next), { affection: 35, attraction: 40 }); her(next).character.skills.combat = 80; her(next).ntr.letGo = true;
    tile(next, 'service-2').building = { typeId: 'watch-house', level: 1, workers: 0, enabled: true };
  }), 'ASSIGN_NPC', { npcId: id(clinic()), tileId: 'service-2' }).next, dosed = ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }), plain = edit(s, next => { items(next).consumables = []; });
  expect([core.onRoute(dosed, her(dosed)), core.onRoute(plain, her(plain)), feels(dosed).affection]).toStrictEqual([true, false, 45]);
  const a = end(dosed), b = end(plain); expect(a.report).toStrictEqual(b.report); expect(feels(a.closed)).toStrictEqual(feels(b.closed)); expect(a.closed.city.society!.order).toStrictEqual(b.closed.city.society!.order);
});
it('C3_F03 a command is read once as plain data, and a getter never runs', () => {
  const s = clinic(), raw = { type: 'BUY_DRUG', expectedRevision: s.city.revision, tileId: SHOP, defId: 'water' }; let reads = 0, ran = 0;
  const shifty = new Proxy(raw, { get: (target, key) => key === 'defId' && ++reads > 3 ? 'magic-book' : Reflect.get(target, key) as unknown }), r = executeGiftCommand(s, shifty);
  expect(r.success && [items(r.next).materials.water, items(r.next).consumables]).toStrictEqual([1, []]);
  const trap = (type: string) => Object.defineProperty({ expectedRevision: s.city.revision, tileId: SHOP, defId: 'water' }, 'type', { enumerable: true, get: () => { ran++; return type; } });
  expect([giftAvailability(s, trap('BUY_DRUG'))?.code, careAvailability(s, 'BUY_CARE', trap('BUY_CARE'))?.code, ran]).toStrictEqual(['INVALID_COMMAND', 'INVALID_COMMAND', 0]);
  for (const odd of [null, undefined, 'x', [raw], Object.create(raw), { ...raw, [Symbol('s')]: 1 }, { ...raw, extra: 1 }]) expect(giftAvailability(s, odd)?.code).toBe('INVALID_COMMAND');
});
it('C3_F04 a button refuses what the command could not count', () => {
  const s = edit(clinic(), next => { hold(next, 'lust-potion', 'berserker-potion', 'ointment-1', 'fresh-perfume'); her(next).condition.parts.hand.wear = 80; }), [lust, berserker, ointment, perfume] = items(s).consumables.map(item => item.id), npcId = id(s);
  const last = edit(s, next => { items(next).nextItemId = MAX; }), old = { ...s, city: { ...s.city, revision: MAX } }, late = { ...s, city: { ...s.city, world: { ...s.city.world, week: MAX } } };
  const gift = (at: S, type: string, fields: object) => giftAvailability(at, { type, expectedRevision: at.city.revision, ...fields }), care = (at: S, type: 'BUY_CARE' | 'APPLY_CARE' | 'SURGERY', fields: object) => careAvailability(at, type, { type, expectedRevision: at.city.revision, ...fields });
  refused(last, 'BUY_DRUG', { tileId: SHOP, defId: 'condom' }, 'EXECUTION_ERROR'); refused(last, 'BUY_CARE', { tileId: SHOP, defId: 'ointment-1' }, 'EXECUTION_ERROR'); ok(last, 'BUY_DRUG', { tileId: SHOP, defId: 'water' });
  expect(care(last, 'BUY_CARE', { tileId: SHOP, defId: 'ointment-1' })).toStrictEqual(BROKEN);
  expect([gift(old, 'BUY_DRUG', { tileId: SHOP, defId: 'water' }), gift(old, 'GIVE_ITEM', { itemId: lust, npcId }), care(old, 'APPLY_CARE', { itemId: ointment, npcId, part: 'hand' }), care(old, 'SURGERY', { tileId: HOSPITAL, npcId, part: 'hand' })]).toStrictEqual([BROKEN, BROKEN, BROKEN, BROKEN]);
  expect([gift(late, 'GIVE_ITEM', { itemId: berserker, npcId }), care(late, 'APPLY_CARE', { itemId: perfume, npcId, part: null }), gift(late, 'GIVE_ITEM', { itemId: lust, npcId })]).toStrictEqual([BROKEN, BROKEN, null]);
});
it('C3_F05 a condom field without an id is a missing condom, not an act without one', () => {
  const s = edit(clinic(), next => { hold(next, 'condom'); her(next).household.notice = 'request'; });
  refused(s, 'ANSWER_NOTICE', { npcId: id(s), choice: 'accept', part: 'mouth', condom: undefined }, 'NO_CONDOM'); refused(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'mouth', condom: undefined }, 'NO_CONDOM');
  refused(s, 'ANSWER_NOTICE', { npcId: id(s), choice: 'decline', condom: undefined }, 'INVALID_COMMAND');
});
it('C3_F06 the book of this week stays in her history until End Week has read it', () => {
  rolls({ pheromone: [0.45] }); const start = edit(clinic(), next => { hold(next, 'lust-book'); her(next).life.stress = 0; her(next).life.birthWeek = next.city.world.week + 1 - core.P7A_TRIAL.weeksPerYear * 25; });
  const read = ok(start, 'GIVE_ITEM', { itemId: items(start).consumables[0].id, npcId: id(start) }), line = her(read).life.history.recent[0]; let busy = read;
  for (let turn = 0; turn < 12; turn++) busy = succeeded(succeeded(busy, 'ASSIGN_NPC', { npcId: id(busy), tileId: SHOP }).next, 'UNASSIGN_NPC', { npcId: id(busy) }).next;
  expect(line.kind).toBe('Read the Lust Book'); expect(her(busy).life.history.recent[0]).toStrictEqual(line); expect(her(busy).life.history.recent).toHaveLength(20);
  const calm = end(read), worked = end(reload(busy)); expect([her(calm.closed).life.lust, her(worked.closed).life.lust]).toStrictEqual([45, 45]); expect([lines(calm, 'pheromone').length, lines(worked, 'pheromone').length]).toStrictEqual([1, 1]);
  const life = structuredClone(her(busy).life); core.addRecent(life, line.week + 2, 'later'); expect(life.history.recent).not.toContainEqual(line); expect(life.history.recent).toHaveLength(20); expect(life.history.recent[19]).toStrictEqual({ week: line.week + 2, kind: 'later' });
});
it('C3_F07 an open refusal cannot hold a condom that does not exist yet', () => {
  rolls({ act: [0.999] }); const s = edit(clinic(), next => { hold(next, 'condom'); become(next, 'slave'); }), condom = items(s).consumables[0].id, open = ok(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'ass', condom });
  const ahead = structuredClone(open); ahead.player.actions.pending!.condom = items(ahead).nextItemId; expect(core.isLiveCharacterLifeSessionState(ahead)).toBe(false); expect(serializeCharacterLifeSave(ahead).success).toBe(false);
  expect(core.isLiveCharacterLifeSessionState(ok(open, 'DESTROY_ITEM', { itemId: condom }))).toBe(true);
});
it('C3_F08 the public dispatcher reads a command once, so it buys what the button showed', () => {
  const s = edit(clinic(), next => { next.player.purse.moneyMilli = 1_000; }), rich = clinic();
  const shifty = (at: S, target: Record<string, unknown>, key: string, later: unknown) => { let reads = 0; return new Proxy({ expectedRevision: at.city.revision, ...target }, { getOwnPropertyDescriptor: (raw, name) => {
    const field = Reflect.getOwnPropertyDescriptor(raw, name); return name === key && field && ++reads > 1 ? { ...field, value: later } : field; } }); };
  const water = { type: 'BUY_DRUG', tileId: SHOP, defId: 'water' };
  for (const at of [s, rich]) {
    expect(giftAvailability(at, shifty(at, water, 'defId', 'mindbreak-potion'))).toBeNull(); const r = executeCharacterLifeCommand(at, shifty(at, water, 'defId', 'mindbreak-potion'));
    expect(r.success && [items(r.next).materials.water, items(r.next).consumables, at.player.purse.moneyMilli - r.next.player.purse.moneyMilli]).toStrictEqual([1, [], core.ITEM_CATALOG.water.basePriceMilli]);
  }
  const posted = executeCharacterLifeCommand(rich, shifty(rich, { type: 'ASSIGN_NPC', npcId: id(rich), tileId: SHOP }, 'tileId', HOSPITAL)); expect(posted.success && her(posted.next).postTileId).toBe(SHOP);
  expect(careAvailability(rich, 'BUY_CARE', { type: 'BUY_DRUG', expectedRevision: rich.city.revision, tileId: SHOP, defId: 'ointment-1' })?.code).toBe('INVALID_COMMAND');
});
it('C3_F10 the book of last week gives way, and a new line is never the one that goes', () => {
  const busy = (s: S) => { let now = s; for (let turn = 0; turn < 10; turn++) now = succeeded(succeeded(now, 'ASSIGN_NPC', { npcId: id(now), tileId: SHOP }).next, 'UNASSIGN_NPC', { npcId: id(now) }).next; return reload(now); };
  const start = edit(clinic(), next => { hold(next, 'lust-book'); }), week = start.city.world.week, next = busy(end(ok(start, 'GIVE_ITEM', { itemId: items(start).consumables[0].id, npcId: id(start) })).next);
  expect(her(next).life.history.recent).toStrictEqual(Array.from({ length: 20 }, (_, index) => ({ week: week + 1, kind: index % 2 ? 'post-cleared' : 'post-assigned' })));
  const book = { week, kind: 'Read the Lust Book' }, full = edit(start, row => { her(row).life.history.recent = Array.from({ length: 20 }, () => ({ ...book })); });
  const after = her(succeeded(full, 'ASSIGN_NPC', { npcId: id(full), tileId: SHOP }).next).life.history.recent; expect(after).toStrictEqual([...Array.from({ length: 19 }, () => book), { week, kind: 'post-assigned' }]);
  // End Week itself can clear a post before it has read the book.
  const lines = [book, ...Array.from({ length: 19 }, (_, index) => ({ week, kind: 'x' + index }))], life = (closing?: boolean) => { const own = structuredClone(her(start).life); own.history.recent = structuredClone(lines); recordNpcLifeEvent(own, week + 1, 'post-cleared', closing); return own.history.recent[0]; };
  expect([life(true), life()]).toStrictEqual([book, { week, kind: 'x0' }]);
});
// Gives every field once, by descriptor only; any second look at the same thing throws.
const once = <T,>(raw: T): T => {
  if (!raw || typeof raw !== 'object') return raw;
  const seen = new Set<unknown>(), look = <R,>(what: unknown, read: () => R): R => { if (seen.has(what)) throw Error('read twice: ' + String(what)); seen.add(what); return read(); }, never = () => { throw Error('read directly'); };
  return new Proxy(raw, { get: never, has: never, set: never, getPrototypeOf: target => look('(prototype)', () => Reflect.getPrototypeOf(target)), ownKeys: target => look('(keys)', () => Reflect.ownKeys(target)),
    getOwnPropertyDescriptor: (target, key) => look(key, () => { const field = Reflect.getOwnPropertyDescriptor(target, key); return field && 'value' in field ? { ...field, value: Array.isArray(field.value) ? field.value : once(field.value as unknown) } : field; }) });
};
it('C3_F11 a post with an open refusal stays when the command names another tile the second time', () => {
  const s = edit(clinic(), next => { her(next).postTileId = 'field-1'; tile(next, 'field-1').building = { typeId: 'farm', level: 1, workers: 2, enabled: true };
    next.player.actions = { ...core.createPlayerActionLog(next.city.world.week, false), entries: [{ seq: 0, action: 'date', npcId: id(next), outcome: 'refused' }], pending: { seq: 0, npcId: id(next), action: 'date', part: null } }; });
  const go = (tileId: string, later = tileId) => { const r = executeCharacterLifeCommand(s, new Proxy({ type: 'REPLACE', expectedRevision: s.city.revision, tileId, typeId: 'processor' }, { get: (raw, key) => key === 'tileId' ? later : Reflect.get(raw, key) }));
    return r.success ? [r.next.city.tiles.find(row => row.id === 'field-1')!.building!.typeId, r.next.city.tiles.find(row => row.id === 'plain-1')!.building!.typeId] : r.error.code; };
  expect([go('field-1'), go('field-1', 'plain-1'), go('plain-1', 'field-1'), go('plain-1')]).toStrictEqual(['REFUSAL_OPEN', 'REFUSAL_OPEN', ['farm', 'processor'], ['farm', 'processor']]);
});
it('C3_F12 no command of any type is read twice, and none answers differently for it', () => {
  const random = core.createSeededRandom(11), tried = new Set<string>(), accepted = new Set<string>(); let s = clinic(6);
  const go = (raw: unknown) => { const plain = executeCharacterLifeCommand(s, raw); expect(executeCharacterLifeCommand(s, once(raw)), JSON.stringify(raw)).toStrictEqual(plain);
    const type = (raw as { type?: string } | null)?.type; if (type) { tried.add(type); if (plain.success) accepted.add(type); } return plain; };
  for (let step = 0; step < 160; step++) { const r = go(s.city.phase === 'report' ? { type: 'NEXT_WEEK', expectedRevision: s.city.revision } : drawCommand(s, random)); if (r.success) s = r.next; }
  for (const type of ALL_COMMAND_TYPES) go({ type, expectedRevision: s.city.revision });
  expect(ALL_COMMAND_TYPES.filter(type => !tried.has(type))).toStrictEqual([]); process.stdout.write('C3_F12_ACCEPTED ' + JSON.stringify([...accepted]) + '\n'); expect([...accepted]).toEqual(expect.arrayContaining(['ASSIGN_NPC', 'BUILD', 'BUY_DRUG', 'END_WEEK', 'ENACT_LAW', 'NEXT_WEEK', 'REPLACE']));
}, 30_000);
