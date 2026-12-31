import { hasWeeklyKeys, isTileTrialState, isWorldSessionState, isNpcWorldSessionState, isCharacterLifeSessionState, SOCIETY_RULESET, type TileTrialState, type WorldSessionState, type NpcWorldSessionState, type CharacterLifeSessionState } from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { recoverV18NtrPlans } from './character-life-save.js';
import { emptyCamp } from '@haven/core';
import { hasPreCampActions, upgradeV23NpcRows } from './upgrade-v23.js';
export const V22_RULESET = 'tile-society-22';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);
function city(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) || !record(raw.society) || raw.society.rulesetId !== V22_RULESET || Object.hasOwn(raw.society, 'garrison'))
    return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  raw.society.garrison = {};
  return true;
}
export function upgradeV22NpcRows(raw: unknown): boolean {
  if (!Array.isArray(raw))
    return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition']))
      return false;
    npc.postLead = npc.postTileId !== null;
  }
  return upgradeV23NpcRows(raw);
}
function convert<T>(raw: unknown, change: (copy: Data) => boolean, valid: (raw: unknown) => raw is T): T | null {
  try {
    const copy = structuredClone(captureSaveData(raw));
    return record(copy) && change(copy) && valid(copy) ? copy : null;
  }
  catch {
    return null;
  }
}
export function upgradeV22City(raw: unknown): TileTrialState | null {
  return convert(raw, city, isTileTrialState);
}
export function upgradeV22WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside']) && city(copy.city), isWorldSessionState);
}
export function upgradeV22NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds']) && city(copy.city) && upgradeV22NpcRows(copy.npcs), isNpcWorldSessionState);
}
export function upgradeV22Session(raw: unknown, week: number, recover = false): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1)
    return null;
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) &&
    record(copy.city) && record(copy.city.world) && copy.city.world.week === week &&
    hasPreCampActions(copy.player) && city(copy.city) && upgradeV22NpcRows(copy.npcs) && !!(copy.camp = emptyCamp()),
    (copy): copy is CharacterLifeSessionState => recover
      ? recoverV18NtrPlans(copy, isCharacterLifeSessionState) : isCharacterLifeSessionState(copy));
}
