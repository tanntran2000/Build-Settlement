import { actionPointsLeft, callEligible, campDangerous, hasWeeklyKeys, isLiveCharacterLifeSessionState, NPC_CAMP, NPC_CAMP_TEXT as T, NPC_NTR, sceneOpen, SCENE_OPEN,
  type CharacterLifeSessionState, type WorldNpc } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { openConfrontation } from './npc-ntr-week.js';

const fail = (code: string, message: string): CharacterLifeCommandResult => ({ success: false, error: { code, message } });
export function meetLeader(npc: WorldNpc): void {
  const lane = npc.ntr.lanes.find(l => l.id === 'leader');
  if (!lane || !npc.raiders) throw Error('A call requires her leader lane.');
  lane.live = Math.min(100, lane.live + NPC_CAMP.call.lane);
  lane.core = Math.min(100, lane.core + Math.floor(NPC_CAMP.call.lane * NPC_NTR.coreSharePercent / 100));
  npc.raiders.hold = Math.min(100, npc.raiders.hold + NPC_CAMP.call.hold);
}
export function answerCampCall(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const inside = raw.type === 'KEEP_INSIDE';
  if (!hasWeeklyKeys(raw, ['type', 'expectedRevision', 'npcId', ...(inside ? [] : ['answer'])]) || typeof raw.npcId !== 'string' ||
      !inside && !['stop', 'follow'].includes(raw.answer as string)) return fail('INVALID_COMMAND', T.callAnswer);
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN', 'Read the report, then choose Plan next week.');
  const week = session.city.world.week, npc = session.npcs.find(n => n.character.id === raw.npcId);
  if (inside) {
    if (npc?.raiders?.inside) return fail('ALREADY_DONE', T.alreadyInside);
    if (!npc || !(callEligible(session, npc, week) || campDangerous(session).some(n => n.id === raw.npcId))) return fail('NO_DANGER', T.noDanger);
  } else if (!npc || session.camp.call?.npcId !== raw.npcId || session.camp.call.week !== week) return fail('NO_CARD', T.noCall);
  if (session.player.actions.week !== week) return fail('STALE_COMMAND', 'The plan changed. Refresh the action before retrying.');
  if (session.player.actions.pending) return fail('REFUSAL_OPEN', 'Answer the pending refusal first.');
  if (sceneOpen(session, npc!.character.id)) return { success: false, error: SCENE_OPEN };
  if (actionPointsLeft(session) === 0) return fail('NO_ACTION_POINTS', 'No action points remain this week.');
  const next = structuredClone(session), n = next.npcs.find(n => n.character.id === raw.npcId)!;
  const action = inside ? 'campInside' : raw.answer === 'stop' ? 'campCallStop' : 'campCallFollow';
  if (inside) {
    n.raiders!.inside = true; n.life.stress = Math.min(100, n.life.stress + NPC_CAMP.inside.stress);
    n.ntr.planned = null; n.ntr.choice = null;
  } else if (raw.answer === 'follow') {
    meetLeader(n); n.ntr.caught = Math.min(NPC_NTR.peek.caughtMax, n.ntr.caught + 1);
    if (!n.ntr.discovered.includes('leader')) n.ntr.discovered.push('leader');
    openConfrontation(n, 'leader', 'harassment', week, `camp-call-${week}-${n.character.id}`);
  }
  if (next.camp.call?.npcId === raw.npcId) next.camp.call = null;
  next.player.actions.entries.push({ seq: next.player.actions.entries.length, action, npcId: n.character.id, outcome: 'done' });
  next.city.revision++;
  return isLiveCharacterLifeSessionState(next) ? { success: true, next } : fail('EXECUTION_ERROR', 'The action failed validation; the original session was preserved.');
}
