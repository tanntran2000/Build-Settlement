import {isWornOut, clearInvalidCampCall} from '@haven/core';
import { actionPointsLeft, campAway, campLeaderContractBusy, canSpendMoney, hasWeeklyKeys, isCampAnswer, isLiveCharacterLifeSessionState, NPC_CAMP, WANDER_TEXT,
  type CampAnswer, type CharacterLifeSessionState, type LogAction } from '@haven/core';
import type { CharacterLifeCommandResult } from './character-life-command.js';
import { admitNpc } from './camp-home.js';
import { answerCampCall } from './camp-call.js';
import { answerLeader } from './camp-leader.js';

export const CAMP_COMMAND_TYPES = ['CAMP_GUARD','CAMP_ANSWER','ADMIT_NPC','KEEP_INSIDE','ANSWER_CALL','ANSWER_LEADER'] as const;
export type CampCommandType = typeof CAMP_COMMAND_TYPES[number];
const fail = (code: string, message: string): CharacterLifeCommandResult => ({success:false,error:{code,message}});
export function executeCampCommand(session: CharacterLifeSessionState, raw: Record<string, unknown>): CharacterLifeCommandResult {
  if (raw.type === 'ADMIT_NPC') return admitNpc(session, raw);
  if (raw.type === 'KEEP_INSIDE' || raw.type === 'ANSWER_CALL') return answerCampCall(session, raw);
  if (raw.type === 'ANSWER_LEADER') return answerLeader(session, raw);
  const guard=raw.type==='CAMP_GUARD';
  if (guard ? !hasWeeklyKeys(raw,['type','expectedRevision','npcId']) || typeof raw.npcId!=='string' :
    !hasWeeklyKeys(raw,['type','expectedRevision','answer']) || raw.type!=='CAMP_ANSWER' || !isCampAnswer(raw.answer))
    return fail('INVALID_COMMAND','Choose a camp action.');
  if (raw.expectedRevision !== session.city.revision) return fail('STALE_COMMAND','The plan changed. Refresh the action before retrying.');
  if (session.city.phase !== 'planning') return fail('FORBIDDEN','Read the report, then choose Plan next week.');
  const answer=guard?null:raw.answer as CampAnswer;
  const ap=guard||answer?.kind==='word'||answer?.kind==='scout'?1:0;
  const ransom=NPC_CAMP.answers.ransom.moneyMilli+session.camp.ransoms*NPC_CAMP.answers.ransom.stepMilli;
  if(guard) {
    if (!session.camp.plan || session.camp.plan.npcId !== raw.npcId || session.camp.plan.week !== session.city.world.week) return fail('NO_THREAT','There is no warning for her this week.');
    if (session.camp.plan.guarded) return fail('ALREADY_DONE','She is already guarded this week.');
  } else {
    if(session.camp.answer) return fail('ALREADY_DONE','Your answer has already been sent.');
    if(!session.camp.held.length || (raw.answer as {kind:string}).kind==='word' && session.camp.held.every(r=>r.joined)) return fail('NOBODY_HELD','Nobody is waiting for that answer.');
    if((raw.answer as {kind:string}).kind==='scout' && session.camp.scouting>=NPC_CAMP.answers.scoutMax) return fail('SCOUTED','The camp has already been fully scouted.');
    if(answer?.kind==='ransom') {
      if(session.camp.held.every(r=>r.joined))return fail('JOINED','Those who joined must be brought back by force.');
      if(!Number.isSafeInteger(ransom)||!canSpendMoney(session.player.purse,ransom))return fail('NOT_ENOUGH_MONEY','There is not enough Player Money for the ransom.');
    }
    if(answer?.kind==='attack') {
      try{campAway(session,answer);}catch{return fail('NO_SOLDIERS','Choose a force present in the Barracks.');}
      if(!answer.sell.every(id=>session.camp.held.some(r=>r.joined && r.npc.character.id===id)))return fail('INVALID_COMMAND','Choose only NPCs held in this camp.');
      if(answer.npcId!==null) {
        const npc=session.npcs.find(n=>n.character.id===answer.npcId);
        if(!npc || campLeaderContractBusy(npc) || !npc.life.working || npc.raiders?.patient || isWornOut(npc,session.city.world.week) ||
          session.player.scene?.npcId===answer.npcId || session.player.actions.pending?.npcId===answer.npcId || npc.household.training ||
          session.player.actions.entries.some(e=>e.npcId===answer.npcId) || session.camp.held.filter(r=>!r.joined).length>=NPC_CAMP.kidnap.heldMax)
          return fail('NPC_BUSY','That NPC cannot lead an attack this week.');
      }
    }
  }
  if (ap && session.player.actions.week !== session.city.world.week) return fail('STALE_COMMAND','The plan changed. Refresh the action before retrying.');
  if (ap && session.player.actions.pending) return fail('REFUSAL_OPEN',WANDER_TEXT.errors.REFUSAL_OPEN);
  if (actionPointsLeft(session) < ap) return fail('NO_ACTION_POINTS','No action points remain this week.');
  try {
    const next = structuredClone(session);
    if(guard) next.camp.plan!.guarded = true;
    else next.camp.answer=structuredClone(raw.answer) as typeof next.camp.answer;
    if(answer?.kind==='ransom')next.player.purse.moneyMilli-=ransom;
    const action:LogAction=guard?'campGuard':(raw.answer as {kind:string}).kind==='word'?'campWord':'campScout';
    if(ap)next.player.actions.entries.push({seq:next.player.actions.entries.length,action,npcId:guard?raw.npcId as string:null,outcome:'done'});
    clearInvalidCampCall(next);
    next.city.revision++;
    return isLiveCharacterLifeSessionState(next) ? {success:true,next} : fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.');
  } catch { return fail('EXECUTION_ERROR','The action failed validation; the original session was preserved.'); }
}
