import { npcLifeRandom } from '../world/npc-life.js';
import { NPC_BONDS } from './catalog.js';
import type { SecretId } from './types.js';

// A fresh identity salt leaves every pre-existing generation draw untouched.
export function secretFor(seed: number, npcId: string): SecretId | null {
    const random = npcLifeRandom(seed, npcId + ':secret'), rules = NPC_BONDS.secrets;
    return random() < rules.sharePercent / 100 ? rules.types[Math.floor(random() * rules.types.length)] : null;
}
