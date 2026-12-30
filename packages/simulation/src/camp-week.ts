import { campLeaderName, kidnapEligible, npcLifeRandom, NPC_CAMP, NPC_CAMP_TEXT as T, planKidnap,
  type CampReport, type CharacterLifeSessionState } from '@haven/core';
import { takeNpc } from './camp-move.js';

export function runCampWeek(session: CharacterLifeSessionState, input: {week:number;seed:number;away:readonly unknown[]}): CampReport | null {
  const camp = session.camp, lines: string[] = [], plan = camp.plan;
  if (plan && plan.week === input.week - 1) {
    camp.plan = null;
    const npc = session.npcs.find(n => n.character.id === plan.npcId);
    if (plan.guarded) lines.push(T.guarded.replaceAll('{name}', npc?.character.name ?? 'the missing resident'));
    else if (npc && kidnapEligible(session, npc) && npcLifeRandom(input.seed, `camp-take:${plan.week}:${plan.npcId}`)() * 100 < NPC_CAMP.kidnap.takenPercent) {
      takeNpc(session, npc.character.id); lines.push(T.taken.replaceAll('{name}', npc.character.name));
    } else if (npc) lines.push(T.safe.replaceAll('{name}', npc.character.name));
    camp.nextPlanWeek = input.week + NPC_CAMP.kidnap.waitWeeks;
  }
  camp.plan = planKidnap(session, input.week, input.seed);
  if (camp.plan) {
    if (!camp.leader) camp.leader = {name:campLeaderName(session,input.week,input.seed),week:input.week};
    lines.push(T.warning.replaceAll('{name}', session.npcs.find(n => n.character.id === camp.plan!.npcId)!.character.name));
  }
  return lines.length ? {lines} : null;
}
