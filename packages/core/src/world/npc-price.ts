import { npcBeauty } from '../camp/rules.js';
import { NPC_CONDITION } from '../condition/catalog.js';
import { meanWear, npcScent, wearLevel } from '../condition/rules.js';
import { SOCIAL_RESOURCE_SCALE } from '../social/profile.js';
import { NPC_GENERATOR_CATALOG, type NpcSource } from './npc-generator.js';
import type { WorldNpc } from './npc.js';

const { price } = NPC_GENERATOR_CATALOG;
const BASIS_POINTS = 10_000;

export function npcValueMilli(npc: WorldNpc, source: NpcSource, lot: boolean): number {
  const baseMilli = price.baseMilli[source === 'city' ? 'guild' : lot ? 'lot' : source];
  const skills = Object.values(npc.character.skills).reduce((total, value) => total + value, 0);
  const levels = Object.values(npc.life.sexExp).reduce((total, value) => total + price.levelValue[value.level], 0);
  const factorBps = BASIS_POINTS + skills * price.skillPointBps + npcBeauty(npc) * price.beautyPointBps + levels * price.sexExpLevelBps;
  const valueMilli = baseMilli * factorBps * price.conditionFactor / BASIS_POINTS;
  return Math.round(valueMilli / SOCIAL_RESOURCE_SCALE) * SOCIAL_RESOURCE_SCALE;
}

// Her condition counts when she is sold, never when she is bought. The clothes stay with the Player, so they do not count.
export function npcSellMilli(npc: WorldNpc): number {
  const value = npcValueMilli(npc, npc.household.source, npc.character.id.endsWith('_lot'));
  const { levelBps, pleasantBps, heavyBps } = NPC_CONDITION.sale, scent = npcScent(npc, false);
  const level = levelBps[wearLevel(meanWear(npc.condition)) - 1];
  const scentBps = scent === 'pleasant' ? pleasantBps : scent === 'heavy' ? heavyBps : BASIS_POINTS;
  return Math.round(value * price.sellShare * level * scentBps / (BASIS_POINTS * BASIS_POINTS));
}
