import type { CharacterLifeSessionState } from '../character/types.js';
import type { WorldNpc } from '../world/npc.js';
import { NPC_INTERACTION } from './catalog.js';
import type { NpcInteraction, PlayerActionLog } from './types.js';

export function createNpcInteraction(): NpcInteraction {
  return { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} };
}

export function createPlayerActionLog(week: number, training = false): PlayerActionLog {
  return { week, entries: training ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null };
}

export function actionPointsLeft(session: CharacterLifeSessionState): number {
  return NPC_INTERACTION.actionPointsPerWeek - session.player.actions.entries.length;
}

// Shipped multipliers have exact integer percentages. Keep their strength
// factors in basis points and truncate only the final combined delta.
export function interactionDelta(npc: WorldNpc, delta: number, effects: readonly (readonly [string, number])[]): number {
  let numerator = delta, denominator = 1;
  for (const [id, multiplier] of effects) {
    for (const trait of [npc.household.will.preference, npc.household.will.flaw]) {
      if (trait.id !== id) continue;
      numerator *= 10000 + (multiplier * 100 - 100) * trait.strength;
      denominator *= 10000;
    }
  }
  return Math.trunc(numerator / denominator);
}
