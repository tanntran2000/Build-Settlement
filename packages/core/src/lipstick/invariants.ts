import type { CharacterLifeSessionState } from '../character/types.js';
import { hasWeeklyKeys } from '../domain/canonical-state.js';
import { NPC_NTR } from '../ntr/catalog.js';
import { readDenseArray } from '../world/arrays.js';
import { NPC_LIPSTICK } from './catalog.js';
import { LIPSTICK_COLOURS, type ClueScene, type LipPrint, type LipstickColour } from './types.js';

const count = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;
const text = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 64 && value.trim() === value;
const known = (value: unknown, values: readonly string[]) => typeof value === 'string' && values.includes(value);
export const isLipstickColour = (value: unknown): value is LipstickColour => known(value, LIPSTICK_COLOURS);
export function isLipPrints<R extends string>(raw: unknown, week: number, regions: readonly R[]): raw is LipPrint<R>[] {
  try {
    const prints = readDenseArray(raw);
    return count(week) && week > 0 && prints !== null && prints.length <= NPC_LIPSTICK.printsMax && prints.every(print =>
      hasWeeklyKeys(print, ['from', 'name', 'colour', 'region', 'untilWeek']) && text(print.from) && text(print.name) &&
      isLipstickColour(print.colour) && known(print.region, regions) && count(print.untilWeek) && print.untilWeek >= week &&
      print.untilWeek - week < (print.colour === 'peach' ? NPC_LIPSTICK.colours.peach.printWeeks : NPC_LIPSTICK.printWeeks));
  } catch { return false; }
}
// Player-only validation has no roster. The complete session adds reference checks below.
export function isClueSceneRecord(raw: unknown, week: number): raw is ClueScene | null {
  try {
    if (raw === null) return true;
    if (!count(week) || week < 1 || !hasWeeklyKeys(raw, ['npcId', 'kind', 'laneId', 'week', 'mood', 'colour', 'lips', 'act', 'answer', 'view']) ||
        !text(raw.npcId) || !known(raw.kind, ['door', 'away']) || !known(raw.laneId, ['strangers', 'r1', 'r2', 'r3']) ||
        !count(raw.week) || raw.week < 1 || raw.week !== (raw.kind === 'door' ? week - 1 : week) ||
        !known(raw.mood, ['light', 'middle', 'dark']) || !(raw.colour === null || isLipstickColour(raw.colour)) ||
        !(raw.colour === null ? raw.lips === null : known(raw.lips, ['smeared', 'forgotten', 'untouched'])) ||
        !(raw.kind === 'door' ? raw.act === null : known(raw.act, ['kissing', 'oral'])) ||
        !(raw.answer === null || known(raw.answer, ['truth', 'excuse', 'silent', 'followed', 'noticed']))) return false;
    return raw.answer === 'followed' || raw.answer === 'noticed'
      ? typeof raw.view === 'string' && Object.hasOwn(NPC_NTR.peek.views, raw.view) : raw.view === null;
  } catch { return false; }
}
export function isClueScene(raw: unknown, session: Pick<CharacterLifeSessionState, 'city' | 'npcs'>): raw is ClueScene | null {
  try {
    if (!isClueSceneRecord(raw, session.city.world.week)) return false;
    if (raw === null || raw.answer !== null) return true;
    const npc = session.npcs.find(npc => npc.character.id === raw.npcId);
    return !!npc && npc.ntr.lanes.some(lane => lane.id === raw.laneId);
  } catch { return false; }
}
