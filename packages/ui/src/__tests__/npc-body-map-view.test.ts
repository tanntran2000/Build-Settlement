import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { careActions, npcBodyMapView } from '../npc-body-map-view.js';

type S = core.CharacterLifeSessionState;
const ids = ['mouth', 'armpit', 'breast', 'belly', 'hand', 'ass', 'vagina', 'leg'];
function game(hospitals: string[] = []): S {
  const s = town(42); populate(s, ['estate-2', 'estate-2']); const society = s.city.society!, staff = 20 * hospitals.length;
  Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000 }); society.stocksMilli.herbs = 1_000_000; s.player.purse.moneyMilli = 100_000;
  society.classes.free -= staff - society.classes.luminaries.common; society.classes.luminaries.common = staff;
  for (const id of hospitals) s.city.tiles.find(tile => tile.id === id)!.building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); for (const npc of s.npcs) npc.condition = core.freshCondition();
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); return s;
}
const who = (s: S) => s.npcs[0].character.id, view = (s: S) => npcBodyMapView(s, who(s))!, region = (s: S, id: string) => view(s).regions.find(row => row.id === id)!;
const hold = (s: S, ...defIds: string[]) => { const { items } = s.city.society!; for (const defId of defIds) items.consumables.push({ id: items.nextItemId++, defId }); };
const shown = (s: S, part: core.SexPart | null) => careActions(s, who(s), part).map(({ label, reason }) => [label, reason]);

it('D5_M01 has eight regions; only the five wear parts have a level', () => {
  const s = game(); expect(view(s).regions.map(row => row.id)).toStrictEqual(ids); expect(npcBodyMapView(s, 'nobody')).toBeNull();
  for (const row of view(s).regions) {
    expect(row.level, row.id).toStrictEqual(['armpit', 'belly', 'leg'].includes(row.id) ? null : { index: 1, label: 'Fresh', wear: 0 });
    // A 44 px target stays inside the 240 × 420 frame.
    expect(row.x * 2.4 - 22).toBeGreaterThanOrEqual(0); expect(row.x * 2.4 + 22).toBeLessThanOrEqual(240); expect(row.y * 4.2 - 22).toBeGreaterThanOrEqual(0); expect(row.y * 4.2 + 22).toBeLessThanOrEqual(420);
  }
  const { regions } = view(s); for (const a of regions) for (const b of regions) if (a !== b) expect(Math.max(Math.abs(a.x - b.x) * 2.4, Math.abs(a.y - b.y) * 4.2), a.id + ' ' + b.id).toBeGreaterThanOrEqual(44);
});
it('D5_M02 counts down the weeks and says when rest no longer helps', () => {
  const s = game(), { hand } = s.npcs[0].condition.parts; expect(region(s, 'hand').warning).toBeNull(); hand.wear = 80;
  for (const [worn, text] of [[0, null], [1, '3 more weeks without rest will make this permanent.'], [2, '2 more weeks without rest will make this permanent.'], [3, '1 more week without rest will make this permanent.']] as const) { hand.worn = worn; expect(region(s, 'hand').warning).toBe(text); }
  Object.assign(hand, { worn: 0, permanent: true }); expect(region(s, 'hand')).toMatchObject({ warning: 'Rest will not heal this. It needs Ointment III or surgery.', level: { index: 4, label: 'Worn', wear: 80 } });
});
it('D5_M03 lists marks, scent, perfume and missing clothes', () => {
  const s = game(), npc = s.npcs[0]; expect(view(s)).toMatchObject({ badges: [], scent: 'Pleasant' });
  npc.condition.marks = [{ region: 'leg', kind: 'bruise', untilWeek: 5 }, { region: 'leg', kind: 'scratch', untilWeek: 6 }]; expect(region(s, 'leg').marks).toStrictEqual(['Bruise, through week 5', 'Scratch, through week 6']); expect(region(s, 'hand').marks).toStrictEqual([]);
  npc.condition.perfume = { kind: 'rose', untilWeek: 7 }; npc.condition.basics = { rags: false, bra: false, panties: false };
  expect(view(s)).toMatchObject({ badges: ['Naked'], scent: 'Alluring (Rose perfume, through week 7)' });
  npc.condition.basics.rags = true; expect(view(s).badges).toStrictEqual(['Braless', 'Pantieless']); npc.condition.basics.bra = true; expect(view(s).badges).toStrictEqual(['Pantieless']);
});
it('D5_M04 offers owned ointments with the reason that the game gives', () => {
  const s = game(); expect(shown(s, 'hand')).toStrictEqual([]); hold(s, 'ointment-1', 'ointment-1', 'ointment-3', 'rose-perfume');
  expect(shown(s, 'hand')).toStrictEqual([['Use Ointment I (2)', 'This ointment would not help here.'], ['Use Ointment III (1)', 'This ointment would not help here.']]);
  s.npcs[0].condition.parts.hand.wear = 60; expect(shown(s, 'hand')).toStrictEqual([['Use Ointment I (2)', null], ['Use Ointment III (1)', null]]);
  s.npcs[0].condition.parts.hand.careWeek = s.city.world.week; expect(shown(s, 'hand')[0][1]).toBe('This part was already treated this week.');
  expect(shown(s, null)).toStrictEqual([['Use Rose Perfume (1)', null]]);
});
it('D5_M05 lets each Hospital answer for itself, so the one short of Herbs says so', () => {
  const s = game(['service-1', 'service-2']), rows = () => shown(s, 'mouth').map(row => row[1]); s.npcs[0].condition.parts.mouth.wear = 90;
  expect(shown(s, 'mouth').map(row => row[0])).toStrictEqual(['Surgery at service-1 · 20 Money', 'Surgery at service-2 · 20 Money']); expect(rows()).toStrictEqual([null, null]);
  s.city.society!.stocksMilli.herbs = 1000; expect(rows()).toStrictEqual([null, 'Surgery failed: this Hospital is short of Herbs.']);
  s.city.society!.stocksMilli.herbs = 1_000_000; s.player.purse.moneyMilli = 19_999; expect(rows()).toStrictEqual(['Not enough Money.', 'Not enough Money.']);
  expect(shown(s, null)).toStrictEqual([]);
});
it('D5_M06 reading the map changes nothing', () => {
  const s = game(['service-1']); hold(s, 'ointment-2', 'fresh-perfume'); s.npcs[0].condition.parts.ass.wear = 70; const before = JSON.stringify(s);
  view(s); careActions(s, who(s), 'ass'); careActions(s, who(s), null); expect(JSON.stringify(s)).toBe(before);
});
