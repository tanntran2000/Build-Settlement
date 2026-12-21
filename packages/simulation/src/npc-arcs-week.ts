import {
  arcRoad, nextGate, NPC_BONDS, npcLifeRandom,
  type CharacterLifeSessionState, type InteractionReport, type NpcArc, type WorldNpc,
} from '@haven/core';
import { trialSafe } from './tile-trial-week.js';

const byId = (a: WorldNpc, b: WorldNpc) => a.character.id < b.character.id ? -1 : a.character.id > b.character.id ? 1 : 0;
type WeekInput = { week: number; seed: number };

// End Week owns independently detached NPCs and Player before either step.
export function runArcStep(session: CharacterLifeSessionState, input: WeekInput): {
  arcs: NonNullable<InteractionReport['arcs']>; trait: InteractionReport['trait'];
} {
  const arcs: NonNullable<InteractionReport['arcs']> = [], road = session.player.road;
  const beforeRoad = road.trait?.road, beforeTier = road.trait?.tier;
  for (const npc of [...session.npcs].sort(byId)) {
    if (npc.ntr.letGo) continue;
    const gate = nextGate(npc, input.week);
    if (!gate || gate.weeksLeft > 0 || !gate.any.some(([key, minimum]) =>
      (key === 'obedience' ? npc.household.obedience : npc.character.relationshipToPlayer[key as keyof typeof npc.character.relationshipToPlayer]) >= minimum)) continue;
    const candidateRoad = arcRoad(npc);
    if (gate.road && (candidateRoad === null || (npc.arc.stage >= 4 && candidateRoad !== npc.arc.road))) continue;
    npc.arc.stage = (npc.arc.stage + 1) as NpcArc['stage'];
    npc.arc.stageWeek = input.week;
    if (gate.road) npc.arc.road = candidateRoad;
    arcs.push({ npcId: npc.character.id, stage: npc.arc.stage, road: npc.arc.road });
    if (npc.arc.stage === 5 && npc.arc.road !== null) {
      const completed = npc.arc.road;
      road[completed] = trialSafe(road[completed] + 1);
      road.trait = { road: completed, tier: Math.min(NPC_BONDS.lordTraits.tierMax, road[completed]) as 1 | 2 | 3 };
    }
  }
  const trait = road.trait && (road.trait.road !== beforeRoad || road.trait.tier !== beforeTier) ? { ...road.trait } : undefined;
  return { arcs, trait };
}

export function runSecretStep(session: CharacterLifeSessionState, input: WeekInput): string[] {
  const revealed: string[] = [], rules = NPC_BONDS.secrets;
  for (const npc of [...session.npcs].sort(byId)) {
    const secret = npc.secret;
    if (!secret || secret.revealed || secret.answer !== null) continue;
    const age = input.week - secret.sinceWeek;
    if (age < rules.revealWeeks) {
      if (age < rules.skill.fromWeek || npc.character.relationshipToPlayer.trust < rules.skill.trustMin) continue;
      const chance = session.player.character.skills.negotiation / rules.skill.divisor;
      if (chance <= 0 || npcLifeRandom(input.seed, `secret-reveal:${input.week}:${npc.character.id}`)() * 100 >= chance) continue;
    }
    secret.revealed = true;
    revealed.push(npc.character.id);
  }
  return revealed;
}
