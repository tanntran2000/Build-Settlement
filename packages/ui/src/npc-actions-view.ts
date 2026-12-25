import { actionPointsLeft, consentChance, forceChance, INTERACTION_ACTIONS, NPC_INTERACTION, type CharacterLifeSessionState, type InteractionAction } from '@haven/core';
import { firstGift } from './npc-gift-view.js';
import { npcActionAvailability, refusalAnswerAvailability } from '../../simulation/src/npc-interaction-command.js';

export function npcActionsView(session: CharacterLifeSessionState, npcId: string, venue: 'tavern' | 'brothel' = 'tavern') {
  const npc = session.npcs.find(row => row.character.id === npcId);
  const pending = session.player.actions.pending;
  const target = pending ? session.npcs.find(row => row.character.id === pending.npcId) : undefined;
  return {
    left: actionPointsLeft(session), budget: NPC_INTERACTION.actionPointsPerWeek,
    buttons: INTERACTION_ACTIONS.filter(action => !npc?.ntr.letGo || (action !== 'date' && action !== 'intimacy')).map((action: InteractionAction) => {
      const reason = npcActionAvailability(session, npcId, action, action === 'gift' ? Number(firstGift(session)) : undefined, action === 'date' ? venue : undefined);
      const chance = npc && (action === 'date' || action === 'intimacy') ? consentChance(session, npc, action) : null;
      return { action, enabled: reason === null, reason: reason?.message ?? null,
        ...(chance ? { band: chance.band, factors: chance.factors } : {}) };
    }),
    refusal: pending ? { canForce: refusalAnswerAvailability(session, 'force') === null,
      forceBand: target ? forceChance(target).band : 'Unavailable' } : null,
  };
}
