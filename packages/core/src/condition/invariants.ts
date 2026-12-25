import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { NPC_LIPSTICK } from '../lipstick/catalog.js';
import { isLipPrints, isLipstickColour } from '../lipstick/invariants.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_CONDITION } from './catalog.js';
import type { NpcCondition } from './types.js';

const integer = (value: unknown, min: number, max = Number.MAX_SAFE_INTEGER): value is number =>
  Number.isSafeInteger(value) && (value as number) >= min && (value as number) <= max;
export function isNpcCondition(raw: unknown, week: number): raw is NpcCondition {
  try {
    if (!integer(week, 1) || !hasWeeklyKeys(raw, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics',
        'lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek', 'lipstick', 'prints', 'smearWeek']) ||
        !hasWeeklyKeys(raw.parts, ['hand', 'mouth', 'breast', 'vagina', 'ass']) ||
        !hasWeeklyKeys(raw.basics, ['rags', 'bra', 'panties']) ||
        !hasWeeklyKeys(raw.gear, ['nipple', 'vagina', 'anus', 'mouth']) ||
        !hasWeeklyKeys(raw.doses, ['lust', 'love', 'berserker', 'mindbreak'])) return false;
    const pastWeek = (value: unknown) => value === null || integer(value, 1, week);
    if (!(raw.smearWeek === null || raw.smearWeek === week) || !isLipPrints(raw.prints, week, NPC_CONDITION.marks.regions) ||
        !(raw.lipstick === null || hasWeeklyKeys(raw.lipstick, ['colour', 'untilWeek']) && isLipstickColour(raw.lipstick.colour) &&
          integer(raw.lipstick.untilWeek, week) && raw.lipstick.untilWeek - week <
          (raw.lipstick.colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks))) return false;
    if (!pastWeek(raw.surgeryWeek) || !Object.values(raw.basics).every(value => typeof value === 'boolean')) return false;
    const comingWeek = (value: unknown) => value === null || integer(value, week);
    if (!integer(raw.lustOpen, 0, 100) || !comingWeek(raw.pheromoneUntil) || !comingWeek(raw.berserkUntil) || !pastWeek(raw.bookWeek) ||
        !Object.values(raw.doses).every(pastWeek) || !integer(raw.loveGain, 0, NPC_CONDITION.potions['love-potion'].affection) ||
        raw.loveGain > 0 && raw.doses.love !== week) return false;
    for (const worn of Object.values(raw.gear))
      if (worn !== null && (!hasWeeklyKeys(worn, ['itemId', 'weeks']) || !integer(worn.itemId, 1) || !integer(worn.weeks, 1))) return false;
    for (const part of Object.values(raw.parts)) {
      if (!hasWeeklyKeys(part, ['wear', 'worn', 'permanent', 'load', 'careWeek']) ||
          !integer(part.wear, 0, 100) || !integer(part.worn, 0, NPC_CONDITION.wear.permanentWeeks - 1) ||
          typeof part.permanent !== 'boolean' || part.permanent && part.wear < NPC_CONDITION.wear.levels[2] ||
          !integer(part.load, 0) || !pastWeek(part.careWeek)) return false;
    }
    const marks = readDenseArray(raw.marks);
    if (!marks || marks.length > NPC_CONDITION.marks.max) return false;
    for (const mark of marks) {
      if (!hasWeeklyKeys(mark, ['region', 'kind', 'untilWeek']) ||
          !NPC_CONDITION.marks.regions.some(region => region === mark.region) ||
          !NPC_CONDITION.marks.kinds.some(kind => kind === mark.kind) || !integer(mark.untilWeek, week)) return false;
    }
    return raw.perfume === null || hasWeeklyKeys(raw.perfume, ['kind', 'untilWeek']) &&
      (raw.perfume.kind === 'fresh' || raw.perfume.kind === 'rose') && integer(raw.perfume.untilWeek, week);
  } catch { return false; }
}
