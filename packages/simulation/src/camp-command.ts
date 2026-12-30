import { actionPointsLeft, hasWeeklyKeys, isCampAnswer, isLiveCharacterLifeSessionState, NPC_CAMP,
  type CharacterLifeSessionState, type LogAction } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';

export const CAMP_COMMAND_TYPES = ['CAMP_GUARD','CAMP_ANSWER'] as const;
export type CampCommandType = typeof CAMP_COMMAND_TYPES[number];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({success:false,error:{code,message}});
export function executeCampCommand(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  const guard=raw.type==='CAMP_GUARD';
  if (guard ? !hasWeeklyKeys(raw,['type','expectedRevision','npcId']) || typeof raw.npcId!=='string' :
    !hasWeeklyKeys(raw,['type','expectedRevision','answer']) || raw.type!=='CAMP_ANSWER' || !isCampAnswer(raw.answer) || !['word','scout'].includes(raw.answer.kind))
    return fail('INVALID_COMMAND','Choose a camp action.');
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND','The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN','Read the report, then choose Plan next week.');
  if(guard) {
    if (!session.camp.plan || session.camp.plan.npcId !== raw.npcId || session.camp.plan.week !== session.city.world.week) return fail('NO_THREAT','There is no warning for her this week.');
    if (session.camp.plan.guarded) return fail('ALREADY_DONE','She is already guarded this week.');
  } else {
    if(session.camp.answer) return fail('ALREADY_DONE','Your answer has already been sent.');
    if(!session.camp.held.length || (raw.answer as {kind:string}).kind==='word' && session.camp.held.every(r=>r.joined)) return fail('NOBODY_HELD','Nobody is waiting for that answer.');
    if((raw.answer as {kind:string}).kind==='scout' && session.camp.scouting>=NPC_CAMP.answers.scoutMax) return fail('SCOUTED','The camp has already been fully scouted.');
  }
  if (actionPointsLeft(session) < 1) return fail('NO_ACTION_POINTS','No action points remain this week.');
  try {
    const next = structuredClone(session);
    if(guard) next.camp.plan!.guarded = true;
    else next.camp.answer=structuredClone(raw.answer) as typeof next.camp.answer;
    const action:LogAction=guard?'campGuard':(raw.answer as {kind:string}).kind==='word'?'campWord':'campScout';
    next.player.actions.entries.push({seq:next.player.actions.entries.length,action,npcId:guard?raw.npcId as string:null,outcome:'done'});
    next.city.revision++;
    return isLiveCharacterLifeSessionState(next) ? {success:true,next} : fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.');
  } catch { return fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.'); }
}
