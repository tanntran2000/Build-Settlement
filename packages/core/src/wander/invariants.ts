import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { isLipstickColour } from '../lipstick/invariants.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_LIPSTICK } from '../lipstick/catalog.js';
import { cityKey, cityNpcName } from '../world/npc-generator.js';
import { ACQUISITION_NAME_SALT_MAX } from '../trial/acquisition.js';
import type { WorldNpc } from '../world/npc.js';
import type { TileTrialState } from '../trial/types.js';
import type { PlayerActionLog } from '../interaction/types.js';
import { NPC_WANDER } from './catalog.js';
import type { WanderState } from './types.js';

const count = (n: unknown): n is number => Number.isSafeInteger(n) && (n as number) >= 0;
const meter = (n: unknown): n is number => count(n) && n <= 100;
const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'];
export function isWanderState(raw: unknown, { city, npcs }: { city: TileTrialState; npcs: readonly WorldNpc[] }): raw is WanderState {
  return validWander(raw, city.world.week, { city, npcs });
}
export function isWanderRecord(raw: unknown, week: number): raw is WanderState {
  return validWander(raw, week);
}
// Structural guards run first. Current-week identities and counters must also have log evidence.
export function hasWanderLogProof(wander: WanderState, { city, npcs, actions }: {
  city: TileTrialState; npcs: readonly WorldNpc[]; actions: PlayerActionLog;
}): boolean {
  const week = city.world.week;
  if (actions.week !== week) return wander.known.length === 0 && wander.meeting === null &&
    !actions.entries.some(entry => entry.action === 'goOut' || entry.action === 'visit' || entry.action === 'persuade');
  const visits = new Map<string, number>();
  for (const entry of actions.entries) {
    if (entry.action !== 'visit' && entry.action !== 'persuade') continue;
    const key = entry.npcId && cityKey(entry.npcId);
    if (!key || key.week > week) return false;
    const used = (visits.get(entry.npcId!) ?? 0) + 1;
    if (used > NPC_WANDER.actionsPerWeek) return false;
    visits.set(entry.npcId!, used);
  }
  const rows = [...wander.known, ...(wander.meeting ? [wander.meeting] : [])];
  const ids = [...rows.map(row => row.id), ...npcs.map(npc => npc.character.id),
    ...(city.society?.acquisition.departures.map(row => row.id) ?? [])];
  for (const id of ids) {
    const key = cityKey(id);
    if (key?.week === week && actions.entries[key.slot]?.action !== 'goOut') return false;
  }
  const husbands = new Set<string>();
  for (const row of rows) {
    if (husbands.has(row.husband.name)) return false;
    husbands.add(row.husband.name);
    const key = cityKey(row.id)!;
    const used = visits.get(row.id) ?? 0;
    if (used && (row.card || row.awayUntil !== null)) return false;
    if (row.card && row.payments >= week - key.week) return false;
    const intimacy = Object.values(row.intimacy).reduce((sum, value) => sum + value, 0);
    if (intimacy > NPC_WANDER.actionsPerWeek * (week - key.week) + used) return false;
  }
  return true;
}
function validWander(raw: unknown, week: number, context?: { city: TileTrialState; npcs: readonly WorldNpc[] }): raw is WanderState {
  try {
    if (!hasWeeklyKeys(raw, ['bonus', 'meeting', 'known']) || !count(raw.bonus) || raw.bonus > NPC_WANDER.bonusCap || raw.bonus % NPC_WANDER.emptyBonus) return false;
    const known = readDenseArray(raw.known);
    if (!known || known.length > NPC_WANDER.knownMax) return false;
    const rows = [...known, ...(raw.meeting === null ? [] : [raw.meeting])];
    if (raw.meeting !== null && (known.length >= NPC_WANDER.knownMax || context && context.city.phase !== 'planning')) return false;
    if (rows.length === 0) return true;
    const departures = context?.city.society?.acquisition.departures ?? [];
    const ids = new Set([...(context?.npcs.map(n => n.character.id) ?? []), ...departures.map(row => row.id)]);
    const names = new Set([...(context?.npcs.map(n => n.character.name) ?? []), ...departures.map(row => row.name)]);
    const husbands = new Set<string>();
    for (const row of rows) {
      if (!hasWeeklyKeys(row, ['id', 'place', 'nameSalt', 'husband', 'likes', 'affection', 'trust', 'suspicion', 'lastMetWeek', 'awayUntil',
        'askFrom', 'payments', 'warned', 'card', 'intimacy', 'lipstick']) || typeof row.id !== 'string' || ids.has(row.id) ||
        !['market', 'tavern', 'streets'].includes(row.place as string) || !count(row.nameSalt) || row.nameSalt > ACQUISITION_NAME_SALT_MAX || !['gifts', 'company'].includes(row.likes as string) ||
        !meter(row.affection) || !meter(row.trust) || !meter(row.suspicion) || !count(row.lastMetWeek) || row.lastMetWeek < 1 || row.lastMetWeek > week ||
        (row.awayUntil !== null && !count(row.awayUntil)) || (row.askFrom !== null && !count(row.askFrom)) ||
        !count(row.payments) || typeof row.warned !== 'boolean' || typeof row.card !== 'boolean') return false;
      const key = cityKey(row.id);
      if (!key || key.week > week || row.lastMetWeek < key.week || week - row.lastMetWeek > NPC_WANDER.leaveAfterWeeks ||
          row.payments > week - key.week || row.awayUntil !== null && (row.awayUntil < week || row.awayUntil >= week + NPC_WANDER.husband.backOff.weeks) ||
          row.askFrom !== null && row.askFrom > week + NPC_WANDER.persuade.waitWeeks ||
          row.card && (row.suspicion !== NPC_WANDER.suspicion.cardAt || row.awayUntil !== null)) return false;
      if (!hasWeeklyKeys(row.husband, ['name', 'socialClass']) || typeof row.husband.name !== 'string' || !row.husband.name || row.husband.name.length > 64 ||
        row.husband.name.trim() !== row.husband.name || !['free', 'makers', 'merchants', 'luminaries', 'bound'].includes(row.husband.socialClass as string)) return false;
      if (known.includes(row)) {
        if (husbands.has(row.husband.name)) return false;
        husbands.add(row.husband.name);
      }
      if (!row.intimacy || typeof row.intimacy !== 'object' || !hasWeeklyKeys(row.intimacy, Object.keys(row.intimacy)) ||
        !Object.entries(row.intimacy).every(([key, n]) => parts.includes(key) && count(n))) return false;
      if (Object.values(row.intimacy).reduce((sum: number, n) => sum + (n as number), 0) > NPC_WANDER.actionsPerWeek * (week - key.week + 1)) return false;
      if (row === raw.meeting && (key.week !== week || row.lastMetWeek !== week ||
          row.affection < NPC_WANDER.start.affection[0] || row.affection > NPC_WANDER.start.affection[1] || row.trust !== NPC_WANDER.start.trust ||
          row.suspicion !== 0 || row.payments !== 0 || row.awayUntil !== null || row.askFrom !== null || row.warned || row.card ||
          Object.keys(row.intimacy).length !== 0 || row.lipstick !== null)) return false;
      if (row.lipstick !== null && (!hasWeeklyKeys(row.lipstick, ['colour', 'untilWeek']) || !isLipstickColour(row.lipstick.colour) ||
        !count(row.lipstick.untilWeek) || row.lipstick.untilWeek < week || row.lipstick.untilWeek - week >=
          (row.lipstick.colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
      if (context) {
        const name = cityNpcName(context.city.world.worldMetadata.worldSeed, key.week, key.slot, row.nameSalt);
        if (names.has(name)) return false;
        names.add(name);
      }
      ids.add(row.id);
    }
    return true;
  } catch { return false; }
}
