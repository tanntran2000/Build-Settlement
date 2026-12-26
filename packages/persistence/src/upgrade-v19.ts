import {
  drawDrugShelf, freshCondition, hasWeeklyKeys,
  type CharacterLifeSessionState, type NpcWorldSessionState, type TileTrialState, type WorldSessionState,
} from '@haven/core';
import { captureSaveData } from './world-session-save.js';
import { upgradeV20City, upgradeV20WorldSession, upgradeV20NpcWorldSession, upgradeV20Session, V20_RULESET } from './upgrade-v20.js';

export const V19_RULESET = 'tile-society-19';
type Data = Record<string, unknown>;
const record = (value: unknown): value is Data => !!value && typeof value === 'object' && !Array.isArray(value);
// What ruleset 20 added. An older save that holds one of these was never written by the game.
const NEW_ITEMS = new Set(['nipple-ring', 'nipple-barbell', 'gem-barbell', 'bullet-vibrator', 'dildo', 'buttplug', 'gem-buttplug', 'mouth-gag',
  'lace-bra', 'satin-bra', 'silk-bra', 'lace-panties', 'satin-panties', 'silk-panties', 'used-condom',
  'lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion', 'condom', 'magic-condom', 'lust-book', 'perverse-book', 'magic-book', 'rose-quartz', 'maiden-pearl',
  'steel', 'water', 'purple-powder', 'black-powder', 'purple-paint', 'black-paint', 'book']);
const V19_STORAGE_CAP = 10;
const holdsNewItem = (value: unknown): boolean => typeof value === 'string' ? NEW_ITEMS.has(value)
  : !!value && typeof value === 'object' && Object.entries(value).some(([key, entry]) => NEW_ITEMS.has(key) || holdsNewItem(entry));
export function isV19Items(items: unknown): items is Data {
  return record(items) && !Object.hasOwn(items, 'drugShelf') && Array.isArray(items.storage) && items.storage.length <= V19_STORAGE_CAP && !holdsNewItem(items);
}
function cityToV20(raw: unknown): boolean {
  if (!hasWeeklyKeys(raw, ['world', 'revision', 'phase', 'tiles', 'happiness', 'goodsStock', 'society']) ||
      !record(raw.society) || raw.society.rulesetId !== V19_RULESET || !record(raw.world) || !record(raw.world.worldMetadata)) return false;
  const { worldSeed } = raw.world.worldMetadata, { week } = raw.world, { items } = raw.society;
  if (typeof worldSeed !== 'number' || typeof week !== 'number' || !isV19Items(items)) return false;
  // Workshops stay the last field of the item state.
  const { workshops, ...rest } = items;
  raw.society.items = { ...rest, drugShelf: drawDrugShelf(worldSeed, week), ...(Object.hasOwn(items, 'workshops') ? { workshops } : {}) };
  raw.society.rulesetId = V20_RULESET;
  return true;
}
function npcsToV20(raw: unknown): boolean {
  if (!Array.isArray(raw)) return false;
  for (const npc of raw) {
    if (!record(npc) || !record(npc.life) || typeof npc.life.lust !== 'number' ||
        !hasWeeklyKeys(npc.condition, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics'])) return false;
    const condition = freshCondition(npc.life.lust);
    for (const key of ['lipstick', 'prints', 'smearWeek']) Reflect.deleteProperty(condition, key);
    npc.condition = { ...condition, ...npc.condition };
  }
  return true;
}
function convert<T>(raw: unknown, change: (snapshot: Data) => boolean, finish: (value: unknown) => T | null): T | null {
  try {
    const snapshot: unknown = structuredClone(captureSaveData(raw));
    if (!record(snapshot) || !change(snapshot)) return null;
    return finish(snapshot);
  } catch { return null; }
}
export function upgradeV19City(raw: unknown): TileTrialState | null {
  return convert(raw, cityToV20, upgradeV20City);
}
export function upgradeV19WorldSession(raw: unknown): WorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV20(snapshot.city), upgradeV20WorldSession);
}
export function upgradeV19NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds']) &&
    cityToV20(snapshot.city) && npcsToV20(snapshot.npcs), upgradeV20NpcWorldSession);
}
export function upgradeV19Session(raw: unknown, week: number): CharacterLifeSessionState | null {
  if (!Number.isSafeInteger(week) || week < 1) return null;
  return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']) &&
    cityToV20(snapshot.city) && record(snapshot.city) && record(snapshot.city.world) && snapshot.city.world.week === week &&
    !(record(snapshot.player) && record(snapshot.player.actions) && record(snapshot.player.actions.pending) && Object.hasOwn(snapshot.player.actions.pending, 'condom')) &&
    npcsToV20(snapshot.npcs), next => upgradeV20Session(next, week));
}
