import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_INTERACTION } from './catalog.js';
import { INTERACTION_ACTIONS, type NpcInteraction, type PlayerActionLog } from './types.js';

const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
const id = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 64 && value.trim() === value;
const action = (value: unknown) => typeof value === 'string' && (INTERACTION_ACTIONS as readonly string[]).includes(value);
const logAction = (value: unknown) => action(value) || ['training', 'request', 'ntrChoose', 'bathe', 'sceneFollow', 'goOut', 'visit', 'persuade', 'campGuard', 'campWord', 'campScout', 'campInside', 'campCallStop', 'campCallFollow'].includes(value as string);
const outcomes = ['done', 'refused', 'refusalAccepted', 'forced', 'forceFailed'];
const parts = ['hand', 'mouth', 'breast', 'vagina', 'ass'];

export function isNpcInteraction(raw: unknown): raw is NpcInteraction {
  try {
    if (!hasWeeklyKeys(raw, ['weeksNeglected', 'consentLocked', 'forcedThisTerm', 'orderedRest', 'lastActionWeek', 'lastRefusedWeek', 'tsundere', 'noticed']) ||
        typeof raw.tsundere !== 'boolean' || !(raw.noticed === null || raw.noticed === 'scolded' || raw.noticed === 'pleased') ||
        !count(raw.weeksNeglected) || !count(raw.forcedThisTerm) || typeof raw.consentLocked !== 'boolean' || typeof raw.orderedRest !== 'boolean' ||
        !(raw.lastRefusedWeek === null || count(raw.lastRefusedWeek))) return false;
    const weeks = raw.lastActionWeek;
    return !!weeks && typeof weeks === 'object' && hasWeeklyKeys(weeks, Object.keys(weeks)) &&
      Object.entries(weeks).every(([key, value]) => action(key) && count(value));
  } catch { return false; }
}

export function isPlayerActionLog(raw: unknown): raw is PlayerActionLog {
  try {
    if (!hasWeeklyKeys(raw, ['week', 'entries', 'pending']) || !count(raw.week) || raw.week < 1) return false;
    const entries = readDenseArray(raw.entries);
    if (!entries || entries.length > NPC_INTERACTION.actionPointsPerWeek) return false;
    for (const [index, entry] of entries.entries()) {
      if (!hasWeeklyKeys(entry, ['seq', 'action', 'npcId', 'outcome']) || entry.seq !== index || !logAction(entry.action) ||
          typeof entry.outcome !== 'string' || !outcomes.includes(entry.outcome) ||
          (['ntrChoose', 'bathe', 'sceneFollow', 'goOut', 'campGuard', 'campWord', 'campScout', 'campInside', 'campCallStop', 'campCallFollow'].includes(entry.action as string) && entry.outcome !== 'done') ||
          (['visit', 'persuade'].includes(entry.action as string) && entry.outcome !== 'done' && entry.outcome !== 'refused') ||
          (['training', 'bathe', 'goOut', 'campWord', 'campScout'].includes(entry.action as string) ? entry.npcId !== null : !id(entry.npcId))) return false;
    }
    const pending = raw.pending;
    if (pending === null) return true;
    const venueKeys = ['venue', 'condom'].filter(key => pending && typeof pending === 'object' && Object.hasOwn(pending, key));
    if (!hasWeeklyKeys(pending, ['seq', 'npcId', 'action', 'part', ...venueKeys]) || !count(pending.seq) || !id(pending.npcId) ||
        (pending.action !== 'date' && pending.action !== 'intimacy') ||
        !(pending.part === null || typeof pending.part === 'string' && parts.includes(pending.part))) return false;
    if (venueKeys.includes('condom') && (pending.action !== 'intimacy' || !count(pending.condom) || pending.condom < 1)) return false;
    if (venueKeys.includes('venue') && (pending.action !== 'date' || (pending.venue !== 'tavern' && pending.venue !== 'brothel'))) return false;
    const last = entries[entries.length - 1] as Record<string, unknown> | undefined;
    return !!last && last.seq === pending.seq && last.npcId === pending.npcId && last.action === pending.action && last.outcome === 'refused';
  } catch { return false; }
}
