import { allCampNpcs, campLeaderName, hasWeeklyKeys, isLiveCharacterLifeSessionState, NPC_CAMP, NPC_CAMP_TEXT as T,
  type CharacterLifeSessionState } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';

export function closeLeaderPlans(session: CharacterLifeSessionState): void {
  session.camp.plan = null; session.camp.event = null; session.camp.call = null;
  for (const npc of allCampNpcs(session)) npc.ntr.confrontations = npc.ntr.confrontations.filter(c => c.laneId !== 'leader');
}
function closeLeaderLane(session: CharacterLifeSessionState): void {
  for (const npc of allCampNpcs(session)) {
    npc.ntr.lanes = npc.ntr.lanes.filter(l => l.id !== 'leader');
    npc.ntr.discovered = npc.ntr.discovered.filter(id => id !== 'leader');
  }
}
export function answerLeader(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'choice']) || !['execute', 'jail', 'ransom'].includes(raw.choice as string)) return fail('INVALID_COMMAND', T.leaderAnswer);
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  if (!session.camp.caught) return fail('NO_CARD', T.noLeaderCard);
  const next = structuredClone(session), choice = raw.choice as 'execute' | 'jail' | 'ransom', rule = NPC_CAMP.leader[choice];
  next.camp.caught = null; next.camp.executed = choice === 'execute'; next.camp.jailed = choice === 'jail' ? { name: next.camp.leader!.name } : null;
  next.camp.quietUntil = next.city.world.week + rule.quietWeeks;
  closeLeaderPlans(next);
  if (choice === 'execute') closeLeaderLane(next);
  if (choice === 'ransom') next.player.purse.moneyMilli += NPC_CAMP.leader.ransom.moneyMilli;
  next.city.revision++;
  return isLiveCharacterLifeSessionState(next) ? { success: true, next } : fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
export function expireLeaderQuiet(session: CharacterLifeSessionState, week: number, seed: number, lines: string[]): void {
  const camp = session.camp;
  if (camp.quietUntil === null || week < camp.quietUntil) return;
  const replace = camp.executed || camp.jailed !== null, name = camp.leader!.name;
  camp.quietUntil = null; camp.executed = false; camp.jailed = null;
  if (replace) {
    camp.leader = { name: campLeaderName(session, week, seed, name), week };
    closeLeaderPlans(session); closeLeaderLane(session);
    for (const npc of session.npcs) if (npc.raiders) npc.ntr.lanes.push({ id: 'leader', live: 0, core: 0 });
    lines.push(T.newLeader.replaceAll('{name}', camp.leader.name));
  } else lines.push(T.leaderBack.replaceAll('{name}', name));
}
