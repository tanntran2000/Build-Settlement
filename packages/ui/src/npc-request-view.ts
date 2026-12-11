import type { CharacterLifeSessionState, SexPart } from '@haven/core';
import { requestAnswerAvailability } from '../../simulation/src/household-week.js';

export const INTERACTION_PARTS: { id: SexPart; label: string }[] = [
  { id: 'hand', label: 'Hand' }, { id: 'mouth', label: 'Mouth' }, { id: 'breast', label: 'Breast' },
  { id: 'vagina', label: 'Vagina' }, { id: 'ass', label: 'Ass' },
];
export function requestActionsView(session: CharacterLifeSessionState, npcId: string) {
  const accept = requestAnswerAvailability(session, npcId, 'accept', 'hand');
  const decline = requestAnswerAvailability(session, npcId, 'decline');
  return { parts: INTERACTION_PARTS, accept: { enabled: accept === null, reason: accept?.message ?? null },
    decline: { enabled: decline === null, reason: decline?.message ?? null } };
}
