import { NPC_BONDS } from '../bonds/catalog.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import { ITEM_CATALOG, type OutfitStyle, type Slot } from '../trial/items.js';
import type { WorldNpc } from '../world/npc.js';
import { NPC_CONDITION } from './catalog.js';
import type { NpcCondition } from './types.js';

export interface NpcOutfit {
  style: OutfitStyle | null; exposure: number; comfort: number; beauty: number;
  naked: boolean; braless: boolean; pantieless: boolean;
}
export type BasicPiece = keyof NpcCondition['basics'];
export const BASIC_PIECES = ['rags', 'bra', 'panties'] as const satisfies readonly BasicPiece[];

// What she wears right now. Rags are hidden under a full outfit, but still cover a partial one.
// Sensual underwear counts as the basic piece it lies over.
export function npcOutfit(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc): NpcOutfit {
  const { equipped } = session.city.society!.items, { id } = npc.character, rules = NPC_CONDITION.exposure;
  const worn = Object.hasOwn(equipped, id) ? equipped[id] : {}, { rags, bra, panties } = npc.condition.basics;
  const pieces = (['set', 'top', 'bottom', 'shoes'] satisfies Slot[]).flatMap(slot => worn[slot] ? [ITEM_CATALOG[worn[slot].defId]] : []);
  const covered = !!worn.set || (!!worn.top && !!worn.bottom), partial = !!worn.top || !!worn.bottom;
  const naked = !covered && !rags && !partial, braless = !bra && !worn.bra, pantieless = !panties && !worn.panties;
  const base = covered ? Math.max(...pieces.map(piece => piece.exposure ?? 0)) : rags ? rules.rags : partial ? rules.partial : rules.naked;
  // A set covers all three places; single pieces share the score of a full outfit.
  const score = (key: 'comfort' | 'beauty') => Math.floor(pieces.reduce((sum, piece) => sum + (piece[key] ?? 0), 0) / (worn.set ? 1 : 3));
  return { style: pieces[0]?.style ?? null, exposure: Math.min(rules.cap, base + (braless ? rules.braless : 0)),
    comfort: score('comfort'), beauty: score('beauty'), naked, braless, pantieless };
}
export interface OutfitWeek { stress: number; obedience: number; arousal: number; trust: number; affection: number }
// One closed week in what she wears at End Week. Naked replaces the two missing pieces.
export function outfitWeek(npc: WorldNpc, outfit: NpcOutfit): OutfitWeek {
  const { missing, lewd } = NPC_CONDITION, { lightMax, darkMin } = NPC_BONDS.arcs.road, { mind } = npc.life;
  const road = mind < lightMax ? 'light' : mind < darkMin ? 'middle' : 'dark';
  const total: OutfitWeek = { stress: -outfit.comfort, obedience: 0, arousal: 0, trust: 0, affection: 0 };
  const states: Partial<Record<'light' | 'middle' | 'dark', Partial<OutfitWeek>>>[] = outfit.naked ? [missing.naked]
    : [...(outfit.braless ? [missing.braless] : []), ...(outfit.pantieless ? [missing.pantieless] : [])];
  const effects: (Partial<OutfitWeek> | undefined)[] = [...states.map(state => state[road]), outfit.style === 'lewd' && road === 'light' ? lewd.light : undefined,
    states.length && npc.household.status === 'lifelong' ? missing.lifelong : undefined];
  for (const effect of effects) for (const key of Object.keys(effect ?? {}) as (keyof OutfitWeek)[]) total[key] += effect![key]!;
  return total;
}
