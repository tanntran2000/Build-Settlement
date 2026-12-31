import { npcLifeRandom } from '../world/npc-life.js';
import { NPC_NTR } from '../ntr/catalog.js';
import type { WorldNpc } from '../world/npc.js';
import type { CharacterLifeSessionState } from '../character/types.js';
import { NPC_CAMP } from './catalog.js';
import type { Camp, CampAnswer, CampAway } from './types.js';
import { barracksCounts } from '../posts/rules.js';
import { NPC_POSTS } from '../posts/catalog.js';
import { ORDER_TRIAL, garrisonSecurity, societySoldiers } from '../trial/order.js';
import type { TileTrialState } from '../trial/types.js';

export function kidnapPercent(crime: number, security: number): number {
  const data = NPC_CAMP.kidnap;
  return Math.max(data.clamp[0], Math.min(data.clamp[1], data.base + Math.floor(crime / data.crimeDivisor) - Math.floor(security / data.securityDivisor)));
}
export function kidnapEligible(session: Pick<CharacterLifeSessionState, 'city'>, npc: WorldNpc): boolean {
  return session.city.tiles.find(t => t.id === npc.household.home)?.building?.typeId === 'retainers-hall' &&
    session.city.tiles.find(t => t.id === npc.postTileId)?.building?.typeId !== 'military-barracks';
}
export function allCampNpcs(session: Pick<CharacterLifeSessionState, 'npcs' | 'camp'>): WorldNpc[] {
  return [...session.npcs, ...session.camp.held.map(row => row.npc)];
}
// One occupancy roster for beds, rooms and roles; joined NPCs no longer reserve a place.
export function campResidents(session:{npcs:readonly WorldNpc[];camp:Pick<Camp,'held'>}):readonly WorldNpc[] {
  const held=session.camp.held.filter(row=>!row.joined);
  return held.length?[...session.npcs,...held.map(row=>row.npc)]:session.npcs;
}
export function holdRise(relationship: number): number {
  const r = NPC_CAMP.hold;
  return r.perWeek + (relationship < r.low[0] ? r.low[1] : relationship < r.middle[0] ? r.middle[1] : 0);
}
export function npcBeauty(npc: Pick<WorldNpc, 'life' | 'raiders'>): number {
  return Math.max(0, npc.life.beauty - NPC_CAMP.events.men.scarBeauty * (npc.raiders?.scars ?? 0));
}
export function campAway(session:Pick<CharacterLifeSessionState,'city'|'camp'>, answer=session.camp.answer): CampAway[] {
  if(answer?.kind!=='attack') return [];
  let guards=answer.guards,soldiers=answer.soldiers;
  const rows=session.city.tiles.filter(t=>t.building?.enabled && t.building.typeId==='military-barracks').map(t=>{
    const count=barracksCounts(session.city,t.id),sent=Math.min(guards,count.guards);guards-=sent;
    return {tileId:t.id,guards:sent,recruits:count.recruits.map(()=>0),soldiers:0};
  });
  for(const row of rows) for(const [i,count] of barracksCounts(session.city,row.tileId).recruits.entries()) {row.recruits[i]=Math.min(guards,count);guards-=row.recruits[i];}
  for(const row of rows) {row.soldiers=Math.min(soldiers,barracksCounts(session.city,row.tileId).soldiers);soldiers-=row.soldiers;}
  if(guards || soldiers) throw Error('The outgoing force exceeds the Barracks.');
  return rows.filter(r=>r.guards+r.soldiers+r.recruits.reduce((a,b)=>a+b,0)>0);
}
export const awayCount=(row:CampAway):number=>row.guards+row.soldiers+row.recruits.reduce((a,b)=>a+b,0);
// A projection only: the real Barracks retains employment, upkeep and its workers.
export function defendingCity(city:TileTrialState,away:readonly CampAway[]=[]):TileTrialState {
  if(!away.length) return city;
  const rows=new Map(away.map(r=>[r.tileId,r])),garrison={...city.society!.garrison};
  for(const row of away) {const g=garrison[row.tileId];if(g) garrison[row.tileId]={soldiers:g.soldiers-row.soldiers,recruits:g.recruits.map((n,i)=>n-row.recruits[i])};}
  return {...city,tiles:city.tiles.map(t=>rows.has(t.id)?{...t,building:{...t.building!,workers:t.building!.workers-awayCount(rows.get(t.id)!)}}:t),society:{...city.society!,garrison}};
}
export function ransomStrength(camp:Camp,week:number):number {
  return camp.ransomWeek===null?0:Math.max(0,camp.ransoms*NPC_CAMP.answers.ransom.strength-Math.floor((week-camp.ransomWeek)/NPC_CAMP.answers.ransom.fadeWeeks));
}
export function rescueFacts(session:CharacterLifeSessionState,answer:Extract<CampAnswer,{kind:'attack'}>) {
  const r=NPC_CAMP.rescue,joined=session.camp.held.filter(row=>row.joined).length;
  const strength=r.strength.base+Math.floor(session.city.society!.order.crime/r.strength.crimeDivisor)+r.strength.perJoined*joined+ransomStrength(session.camp,session.city.world.week);
  const force=answer.guards+answer.soldiers*r.soldierWeight,sent=answer.guards+answer.soldiers;
  const combat=answer.npcId===null?r.combatFrom:session.npcs.find(n=>n.character.id===answer.npcId)?.character.skills.combat??r.combatFrom;
  const bonus=Math.min(r.combatCap,Math.floor(Math.max(0,combat-r.combatFrom)/r.combatDivisor));
  const chance=Math.max(r.clamp[0],Math.min(r.clamp[1],r.base+r.perForce*(force-strength)+r.perScouting*session.camp.scouting+bonus));
  const saved=Math.floor(answer.soldiers/NPC_POSTS.training.soldiersPerLifeSaved);
  const losses=(n:number)=>Math.min(sent,Math.max(0,n-saved));
  const take=NPC_CAMP.leader.take;
  const leaderChance=Math.max(take.clamp[0],Math.min(take.clamp[1],take.base+take.perScouting*session.camp.scouting+take.perForce*(force-strength)));
  const original=societySoldiers(session.city),trained=answer.soldiers;
  // Today's Security minus the contribution sent; this does not forecast next week's drift/caps.
  const securityLoss=sent*(session.city.society!.research.completed.includes('barracks-drill')?ORDER_TRIAL.security.drilledPerWorker:ORDER_TRIAL.security.barracksPerWorker)+trained*NPC_POSTS.training.soldierSecurity+garrisonSecurity(original)-garrisonSecurity(Math.max(0,original-sent));
  return {chance,strength,force,sent,wonDead:losses(Math.min(r.wonLossMax,Math.floor((100-chance)/r.wonLossStep))),
    lostDead:losses(Math.ceil(sent*r.lostPercent/100)),leaderChance,securityWithout:Math.max(0,session.city.society!.order.security-securityLoss)};
}
export function campLeaderName(session: CharacterLifeSessionState, week: number, seed: number, previous: string | null = null): string {
  const used = new Set([session.player.character.name, ...allCampNpcs(session).flatMap(n => [n.character.name, ...n.ntr.regulars.map(r => r.name)])]);
  const names = NPC_NTR.regulars.names.filter(name => !used.has(name) && name !== previous);
  if (!names.length) {
    let name = NPC_NTR.regulars.names[0] + ' II', serial = 2;
    while (used.has(name) || name === previous) name = NPC_NTR.regulars.names[0] + ' ' + ++serial;
    return name;
  }
  return names[Math.floor(npcLifeRandom(seed, `camp-leader:${week}`)() * names.length)];
}
// The returned week is the coming Planning week, as for the existing NTR plans.
export function planKidnap(session: CharacterLifeSessionState, week: number, seed: number): Camp['plan'] {
  const camp = session.camp, data = NPC_CAMP.kidnap;
  if (!NPC_CAMP.enabled || week < data.fromWeek || week < camp.nextPlanWeek || camp.plan || camp.caught || camp.jailed ||
      camp.quietUntil !== null && week < camp.quietUntil || camp.held.some(row => !row.joined) ||
      camp.held.filter(row => row.joined).length >= data.joinedMax) return null;
  const eligible = session.npcs.filter(npc => kidnapEligible(session, npc));
  if (!eligible.length) return null;
  const draw = npcLifeRandom(seed, `camp-plan:${week}`), order = session.city.society!.order;
  if (draw() * 100 >= kidnapPercent(order.crime, order.security)) return null;
  return { npcId: eligible[Math.floor(draw() * eligible.length)].character.id, week, guarded: false };
}
