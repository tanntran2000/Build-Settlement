import data from '../data/npc-camp.json' with { type: 'json' };
import text from '../data/npc-camp-text.json' with { type: 'json' };
import { deepFreeze } from '../data/freeze.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import type { Camp, Raiders } from './types.js';
export type CampCatalog = typeof data;
export const NPC_CAMP = deepFreeze(data);
export const NPC_CAMP_TEXT = deepFreeze(text);
export function emptyCamp(): Camp {
  return { leader: null, scouting: 0, ransoms: 0, ransomWeek: null, quietUntil: null, executed: false,
    jailed: null, caught: null, nextPlanWeek: 0, plan: null, event: null, answer: null, held: [] };
}
export function emptyRaiders(): Raiders {
  return { hold: NPC_CAMP.hold.start, haunted: false, homeWeek: null, inside: false, patient: null,
    healed: 0, scars: 0, wornOutUntil: null, told: 'no', intimacies: 0 };
}
// This leaf guard is used by WorldNpc; it must not import the complete session validator.
export function isRaiders(raw: unknown): raw is Raiders | null {
  const count = (v: unknown): v is number => Number.isSafeInteger(v) && (v as number) >= 0;
  const week = (v: unknown) => v === null || count(v) && v >= 1;
  const text = (v: unknown) => typeof v === 'string' && v.length > 0 && v.length <= 64 && v.trim() === v;
  return raw === null || hasWeeklyKeys(raw, ['hold', 'haunted', 'homeWeek', 'inside', 'patient', 'healed', 'scars', 'wornOutUntil', 'told', 'intimacies']) &&
    count(raw.hold) && raw.hold <= 100 && typeof raw.haunted === 'boolean' && week(raw.homeWeek) && typeof raw.inside === 'boolean' &&
    (raw.patient === null || text(raw.patient)) && count(raw.healed) && raw.healed <= NPC_CAMP.home.own.weekCap &&
    count(raw.scars) && raw.scars <= NPC_CAMP.events.men.scarsMax && week(raw.wornOutUntil) &&
    ['no', 'asked', 'yes', 'declined'].includes(raw.told as string) && count(raw.intimacies);
}
