import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { isLipstickColour } from '../lipstick/invariants.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_NTR } from './catalog.js';
import type { NpcBody, NpcNtr } from './types.js';
import type { SexPart } from '../world/npc-life.js';

const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
const stat = (value: unknown): value is number => count(value) && value <= 100;
const text = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 64 && value.trim() === value;
const known = (value: unknown, values: readonly string[]): value is string => typeof value === 'string' && values.includes(value);
const map = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value) && hasWeeklyKeys(value, Object.keys(value));
const laneOrder = ['strangers', 'r1', 'r2', 'r3'];
const kind = (value: unknown) => value === 'harassment' || value === 'encounter';
const meter = (value: unknown) => hasWeeklyKeys(value, ['live', 'core']) && stat(value.live) && stat(value.core) && value.live >= value.core;

export function isNtrEventPart(kind: unknown, part: unknown): part is SexPart {
  const parts = kind === 'harassment' ? NPC_NTR.body.harassmentParts : kind === 'encounter' ? NPC_NTR.body.intimacyAct : null;
  return parts !== null && typeof part === 'string' && Object.hasOwn(parts, part);
}

export function isNpcNtr(raw: unknown, week: number): raw is NpcNtr {
  try {
    if (!count(week) || week < 1 || !hasWeeklyKeys(raw, ['lanes', 'regulars', 'sharing', 'pleas', 'caught', 'lastView',
      'planned', 'choice', 'discovered', 'confrontations', 'letGo', 'boundaries', 'lastTier', 'strayed', 'lastSceneWeek', 'doorstep']) ||
      !(raw.lastSceneWeek === null || count(raw.lastSceneWeek) && raw.lastSceneWeek >= 1 && raw.lastSceneWeek <= week) ||
      !meter(raw.sharing) || !count(raw.pleas) || !count(raw.caught) || raw.caught > NPC_NTR.peek.caughtMax ||
      !(raw.lastView === null || typeof raw.lastView === 'string' && Object.hasOwn(NPC_NTR.peek.views, raw.lastView)) ||
      typeof raw.letGo !== 'boolean' || typeof raw.strayed !== 'boolean' || !known(raw.lastTier, ['pure', 'curious', 'willing', 'corrupted'])) return false;
    const regulars = readDenseArray(raw.regulars), lanes = readDenseArray(raw.lanes);
    if (!regulars || regulars.length > NPC_NTR.regulars.max || !lanes) return false;
    const ids = new Set<string>(), names = new Set<string>();
    for (const regular of regulars) {
      if (!hasWeeklyKeys(regular, ['id', 'name', 'socialClass']) || !known(regular.id, laneOrder.slice(1)) ||
          ids.has(regular.id) || !text(regular.name) || names.has(regular.name) ||
          !known(regular.socialClass, ['free', 'makers', 'luminaries', 'merchants', 'bound'])) return false;
      ids.add(regular.id); names.add(regular.name);
    }
    const ordered = laneOrder.filter(id => id === 'strangers' || ids.has(id));
    if (lanes.some(lane => lane && typeof lane === 'object' && Object.getOwnPropertyDescriptor(lane,'id')?.value === 'leader')) ordered.push('leader');
    if (raw.doorstep !== null && (!hasWeeklyKeys(raw.doorstep, ['week', 'laneId', 'colour']) ||
        raw.doorstep.week !== week - 1 || week < 2 || raw.doorstep.laneId==='leader' || !known(raw.doorstep.laneId, ordered) ||
        !(raw.doorstep.colour === null || isLipstickColour(raw.doorstep.colour)))) return false;
    if (lanes.length !== ordered.length || lanes.some((lane, i) => !hasWeeklyKeys(lane, ['id', 'live', 'core']) ||
        lane.id !== ordered[i] || !stat(lane.live) || !stat(lane.core) || lane.live < lane.core)) return false;
    if (raw.planned !== null) {
      const planned = raw.planned;
      if (!hasWeeklyKeys(planned, ['week', 'kind', 'laneId', 'venue', 'part', 'absent']) ||
          planned.week !== week && planned.week !== week + 1 || !kind(planned.kind) || planned.laneId==='leader' || !known(planned.laneId, ordered) ||
          !known(planned.venue, ['post', ...NPC_NTR.venues]) || typeof planned.part !== 'string' ||
          !isNtrEventPart(planned.kind, planned.part) || typeof planned.absent !== 'boolean') return false;
    }
    if (!(raw.choice === null || raw.planned !== null && known(raw.choice, ['intervene', 'peek']))) return false;
    const discovered = readDenseArray(raw.discovered), cards = readDenseArray(raw.confrontations);
    if (!discovered || new Set(discovered).size !== discovered.length || !discovered.every(id => known(id, ordered)) ||
        !cards || cards.length > NPC_NTR.confrontationsMax) return false;
    if (raw.letGo && (raw.choice !== null || cards.some(card => !card || typeof card !== 'object' || Object.getOwnPropertyDescriptor(card, 'laneId')?.value !== 'leader'))) return false;
    const cardIds = new Set<string>();
    for (const card of cards) {
      if (!hasWeeklyKeys(card, ['id', 'laneId', 'kind', 'week']) || !text(card.id) || cardIds.has(card.id) ||
          !known(card.laneId, ordered) || !kind(card.kind) || card.laneId === 'leader' && card.kind !== 'harassment' ||
          !count(card.week) || card.week < 1 || card.week > week) return false;
      cardIds.add(card.id);
    }
    if (!map(raw.boundaries)) return false;
    return Object.entries(raw.boundaries).every(([id, boundary]) => id !== 'leader' && ordered.includes(id) &&
      hasWeeklyKeys(boundary, ['harassment', 'encounter']) && typeof boundary.harassment === 'boolean' && typeof boundary.encounter === 'boolean');
  } catch { return false; }
}

export function isNpcBody(raw: unknown): raw is NpcBody {
  try {
    if (!map(raw)) return false;
    for (const [part, record] of Object.entries(raw)) {
      if (!Object.hasOwn(NPC_NTR.body.parts, part) || !hasWeeklyKeys(record, ['acts', 'how']) || !map(record.acts) ||
          !hasWeeklyKeys(record.how, ['together', 'cheating', 'shared']) ||
          !count(record.how.together) || !count(record.how.cheating) || !count(record.how.shared)) return false;
      let sum = 0n;
      for (const [act, partners] of Object.entries(record.acts)) {
        if (act !== 'earlier' && !NPC_NTR.body.parts[part].includes(act) || !map(partners) || !Object.keys(partners).length) return false;
        for (const [partner, total] of Object.entries(partners)) {
          if (!known(partner, ['player', ...laneOrder]) || !count(total) || total === 0) return false;
          sum += BigInt(total);
        }
      }
      if (sum === 0n || sum !== BigInt(record.how.together) + BigInt(record.how.cheating) + BigInt(record.how.shared)) return false;
    }
    return true;
  } catch { return false; }
}
