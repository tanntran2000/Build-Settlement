import { createPlayerActionLog, interactionDelta, NPC_INTERACTION, P7A_TRIAL, type CharacterLifeSessionState, type InteractionReport } from '@haven/core';
import { recordNpcLifeEvent } from './npc-life-week.js';

// The dispatcher owns this detached closing session, just as runMansionWeek
// owns its Player/NPC inputs. No extra full-session clone is needed here.
export function runInteractionWeek(session: CharacterLifeSessionState, input: { week: number; seed: number }): {
  session: CharacterLifeSessionState; report: InteractionReport | undefined; recovered: string[];
} {
  const actions: InteractionReport['actions'] = [];
  const recovered: string[] = [];
  for (const { npcId, action, outcome } of session.player.actions.entries) {
    if (npcId !== null && action !== 'training') actions.push({ npcId, action, outcome });
  }
  for (const npc of [...session.npcs].sort((a, b) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0)) {
    if (!npc.interaction.orderedRest) continue;
    const delta = interactionDelta(npc, NPC_INTERACTION.actions.orderRest.stress, [['lazy', NPC_INTERACTION.traits.lazy.restMultiplier]]);
    npc.life.stress = Math.min(100, Math.max(0, Math.trunc(npc.life.stress + delta)));
    if (!npc.life.working && npc.life.stress <= P7A_TRIAL.stressResume) {
      npc.life.working = true;
      recordNpcLifeEvent(npc.life, input.week, 'recovered');
      recovered.push(npc.character.id);
    }
    npc.interaction.orderedRest = false;
  }
  session.player.actions = createPlayerActionLog(input.week, session.player.needs.trainingSkill !== null);
  if (!actions.length) return { session, report: undefined, recovered };
  const report: InteractionReport = { actions, requests: [], expired: [] };
  for (const row of actions) Object.freeze(row);
  Object.freeze(actions); Object.freeze(report.requests); Object.freeze(report.expired); Object.freeze(report);
  return { session, report, recovered };
}
