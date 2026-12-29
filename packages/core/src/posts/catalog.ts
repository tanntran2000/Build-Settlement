import json from '../data/npc-posts.json' with { type: 'json' };
import { deepFreeze, shipped } from '../data/freeze.js';
import type { Skill } from '../trial/items.js';
export interface NpcPostsCatalog {
  marker: 'TRIAL';
  places: {
    byLevel: number[];
    'watch-house': number;
  };
  skills: Record<string, Skill>;
  helperDivisor: number;
  rivalMin: number;
  friendMin: number;
  training: {
    weeks: number;
    volunteers: number;
    goodCombat: number;
    goodWeeks: number;
    goodVolunteers: number;
    soldierSecurity: number;
    soldiersPerLifeSaved: number;
  };
}
export const NPC_POSTS = deepFreeze(shipped<NpcPostsCatalog>(json));
export function postPlaces(typeId: string, level: number): number {
  if (!Object.hasOwn(NPC_POSTS.skills, typeId) || !Number.isSafeInteger(level) || level < 1)
    return 0;
  return typeId === 'watch-house' ? NPC_POSTS.places['watch-house'] : NPC_POSTS.places.byLevel[level - 1] ?? 0;
}
