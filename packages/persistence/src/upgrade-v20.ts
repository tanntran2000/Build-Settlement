import {
  drawTsundere, hasWeeklyKeys, isCharacterLifeSessionState, isNpcWorldSessionState, isPlayerCharacter, isTileTrialState,
  isWorldSessionState, LIPSTICK_COLOURS, SOCIETY_RULESET,
  type CharacterLifeSessionState, type NpcWorldSessionState, type PlayerCharacter, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { recoverV18NtrPlans } from './character-life-save.js';
import { captureSaveData } from './world-session-save.js';
import { isV21PlayerCharacter, upgradeV21City, upgradeV21WorldSession, upgradeV21NpcWorldSession, upgradeV21Session, V21_RULESET } from './upgrade-v21.js';

export const V20_RULESET = 'tile-society-20';
type Data = Record<string, unknown>;
const record = (raw: unknown): raw is Data => !!raw && typeof raw === 'object' && !Array.isArray(raw);
const NEW_ITEMS = new Set<string>(LIPSTICK_COLOURS.map(colour => colour + '-lipstick'));
const holdsNewItem = (raw: unknown): boolean => typeof raw === 'string' ? NEW_ITEMS.has(raw)
  : !!raw && typeof raw === 'object' && Object.entries(raw).some(([key, value]) => NEW_ITEMS.has(key) || holdsNewItem(value));
const oldActions = (raw: unknown) => record(raw) && Array.isArray(raw.entries) && raw.entries.every(entry =>
  record(entry) && entry.action !== 'bathe' && entry.action !== 'sceneFollow');

export function isV20PlayerCharacter(raw: unknown): raw is Omit<PlayerCharacter, 'prints' | 'scene'> {
  try {
    return hasWeeklyKeys(raw, ['character', 'profile', 'purse', 'needs', 'actions', 'road']) && oldActions(raw.actions) &&
      isV21PlayerCharacter({ ...raw, prints: [], scene: null });
  } catch { return false; }
}
function cityToV21(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V20_RULESET || !record(raw.society.items) || holdsNewItem(raw.society.items)) return false;
  raw.society.rulesetId = V21_RULESET;
  return true;
}
function npcsToV21(raw: unknown, seed: unknown): boolean {
  if (!Array.isArray(raw) || !Number.isSafeInteger(seed) || (seed as number) < 0 || (seed as number) > 4294967295) return false;
  for (const npc of raw) {
    if (!record(npc) || !record(npc.character) || typeof npc.character.id !== 'string' ||
        !hasWeeklyKeys(npc.condition, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics', 'lustOpen', 'pheromoneUntil',
          'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek']) ||
        !hasWeeklyKeys(npc.interaction, ['weeksNeglected', 'consentLocked', 'forcedThisTerm', 'orderedRest', 'lastActionWeek', 'lastRefusedWeek']) ||
        !hasWeeklyKeys(npc.ntr, ['lanes', 'regulars', 'sharing', 'pleas', 'caught', 'lastView', 'planned', 'choice', 'discovered',
          'confrontations', 'letGo', 'boundaries', 'lastTier', 'strayed'])) return false;
    Object.assign(npc.condition, { lipstick: null, prints: [], smearWeek: null });
    Object.assign(npc.interaction, { tsundere: drawTsundere(seed as number, npc.character.id), noticed: null });
    Object.assign(npc.ntr, { lastSceneWeek: null, doorstep: null });
  }
  return true;
}
function rosterToV21(snapshot: Data): boolean {
  if (!cityToV21(snapshot.city) || !record(snapshot.city) || !record(snapshot.city.world) || !record(snapshot.city.world.worldMetadata)) return false;
  return npcsToV21(snapshot.npcs, snapshot.city.world.worldMetadata.worldSeed);
}
function convert<T>(raw: unknown, change: (snapshot: Data) => boolean, finish: (raw: unknown) => T | null, recover = false): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    if (!record(snapshot) || !change(snapshot)) return null;
    if (recover && !recoverV18NtrPlans(snapshot, (value): value is Data => finish(value) !== null)) return null;
    return finish(snapshot);
  } catch { return null; }
}
export function upgradeV20City(raw: unknown): TileTrialState | null {
  return convert(raw, cityToV21, upgradeV21City);
}
export function upgradeV20WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV21(snapshot.city), upgradeV21WorldSession);
}
export function upgradeV20NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) && rosterToV21(snapshot), upgradeV21NpcWorldSession, true);
}
export function upgradeV20Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => {
    if (!hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) ||
        !isV20PlayerCharacter(snapshot.player) || !rosterToV21(snapshot) || !record(snapshot.city) ||
        !record(snapshot.city.world) || snapshot.city.world.week !== week) return false;
    Object.assign(snapshot.player, { prints: [], scene: null });
    return true;
  }, snapshot => upgradeV21Session(snapshot, week), true);
}
