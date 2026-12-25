import {
  bodyFromCounters, hasWeeklyKeys, type NpcNtr,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { upgradeV18City, upgradeV18WorldSession, upgradeV18NpcWorldSession, upgradeV18Session } from './upgrade-v18.js';

export const V17_RULESET = 'tile-society-17';
type Data = Record<string, unknown>;
type V18NpcNtr = Omit<NpcNtr, 'strayed' | 'lastSceneWeek' | 'doorstep'>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);
function emptyV18Ntr(): V18NpcNtr {
  return { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
    pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [],
    confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure' };
}
function cityToV18(raw: unknown): boolean {
  if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V17_RULESET) return false;
  if (!Array.isArray(raw.tiles) || raw.tiles.some(tile => record(tile) && record(tile.building) && tile.building.typeId === 'brothel')) return false;
  raw.society.rulesetId = 'tile-society-18';
  return true;
}
function npcsToV18(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']) ||
        !record(npc.life) || !record(npc.life.history) || !record(npc.life.history.counters)) return false;
    Object.assign(npc, { ntr: emptyV18Ntr(), body: bodyFromCounters(npc.life.history.counters as Record<string, number>) });
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => unknown, finish: (value: unknown) => T | null): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    return record(snapshot) ? finish(change(snapshot)) : null;
  } catch { return null; }
}
export function upgradeV17City(raw: unknown): TileTrialState | null {
  return convert(raw, snapshot => cityToV18(snapshot) ? snapshot : null, upgradeV18City);
}
export function upgradeV17WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV18(snapshot.city) ? snapshot : null, upgradeV18WorldSession);
}
export function upgradeV17NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) || !cityToV18(snapshot.city) || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, upgradeV18NpcWorldSession);
}
export function upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) || !cityToV18(snapshot.city) ||
        !record(snapshot.city) || !record(snapshot.city.world) || snapshot.city.world.week !== week || !npcsToV18(snapshot.npcs)) return null;
    return snapshot;
  }, next => upgradeV18Session(next, week));
}
