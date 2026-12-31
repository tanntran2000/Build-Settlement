import { addMark, awayCount, NPC_CAMP, NPC_CONDITION, NPC_CAMP_TEXT as T, npcLifeRandom, rescueFacts, societyPopulation, trimGarrison,
  type CampAnswer, type CampAway, type CampReport, type CharacterLifeSessionState } from '@haven/core';
import { returnNpc, takeNpc } from './camp-move.js';
import { releaseSocietyWorkers } from './society-facilities.js';
import { closeLeaderPlans } from './camp-leader.js';

export function campDeaths(session:CharacterLifeSessionState,away:readonly CampAway[],dead:number):void {
  const society=session.city.society!;let left=dead;
  const take=(row:CampAway,n:number,remove?:(count:number)=>void)=>{const count=Math.min(n,left);if(!count)return;const b=session.city.tiles.find(t=>t.id===row.tileId)!.building!;
    b.workers-=count;remove?.(count);left-=count;trimGarrison(society,row.tileId,b.workers);};
  for(const row of away)take(row,row.guards);
  const groups=Math.max(0,...away.map(r=>r.recruits.length));
  for(let i=0;i<groups;i++)for(const row of away)take(row,row.recruits[i]??0,n=>{society.garrison[row.tileId].recruits[i]-=n;});
  for(const row of away)take(row,row.soldiers,n=>{society.garrison[row.tileId].soldiers-=n;});
  if(left)throw Error('Rescue deaths exceed the force sent.');
  left=dead;const free=Math.min(left,society.classes.free);society.classes.free-=free;left-=free;
  for(const key of ['free','makers','luminaries','merchants'] as const){const n=Math.min(left,society.classes.bound[key]);society.classes.bound[key]-=n;left-=n;}
  if(left)throw Error('Rescue deaths exceed the population.');
  session.city.world.settlements[session.city.world.activeSettlementId!].cohorts.find(c=>c.id==='weekly_middle')!.count=societyPopulation(society);
  releaseSocietyWorkers(session.city);
}
export function resolveCampAnswer(session:CharacterLifeSessionState,answer:CampAnswer|null,input:{week:number;seed:number;away:readonly CampAway[];facts?:ReturnType<typeof rescueFacts>},lines:string[]):Pick<CampReport,'deaths'|'sold'> {
  const camp=session.camp,result:Pick<CampReport,'deaths'|'sold'>={},sold:string[]=[];
  if(answer?.kind==='ransom') {
    camp.ransoms++;camp.ransomWeek=input.week;lines.push(T.ransom);
    for(const row of [...camp.held])if(!row.joined){const returned=returnNpc(session,row.npc.character.id,null);if(returned==='sold')sold.push(row.npc.character.id);lines.push(T[returned==='home'?'home':'sold'].replaceAll('{name}',row.npc.character.name));}
    camp.nextPlanWeek=input.week+NPC_CAMP.kidnap.waitWeeks;
  } else if(answer?.kind==='attack') {
    const facts=input.facts??rescueFacts(session,answer),draw=npcLifeRandom(input.seed,`camp-attack:${input.week}`),won=draw()*100<facts.chance;
    if(input.away.reduce((n,r)=>n+awayCount(r),0)!==facts.sent)throw Error('The force sent changed during the week.');
    result.deaths=won?facts.wonDead:facts.lostDead;campDeaths(session,input.away,result.deaths);lines.push(won?T.won:T.lost);
    if(won) {
      for(const row of [...camp.held]){const returned=returnNpc(session,row.npc.character.id,null,answer.sell.includes(row.npc.character.id));if(returned==='sold')sold.push(row.npc.character.id);lines.push(T[returned==='home'?'home':'sold'].replaceAll('{name}',row.npc.character.name));}
      if(camp.leader&&draw()*100<facts.leaderChance){camp.caught={name:camp.leader.name};closeLeaderPlans(session);lines.push(T.caught);}
      camp.nextPlanWeek=input.week+NPC_CAMP.kidnap.waitWeeks;
    } else {
      camp.scouting=0;
      const leader=session.npcs.find(n=>n.character.id===answer.npcId);
      if(leader) {
        if(camp.held.filter(r=>!r.joined).length<NPC_CAMP.kidnap.heldMax&&draw()*100<NPC_CAMP.rescue.leaderTakenPercent) {
          takeNpc(session,leader.character.id);
          lines.push(T.taken.replaceAll('{name}',leader.character.name));
          if(camp.held.at(-1)!.joined)lines.push(T.joined.replaceAll('{name}',leader.character.name));
        } else {
          leader.life.stress=100;leader.life.working=false;
          addMark(leader.condition,{region:'hand',kind:'bruise',untilWeek:input.week+NPC_CONDITION.marks.weeks[0]-1});
          lines.push(T.leaderHurt.replaceAll('{name}',leader.character.name));
        }
      }
    }
  }
  if(sold.length)result.sold=sold;
  return result;
}
