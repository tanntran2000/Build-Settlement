import type { CharacterLifeSessionState } from '../character/types.js';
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
