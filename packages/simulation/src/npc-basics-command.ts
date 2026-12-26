import {
  BASIC_PIECES, hasWeeklyKeys, isLiveCharacterLifeSessionState, type BasicPiece, type CharacterLifeSessionState,
  SCENE_OPEN, sceneOpen,
} from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { trialSafe } from './tile-trial-week.js';

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });

// Rags, bra and panties belong to the NPC: free, no consent roll, no inventory space.
export function setBasic(state: CharacterLifeSessionState, raw: unknown): CharacterLifeCommandResult {
  try {
    if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', 'piece', 'on']))
      return fail('INVALID_COMMAND', 'Choose rags, bra or panties, on or off.');
    const { npcId, piece, on, expectedRevision } = raw;
    if (typeof npcId !== 'string' || !BASIC_PIECES.includes(piece as BasicPiece) || typeof on !== 'boolean')
      return fail('INVALID_COMMAND', 'Choose rags, bra or panties, on or off.');
    if (expectedRevision !== state.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
    if (state.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
    const index = state.npcs.findIndex(npc => npc.character.id === npcId);
    if (index < 0) return fail('UNKNOWN_NPC', 'Select a known NPC.');
    if (state.player.actions.pending?.npcId === npcId) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
    if (sceneOpen(state, npcId)) return { success: false, error: SCENE_OPEN };
    if (state.npcs[index].condition.basics[piece as BasicPiece] === on) return fail('NO_CHANGE', on ? 'She already wears it.' : 'She already goes without it.');

    const next = structuredClone(state);
    next.npcs = next.npcs.map(npc => structuredClone(npc));
    next.npcs[index].condition.basics[piece as BasicPiece] = on;
    next.city.revision = trialSafe(next.city.revision + 1);
    if (isLiveCharacterLifeSessionState(next)) return { success: true, next };
  } catch { /* validation or overflow preserves the original session */ }
  return fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
