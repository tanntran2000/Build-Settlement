import { createHash } from 'node:crypto';
import { afterEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { command, populate, stock, succeeded, town } from './acquisition-fixture.js';

const original = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
vi.mock('../../../core/src/world/npc-life.js', async load => {
  const real = await load<typeof import('@haven/core')>(); original.random = real.npcLifeRandom;
  return { ...real, npcLifeRandom: vi.fn(real.npcLifeRandom) };
});
type S = core.CharacterLifeSessionState;
const PARTS = ['hand', 'mouth', 'breast', 'vagina', 'ass'] as const;
const CARE = [['ointment-1', 3000], ['ointment-2', 8000], ['ointment-3', 15000], ['fresh-perfume', 5000], ['rose-perfume', 8000]] as const;
const items = (s: S) => s.city.society!.items, id = (s: S, index = 0) => s.npcs[index].character.id;
const tile = (s: S, tileId: string) => s.city.tiles.find(row => row.id === tileId)!;
function reload(s: S): S {
  const text = serializeCharacterLifeSave(s); if (!text.success) throw Error(text.error.message);
  const loaded = deserializeCharacterLifeSave(text.text); expect(loaded).toStrictEqual({ success: true, state: s });
  if (!loaded.success) throw Error(); return loaded.state;
}
function clinic(count = 1, hospitals = ['service-1'], drugStore = true): S {
  const s = town(42); populate(s, Array<string>(count).fill('estate-2')); const { classes, stocksMilli } = s.city.society!;
  Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000, wheat: 1_000_000 });
  // Each Hospital needs 20 luminaries; the head count of the town stays the same.
  const staff = 20 * hospitals.length; classes.free -= staff - classes.luminaries.common; classes.luminaries.common = staff; stocksMilli.herbs = 1_000_000; s.player.purse.moneyMilli = 100_000;
  for (const tileId of hospitals) tile(s, tileId).building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  if (drugStore) tile(s, 'slum-1').building = { typeId: 'drug-store', level: 1, workers: 0, enabled: true };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false);
  for (const npc of s.npcs) { npc.condition = core.freshCondition(); npc.household.notice = null; npc.life.mind = 20; npc.life.stress = 30; npc.life.arousal = 0; }
  return reload(s);
}
function hold(s: S, ...defIds: string[]): number[] { return defIds.map(defId => { const item = { id: items(s).nextItemId++, defId }; items(s).consumables.push(item); return item.id; }); }
function part(s: S, key: core.SexPart, wear: number, permanent = false, worn = 0, index = 0) { Object.assign(s.npcs[index].condition.parts[key], { wear, permanent, worn }); }
function ok(s: S, type: string, fields: Record<string, unknown>): S { const before = JSON.stringify(s), r = succeeded(s, type, fields); expect(JSON.stringify(s)).toBe(before); return reload(r.next); }
function refused(s: S, type: string, fields: Record<string, unknown>, code: string) {
  const before = JSON.stringify(s), r = command(s, type, fields);
  expect(r.success ? 'success' : r.error.code, type + JSON.stringify(fields)).toBe(code); expect(JSON.stringify(s)).toBe(before);
  if (!r.success) expect(r.error.message).toMatch(/^[A-Z].* .*\.$/);
}
function endWeek(s: S) { const r = succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }); return { report: r.report!, next: ok(r.next, 'NEXT_WEEK', {}) }; }
afterEach(() => { vi.mocked(core.npcLifeRandom).mockImplementation(original.random!); });

it.each(CARE)('D4_B01 buys %s for %i at the Hospital and the Drug Store with the Player\'s Money', (defId, price) => {
  for (const tileId of ['service-1', 'slum-1']) {
    const s = clinic(), want = structuredClone(s); want.player.purse.moneyMilli -= price; want.city.revision++;
    items(want).consumables.push({ id: items(want).nextItemId++, defId });
    expect(ok(s, 'BUY_CARE', { tileId, defId })).toStrictEqual(want);
  }
});
it('D4_B02 refuses a care purchase and keeps the Money, the shelf and the state', () => {
  const s = clinic(), buy = { tileId: 'service-1', defId: 'ointment-1' };
  for (const defId of ['heal-potion-1', 'common-ring', 'missing', 'toString', '__proto__', 7, null]) refused(s, 'BUY_CARE', { ...buy, defId }, 'ITEM_UNKNOWN');
  for (const fields of [{ tileId: 'service-1' }, { ...buy, count: 2 }]) refused(s, 'BUY_CARE', fields, 'INVALID_COMMAND');
  refused(s, 'BUY_CARE', { ...buy, expectedRevision: s.city.revision + 1 }, 'STALE_COMMAND');
  for (const tileId of ['field-1', 'estate-1', 'missing', 7]) refused(s, 'BUY_CARE', { ...buy, tileId }, 'NO_SHOP');
  const edit = (change: (next: S) => void) => { const next = structuredClone(s); change(next); return reload(next); };
  refused(edit(next => { next.player.purse.moneyMilli = 2999; }), 'BUY_CARE', buy, 'NOT_ENOUGH_MONEY');
  ok(edit(next => { next.player.purse.moneyMilli = 3000; }), 'BUY_CARE', buy);
  refused(edit(next => { while (items(next).consumables.length < core.ITEM_TRIAL.consumableCap) hold(next, 'heal-potion-1'); }), 'BUY_CARE', buy, 'INVENTORY_FULL');
  refused(edit(next => { Object.assign(tile(next, 'slum-1').building!, { enabled: false }); }), 'BUY_CARE', { ...buy, tileId: 'slum-1' }, 'NO_SHOP');
  const ended = succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next; refused(ended, 'BUY_CARE', buy, 'FORBIDDEN');
});
const idle: [string, (s: S) => void, string?][] = [['closed', s => Object.assign(tile(s, 'service-1').building!, { enabled: false, workers: 0 })],
  ['short of staff', s => { tile(s, 'service-1').building!.workers = 1; }], ['out of Herbs', s => { s.city.society!.stocksMilli.herbs = 0; }, 'NO_HERBS'], ['out of Gold', s => { stock(s).gold = 0; }]];
it.each(idle)('D4_B03 a Hospital %s sells no care and operates on nobody', (_name, change, surgery = 'NO_SHOP') => {
  const s = clinic(); part(s, 'hand', 80); change(s); const now = reload(s);
  refused(now, 'BUY_CARE', { tileId: 'service-1', defId: 'ointment-1' }, 'NO_SHOP'); refused(now, 'SURGERY', { tileId: 'service-1', npcId: id(now), part: 'hand' }, surgery);
});

it.each([['ointment-1', 70], ['ointment-2', 60], ['ointment-3', 45]] as const)('D4_A01 %s takes wear 80 to %i, once, on one part', (defId, wear) => {
  const s = clinic(); for (const key of PARTS) part(s, key, 80, false, 2); const [itemId, spare] = hold(s, defId, defId), week = s.city.world.week;
  const now = reload(s), want = structuredClone(now); want.city.revision++; items(want).consumables = [{ id: spare, defId }];
  Object.assign(want.npcs[0].condition.parts.breast, { wear, worn: 0, careWeek: week });
  const next = ok(now, 'APPLY_CARE', { itemId, npcId: id(now), part: 'breast' });
  expect(next).toStrictEqual(want); expect(core.actionPointsLeft(next)).toBe(core.actionPointsLeft(now));
});
it.each([['ointment-1', 90, 80, true], ['ointment-1', 78, 75, true], ['ointment-2', 90, 75, true], ['ointment-3', 100, 65, false], ['ointment-3', 75, 40, false]] as const)(
  'D4_A02 %s on a permanent part at %i leaves %i, permanent %s', (defId, before, after, permanent) => {
    const s = clinic(); part(s, 'vagina', before, true); const [itemId] = hold(s, defId), now = reload(s);
    expect(ok(now, 'APPLY_CARE', { itemId, npcId: id(now), part: 'vagina' }).npcs[0].condition.parts.vagina).toStrictEqual({ wear: after, worn: 0, permanent, load: 0, careWeek: now.city.world.week });
  });
it('D4_A03 one ointment for each part a week: another part works now, the same part works next week', () => {
  const s = clinic(); part(s, 'hand', 80); part(s, 'mouth', 5); part(s, 'ass', 90, false, 3); const [first, second, third] = hold(s, 'ointment-1', 'ointment-2', 'ointment-1'), npcId = id(s);
  let now = ok(reload(s), 'APPLY_CARE', { itemId: first, npcId, part: 'hand' });
  refused(now, 'APPLY_CARE', { itemId: second, npcId, part: 'hand' }, 'CARE_USED');
  now = ok(now, 'APPLY_CARE', { itemId: second, npcId, part: 'mouth' }); expect(now.npcs[0].condition.parts.mouth.wear).toBe(0);
  now = endWeek(now).next; const { wear } = now.npcs[0].condition.parts.hand;
  expect(ok(now, 'APPLY_CARE', { itemId: third, npcId, part: 'hand' }).npcs[0].condition.parts.hand.wear).toBe(wear - 10);
  const kept = clinic(); part(kept, 'ass', 90, false, 3); const [weak] = hold(kept, 'ointment-1'), held = reload(kept);
  expect(ok(held, 'APPLY_CARE', { itemId: weak, npcId, part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 80, worn: 3 });
  const edge = clinic(); part(edge, 'ass', 95, false, 3); const [edgeItem] = hold(edge, 'ointment-2');
  expect(ok(reload(edge), 'APPLY_CARE', { itemId: edgeItem, npcId: id(edge), part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 75, worn: 3 });
});
it.each([['fresh-perfume', 'pleasant'], ['rose-perfume', 'alluring']] as const)('D4_A04 %s lasts four weeks, and the fifth week shows her natural scent', (defId, scent) => {
  const s = clinic(); for (const key of PARTS) part(s, key, 95); s.player.purse.moneyMilli = 0; const [itemId, other] = hold(s, defId, defId === 'fresh-perfume' ? 'rose-perfume' : 'fresh-perfume'), npcId = id(s);
  let now = reload(s); expect(core.npcScent(now.npcs[0], false)).toBe('heavy');
  now = ok(now, 'APPLY_CARE', { itemId, npcId, part: null }); const week = now.city.world.week;
  expect(now.npcs[0].condition.perfume).toStrictEqual({ kind: defId.split('-')[0], untilWeek: week + 3 });
  const swapped = ok(now, 'APPLY_CARE', { itemId: other, npcId, part: null }); expect(core.npcScent(swapped.npcs[0], false)).toBe(scent === 'pleasant' ? 'alluring' : 'pleasant'); expect(items(swapped).consumables).toStrictEqual([]);
  for (const at of [0, 1, 2, 3, 4]) { expect([now.city.world.week, core.npcScent(now.npcs[0], false)]).toStrictEqual([week + at, at < 4 ? scent : 'heavy']); if (at < 4) now = endWeek(now).next; }
  expect(now.npcs[0].condition.perfume).toBeNull();
});
it('D4_A05 every refused treatment keeps the item, the Money and the state', () => {
  const s = clinic(2); part(s, 'hand', 80); part(s, 'hand', 80, false, 0, 1); part(s, 'ass', 75, true); const [ointment, strong, perfume, potion, weakII] = hold(s, 'ointment-1', 'ointment-3', 'fresh-perfume', 'heal-potion-1', 'ointment-2');
  const now = reload(s), npcId = id(now), apply = { itemId: ointment, npcId, part: 'hand' };
  for (const fields of [{ itemId: ointment, npcId }, { ...apply, extra: 1 }, { ...apply, part: 'leg' }, { ...apply, part: 7 }, { ...apply, part: undefined }, { ...apply, part: null }, { itemId: perfume, npcId, part: 'hand' }]) refused(now, 'APPLY_CARE', fields, 'INVALID_COMMAND');
  refused(now, 'APPLY_CARE', { ...apply, expectedRevision: now.city.revision - 1 }, 'STALE_COMMAND');
  for (const npc of ['nobody', 'player', 7, null]) refused(now, 'APPLY_CARE', { ...apply, npcId: npc }, 'UNKNOWN_NPC');
  for (const itemId of [potion, 999, '1', null]) refused(now, 'APPLY_CARE', { ...apply, itemId }, 'ITEM_UNKNOWN');
  refused(now, 'APPLY_CARE', { ...apply, part: 'mouth' }, 'NO_NEED'); refused(now, 'APPLY_CARE', { ...apply, part: 'ass' }, 'NO_NEED');
  refused(now, 'APPLY_CARE', { ...apply, itemId: weakII, part: 'ass' }, 'NO_NEED');
  expect(ok(now, 'APPLY_CARE', { itemId: strong, npcId, part: 'ass' }).npcs[0].condition.parts.ass).toMatchObject({ wear: 40, permanent: false });
  for (const itemId of [ointment, perfume]) refusedUse(now, itemId);
  const open = structuredClone(now); open.player.actions.entries = [{ seq: 0, action: 'date', npcId, outcome: 'refused' }]; open.player.actions.pending = { seq: 0, action: 'date', npcId, part: null };
  const pending = reload(open);
  refused(pending, 'APPLY_CARE', apply, 'REFUSAL_OPEN'); refused(pending, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' }, 'REFUSAL_OPEN');
  ok(pending, 'APPLY_CARE', { itemId: perfume, npcId: id(pending, 1), part: null }); ok(pending, 'BUY_CARE', { tileId: 'service-1', defId: 'ointment-1' });
  ok(pending, 'SURGERY', { tileId: 'service-1', npcId: id(pending, 1), part: 'hand' });
  const ended = succeeded(now, 'END_WEEK', { expectedWeek: now.city.world.week }).next;
  refused(ended, 'APPLY_CARE', apply, 'FORBIDDEN'); refused(ended, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' }, 'FORBIDDEN');
});
function refusedUse(s: S, itemId: number) { const before = JSON.stringify(s), r = command(s, 'USE_CONSUMABLE', { itemId }); expect(r.success ? '' : r.error.code).toBe('ITEM_UNKNOWN'); expect(JSON.stringify(s)).toBe(before); }

it('D4_S01 surgery heals one part for 20 Money and Stress 10', () => {
  for (const [wear, permanent, worn, stress, after] of [[100, true, 0, 30, 40], [80, false, 3, 95, 100], [1, false, 0, 0, 10]] as const) {
    const s = clinic(); for (const key of PARTS) part(s, key, wear, permanent, worn); s.npcs[0].condition.parts.ass.load = 4; s.npcs[0].life.stress = stress;
    const now = reload(s), want = structuredClone(now), npc = want.npcs[0]; want.city.revision++; want.player.purse.moneyMilli -= 20_000; npc.life.stress = after;
    npc.condition.surgeryWeek = now.city.world.week; Object.assign(npc.condition.parts.ass, { wear: 0, permanent: false, worn: 0 });
    expect(ok(now, 'SURGERY', { tileId: 'service-1', npcId: id(now), part: 'ass' })).toStrictEqual(want);
  }
});
it('D4_S02 the patient misses her post for that week only: no bonus, no everyday harassment', () => {
  const s = clinic(), npcId = id(s); tile(s, 'field-1').building = { typeId: 'farm', level: 1, workers: 1, enabled: true };
  s.npcs[0].character.skills.management = 80; stock(s).wheat = 0; stock(s).food = 100_000; s.player.purse.moneyMilli = 20_000; part(s, 'hand', 100, true);
  const rolled: string[] = []; vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => { rolled.push(salt); return original.random!(seed, salt); });
  const posted = ok(reload(s), 'ASSIGN_NPC', { npcId, tileId: 'field-1' }), week = posted.city.world.week, bonus = (now: S) => core.buildItemWeekContext(now).posts['field-1'].members[0].skills?.management;
  const patient = ok(posted, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  expect([bonus(posted), bonus(patient)]).toStrictEqual([80, undefined]);
  const harassed = (now: S) => { rolled.length = 0; const r = endWeek(now); return { ...r, count: rolled.filter(salt => salt === `harass:${now.city.world.week}:${npcId}`).length }; };
  const working = harassed(posted), away = harassed(patient); expect([working.count, away.count]).toStrictEqual([1, 0]);
  expect(away.report.after.wheat).toBeLessThan(working.report.after.wheat);
  expect([away.next.city.world.week, away.next.npcs[0].postTileId, away.next.npcs[0].condition.surgeryWeek, bonus(away.next)]).toStrictEqual([week + 1, 'field-1', week, 80]);
  expect(harassed(away.next).count).toBe(1);
});
it('D4_S03 one patient for each operating Hospital a week, and a place for one operation only', () => {
  const s = clinic(3, ['service-1', 'service-2']); for (const index of [0, 1, 2]) for (const key of PARTS) part(s, key, 80, false, 0, index);
  const two = reload(s), cut = (now: S, index: number, tileId = 'service-1', key = 'hand') => ({ tileId, npcId: id(now, index), part: key });
  const first = ok(two, 'SURGERY', cut(two, 0)); refused(first, 'SURGERY', cut(first, 0, 'service-2', 'ass'), 'CARE_USED');
  const second = ok(first, 'SURGERY', cut(first, 1)); refused(second, 'SURGERY', cut(second, 2, 'service-2'), 'HOSPITAL_FULL');
  ok(endWeek(second).next, 'SURGERY', cut(second, 2, 'service-2'));
  const one = structuredClone(first); Object.assign(tile(one, 'service-2').building!, { enabled: false, workers: 0 }); refused(reload(one), 'SURGERY', cut(one, 1), 'HOSPITAL_FULL');
});
it('D4_S04 every refused operation keeps the Money and the state', () => {
  const s = clinic(); part(s, 'hand', 80); const now = reload(s), npcId = id(now), cut = { tileId: 'service-1', npcId, part: 'hand' };
  for (const fields of [{ npcId, part: 'hand' }, { ...cut, part: null }, { ...cut, part: 'leg' }, { ...cut, extra: 1 }]) refused(now, 'SURGERY', fields, 'INVALID_COMMAND');
  refused(now, 'SURGERY', { ...cut, expectedRevision: -1 }, 'STALE_COMMAND'); refused(now, 'SURGERY', { ...cut, npcId: 'nobody' }, 'UNKNOWN_NPC');
  for (const tileId of ['slum-1', 'field-1', 'missing']) refused(now, 'SURGERY', { ...cut, tileId }, 'NO_SHOP');
  refused(now, 'SURGERY', { ...cut, part: 'mouth' }, 'NO_NEED');
  const poor = structuredClone(now); poor.player.purse.moneyMilli = 19_999; refused(reload(poor), 'SURGERY', cut, 'NOT_ENOUGH_MONEY');
});
it('D4_S05 a patient with items and perfume leaves cleanly and frees the Hospital place (Review Focus 2)', () => {
  const s = clinic(2, ['service-1'], false); Object.assign(stock(s), { wood: 1_000_000, iron: 1_000_000 });
  const made = core.generateNpc(42, 1, 'slave-market', 0); made.npc.household.home = 'estate-2'; made.npc.condition = core.freshCondition(); s.npcs[0] = made.npc; s.profiles[0] = made.profile;
  for (const index of [0, 1]) part(s, 'hand', 80, false, 0, index);
  const [perfume] = hold(s, 'fresh-perfume'), npcId = id(s), other = id(s, 1); items(s).equipped[npcId] = { ring: { id: items(s).nextItemId++, defId: 'common-ring-npc' } };
  let now = ok(reload(s), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }); now = ok(now, 'APPLY_CARE', { itemId: perfume, npcId, part: null }); now = ok(now, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  refused(now, 'SURGERY', { tileId: 'service-1', npcId: other, part: 'hand' }, 'HOSPITAL_FULL');
  const price = core.npcSellMilli(now.npcs[0]), gold = stock(now).gold, sold = ok(now, 'SELL_NPC', { npcId });
  expect(stock(sold).gold - gold).toBe(price); expect(sold.npcs.map(npc => npc.character.id)).toStrictEqual([other]);
  expect(items(sold).equipped).toStrictEqual({}); expect(items(sold).inventory.map(row => row.defId)).toStrictEqual(['common-ring-npc']); expect(items(sold).storage).toStrictEqual([]);
  ok(endWeek(sold).next, 'SURGERY', { tileId: 'service-1', npcId: other, part: 'hand' }); ok(sold, 'SURGERY', { tileId: 'service-1', npcId: other, part: 'hand' });
});
it('D4_P04 shop offers, lots and rivals stay as they were for 50 seeds', () => {
  const rows = Array.from({ length: 50 }, (_, seed) => { const { stock: shop, lots } = drawn(seed); return [shop, lots]; });
  expect(rows.flat(2).length).toBeGreaterThan(300); expect(createHash('sha256').update(JSON.stringify(rows)).digest('hex')).toBe('08c22150fc542a1b5cba0b62c7a8d309cdef4f0d04686f92e36a27bcf2819b78');
});
function drawn(seed: number) {
  const s = town(seed); for (const [tileId, typeId] of [['service-1', 'guild'], ['spec-2', 'auction-house'], ['slum-1', 'slave-market']] as const) tile(s, tileId).building = { typeId, level: 1, workers: 0, enabled: true };
  return succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next.city.society!.acquisition;
}
it.each(['harassment', 'encounter'] as const)('D4_S06 surgery keeps and resolves an already planned %s that week (Correction 4.7)', kind => {
  const s = clinic(), npc = s.npcs[0], npcId = id(s), week = s.city.world.week;
  Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  npc.body = {}; npc.ntr = core.emptyNtr(); npc.ntr.boundaries.strangers = { harassment: true, encounter: true };
  npc.ntr.planned = { week, kind, laneId: 'strangers', venue: kind === 'harassment' ? 'post' : 'slum', part: 'mouth', absent: kind === 'encounter' };
  part(s, 'hand', 100, true); tile(s, 'field-1').building = { typeId: 'farm', level: 1, workers: 1, enabled: true };
  (npc.postTileId = 'field-1', Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId); npc.life.working = true;
  const now = reload(s), planned = structuredClone(now.npcs[0].ntr.planned);
  const patient = ok(now, 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  expect(patient.npcs[0].ntr.planned).toStrictEqual(planned);
  expect(core.buildItemWeekContext(patient).posts['field-1'].members[0].skills).toBeUndefined();
  const rolled: string[] = [];
  vi.mocked(core.npcLifeRandom).mockImplementation((seed, salt) => { rolled.push(salt); return salt.startsWith('ntr-plan:') || salt.startsWith('ntr-extra:') ? () => 0.999999 : original.random!(seed, salt); });
  const after = endWeek(patient).next.npcs[0], act = kind === 'harassment' ? core.NPC_NTR.body.harassmentParts.mouth : core.NPC_NTR.body.intimacyAct.mouth;
  expect(after.body.mouth?.acts[act]?.strangers).toBe(1);
  expect(after.body.mouth?.how).toStrictEqual({ together: 0, cheating: 0, shared: 1 });
  expect(after.ntr.planned).toBeNull();
  expect(rolled).not.toContain('harass:' + week + ':' + npcId);
});
it('D4_S07 releasing a perfumed patient returns equipment and frees the next week Hospital place (Review Focus 2)', () => {
  const s = clinic(2, ['service-1'], false), npcId = id(s), other = id(s, 1);
  for (const index of [0, 1]) part(s, 'hand', 80, false, 0, index);
  s.npcs[0].condition.perfume = { kind: 'rose', untilWeek: s.city.world.week + 3 };
  items(s).equipped[npcId] = { ring: { id: items(s).nextItemId++, defId: 'common-ring-npc' } };
  const now = ok(reload(s), 'SURGERY', { tileId: 'service-1', npcId, part: 'hand' });
  const gold = stock(now).gold, released = ok(now, 'RELEASE_NPC', { npcId });
  expect(stock(released).gold).toBe(gold);
  expect(released.npcs.map(npc => npc.character.id)).toStrictEqual([other]);
  expect(released.profiles.some(profile => profile.id === npcId)).toBe(false);
  expect(items(released).equipped).toStrictEqual({});
  expect(items(released).inventory.map(row => row.defId)).toStrictEqual(['common-ring-npc']); expect(items(released).storage).toStrictEqual([]);
  expect(released.npcs.every(npc => npc.condition.perfume === null && npc.condition.surgeryWeek === null)).toBe(true);
  ok(endWeek(released).next, 'SURGERY', { tileId: 'service-1', npcId: other, part: 'hand' });
});
it.each([[999, 1, []], [1000, 1, ['service-1']], [1999, 1, ['service-1']], [999, 2, []], [1000, 2, ['service-2']], [1999, 2, ['service-2']], [2000, 1, ['service-1', 'service-2']], [2000, 2, ['service-1']], [2999, 2, ['service-1']], [3000, 2, ['service-1', 'service-2']]] as const)(
  'D4_S08 with %i Herbs and a first Hospital of level %i, surgery is done only at %j; the others fail for lack of Herbs', (herbs, level, open) => {
    const s = clinic(3, ['service-1', 'service-2']); s.city.society!.stocksMilli.herbs = herbs; for (const index of [0, 1, 2]) part(s, 'hand', 80, false, 0, index);
    if (level === 2) { const { classes } = s.city.society!; classes.free -= 20; classes.luminaries.common += 20; for (const tileId of ['field-1', 'plain-1']) Object.assign(tile(s, tileId).building!, { enabled: false, workers: 0 }); Object.assign(tile(s, 'service-1').building!, { level, workers: core.buildingWorkerCap('hospital', level) }); }
    let now = reload(s); const cut = (tileId: string, index: number) => ({ tileId, npcId: id(now, index), part: 'hand' });
    const failed = (tileId: string, index: number) => { const r = command(now, 'SURGERY', cut(tileId, index)); refused(now, 'SURGERY', cut(tileId, index), 'NO_HERBS'); expect(!r.success && r.error.message).toBe('Surgery failed: this Hospital is short of Herbs.'); };
    for (const tileId of ['service-2', 'service-1']) if (!(open as readonly string[]).includes(tileId)) failed(tileId, 0);
    open.forEach((tileId, index) => { now = ok(now, 'SURGERY', cut(tileId, index)); });
    expect(now.player.purse.moneyMilli).toBe(100_000 - 20_000 * open.length); expect(now.city.society!.stocksMilli.herbs).toBe(herbs);
    if (open.length) refused(now, 'SURGERY', cut(open[0]!, 2), 'HOSPITAL_FULL');
    if (open.length === 1) failed(open[0] === 'service-1' ? 'service-2' : 'service-1', 1);
    // The report of the week names the same Hospitals as idle.
    expect(endWeek(now).report.outside!.hospitalsIdle).toStrictEqual(['service-1', 'service-2'].filter(tileId => !(open as readonly string[]).includes(tileId)));
  });
