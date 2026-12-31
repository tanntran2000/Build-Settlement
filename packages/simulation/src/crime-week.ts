import { defendingCity, raidLosses, trimGarrison, societySoldiers, soldierTiles, idleWatchHouse, CRIME_TRIAL as C, NPC_CAMP, npcLifeRandom, crimeChancePercent, crimeSeverity, crimeRandom, societyPopulation, ITEM_TRIAL, MANSION_CATALOG, type ItemWeekContext, type CrimeEventReport, type TileTrialState } from '@haven/core';
import { releaseSocietyWorkers } from './society-facilities.js';

interface PreparedCrime {
 chancePercent: number;
 event: CrimeEventReport['event'];
 goldLossMilli: number;
 applyRobbery?: () => void;
 foiled?: boolean;
 fatalRoll?: number;
 betrayer?: string;
}

// The draws use post-theft Security/Crime. The law promise between selection
// and application can change Authority and satisfaction, which consume no draws.
export function prepareCrimeWeek(s:TileTrialState, fundedTileIds:ReadonlySet<string>, rng:()=>number, ctx?:ItemWeekContext):PreparedCrime {
 const society=s.society!,order=society.order;
 const chancePercent=crimeChancePercent(order.crime,idleWatchHouse(s,fundedTileIds,ctx?.posts),ctx?.campJoined);
 const plan:PreparedCrime={chancePercent,event:null,goldLossMilli:0};
 if(rng()*100>=chancePercent)return plan;
 const soldiers=societySoldiers(defendingCity(s,ctx?.campAway));
 const available=(['robbery','smear','raid','assassination'] as const).filter(kind=>kind==='raid'?soldiers>0:kind==='assassination'?order.crime>=C.assassinationMinCrime:true);
 const weight=(kind:typeof available[number])=>C.weights[kind]*(kind==='raid'&&ctx?.campDangerous?.length?NPC_CAMP.betrayal.raidWeight:1);
 let pick=rng()*available.reduce((sum,kind)=>sum+weight(kind),0);
 const kind=available.find(kind=>{pick-=weight(kind);return pick<0;})!;
 const severity=crimeSeverity(order.crime),event:NonNullable<CrimeEventReport['event']>={kind,severity};
 plan.event=event;
 if(kind==='raid'||kind==='robbery')for(const npc of ctx?.campDangerous??[]){
  const percent=npc.hold/NPC_CAMP.betrayal.divisor/(npc.mansion?NPC_CAMP.betrayal.mansionDivisor:1);
  if(npcLifeRandom(s.world.worldMetadata.worldSeed,`camp-betray:${s.world.week-1}:${npc.id}`)()*100<percent){plan.betrayer=npc.id;break;}
 }
 if(kind==='robbery'){
  const stocks=s.world.settlements[s.world.activeSettlementId!].inventory;
  const targets: {key:NonNullable<typeof event.target>;get:()=>number;set:(n:number)=>void}[]=[];
  for(const key of ['gold','food','wheat','wood','iron'] as const)targets.push({key,get:()=>stocks[key],set:n=>{stocks[key]=n;}});
  for(const key of ['stone','wool','cloth','herbs'] as const)targets.push({key,get:()=>society.stocksMilli[key],set:n=>{society.stocksMilli[key]=n;}});
  targets.push({key:'goods',get:()=>s.goodsStock!.amountMilli,set:n=>{s.goodsStock!.amountMilli=n;}},{key:'luxury',get:()=>society.luxuryStockMilli,set:n=>{society.luxuryStockMilli=n;}});
  const choices=targets.filter(t=>t.key==='gold'||t.get()>0),target=choices[Math.floor(rng()*choices.length)];
  const usual=BigInt(target.get())*BigInt(C.robberyBps[severity])/10000n;
  const loss=Math.min(target.get(),Number(plan.betrayer?usual*BigInt(NPC_CAMP.betrayal.robberyPercent)/100n:usual));
  event.target=target.key;event.lossMilli=loss;
  plan.goldLossMilli=target.key==='gold'?loss:0;
  plan.applyRobbery=()=>target.set(target.get()-loss);
 }else if(kind==='assassination'){
  plan.foiled=rng()*100<Math.max(0,order.security-(ctx?.campJoined??0)*NPC_CAMP.joined.foil);
  if(!plan.foiled&&order.crime>=C.fatal.minCrime&&order.security<C.fatal.maxSecurity)plan.fatalRoll=rng();
 }
 return plan;
}

export function resolveCrimeWeek(
 s:TileTrialState, fundedTileIds:ReadonlySet<string>, rng?:()=>number, ctx?:ItemWeekContext,
 mansionReductionBps=0, prepared?:PreparedCrime, wife?:CrimeEventReport['wifeSaved'],
):CrimeEventReport {
 const society=s.society!,order=society.order,standingBefore=society.standing;
 const clamp=(n:number)=>Math.max(0,Math.min(100,n));
 society.standing=clamp(standingBefore+Math.sign(C.standing.newGame-standingBefore)*C.standing.drift);
 const plan=prepared??prepareCrimeWeek(s,fundedTileIds,rng??crimeRandom(s.world.worldMetadata.worldSeed,s.world.week-1),ctx);
 const {event,chancePercent}=plan;
 const report:CrimeEventReport={standingBefore,standingAfter:society.standing,chancePercent,event,lordHealthLoss:0};
 if(plan.betrayer)report.betrayer=plan.betrayer;
 if(!event)return report;
 const {kind,severity}=event,effects=ITEM_TRIAL.effects;
 const combatFatalReduction=ctx?Math.min(effects.fatalCap,Math.floor(Math.max(0,ctx.playerSkills.combat-effects.threshold)/effects.fatalStep)):0;
 const fatalChance=mansionReductionBps===0?(C.fatal.chance*100-combatFatalReduction)/100:
  Math.max(MANSION_CATALOG.calibration.fatalChanceFloorBps,C.fatal.chance*10000-combatFatalReduction*100-mansionReductionBps)/10000;
 if(kind==='robbery'){
  plan.applyRobbery!();
 }else if(kind==='smear'){
  const before=society.standing;society.standing=clamp(before-C.smear[severity]);event.standingLoss=before-society.standing;
 }else if(kind==='raid'){
  const defence=defendingCity(s,ctx?.campAway),barracks=soldierTiles(s),losses=plan.betrayer?{dead:Math.min(societySoldiers(defence),C.raidDeaths[severity]*NPC_CAMP.betrayal.deaths),saved:0}:raidLosses(defence,severity),deaths=losses.dead;let left=deaths;
  const out=new Map(ctx?.campAway?.map(r=>[r.tileId,r]));
  // Kinds span the whole city; each pass retains city.tiles order within its kind.
  const take=(tile:typeof barracks[number],available:number,remove?:(n:number)=>void)=>{
   const count=Math.min(left,available); if(!count)return;
   remove?.(count);tile.building!.workers-=count;left-=count;
   trimGarrison(society,tile.id,tile.building!.workers);
  };
  for(const tile of barracks)if(tile.building!.typeId==='watch-house')take(tile,tile.building!.workers);
  const camps=s.tiles.filter(t=>t.building?.enabled&&t.building.typeId==='military-barracks');
  for(const tile of camps){const g=society.garrison[tile.id];take(tile,tile.building!.workers-(g?g.soldiers+g.recruits.reduce((a,n)=>a+n,0):0)-(out.get(tile.id)?.guards??0));}
  const groups=camps.reduce((n,t)=>Math.max(n,society.garrison[t.id]?.recruits.length??0),0);
  for(let week=0;week<groups;week++)for(const tile of camps){const g=society.garrison[tile.id];if(g)take(tile,g.recruits[week]-(out.get(tile.id)?.recruits[week]??0),n=>{g.recruits[week]-=n;});}
  for(const tile of camps){const g=society.garrison[tile.id];if(g)take(tile,g.soldiers-(out.get(tile.id)?.soldiers??0),n=>{g.soldiers-=n;});}
  if(losses.saved)event.soldiersSaved=losses.saved;
  left=deaths;const free=Math.min(left,society.classes.free);society.classes.free-=free;left-=free;
  for(const key of ['free','makers','luminaries','merchants'] as const){const count=Math.min(left,society.classes.bound[key]);society.classes.bound[key]-=count;left-=count;}
  s.world.settlements[s.world.activeSettlementId!].cohorts.find(c=>c.id==='weekly_middle')!.count=societyPopulation(society);
  releaseSocietyWorkers(s,ctx?.campAway);event.soldiersKilled=deaths;
 }else if(plan.foiled){event.outcome='foiled';}
 else if(plan.fatalRoll!==undefined&&plan.fatalRoll<fatalChance){
  if(wife){event.outcome='saved';report.wifeSaved=wife;}
  else{event.outcome='killed';society.crisis.stage='fallen';society.crisis.fallCause='assassination';society.pendingCard=null;}
 }else{
  const medicalWoundReduction=ctx?Math.floor(Math.max(0,ctx.playerSkills.medical-effects.threshold)/effects.woundStep):0;
  const ironhideWoundReduction=ctx?.playerTraits.includes('ironhide')?effects.ironhideWoundReduction:0;
  event.outcome='wounded';report.lordHealthLoss=Math.max(effects.woundFloor,C.wound.health-medicalWoundReduction-ironhideWoundReduction);
  event.standingLoss=Math.min(society.standing,C.wound.standing);society.standing-=event.standingLoss;
  event.authorityLoss=Math.min(order.authority,C.wound.authority);order.authority-=event.authorityLoss;
 }
 report.standingAfter=society.standing;return report;
}
