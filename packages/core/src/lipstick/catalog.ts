import json from '../data/npc-lipstick.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { validateNpcLipstick } from '../data/validate.js';
import { npcLifeRandom } from '../world/npc-life.js';
import { LIPSTICK_COLOURS, type LipstickColour } from './types.js';

export const NPC_LIPSTICK = deepFreeze(shipped<ReturnType<typeof validateNpcLipstick>>(json));
export function lipstickColour(defId: string): LipstickColour | null {
  return LIPSTICK_COLOURS.find(colour => defId === colour + '-lipstick') ?? null;
}
// This draw never advances a generator, item, or weekly stream.
export function drawTsundere(seed: number, npcId: string): boolean {
  return npcLifeRandom(seed, 'tsundere:' + npcId)() * 100 < NPC_LIPSTICK.tsundere.percent;
}
