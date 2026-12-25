import {
  hasWeeklyKeys, isNpcInteraction, secretFor,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { isV20PlayerCharacter } from './upgrade-v20.js';
import { V17_RULESET, upgradeV17City, upgradeV17WorldSession, upgradeV17NpcWorldSession, upgradeV17Session } from './upgrade-v17.js';

export const V16_RULESET = 'tile-society-16';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);

// Historical inputs must have their original closed shape. Never repair v17.
export function isV16PlayerCharacter(raw: unknown): boolean {
  return hasWeeklyKeys(raw, ['character', 'profile', 'purse', 'needs', 'actions']) &&
    isV20PlayerCharacter({ ...raw, road: { light: 0, dark: 0, trait: null } });
}
function cityToV17(raw: unknown): raw is TileTrialState {
  if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V16_RULESET) return false;
  raw.society.rulesetId = V17_RULESET;
  return upgradeV17City(raw) !== null;
}
function npcsToV17(raw: unknown, city: TileTrialState): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!hasWeeklyKeys(npc, ['character', 'traits', 'postTileId', 'life', 'household', 'interaction']) ||
        !hasWeeklyKeys(npc.interaction, ['weeksNeglected', 'consentLocked', 'forcedThisTerm', 'orderedRest', 'lastActionWeek']) ||
        !record(npc.character) || typeof npc.character.id !== 'string') return false;
    const interaction = { ...npc.interaction, lastRefusedWeek: null };
    if (!isNpcInteraction({ ...interaction, tsundere: false, noticed: null })) return false;
    const id = secretFor(city.world.worldMetadata.worldSeed, npc.character.id), week = city.world.week;
    npc.interaction = interaction;
    Object.assign(npc, { intent: null, arc: { stage: 0, stageWeek: week, road: null },
      secret: id === null ? null : { id, sinceWeek: week, revealed: false, answer: null } });
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => unknown, finish: (value: unknown) => T | null): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    if (!record(snapshot)) return null;
    return finish(change(snapshot));
  } catch { return null; }
}

export function upgradeV16City(raw: unknown): TileTrialState | null {
  return convert(raw, snapshot => cityToV17(snapshot) ? snapshot : null, upgradeV17City);
}
export function upgradeV16WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV17(snapshot.city) ? snapshot : null, upgradeV17WorldSession);
}
export function upgradeV16NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs']) || !cityToV17(snapshot.city) || !npcsToV17(snapshot.npcs, snapshot.city)) return null;
    return { city: snapshot.city, outside: snapshot.outside, npcs: snapshot.npcs, bonds: [] };
  }, upgradeV17NpcWorldSession);
}
export function upgradeV16Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'player', 'profiles']) || !isV16PlayerCharacter(snapshot.player) ||
        !record(snapshot.player) || !cityToV17(snapshot.city) || snapshot.city.world.week !== week ||
        !npcsToV17(snapshot.npcs, snapshot.city)) return null;
    return { city: snapshot.city, outside: snapshot.outside, npcs: snapshot.npcs, bonds: [],
      player: { ...snapshot.player, road: { light: 0, dark: 0, trait: null } }, profiles: snapshot.profiles };
  }, next => upgradeV17Session(next, week));
}
