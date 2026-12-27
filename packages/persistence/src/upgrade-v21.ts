import {
  cityKey, emptyWander, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState, isPlayerCharacter, isTileTrialState, isWorldSessionState, SOCIETY_RULESET,
  type CharacterLifeSessionState, type NpcWorldSessionState, type PlayerCharacter, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';

export const V21_RULESET = 'tile-society-21';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);
export function isV21PlayerCharacter(raw: unknown): raw is Omit<PlayerCharacter, 'wander'> {
  return hasWeeklyKeys(raw, ['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene']) &&
    record(raw.actions) && Array.isArray(raw.actions.entries) && raw.actions.entries.every(entry => record(entry) && !['goOut', 'visit', 'persuade'].includes(entry.action as string)) &&
    isPlayerCharacter({ ...raw, wander: emptyWander() });
}
function cityToV22(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V21_RULESET) return false;
  if (!record(raw.society.acquisition) || !Array.isArray(raw.society.acquisition.departures) ||
      raw.society.acquisition.departures.some(row => record(row) && typeof row.id === 'string' && /^npc_w[1-9][0-9]*_city_/.test(row.id))) return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  return true;
}
function oldNpcs(raw: unknown): boolean {
  return Array.isArray(raw) && raw.every(npc => record(npc) && record(npc.household) && npc.household.source !== 'city');
}
function hasCityReference(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false;
  return Object.entries(raw).some(([field, value]) =>
    ((field === 'id' || field === 'npcId' || field === 'from') && typeof value === 'string' && !!cityKey(value)) ||
    hasCityReference(value));
}
function convert<T>(raw: unknown, change: (snapshot: Data) => boolean, valid: (raw: unknown) => raw is T): T | null {
  try {
    const copy: unknown = structuredClone(captureSaveData(raw));
    return record(copy) && !hasCityReference(copy) && change(copy) && valid(copy) ? copy : null;
  } catch { return null; }
}
export function upgradeV21City(raw: unknown): TileTrialState | null { return convert(raw, cityToV22, isTileTrialState); }
export function upgradeV21WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside']) && cityToV22(copy.city), isWorldSessionState);
}
export function upgradeV21NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds']) && oldNpcs(copy.npcs) && cityToV22(copy.city), isNpcWorldSessionState);
}
export function upgradeV21Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, copy => {
    if (!hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) || !isV21PlayerCharacter(copy.player) ||
        !record(copy.city) || !record(copy.city.world) || copy.city.world.week !== week || !oldNpcs(copy.npcs) || !cityToV22(copy.city)) return false;
    Object.assign(copy.player, { wander: emptyWander() });
    return true;
  }, isCharacterLifeSessionState);
}
