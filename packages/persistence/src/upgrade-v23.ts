import { emptyCamp, hasWeeklyKeys, isTileTrialState, isWorldSessionState, isNpcWorldSessionState, isCharacterLifeSessionState,
  SOCIETY_RULESET, type TileTrialState, type WorldSessionState, type NpcWorldSessionState, type CharacterLifeSessionState } from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { recoverV18NtrPlans } from './character-life-save.js';

export const V23_RULESET = 'tile-society-23';
type Data = Record<string, unknown>;
const record = (v: unknown): v is Data => !!v && typeof v === 'object' && !Array.isArray(v);
export function hasPreCampActions(player: unknown): boolean {
  return record(player) && record(player.actions) && Array.isArray(player.actions.entries) &&
    player.actions.entries.every(entry => record(entry) && typeof entry.action === 'string' && !entry.action.startsWith('camp'));
}
function city(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V23_RULESET) return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  return true;
}
export function upgradeV23NpcRows(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead'])) return false;
    npc.raiders = null;
  }
  return true;
}
function convert<T>(raw: unknown, change: (copy: Data) => boolean, valid: (raw: unknown) => raw is T): T | null {
  try {
    const copy = structuredClone(captureSaveData(raw));
    return record(copy) && change(copy) && valid(copy) ? copy : null;
  } catch { return null; }
}
export function upgradeV23City(raw: unknown): TileTrialState | null { return convert(raw, city, isTileTrialState); }
export function upgradeV23WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside']) && city(copy.city), isWorldSessionState);
}
export function upgradeV23NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, copy => hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds']) && city(copy.city) && upgradeV23NpcRows(copy.npcs), isNpcWorldSessionState);
}
export function upgradeV23Session(raw: unknown, week: number, recover = false): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, copy => {
    if (!hasWeeklyKeys(copy, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) ||
        !record(copy.city) || !record(copy.city.world) || copy.city.world.week !== week || !hasPreCampActions(copy.player) || !city(copy.city) || !upgradeV23NpcRows(copy.npcs)) return false;
    copy.camp = emptyCamp();
    return true;
  }, (copy): copy is CharacterLifeSessionState => recover ? recoverV18NtrPlans(copy, isCharacterLifeSessionState) : isCharacterLifeSessionState(copy));
}
