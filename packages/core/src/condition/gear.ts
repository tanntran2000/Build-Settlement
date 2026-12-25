import { NPC_BONDS } from '../bonds/catalog.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import { ITEM_CATALOG, type IntimateItem, type ItemInstance, type Slot } from '../trial/items.js';
import type { SexPart } from '../world/npc-life.js';
import type { WorldNpc } from '../world/npc.js';
import { NPC_CONDITION } from './catalog.js';
import { npcOutfit } from './outfit.js';
import type { GearSlot } from './types.js';

type City = Pick<CharacterLifeSessionState, 'city'>;
// The part that a piece in each of these slots acts on.
export const GEAR_PARTS: Readonly<Record<GearSlot, SexPart>> = Object.freeze({ nipple: 'breast', vagina: 'vagina', anus: 'ass', mouth: 'mouth' });
const isGearSlot = (slot: Slot): slot is GearSlot => Object.hasOwn(GEAR_PARTS, slot);
const isLight = (npc: WorldNpc) => npc.life.mind < NPC_BONDS.arcs.road.lightMax;
const isDark = (npc: WorldNpc) => npc.life.mind >= NPC_BONDS.arcs.road.darkMin;
const felt = (npc: WorldNpc, arousal: number) => isDark(npc) ? arousal : Math.ceil(arousal / 2);

export interface WornGear { slot: Slot; item: ItemInstance; intimate: IntimateItem }
// Toys, piercings, underwear and keepsakes she wears, by ascending item id.
export function wornGear(session: City, npc: WorldNpc): WornGear[] {
  const { equipped } = session.city.society!.items, { id } = npc.character;
  return Object.entries(Object.hasOwn(equipped, id) ? equipped[id] : {}).flatMap(([slot, item]) => {
    const { intimate } = ITEM_CATALOG[item.defId];
    return intimate ? [{ slot: slot as Slot, item, intimate }] : [];
  });
}
// Weeks in a row with this very piece, the open week included. Another piece starts at 1.
export function gearWeeks(npc: WorldNpc, slot: Slot, itemId: number): number {
  const record = isGearSlot(slot) ? npc.condition.gear[slot] : null;
  return record?.itemId === itemId ? Math.min(Number.MAX_SAFE_INTEGER, record.weeks + 1) : 1;
}
function arousalOf(intimate: IntimateItem, weeks: number): number {
  return intimate.type !== 'piercing' ? intimate.arousal
    : Math.min(intimate.max!, intimate.arousal + Math.floor((weeks - 1) / NPC_CONDITION.gear.piercingEvery));
}
export function underwear(session: City, npc: WorldNpc, worn: readonly WornGear[] = wornGear(session, npc)): { pieces: number; beauty: number } {
  const pieces = worn.filter(row => row.intimate.type === 'underwear');
  return { pieces: pieces.length, beauty: pieces.reduce((sum, row) => sum + ITEM_CATALOG[row.item.defId].beauty!, 0) };
}
export function isGagged(session: City, npc: WorldNpc): boolean {
  return wornGear(session, npc).some(row => row.slot === 'mouth');
}
// One closed week of the pieces she wears at End Week, without boredom.
export function gearWeek(session: City, npc: WorldNpc, worn: readonly WornGear[] = wornGear(session, npc)): { arousal: number; stress: number; obedience: number } {
  const rules = NPC_CONDITION.gear, pieces = worn.filter(row => row.intimate.type !== 'underwear');
  const arousal = pieces.reduce((sum, row) => sum + arousalOf(row.intimate, gearWeeks(npc, row.slot, row.item.id)), 0);
  const stress = isLight(npc) ? Math.min(rules.light.stressCap, pieces.length * rules.light.stress) + (worn.length - pieces.length) * rules.light.underwearStress : 0;
  return { arousal: Math.min(rules.arousalCap, felt(npc, arousal)), stress, obedience: worn.some(row => row.slot === 'mouth') ? rules.gag.obedience : 0 };
}
// Plain clothes bore a Dark NPC who wears no sensual underwear; casual says that she may take them off.
export function boredomWeek(session: City, npc: WorldNpc, worn?: readonly WornGear[]): { stress: number; obedience: number; casual: boolean } {
  const rules = NPC_CONDITION.boredom, none = { stress: 0, obedience: 0, casual: false };
  if (!rules.enabled || !isDark(npc) || underwear(session, npc, worn).pieces) return none;
  const { style, exposure } = npcOutfit(session, npc);
  return style === 'work' ? { ...rules.work, casual: false } : style === 'casual' && exposure === 0 ? { stress: rules.casual.stress, obedience: 0, casual: true } : none;
}
export function takeOffPercent(npc: WorldNpc, rule: 'takeOff' | 'boredom'): number {
  const { base, perObedience, min } = rule === 'takeOff' ? NPC_CONDITION.gear.takeOff : NPC_CONDITION.boredom.takeOff;
  return Math.floor(Math.max(min, base - perObedience * npc.household.obedience));
}
// What one piece would do to her in a week. takeOff is null when she would keep it on.
export function gearPreview(session: City, npc: WorldNpc, defId: string): { arousal: number; stress: number; takeOff: number | null } {
  const { intimate, slot } = ITEM_CATALOG[defId], rules = NPC_CONDITION.gear.light;
  if (!intimate) return { arousal: 0, stress: 0, takeOff: null };
  const same = wornGear(session, npc).find(row => row.slot === slot && row.item.defId === defId);
  return { arousal: felt(npc, arousalOf(intimate, same ? gearWeeks(npc, same.slot, same.item.id) : 1)),
    stress: !isLight(npc) ? 0 : intimate.type === 'underwear' ? rules.underwearStress : rules.stress,
    takeOff: isLight(npc) ? takeOffPercent(npc, 'takeOff') : null };
}
