import {
  freshCondition, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState, isTileTrialState, isWorldSessionState,
  SOCIETY_RULESET, type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { recoverV18NtrPlans } from './character-life-save.js';

export const V18_RULESET = 'tile-society-18';
type Data = Record<string, unknown>;
const record = (value: unknown): value is Data => !!value && typeof value === 'object' && !Array.isArray(value);
function cityToV19(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V18_RULESET) return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  return true;
}
function npcsToV19(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']) ||
        !hasWeeklyKeys(npc.ntr, ['lanes', 'regulars', 'sharing', 'pleas', 'caught', 'lastView', 'planned', 'choice', 'discovered', 'confrontations', 'letGo', 'boundaries', 'lastTier'])) return false;
    Object.assign(npc.ntr, { strayed: false });
    Object.assign(npc, { condition: freshCondition() });
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => boolean, valid: (value: unknown) => value is T, recover = false): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    if (!record(snapshot) || !change(snapshot)) return null;
    if (recover) return recoverV18NtrPlans(snapshot, valid) ? snapshot : null;
    return valid(snapshot) ? snapshot : null;
  } catch { return null; }
}
export function upgradeV18City(raw: unknown): TileTrialState | null {
  return convert(raw, cityToV19, isTileTrialState);
}
export function upgradeV18WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV19(snapshot.city), isWorldSessionState);
}
export function upgradeV18NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) &&
    cityToV19(snapshot.city) && npcsToV19(snapshot.npcs), isNpcWorldSessionState, true);
}
export function upgradeV18Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) ||
        !cityToV19(snapshot.city) || !record(snapshot.city) || !record(snapshot.city.world) || snapshot.city.world.week !== week) return false;
    return npcsToV19(snapshot.npcs);
  }, isCharacterLifeSessionState, true);
}
