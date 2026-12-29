import { applyDifficulty, difficultyProfile, buildingWorkerCap, societySoldiers, garrisonSecurity, idleWatchHouse, SOCIETY_BUILDINGS, SOCIETY_PLOT_IDS, societyPlot, societyStaff, TRIAL_BUILDINGS, GOODS_STOCK_TRIAL, type TileTrialState, RING4_TRIAL, RETAINERS_HALL_TRIAL, npcBeds, type SocietyTier, type SocietyWallRing, type DifficultyId } from '@haven/core';
import { societyWorkforce, SOCIETY_WEEK_TRIAL as T, type SocietyNote } from '@haven/simulation';
import raidCopy from './raid-text.json' with { type: 'json' };
import summaryCopy from './posts-summary-text.json' with { type: 'json' };
export function postSummary(npcs: readonly import('@haven/core').WorldNpc[], tileId:string):string {
 const team=npcs.filter(n=>n.postTileId===tileId),lead=team.find(n=>n.postLead);
 return lead?lead.character.name+(team.length>1?` · ${team.length-1} ${summaryCopy.helping}`:''):'';
}
export type ClassId = 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound';
export type ColourKey = ClassId | 'none';
export const CLASS_LABELS: Record<ClassId,string> = {free:'Free residents',makers:'Makers',luminaries:'Luminaries',merchants:'Merchants',bound:'The Bound'};
const colours: Record<string,ColourKey> = {'common-housing':'free','makers-rowhouses':'makers','scholars-quarters':'luminaries','merchant-townhouses':'merchants','slave-quarters':'bound',hospital:'luminaries','town-hall':'merchants','builders-yard':'makers',academy:'luminaries','town-market':'merchants','trading-post':'merchants','counting-house':'merchants',warehouse:'makers',smithy:'makers',library:'luminaries',processor:'makers',workshop:'makers',weaver:'makers','mansion':'merchants','retainers-hall':'luminaries','guild':'makers','auction-house':'free','slave-market':'bound'};
export function buildingColour(typeId:string):ColourKey { return colours[typeId] ?? 'none'; }
export function effectLine(typeId:string,level:number):string {
 const info=SOCIETY_BUILDINGS[typeId];
 if(info?.reserved) return 'Not available yet';
 const beds=npcBeds(typeId,level);
 if(beds) return `${beds} NPC beds`;
 if(info?.housing) {
  const names={...CLASS_LABELS,elite:'Elites of any group',bound:'Bound'};
  return `Houses ${info.housing.byLevel[level-1]} ${names[info.housing.class]}`;
 }
 switch(typeId) {
 case 'tavern':return `+${level===1?T.tavernL1:T.tavernL2} satisfaction to Free residents and Makers while fed`;
 case 'hospital': {const n=level===1?T.hospitalL1:T.hospitalL2;return `+${n} satisfaction to every class except the Bound; −${n} Desperation`;}
 case 'town-hall':return 'Opens Ring 3; hosts an NPC manager post';
 case 'builders-yard':return `Opens Ring 2; construction −${10*level}%`;
 case 'academy':return `Trains up to ${T.trainingPerLevel*level} Free residents per week`;
 case 'town-market':return `Distributes up to ${GOODS_STOCK_TRIAL.capacityPerLevelMilli*level/1000} Goods per week`;
 case 'trading-post':return `Imports ${2*level} Luxury per week for ${3*level} Gold`;
 case 'counting-house':return `+${10*level}% tax; opens Ring 4 when operating`;
 default:return '';
 }
}
export function insideTiers(city:TileTrialState) {
 const labels:Record<SocietyTier,string>={estate:'Estates',housing:'Housing',service:'Services',specialist:'Specialist',slum:'Slum'};
 return (Object.keys(labels) as SocietyTier[]).map(tier=>({tier,label:labels[tier],plots:SOCIETY_PLOT_IDS.filter(id=>societyPlot(id)!.tier===tier).map(tileId=>{const {ring}=societyPlot(tileId)!;return {tileId,ring,locked:ring>(city.society?.wallRing??1)};})}));
}
export function buildOptions(city:TileTrialState,tileId:string):{typeId:string;label:string;available:boolean}[] {
 const plot=societyPlot(tileId);
 if(plot) {
  if(plot.tier==='estate'||plot.ring>(city.society?.wallRing??1)) return [];
  return Object.entries(SOCIETY_BUILDINGS).filter(([,v])=>(v.tier===plot.tier||v.alsoTier===plot.tier)).sort((a,b)=>Number(a[1].reserved)-Number(b[1].reserved)).map(([typeId,v])=>{
   const single=['guild','auction-house','slave-market'].includes(typeId);
   const alreadyBuilt=single&&city.tiles.some(t=>t.id!==tileId&&t.building?.typeId===typeId);
   const label=typeId==='watch-house'&&plot.tier==='slum'?'Watch House · +5 Security in the Slum':v.reserved?`${reservedNames[typeId]} — Not available yet`:TRIAL_BUILDINGS[typeId].name;
   const hallLimit=typeId==='retainers-hall'&&city.tiles.filter(t=>t.building?.typeId===typeId).length>=RETAINERS_HALL_TRIAL.maxPerCity&&
    city.tiles.find(t=>t.id===tileId)?.building?.typeId!==typeId;
   return {typeId,label:alreadyBuilt?`${label} — One per city`:hallLimit?"Retainers' Hall — Two per city":label,available:!v.reserved&&!alreadyBuilt&&!hallLimit};
  });
 }
 const outside=outsidePlot(tileId);
 if(outside&&(outside.ring>city.society!.wallRing||city.society!.outside[tileId].wild))return [];
 if(!city.tiles.some(t=>t.id===tileId)) return [];
 return Object.entries(TRIAL_BUILDINGS).filter(([id,d])=>id!=='market'&&!d.terrain.includes('town')).map(([typeId,d])=>({typeId,label:d.name,available:true}));
}
const reservedNames:Record<string,string>={'watch-house':'Watch House',warehouse:'Warehouse',smithy:'Smithy',library:'Library','black-market':'Black Market',arena:'Arena','drug-store':'Drug Store'};
export function staffPools(city:TileTrialState) {
 const workforce=societyWorkforce(city.society!);
 const pools={basic:{assigned:0,available:workforce.free+workforce.bound},makers:{assigned:0,available:workforce.makers},luminaries:{assigned:0,available:workforce.luminaries},merchants:{assigned:0,available:workforce.merchants}};
 for(const {building:b} of city.tiles) if(b?.enabled) {const staff=societyStaff(b.typeId);if(staff) pools[staff].assigned+=b.workers;}
 for(const o of Object.values(city.society!.outside)) pools.basic.assigned+=o.clearWorkers;
 return pools;
}
export function plannedHousing(city:TileTrialState) {
 const totals={free:0,makers:0,luminaries:0,merchants:0,elite:0,bound:0};
 for(const {building:b} of city.tiles) if(b?.enabled) {const housing=SOCIETY_BUILDINGS[b.typeId]?.housing;if(housing) totals[housing.class]+=housing.byLevel[b.level-1];}
 return totals;
}
const townPlotIds = SOCIETY_PLOT_IDS.filter(id=>societyPlot(id)!.tier!=='estate');
export const TOWN_PLOT_COUNT = townPlotIds.length;
export function wallStatus(city:TileTrialState):{ring:SocietyWallRing;openPlots:number;next:null|{ring:2|3|4;text:string}} {
 const ring=city.society!.wallRing;
 const openPlots=townPlotIds.filter(id=>societyPlot(id)!.ring<=ring).length;
 if(ring===4) return {ring,openPlots,next:null};
 if(ring===3) {
  const {goldMilli,woodMilli,ironMilli,stoneFactor}=RING4_TRIAL;
  return {ring,openPlots,next:{ring:4,text:`Needs an operating Counting House. Cost: ${formatMilli(goldMilli)} Gold, ${formatMilli(woodMilli)} Wood, ${formatMilli(ironMilli)} Iron, ${formatMilli(O.wallRing3StoneMilli*stoneFactor)} Stone.`}};
 }
 return {ring,openPlots,next:{ring:ring===1?2:3,text:ring===1?"Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron.":'Needs an operating Town Hall. Cost: 60 Gold, 40 Wood, 20 Iron, 30 Stone.'}};
}
export function noteSentence(id:ClassId,note:SocietyNote,enslaved:number):string {
 const label=CLASS_LABELS[id];
 const sentences:Record<SocietyNote,string>={'food-short':`${label} went short of Food.`,'goods-short':`${label} went short of Goods.`,'luxury-short':`${label} Elites went short of Luxury.`,overcrowded:`${label} housing is overcrowded (−${T.overcrowding} satisfaction).`,'housing-full':`No ${label} arrived: ${label}' housing is full.`,'no-slave-room':'Debt enslavement was limited: Slave Quarters are full.','training-no-housing':`Training was limited: ${label} housing is full.`,'training-no-gold':'Training was limited: not enough Gold.',unemployed:`Some ${label} had no work, so debt pressure rose.`,'debt-enslavement':`${enslaved} ${label} fell into debt slavery.`};
 return sentences[note];
}
export function workforceSummary(city:TileTrialState):string {
 const pools=staffPools(city);
 return Object.entries(pools).map(([id,p])=>`${id[0].toUpperCase()+id.slice(1)} ${p.assigned}/${p.available}`).join(' · ')+' WF assigned';
}
import { buildItemWeekContext, OUTSIDE_PLOTS, OUTSIDE_TRIAL as O, outsidePlot, type CharacterLifeSessionState, type TileTrialReport } from '@haven/core';
import { resolveWorkshopOperation } from '@haven/simulation';
import { payNpcWages } from '../../simulation/src/household-week.js';
import { runTileTrialWeek } from '../../simulation/src/tile-trial-week.js';
import { formatMilli } from './milli-format.js';
export function outsideRings(city:TileTrialState) {
 return ([1,2,3] as const).map(ring=>({ring,locked:ring>city.society!.wallRing,plots:OUTSIDE_PLOTS.filter(p=>p.ring===ring).map(p=>{
 const o=city.society!.outside[p.id],tile=city.tiles.find(t=>t.id===p.id)!,b=tile.building;
 const good=p.terrain==='forest'?'Wood':p.terrain==='ore'?'Iron':'Stone';
 return {tileId:p.id,terrain:tile.terrain,wild:o.wild,clear:o.wild?{progress:o.clearMilli/1000,work:O.clearWork[p.terrain]/1000}:null,
 deposit:o.depositMilli===null?null:{good:good as 'Wood'|'Iron'|'Stone',remaining:o.depositMilli/1000,cap:o.capMilli!/1000},
 deepShaftAllowed:ring<=city.society!.wallRing&&!o.wild&&!o.deepShaft&&o.depositMilli!>0&&!!b&&['mine','quarry'].includes(b.typeId)&&city.society!.research.completed.includes('deep-mining')};
 })}));
}
function workshopOpening(city: TileTrialState, session?: CharacterLifeSessionState) {
  if (!session) return { city, context: undefined };
  const opening = payNpcWages(session).session;
  return { city: opening.city, context: buildItemWeekContext(opening) };
}
export function forecastWorkshopOperation(city: TileTrialState, session?: CharacterLifeSessionState) {
  try {
    const opening = workshopOpening(city, session);
    return resolveWorkshopOperation(opening.city, opening.context);
  } catch {
    // A valid checkpoint can still exceed safe arithmetic when the week is simulated.
    return undefined;
  }
}
function staffedWarehouses(city: TileTrialState) {
  return city.tiles.filter(({ building }) =>
    building?.enabled && building.typeId === 'warehouse' && building.workers === buildingWorkerCap(building.typeId, building.level));
}
function storageCapacityMilli(city: TileTrialState, session?: CharacterLifeSessionState): number {
  const warehouses = staffedWarehouses(city);
  if (!warehouses.length) return O.storage.baseMilli;
  try {
    const opening = workshopOpening(city, session);
    const { operatingIds } = resolveWorkshopOperation(opening.city, opening.context);
    if (!warehouses.some(tile => operatingIds.has(tile.id))) return O.storage.baseMilli;

    // The week can release a funded Warehouse's workers before it caps stocks.
    const projected = structuredClone(opening.city);
    runTileTrialWeek(projected, opening.context);
    return staffedWarehouses(projected).reduce((capacity, tile) =>
      capacity + (operatingIds.has(tile.id) ? O.storage.warehousePerLevelMilli * tile.building!.level : 0),
      Number(O.storage.baseMilli));
  } catch {
    return O.storage.baseMilli;
  }
}
export function storageView(city: TileTrialState, session?: CharacterLifeSessionState) {
 const society=city.society!,settlement=city.world.settlements[city.world.activeSettlementId!],stocks=settlement.inventory;
 const capacity = storageCapacityMilli(city, session);
 const amounts={Food:stocks.food,Wheat:stocks.wheat,Wood:stocks.wood,Iron:stocks.iron,Stone:society.stocksMilli.stone,Wool:society.stocksMilli.wool,Cloth:society.stocksMilli.cloth,Herbs:society.stocksMilli.herbs,Goods:city.goodsStock!.amountMilli,Luxury:society.luxuryStockMilli};
 return Object.entries(amounts).map(([good,amount])=>({good,amount:amount/1000,capacity:capacity/1000}));
}
export function outsideReportLines(report:Readonly<TileTrialReport>):string[] {
 const o=report.outside;if(!o)return [];
 return [...Object.entries(o.spoiledMilli).map(([good,n])=>`${formatMilli(n)} ${good[0].toUpperCase()+good.slice(1)} spoiled: storage full.`),
 ...o.exhausted.map(id=>`${id}: deposit exhausted; the ${TRIAL_BUILDINGS[outsidePlot(id)!.terrain==='ore'?'mine':'quarry'].name} closed and the plot is now plain.`),
 ...o.cleared.map(id=>`${id} cleared.`),...o.researchCompleted.map(topic=>`Research completed: ${RESEARCH_LABELS[topic]}.`),...o.hospitalsIdle.map(id=>`${id}: Hospital idle, no Herbs.`)];
}

import { securityTarget, crimeTarget, authorityTarget, orderBand, stressPenalty, mansionTerms,
  donationGoldMilli, levySatisfactionCost, type ResearchTopic, type OrderReport } from '@haven/core';
import {orderFacts, executeCharacterLifeCommand} from '@haven/simulation';
export const RESEARCH_LABELS:Record<ResearchTopic,string>={'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'};
const planningOrderTargets = Symbol('planning Order targets');
type PlanningOrderCity = TileTrialState & { [planningOrderTargets]?: OrderReport['targets'] & { chancePercent?: number } };

export function planningOrderCity(session: CharacterLifeSessionState): PlanningOrderCity {
  const { city, player } = session;
  if (city.phase === 'report') {
    // R-032: forecast the week 'Plan next week' opens, on a copy; the report keeps its own Order values.
    const next = executeCharacterLifeCommand(structuredClone(session), { type: 'NEXT_WEEK', expectedRevision: city.revision });
    const targets = next.success ? planningOrderCity(next.next)[planningOrderTargets] : undefined;
    return targets ? { ...city, [planningOrderTargets]: targets } : city;
  }
  if (city.phase !== 'planning') return city;
  const penalty = stressPenalty(player.needs, player.character.emotions.stress, city.world.week);
  try {
    const opening = payNpcWages(session).session;
    const terms = mansionTerms(opening);
    if (!terms) return city;
    const { levyPercent, donatedThisWeekMilli } = player.purse;
    const donation = donationGoldMilli(donatedThisWeekMilli, city.society!.difficulty);
    const draft = structuredClone(opening.city);
    const report = runTileTrialWeek(draft, buildItemWeekContext(opening), levySatisfactionCost(levyPercent, donation),
      { terms, stressPenalty: penalty });
    // Keep projected targets on the view copy. Commands and checkpoints use the original city.
    return report.order ? { ...city, [planningOrderTargets]: { ...report.order.targets, chancePercent: report.crimeEvent?.chancePercent } } : city;
  } catch {
    // Match the other planning forecasts when a week exceeds safe arithmetic.
    return city;
  }
}

export function orderRows(city:PlanningOrderCity,mansionAuthority=0):{label:'Security'|'Crime'|'Authority';value:number;target:number;band:'Low'|'Fair'|'High'}[]{
 const order=city.society!.order;
 let targets=city[planningOrderTargets];
 if(!targets){
  const facts=orderFacts(city,new Set(city.tiles.filter(t=>t.building?.enabled).map(t=>t.id)));
  facts.lawAuthority+=mansionAuthority;
  targets={security:securityTarget(facts),crime:crimeTarget(facts,order.security),authority:authorityTarget(facts,order.security,order.crime)};
 }
 return (['security','crime','authority'] as const).map(key=>({label:({security:'Security',crime:'Crime',authority:'Authority'} as const)[key],value:order[key],target:targets[key],band:orderBand(order[key])}));
}
export const ORDER_GOODS=['gold','food','wheat','wood','iron','stone','wool','cloth','herbs','goods','luxury'] as const;
export function orderReportLines(report:Readonly<TileTrialReport>):string[]{
 const o=report.order;if(!o)return [];
 const lines=(['security','crime','authority'] as const).map(key=>`${key[0].toUpperCase()+key.slice(1)} ${o.before[key]} → ${o.after[key]} (target ${o.targets[key]})`);
 const theft=ORDER_GOODS.filter(key=>(o.theftMilli[key]??0)>0).map(key=>`−${formatMilli(o.theftMilli[key]!)} ${key[0].toUpperCase()+key.slice(1)}`);
 if(theft.length)lines.push(`Theft: ${theft.join(', ')}`);
 if(o.tensionAdded>0)lines.push(`Crime raised Tension by ${o.tensionAdded}.`);
 if(o.satisfactionLost>0)lines.push(`Crime lowered satisfaction by ${o.satisfactionLost}.`);
 if(o.taxModifierBps!==0)lines.push(`Authority ${o.before.authority}: taxes ${o.taxModifierBps>0?'+':'−'}${Math.abs(o.taxModifierBps)/100}%.`);
 if(o.arrivalsBudgetBefore>0&&o.arrivalsBudgetAfter<o.arrivalsBudgetBefore)lines.push(`Authority ${o.before.authority}: half of the newcomers turned away.`);
 if(o.arrivalsBudgetAfter===o.arrivalsBudgetBefore+1)lines.push(`Authority ${o.before.authority}: one more newcomer stayed.`);
 return lines;
}
import { CRISIS_TRIAL, type CrisisCardKind, type CrisisStage } from '@haven/core';
export const CRISIS_CARD_COPY:Record<CrisisCardKind,{title:string;text:string}>={
 demand:{title:'The Hungry Demand Bread',text:'Three weeks of hunger. Crowds gather at the granary and demand food.'},
 protest:{title:'Protest in the Streets',text:'The demand went unanswered. Crowds fill the streets and shout at your gate.'},
 rebellion:{title:'Open Rebellion',text:'The city rises against you. Feed your people within four weeks or lose Haven.'},
};
const stageNames:Record<CrisisStage,string>={none:'Calm',warning:'Warning',demand:'Demand',protest:'Protest',rebellion:'Rebellion',fallen:'Fallen'};
export function crisisRow(city:TileTrialState):string {
 const c=city.society!.crisis;
 return [`${stageNames[c.stage]} · ${c.weeksInStage} weeks`,...(c.hungerStreak?[`Hungry weeks in a row: ${c.hungerStreak}`]:[]),...(c.promise?[`Promise: ${c.promise.weeksLeft} weeks left`]:[]),...(c.stage==='rebellion'?[`Weeks left: ${CRISIS_TRIAL.finalWeeks-c.weeksInStage}`]:[])].join(' · ');
}
const signed=(n:number)=>`${n<0?'−':'+'}${Math.abs(n)}`;
export function crisisReportLines(report:Readonly<TileTrialReport>):string[]{
 const c=report.crisis;if(!c)return [];
 const stages:CrisisStage[]=['none','warning','demand','protest','rebellion','fallen'];
 const lines:string[]=[];
 if(c.stageBefore!==c.stageAfter)lines.push(`Unrest ${stages.indexOf(c.stageAfter)>stages.indexOf(c.stageBefore)?'rose':'eased'}: ${stageNames[c.stageBefore]} → ${stageNames[c.stageAfter]}.`);
 if(c.hungerStreak)lines.push(`Hungry weeks in a row: ${c.hungerStreak}.`);
 if(c.promise&&c.promise.result!=='pending')lines.push(`Promise ${c.promise.result}: Tension ${signed(c.promise.tensionDelta)}, Authority ${signed(c.promise.authorityDelta)}.`);
 if(c.lastChoice){const a=c.lastChoice;lines.push(`Your answer last week: ${a.option[0].toUpperCase()+a.option.slice(1)}${a.option==='pay'?` (−${formatMilli(a.goldMilli)} Gold, Tension ${signed(CRISIS_TRIAL.pay[a.stage].tension)})`:''}.`);}
 return lines;
}

import { crimeChancePercent } from '@haven/core';
export function standingRow(city:TileTrialState):string {
 const n=city.society!.standing;return `Standing ${n} · ${orderBand(n)}`;
}
export function crimeChanceRow(city:PlanningOrderCity):string {
 const chance=city[planningOrderTargets]?.chancePercent??crimeChancePercent(city.society!.order.crime,idleWatchHouse(city,forecastWorkshopOperation(city)?.operatingIds));
 return `Crime events: ${chance}% a week`;
}
export const END_SCREEN_COPY:Record<'rebellion'|'assassination'|'wounds',{title:string;text:string}>={
 wounds:{title:'Your Lord Has Died',text:'Your wounds proved fatal.'},
 rebellion:{title:'The City Has Fallen',text:'Hunger turned Haven against you.'},
 assassination:{title:'The Lord Is Dead',text:"An assassin's blade ended your rule."},
};
export function crimeReportLine(report:Readonly<TileTrialReport>):string {
 const c=report.crimeEvent,e=c?.event;
 if(!e)return 'A quiet week on the streets.';
 if(c?.wifeSaved)return `The Wife saved the Lord. ${c.wifeSaved.name} died.`;
 switch(e.kind){
 case 'robbery':
  if(e.lossMilli===0)return `A gang tried to rob the ${e.target==='gold'?'treasury':'stores'} but took nothing.`;
  return `A gang robbed the ${e.target==='gold'?'treasury':'stores'}: −${formatMilli(e.lossMilli!)} ${e.target![0].toUpperCase()+e.target!.slice(1)}.`;
 case 'smear':return `Rumours spread about the Lord: Standing −${e.standingLoss}.`;
 case 'raid':return e.soldiersKilled===0?raidCopy.none:e.soldiersSaved?raidCopy.saved.replace('{dead}',String(e.soldiersKilled)).replace('{saved}',String(e.soldiersSaved)):garrisonText(raidCopy.deaths,e.soldiersKilled??0);
 case 'assassination':return e.outcome==='foiled'?'Guards stopped an assassin.':e.outcome==='wounded'?`An assassin wounded you: health −${c!.lordHealthLoss}, Standing −${e.standingLoss}, Authority −${e.authorityLoss}.`:END_SCREEN_COPY.assassination.text;
 }
}

import { LAW_CATALOG, type LawId, type SocietyClassKey } from '@haven/core';
export const GROUP_LABELS: Record<SocietyClassKey,string> = {free:'Free residents',makers:'Makers',luminaries:'Luminaries',merchants:'Merchants'};
export function lawsRow(state:TileTrialState):string { return `Laws ${state.society!.laws.active.length}/3`; }
export function lawEffectLine(id:LawId,difficulty:DifficultyId='normal'):string {
 const vicePay=formatMilli(applyDifficulty(LAW_CATALOG['licensed-vice'].effect.incomeMilli??0,difficultyProfile(difficulty).lawPayBps));
 const copy:Record<LawId,string>={curfew:'Security target +10; Free satisfaction −2','watch-levy':'Costs 1 Gold; Crime target −5','guild-charters':'Makers satisfaction +2; Merchants satisfaction −2','war-tithe':"Tax +10 %; every group's satisfaction −1",'poor-relief':'Costs 1.5 Gold; Desperation −3; Free satisfaction +2','free-assembly':'Tension −3; Authority target −5','public-punishments':'Crime target −10; Tension +2','licensed-vice':`Earns ${vicePay} Gold; Luminaries satisfaction −2`};
 return copy[id];
}
export function lawReportLines(report:Readonly<TileTrialReport>):string[] {
 const l=report.laws;if(!l)return [];
 const lines=[l.inForce.length?`Laws in force: ${l.inForce.map(id=>LAW_CATALOG[id].name).join(', ')}.`:'No laws in force.',
 ...l.costs.map(c=>`${LAW_CATALOG[c.lawId].name} cost ${formatMilli(c.goldMilli)} Gold.`),
 ...l.unfunded.map(id=>`${LAW_CATALOG[id].name} was unfunded: no effect this week.`)];
 if(l.incomeMilli)lines.push(`Licensed Vice earned ${formatMilli(l.incomeMilli)} Gold.`);
 if(l.promise){const p=l.promise;lines.push(p.outcome==='kept'?`You kept your promise to the ${GROUP_LABELS[p.group]}: Authority +3.`:`You broke your promise to the ${GROUP_LABELS[p.group]}: satisfaction −10, Tension +10.`);}
 return lines;
}

function garrisonText(pattern:string,n:number,g=0):string {return pattern.replace('{n}',String(n)).replace('{g}',String(g));}
export function soldiersRow(state:TileTrialState):string {
 const n=societySoldiers(state);return garrisonText(raidCopy.garrison,n,garrisonSecurity(n));
}
export function garrisonReportLine(report:Readonly<TileTrialReport>):string {
 const o=report.order;return o?garrisonText(raidCopy.onDuty,o.soldiers,o.garrisonSecurity):'';
}
