import {
  createNpcInteraction, createPlayerActionLog, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState,
  isPlayerCharacter, isTileTrialState, isWorldSessionState, SOCIETY_RULESET,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';

export const V15_RULESET = 'tile-society-15';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);

// Validate the original closed v15 shape before adding any v16 fields.
export function isV15PlayerCharacter(raw: unknown): boolean {
  return hasWeeklyKeys(raw, ['character', 'profile', 'purse', 'needs']) &&
    isPlayerCharacter({ ...raw, actions: createPlayerActionLog(1) });
}
function cityToV16(raw: unknown): boolean {
  if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V15_RULESET) return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  return true;
}
function npcsToV16(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household']) ||
        !record(npc.household) || npc.household.notice === 'request') return false;
    npc.interaction = createNpcInteraction();
  }
  return true;
}
function convert<T>(raw: unknown, mutate: (snapshot: Data) => boolean, valid: (value: unknown) => value is T): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    return record(snapshot) && mutate(snapshot) && valid(snapshot) ? snapshot : null;
  } catch { return null; }
}

export function upgradeV15City(raw: unknown): TileTrialState | null {
  return convert(raw, cityToV16, isTileTrialState);
}
export function upgradeV15WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => cityToV16(snapshot.city), isWorldSessionState);
}
export function upgradeV15NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => cityToV16(snapshot.city) && npcsToV16(snapshot.npcs), isNpcWorldSessionState);
}
export function upgradeV15Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    const player = snapshot.player;
    if (!isV15PlayerCharacter(player) || !record(player) || !record(snapshot.city) ||
        !record(snapshot.city.world) || snapshot.city.world.week !== week ||
        !cityToV16(snapshot.city) || !npcsToV16(snapshot.npcs)) return false;
    const needs = player.needs as { trainingSkill: unknown };
    player.actions = createPlayerActionLog(week, needs.trainingSkill !== null);
    return true;
  }, isCharacterLifeSessionState);
}
