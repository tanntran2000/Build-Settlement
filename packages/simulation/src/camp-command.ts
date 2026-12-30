import { actionPointsLeft, hasWeeklyKeys, isLiveCharacterLifeSessionState, type CharacterLifeSessionState } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';

export const CAMP_COMMAND_TYPES = ['CAMP_GUARD'] as const;
export type CampCommandType = typeof CAMP_COMMAND_TYPES[number];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({success:false,error:{code,message}});
export function executeCampCommand(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  if (!hasWeeklyKeys(raw, ['type','expectedRevision','npcId']) || raw.type !== 'CAMP_GUARD' || typeof raw.npcId !== 'string') return fail('INVALID_COMMAND','Choose the threatened NPC.');
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND','The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN','Read the report, then choose Plan next week.');
  if (!session.camp.plan || session.camp.plan.npcId !== raw.npcId || session.camp.plan.week !== session.city.world.week) return fail('NO_THREAT','There is no warning for her this week.');
  if (session.camp.plan.guarded) return fail('ALREADY_DONE','She is already guarded this week.');
  if (actionPointsLeft(session) < 1) return fail('NO_ACTION_POINTS','No action points remain this week.');
  try {
    const next = structuredClone(session);
    next.camp.plan!.guarded = true;
    next.player.actions.entries.push({seq:next.player.actions.entries.length,action:'campGuard',npcId:raw.npcId,outcome:'done'});
    next.city.revision++;
    return isLiveCharacterLifeSessionState(next) ? {success:true,next} : fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.');
  } catch { return fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.'); }
}
