import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
import { allGearLine, gearLine, intimateLines } from '../items-view.js';
import { npcBodyMapView } from '../npc-body-map-view.js';
import { describeSections } from '../npc-descriptions.js';

type S = core.CharacterLifeSessionState;
// Light (Mind 20) and obedience 50, unless a test says otherwise.
function game() {
  const s = town(42); populate(s, ['estate-2']); Object.assign(stock(s), { gold: 1_000_000, food: 1_000_000 });
  const npc = s.npcs[0]; npc.condition = core.freshCondition(); npc.life.mind = 20; npc.household.obedience = 50;
  s.player.actions = core.createPlayerActionLog(s.city.world.week, false); expect(core.isLiveCharacterLifeSessionState(s)).toBe(true); return s;
}
const wear = (s: S, slot: core.Slot, defId: string, weeks = 0) => {
  const { items } = s.city.society!, { condition, character: { id } } = s.npcs[0], itemId = items.nextItemId++;
  items.equipped[id] = { ...items.equipped[id], [slot]: { id: itemId, defId } }; if (weeks) condition.gear[slot as core.GearSlot] = { itemId, weeks };
  return items.equipped[id][slot]!;
};
const line = (s: S, defId: string) => gearLine(s, s.npcs[0].character.id, Object.values(s.city.society!.items.equipped[s.npcs[0].character.id] ?? {}).find(item => item.defId === defId) ?? { id: s.city.society!.items.nextItemId, defId });
const region = (s: S, id: string) => npcBodyMapView(s, s.npcs[0].character.id)!.regions.find(row => row.id === id)!;

it('C4_V01 says what a piece would do to this NPC in a week', () => {
  const s = game(), { name } = s.npcs[0].character;
  expect(line(s, 'dildo')).toBe(`Alone on ${name}: Arousal +2 a week · Stress +2 a week · may take it off (about 25%)`);
  expect(line(s, 'lace-bra')).toBe(`Alone on ${name}: Stress +1 a week · may take it off (about 25%)`);
  expect(line(s, 'mouth-gag')).toBe(`Alone on ${name}: Arousal +1 a week · Stress +2 a week · Obedience +1 a week · may take it off (about 25%)`);
  s.npcs[0].life.mind = 80; expect(line(s, 'dildo')).toBe(`Alone on ${name}: Arousal +3 a week`); expect(line(s, 'lace-bra')).toBe(`Alone on ${name}: no weekly change`);
  expect(line(s, 'common-ring-npc')).toBeNull(); expect(gearLine(s, s.player.character.id, { id: 1, defId: 'dildo' })).toBeNull();
});
it('C4_V02 a piercing she already wears shows its risen value', () => {
  const s = game(), { name } = s.npcs[0].character; s.npcs[0].life.mind = 80; expect(line(s, 'gem-barbell')).toBe(`Alone on ${name}: Arousal +1 a week`);
  wear(s, 'nipple', 'gem-barbell', 8); expect(line(s, 'gem-barbell')).toBe(`Alone on ${name}: Arousal +3 a week`);
});
it('C4_V03 names the kind of every intimate item and of no other item', () => {
  const lines = (id: string) => intimateLines(core.ITEM_CATALOG[id]);
  expect(lines('gem-barbell')).toStrictEqual(['Piercing · Arousal 1 a week, rising to 5']); expect(lines('mouth-gag')).toStrictEqual(['Toy · Arousal 2 a week']);
  expect(lines('silk-panties')).toStrictEqual(['Sensual underwear · Beauty 6 · Consent +2 for Intimacy']); expect(lines('used-condom')).toStrictEqual(['Keepsake · Arousal 1 a week']);
  for (const [id, item] of Object.entries(core.ITEM_CATALOG)) expect(lines(id).length, id).toBe(item.intimate ? 1 : 0);
});
it('C4_V04 the region card names what she wears there', () => {
  const s = game(); for (const id of ['breast', 'vagina', 'ass', 'mouth', 'hand', 'leg']) expect(region(s, id).worn, id).toBeNull();
  wear(s, 'nipple', 'nipple-ring'); wear(s, 'vagina', 'dildo'); wear(s, 'anus', 'buttplug'); wear(s, 'mouth', 'mouth-gag'); wear(s, 'bra', 'satin-bra'); wear(s, 'panties', 'silk-panties');
  expect(['breast', 'vagina', 'ass', 'mouth', 'hand', 'leg'].map(id => region(s, id).worn)).toStrictEqual(['Nipple Ring and Satin Bra', 'Dildo and Silk Panties', 'Buttplug', 'Mouth Gag', null, null]);
});
it('C4_V05 warns in the third week and tells from the fourth that the part does not rest', () => {
  const soon = 'Another week will start to wear this part.', long = (count: number) => `She has worn it for ${count} weeks in a row. This part will not rest until it comes off.`;
  for (const [closed, text] of [[0, null], [1, null], [2, soon], [3, long(4)], [11, long(12)]] as const) {
    const s = game(); wear(s, 'anus', 'buttplug', closed); expect(region(s, 'ass').gearWarning, `${closed} closed weeks`).toBe(text); expect(region(s, 'vagina').gearWarning).toBeNull();
  }
  const s = game(); wear(s, 'panties', 'lace-panties'); s.npcs[0].condition.gear.vagina = { itemId: 1, weeks: 9 }; expect(region(s, 'vagina').gearWarning).toBeNull();
  const capped = game(); wear(capped, 'anus', 'buttplug', 2); capped.npcs[0].condition.parts.ass.wear = 74;
  expect(region(capped, 'ass').gearWarning).toBe('From next week this part will not rest until it comes off.');
});
it('C4_V06 the outfit text names sensual underwear only when it shows', () => {
  const s = game(), npc = s.npcs[0], { basics } = npc.condition, phrase = () => core.wornOutfitPhrase(s, npc);
  const text = () => describeSections(s, npc, s.profiles.find(row => row.id === npc.character.id)!).find(row => row.id === 'outfit')!.text;
  wear(s, 'bra', 'lace-bra'); expect(phrase()).toBe('rags'); basics.rags = false; expect(phrase()).toBe('only the Lace Bra and panties'); expect(text()).toContain('She wears only the Lace Bra and panties');
  Object.assign(basics, { bra: false, panties: false }); expect(phrase()).toBe('only the Lace Bra'); wear(s, 'panties', 'silk-panties'); expect(phrase()).toBe('only the Lace Bra and the Silk Panties');
  wear(s, 'top', 'common-top-npc'); expect(phrase()).toBe("only the Retainer's Plain Top and the Silk Panties");
});
it('C4_V16 each Gem Barbell uses its own history before and after replacement', () => {
  const s = game(), npc = s.npcs[0], { id, name } = npc.character; npc.life.mind = 80;
  const worn = wear(s, 'nipple', 'gem-barbell', 16), items = s.city.society!.items, spare = { id: items.nextItemId++, defId: 'gem-barbell' };
  items.inventory.push(spare); const before = JSON.stringify(s);
  expect(gearLine(s, id, worn)).toBe(`Alone on ${name}: Arousal +5 a week`);
  expect(gearLine(s, id, spare)).toBe(`Alone on ${name}: Arousal +1 a week`); expect(JSON.stringify(s)).toBe(before);
  const result = executeCharacterLifeCommand(s, { type: 'EQUIP_ITEM', expectedRevision: s.city.revision, characterId: id, itemId: spare.id });
  expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
  expect(result.next.city.society!.items.equipped[id].nipple).toEqual(spare);
  expect(gearLine(result.next, id, spare)).toBe(`Alone on ${name}: Arousal +1 a week`);
});
it('C4_V17 one combined line follows gearWeek caps and rounding, with one shared chance', () => {
  const s = game(), npc = s.npcs[0], { id, name } = npc.character;
  expect(allGearLine(s, id)).toBeNull(); expect(allGearLine(s, s.player.character.id)).toBeNull();
  const pieces = [wear(s, 'nipple', 'gem-barbell', 16), wear(s, 'anus', 'gem-buttplug'), wear(s, 'vagina', 'dildo'), wear(s, 'mouth', 'mouth-gag')];
  for (const [mind, arousal, stress] of [[80, 8, 0], [20, 7, 6]] as const) {
    npc.life.mind = mind; const values = core.gearWeek(s, npc); expect(values).toEqual({ arousal, stress, obedience: 1 });
    const text = `All intimate pieces on ${name}: Arousal +${values.arousal} a week${values.stress ? ` · Stress +${values.stress} a week` : ''} · Obedience +${values.obedience} a week${mind === 20 ? ' · may take one piece off (about 25%)' : ''}`;
    expect(allGearLine(s, id)).toBe(text);
    for (const piece of pieces) expect(gearLine(s, id, piece, false)).not.toContain('may take');
  }
  const bra = game(), braNpc = bra.npcs[0]; wear(bra, 'bra', 'lace-bra');
  expect(allGearLine(bra, braNpc.character.id)).toBe(`All intimate pieces on ${braNpc.character.name}: Stress +1 a week · may take one piece off (about 25%)`);
  braNpc.life.mind = 80; expect(allGearLine(bra, braNpc.character.id)).toBe(`All intimate pieces on ${braNpc.character.name}: no weekly change`);
});
it('C4_V18 the third-week warning distinguishes wear below and at the gear cap', () => {
  for (const [wearValue, expected] of [[73, 'Another week will start to wear this part.'], [74, 'From next week this part will not rest until it comes off.'], [80, 'From next week this part will not rest until it comes off.']] as const) {
    const s = game(); wear(s, 'anus', 'buttplug', 2); s.npcs[0].condition.parts.ass.wear = wearValue;
    expect(region(s, 'ass').gearWarning, String(wearValue)).toBe(expected);
  }
});
