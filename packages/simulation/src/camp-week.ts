import { addMark, callEligible, campLeaderName, holdRise, kidnapEligible, npcLifeRandom, planCampCall, NPC_CAMP, NPC_CONDITION, NPC_NTR,
  NPC_CAMP_TEXT as T, planKidnap, rescueFacts, type Camp, type CampAway, type CampNpc, type CampReport, type CharacterLifeSessionState } from '@haven/core';
import { takeNpc } from './camp-move.js';
import { resolveCampAnswer } from './camp-rescue.js';
import { reconcilePatients, runCampHomeWeek } from './camp-home.js';
import { meetLeader } from './camp-call.js';
import { expireLeaderQuiet } from './camp-leader.js';

const clamp = (n:number) => Math.max(0,Math.min(100,n));
const relation = (row:CampNpc) => (row.npc.character.relationshipToPlayer.affection + row.npc.character.relationshipToPlayer.trust) / 2;
const line = (text:string,row:CampNpc) => text.replaceAll('{name}',row.npc.character.name);
function eventWeek(session:CharacterLifeSessionState,week:number,seed:number,lines:string[]):void {
  const camp=session.camp,event=camp.event; camp.event=null;
  for(const row of camp.held) {
    if(row.joined || row.week >= week) continue;
    const npc=row.npc,meter=npc.raiders!,lane=npc.ntr.lanes.find(l=>l.id==='leader')!;
    let kind=event?.week===week-1 && event.npcId===npc.character.id ? event.kind : 'quiet';
    if(kind==='slip' && relation(row)<NPC_CAMP.events.slip.relationshipMin) kind='quiet';
    if(kind==='court') {
      lane.live=clamp(lane.live+NPC_CAMP.events.court.lane);
      lane.core=clamp(lane.core+Math.floor(NPC_CAMP.events.court.lane*NPC_NTR.coreSharePercent/100));
      meter.hold=clamp(meter.hold+NPC_CAMP.events.court.hold);
    } else {
      lane.live=Math.max(lane.core,lane.live-NPC_NTR.settlePerWeek);
      if(kind==='men') {
        const rule=NPC_CAMP.events.men,draw=npcLifeRandom(seed,`camp-men:${week}:${npc.character.id}`);
        meter.hold=clamp(meter.hold+rule.hold); npc.life.stress=clamp(npc.life.stress+rule.stress);
        meter.scars=Math.min(rule.scarsMax,meter.scars+1); row.mistreated++;
        const [min,max]=NPC_CONDITION.marks.weeks;
        addMark(npc.condition,{region:rule.bruises[Math.floor(draw()*rule.bruises.length)] as 'hand'|'belly'|'leg',kind:'bruise',untilWeek:week+min+Math.floor(draw()*(max-min+1))-1});
      } else if(kind==='slip') {
        meter.hold=clamp(meter.hold+NPC_CAMP.events.slip.hold);
        camp.scouting=Math.min(NPC_CAMP.answers.scoutMax,camp.scouting+NPC_CAMP.events.slip.scouting) as Camp['scouting'];
      }
    }
    lines.push(line(T[kind],row));
    meter.hold=clamp(meter.hold+holdRise(relation(row)));
    if(meter.hold===NPC_CAMP.joined.at) {
      if(camp.held.filter(r=>r.joined).length<NPC_CAMP.kidnap.joinedMax) {
        row.joined=true; camp.nextPlanWeek=week+NPC_CAMP.kidnap.waitWeeks; lines.push(line(T.joined,row));
      } else meter.hold=NPC_CAMP.joined.at-1;
    }
  }
}
function forecast(session:CharacterLifeSessionState,week:number,seed:number,lines:string[]):void {
  const rows=session.camp.held.filter(row=>!row.joined);
  if(!rows.length) return;
  const draw=npcLifeRandom(seed,`camp-event:${week}`),row=rows[Math.floor(draw()*rows.length)],rules=NPC_CAMP.events;
  const men=Math.min(rules.men.cap,rules.men.base+rules.men.perWeek*(week-row.week+1));
  const pick=draw()*100,slip=relation(row)>=rules.slip.relationshipMin?rules.slip.percent:0;
  const kind=pick<rules.court.percent?'court':pick<rules.court.percent+men?'men':pick<rules.court.percent+men+slip?'slip':'quiet';
  session.camp.event={week,kind,npcId:row.npc.character.id};
  lines.push(line({court:T.nextCourt,men:T.nextMen,slip:T.nextSlip,quiet:T.nextQuiet}[kind],row));
}
export function runCampWeek(session: CharacterLifeSessionState, input: {week:number;seed:number;away:readonly CampAway[];facts?:ReturnType<typeof rescueFacts>;hospitals?:ReadonlySet<string>;medical?:ReadonlyMap<string,number>;betrayal?:string}): CampReport | null {
  const camp = session.camp, lines: string[] = [], answer=camp.answer;
  if (input.betrayal) lines.push(input.betrayal);
  reconcilePatients(session, lines);
  if(answer?.kind==='word') {
    for(const row of camp.held) if(!row.joined) {
      row.npc.raiders!.hold=clamp(row.npc.raiders!.hold+NPC_CAMP.answers.word.hold);
      const lane=row.npc.ntr.lanes.find(l=>l.id==='leader')!;
      lane.live=Math.max(lane.core,lane.live+NPC_CAMP.answers.word.lane);
    }
    lines.push(T.word);
  } else if(answer?.kind==='scout') { camp.scouting=Math.min(NPC_CAMP.answers.scoutMax,camp.scouting+1) as Camp['scouting']; lines.push(T.scout); }
  camp.answer=null;
  const facts=resolveCampAnswer(session,answer,input,lines);
  const plan = camp.plan;
  eventWeek(session,input.week,input.seed,lines);
  if (plan && plan.week === input.week - 1) {
    camp.plan = null;
    const npc = session.npcs.find(n => n.character.id === plan.npcId);
    if (plan.guarded) lines.push(npc?T.guarded.replaceAll('{name}',npc.character.name):T.guardedMissing);
    else if (npc && camp.held.filter(row => !row.joined).length < NPC_CAMP.kidnap.heldMax && kidnapEligible(session, npc) && npcLifeRandom(input.seed, `camp-take:${plan.week}:${plan.npcId}`)() * 100 < NPC_CAMP.kidnap.takenPercent) {
      takeNpc(session, npc.character.id); lines.push(T.taken.replaceAll('{name}', npc.character.name));
      if(camp.held.at(-1)!.joined)lines.push(T.joined.replaceAll('{name}',npc.character.name));
    } else if (npc) lines.push(T.safe.replaceAll('{name}', npc.character.name));
    camp.nextPlanWeek = input.week + NPC_CAMP.kidnap.waitWeeks;
  }
  if (camp.call && camp.call.week < input.week) {
    const call = camp.call, npc = session.npcs.find(n => n.character.id === call.npcId);
    camp.call = null;
    if (call.week === input.week - 1 && npc && callEligible(session, npc, call.week)) {
      meetLeader(npc); lines.push(T.metLeader.replaceAll('{name}', npc.character.name));
    }
  }
  runCampHomeWeek(session, input.week, lines, input.hospitals, input.medical);
  expireLeaderQuiet(session, input.week, input.seed, lines);
  camp.plan = planKidnap(session, input.week, input.seed);
  if (camp.plan) {
    if (!camp.leader) camp.leader = {name:campLeaderName(session,input.week,input.seed),week:input.week};
    lines.push(T.warning.replaceAll('{name}', session.npcs.find(n => n.character.id === camp.plan!.npcId)!.character.name));
  }
  forecast(session,input.week,input.seed,lines);
  if (!camp.call) {
    camp.call = planCampCall(session, input.week, input.seed);
    if (camp.call) lines.push(T.callWarning.replaceAll('{name}', session.npcs.find(n => n.character.id === camp.call!.npcId)!.character.name));
  }
  return lines.length ? {lines,...facts} : null;
}
