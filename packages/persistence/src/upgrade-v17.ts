import {
  bodyFromCounters, emptyNtr, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState,
  isTileTrialState, isWorldSessionState, SOCIETY_RULESET,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';

export const V17_RULESET = 'tile-society-17';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);

function cityToV18(raw: unknown): raw is TileTrialState {
  if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V17_RULESET) return false;
  if (!Array.isArray(raw.tiles) || raw.tiles.some(tile => record(tile) && record(tile.building) && tile.building.typeId === 'brothel')) return false;
  raw.society.rulesetId = SOCIETY_RULESET;
  return isTileTrialState(raw);
}
function npcsToV18(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']) ||
        !record(npc.life) || !record(npc.life.history) || !record(npc.life.history.counters)) return false;
    Object.assign(npc, { ntr: emptyNtr(), body: bodyFromCounters(npc.life.history.counters as Record<string, number>) });
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => unknown, valid: (value: unknown) => value is T): T | null {
  try {
    // captureSaveData duplicates shared nested data before any upgrade writes.
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    if (!record(snapshot)) return null;
    const next = change(snapshot);
    return valid(next) ? next : null;
  } catch { return null; }
}

export function upgradeV17City(raw: unknown): TileTrialState | null {
  return convert(raw, snapshot => cityToV18(snapshot) ? snapshot : null, isTileTrialState);
}
export function upgradeV17WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV18(snapshot.city) ? snapshot : null, isWorldSessionState);
}
export function upgradeV17NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) || !cityToV18(snapshot.city) || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, isNpcWorldSessionState);
}
export function upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) ||
        !cityToV18(snapshot.city) || snapshot.city.world.week !== week || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, isCharacterLifeSessionState);
}
