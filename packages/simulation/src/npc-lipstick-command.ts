import {
  actionPointsLeft, hasWeeklyKeys, isGagged, isLiveCharacterLifeSessionState, lipstickColour, NPC_LIPSTICK,
  type CharacterLifeSessionState,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { plainFields } from './npc-care-command.js';
import { trialSafe } from './tile-trial-week.js';

export const LIPSTICK_COMMAND_TYPES = ['APPLY_LIPSTICK', 'BATHE'] as const;
export type LipstickCommandType = typeof LIPSTICK_COMMAND_TYPES[number];
type Refusal = { code: string; message: string };
const refuse = (code: string, message: string): Refusal => ({ code, message });
const failed = () => refuse('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');

export function batheAvailability(state: CharacterLifeSessionState, input: unknown): Refusal | null {
  const raw = plainFields(input);
  if (!raw || raw.type !== 'BATHE' || !hasWeeklyKeys(raw, ['type', 'expectedRevision'])) return refuse('INVALID_COMMAND', 'Choose a supported NPC action and its fields.');
  if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (state.player.actions.pending) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (!state.player.prints.length) return refuse('NO_PRINTS', 'There are no lip prints to wash off.');
  return actionPointsLeft(state) === 0 ? refuse('NO_ACTION_POINTS', 'No action points remain this week.') : null;
}

export function applyLipstickAvailability(state: CharacterLifeSessionState, input: unknown): Refusal | null {
  const raw = plainFields(input);
  if (!raw || !hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', 'itemId']) || raw.type !== 'APPLY_LIPSTICK')
    return refuse('INVALID_COMMAND', 'Choose the item and the shop or the person.');
  if (raw.expectedRevision !== state.city.revision) return refuse('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (state.city.phase !== 'planning') return refuse('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const npc = state.npcs.find(n => n.character.id === raw.npcId);
  if (!npc) return refuse('UNKNOWN_NPC', 'Select a known NPC.');
  if (state.player.actions.pending?.npcId === raw.npcId) return refuse('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (isGagged(state, npc)) return refuse('GAGGED', 'Take off her mouth gag before applying lipstick.');
  const item = state.city.society!.items.consumables.find(row => row.id === raw.itemId);
  return item && lipstickColour(item.defId) !== null ? null : refuse('ITEM_UNKNOWN', 'This item is no longer available.');
}

export function executeLipstickCommand(state: CharacterLifeSessionState, input: unknown): CharacterLifeCommandResult {
  const raw = plainFields(input), refusal = raw?.type === 'BATHE' ? batheAvailability(state, raw) : applyLipstickAvailability(state, raw);
  if (refusal) return { success: false, error: refusal };
  try {
    const next = structuredClone(state), items = next.city.society!.items;
    next.npcs = next.npcs.map(n => structuredClone(n));
    if (raw!.type === 'BATHE') {
      next.player.prints = [];
      next.player.actions.entries.push({ seq: next.player.actions.entries.length, action: 'bathe', npcId: null, outcome: 'done' });
    } else {
    const npc = next.npcs.find(n => n.character.id === raw!.npcId)!;
    const index = items.consumables.findIndex(row => row.id === raw!.itemId), colour = lipstickColour(items.consumables[index].defId)!;
    npc.condition.lipstick = { colour, untilWeek: trialSafe(next.city.world.week + (colour === 'strawberry' ? NPC_LIPSTICK.colours.strawberry.weeks : NPC_LIPSTICK.weeks) - 1) };
    items.consumables.splice(index, 1);
    }
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* preserve the source on failed validation or overflow */ }
  return { success: false, error: failed() };
}
