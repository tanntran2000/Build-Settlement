import {
  drawDrugShelf, freshCondition, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState, isTileTrialState, isWorldSessionState,
  SOCIETY_RULESET, type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { recoverV18NtrPlans } from './character-life-save.js';

export const V19_RULESET = 'tile-society-19';
type Data = Record<string, unknown>;
const record = (value: unknown): value is Data => !!value && typeof value === 'object' && !Array.isArray(value);
function cityToV20(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V19_RULESET || !record(raw.world) || !record(raw.world.worldMetadata)) return false;
  const { worldSeed } = raw.world.worldMetadata, { week } = raw.world, { items } = raw.society;
  if (typeof worldSeed !== 'number' || typeof week !== 'number' || !record(items) || Object.hasOwn(items, 'drugShelf')) return false;
  // Workshops stay the last field of the item state.
  const { workshops, ...rest } = items;
  raw.society.items = { ...rest, drugShelf: drawDrugShelf(worldSeed, week), ...(Object.hasOwn(items, 'workshops') ? { workshops } : {}) };
  raw.society.rulesetId = SOCIETY_RULESET;
  return true;
}
function npcsToV20(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!record(npc) || !record(npc.life) || typeof npc.life.lust !== 'number' ||
        !hasWeeklyKeys(npc.condition, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics'])) return false;
    npc.condition = { ...freshCondition(npc.life.lust), ...npc.condition };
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
export function upgradeV19City(raw: unknown): TileTrialState | null {
  return convert(raw, cityToV20, isTileTrialState);
}
export function upgradeV19WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV20(snapshot.city), isWorldSessionState);
}
export function upgradeV19NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) &&
    cityToV20(snapshot.city) && npcsToV20(snapshot.npcs), isNpcWorldSessionState, true);
}
export function upgradeV19Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) &&
    cityToV20(snapshot.city) && record(snapshot.city) && record(snapshot.city.world) && snapshot.city.world.week === week &&
    npcsToV20(snapshot.npcs), isCharacterLifeSessionState, true);
}
