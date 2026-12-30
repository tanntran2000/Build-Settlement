import { type LawTerms, isSocietyState, societyPopulation, type SocietyState } from '@haven/core';
export type SocietyClassId = 'free' | 'makers' | 'luminaries' | 'merchants' | 'bound';
type Group = 'makers' | 'luminaries' | 'merchants';
type Citizen = 'free' | Group;
const groups: readonly Group[] = ['makers', 'luminaries', 'merchants'];
const citizens: readonly Citizen[] = ['free', ...groups];
const ids: readonly SocietyClassId[] = [...citizens, 'bound'];
export interface SocietyFacilities {
  housing: Record<SocietyClassId | 'elite', number>;
  tavernLevels: readonly number[]; hospitalLevels: readonly number[];
  academyLevels: number; countingHouseLevels: number; operatingSlumBuildings: number;
}
export interface SocietyEmployment { workforce: Record<SocietyClassId, number>; assigned: Record<SocietyClassId, number> }
export interface SocietyWeekInput {
  reservedBasic?: number;
  lawTerms: LawTerms;
  society: SocietyState; foodAvailableMilli: number; goodsServableMilli: number; luxuryImportedMilli: number;
  facilities: SocietyFacilities; employment: SocietyEmployment; arrivalsBudget: number; goldAvailableMilli: number; levyPenalty?: number;
}
export type SocietyNote = 'food-short' | 'goods-short' | 'luxury-short' | 'overcrowded' | 'housing-full' | 'no-slave-room' | 'training-no-housing' | 'training-no-gold' | 'unemployed' | 'debt-enslavement';
export interface SocietyClassReport {
  foodBps: number; goodsBps: number; luxuryBps: number | null;
  satisfactionBefore: number; satisfactionAfter: number; arrivals: number; trained: number; enslaved: number;
  debtBefore: number | null; debtAfter: number | null; notes: readonly SocietyNote[];
}
export interface SocietyWeekResult {
  society: SocietyState; foodConsumedMilli: number; goodsConsumedMilli: number; luxuryConsumedMilli: number; goldSpentMilli: number;
  cityHappiness: number;
  report: { classes: Record<SocietyClassId, SocietyClassReport>; eliteArrived: Group | null;
    desperationBefore: number; desperationAfter: number; tensionBefore: number; tensionAfter: number; corruptionAfter: number };
}
export const SOCIETY_WEEK_TRIAL = Object.freeze({
  foodBound:20, foodFree:40, foodCommon:40, foodElite:60, goodsBound:0, goodsFree:10, goodsCommon:20, goodsElite:40, luxuryElite:50,
  tavernL1:2, tavernL2:3, hospitalL1:1, hospitalL2:2, overcrowding:5, luxuryShortage:4,
  corruptionStep:2, corruptionBase:30, corruptionSlum:10, light:40, dark:60,
  trainingPerLevel:2, trainingGoldMilli:1000,
  debtUnemployment:20, debtScarcity:10, debtTax:2, debtOvercrowding:5, debtRecovery:5, debtThreshold:50, debtDivisor:50, debtRelief:20,
  desperationShortage:12, desperationOvercrowding:5, desperationDark:3, desperationLight:2, desperationRecovery:3,
  tensionShortage:6, tensionDesperationDivisor:20, tensionDecay:2, eliteArrivalsMax:1, eliteLuxuryMinimumBps:5000,
});
const T = SOCIETY_WEEK_TRIAL;
const integer = (n:number): bigint => { if (!Number.isSafeInteger(n) || n<0) throw Error('Society needs safe nonnegative integers.'); return BigInt(n); };
const safe = (n:bigint):number => { if(n<0n || n>BigInt(Number.MAX_SAFE_INTEGER)) throw Error('Society arithmetic overflow.'); return Number(n); };
const add = (a:number,b:number) => safe(integer(a)+integer(b));
const product = (a:number,b:number) => safe(integer(a)*integer(b));
const sum = (values:readonly number[]) => safe(values.reduce((n,v)=>n+integer(v),0n));
const ratio = (supply:number,demand:number) => demand===0 ? 10000 : safe(integer(supply)*10000n/integer(demand));
const record = <V>(fn:(id:SocietyClassId)=>V):Record<SocietyClassId,V> => Object.fromEntries(ids.map(id=>[id,fn(id)])) as Record<SocietyClassId,V>;
export function societyCounts(s:SocietyState):Record<SocietyClassId,number> {
  return {free:s.classes.free, makers:add(s.classes.makers.common,s.classes.makers.elite), luminaries:add(s.classes.luminaries.common,s.classes.luminaries.elite), merchants:add(s.classes.merchants.common,s.classes.merchants.elite),bound:sum(Object.values(s.classes.bound))};
}
export function societyWorkforce(s:SocietyState):Record<SocietyClassId,number> {
  const counts=societyCounts(s); return record(id=>Math.floor((id==='free' || id==='bound'?counts[id]:s.classes[id].common)/10));
}
type RequirementsInput = Pick<SocietyWeekInput,'society'|'foodAvailableMilli'|'goodsServableMilli'|'luxuryImportedMilli'>;
export function allocateRequirements(input:RequirementsInput) {
  const s=input.society, counts=societyCounts(s);
  const foodDemand=record(()=>0), goodsDemand=record(()=>0), food=record(()=>0), goods=record(()=>0);
  let foodLeft=safe(integer(input.foodAvailableMilli)), goodsLeft=safe(integer(input.goodsServableMilli));
  let luxuryLeft=add(s.luxuryStockMilli,input.luxuryImportedMilli);
  const luxuryBefore=luxuryLeft;
  const luxury=record(()=>null as number|null);
  function fill(id:SocietyClassId,count:number,foodRate:number,goodsRate:number) {
    const fd=product(count,foodRate), gd=product(count,goodsRate);
    foodDemand[id]=add(foodDemand[id],fd); goodsDemand[id]=add(goodsDemand[id],gd);
    const f=Math.min(foodLeft,fd), g=Math.min(goodsLeft,gd);
    food[id]=add(food[id],f); goods[id]=add(goods[id],g); foodLeft-=f; goodsLeft-=g;
  }
  for(const id of groups) {
    fill(id,s.classes[id].elite,T.foodElite,T.goodsElite);
    const demand=product(s.classes[id].elite,T.luxuryElite), consumed=Math.min(demand,luxuryLeft);
    luxuryLeft-=consumed; if(demand>0) luxury[id]=ratio(consumed,demand);
  }
  for(const id of groups) fill(id,s.classes[id].common,T.foodCommon,T.goodsCommon);
  fill('free',counts.free,T.foodFree,T.goodsFree); fill('bound',counts.bound,T.foodBound,T.goodsBound);
  return {perClass:record(id=>({foodBps:ratio(food[id],foodDemand[id]),goodsBps:ratio(goods[id],goodsDemand[id]),luxuryBps:luxury[id]})),
    foodConsumedMilli:input.foodAvailableMilli-foodLeft,goodsConsumedMilli:input.goodsServableMilli-goodsLeft,
    luxuryConsumedMilli:luxuryBefore-luxuryLeft,luxuryAfterMilli:luxuryLeft};
}
type Allocation = ReturnType<typeof allocateRequirements>['perClass'];
const clamp = (n:number) => Math.max(0,Math.min(100,Math.round(n)));
const levelBonus = (levels:readonly number[],one:number,two:number) => sum(levels.map(level=>{ if(level!==1 && level!==2) throw Error('Invalid society facility level.'); return level===1?one:two; }));
export function resolveSatisfaction(before:SocietyState['satisfaction'],alloc:Allocation,facilities:SocietyFacilities,classes:SocietyState['classes']):Record<SocietyClassId,number> {
  const counts=societyCounts({classes} as SocietyState);
  const tavern=levelBonus(facilities.tavernLevels,T.tavernL1,T.tavernL2), hospital=levelBonus(facilities.hospitalLevels,T.hospitalL1,T.hospitalL2);
  return record(id=>{
    if(counts[id]===0) return before[id];
    const a=alloc[id]; let score=before[id];
    if(a.foodBps<10000) score-=12*(10000-a.foodBps)/10000;
    else if(score<80) score=Math.min(80,score+4);
    // Retain the existing needs formula's two-decimal precision before integer rounding.
    score=Math.round(Math.max(0,Math.min(100,score+2*a.goodsBps/10000))*100)/100;
    if(id!=='free' && id!=='bound' && a.luxuryBps!==null) {
      score-=safe(integer(T.luxuryShortage)*integer(10000-a.luxuryBps)*integer(classes[id].elite)/(10000n*integer(counts[id])));
    }
    if(id!=='bound') { if((id==='free' || id==='makers') && a.foodBps===10000) score+=tavern; score+=hospital; }
    const housed=id==='free'||id==='bound'?counts[id]:classes[id].common;
    if(housed>facilities.housing[id]) score-=T.overcrowding;
    return clamp(score);
  });
}
export function cityHappiness(values:Record<SocietyClassId,number>,counts:Record<SocietyClassId,number>,previous:number):number {
  const population=citizens.reduce((n,id)=>n+integer(counts[id]),0n);
  if(population===0n) return previous;
  const weighted=citizens.reduce((n,id)=>n+integer(counts[id])*integer(values[id]),0n);
  return Number((weighted*200n+population)/(population*2n))/100;
}
export function distributeArrivals(budget:number,counts:Record<SocietyClassId,number>,housing:SocietyFacilities['housing'],foodBps:Record<SocietyClassId,number>):Record<Citizen,number> {
  const room=Object.fromEntries(citizens.map(id=>[id,foodBps[id]===10000?Math.max(0,housing[id]-counts[id]):0])) as Record<Citizen,number>;
  const total=citizens.reduce((n,id)=>n+integer(room[id]),0n);
  const amount=integer(budget)<total?integer(budget):total;
  const result=Object.fromEntries(citizens.map(id=>[id,total===0n?0:safe(amount*integer(room[id])/total)])) as Record<Citizen,number>;
  let remainder=safe(amount)-sum(Object.values(result));
  for(const id of citizens) { if(remainder>0 && result[id]<room[id]) {result[id]++; remainder--; } }
  return result;
}
export function eliteArrival(s:SocietyState,housing:SocietyFacilities['housing'],luxuryBps:number):Group|null {
  if(sum(groups.map(id=>s.classes[id].elite))>=housing.elite || luxuryBps<T.eliteLuxuryMinimumBps) return null;
  return s.corruption<T.light?'luminaries':s.corruption>T.dark?'makers':'merchants';
}
export function resolveTraining(before:SocietyState,f:SocietyFacilities,gold:number,reservedFree=0) {
  const society=structuredClone(before), target=society.training.target, notes:SocietyNote[]=[];
  if(target===null) return {society,trained:0,goldSpentMilli:0,notes};
  const capacity=Math.min(Math.max(0,society.classes.free-reservedFree*10),product(f.academyLevels,T.trainingPerLevel));
  const room=Math.max(0,f.housing[target]-society.classes[target].common);
  const affordable=safe(integer(gold)/integer(T.trainingGoldMilli));
  const trained=Math.min(capacity,room,affordable);
  if(room<capacity) notes.push('training-no-housing');
  if(affordable<Math.min(capacity,room)) notes.push('training-no-gold');
  society.classes.free-=trained; society.classes[target].common=add(society.classes[target].common,trained);
  return {society,trained,goldSpentMilli:product(trained,T.trainingGoldMilli),notes};
}
export function resolveDebt(before:SocietyState,alloc:Allocation,f:SocietyFacilities,e:SocietyEmployment,reservedFree=0) {
  const society=structuredClone(before), notes=record(()=>[] as SocietyNote[]), enslaved=record(()=>0);
  let room=Math.max(0,f.housing.bound-sum(Object.values(society.classes.bound)));
  for(const id of citizens) {
    const common=id==='free'?society.classes.free:society.classes[id].common;
    if(common===0) continue;
    const workforce=integer(e.workforce[id]), assigned=integer(e.assigned[id]);
    const unemployed=workforce>assigned?workforce-assigned:0n;
    const scarcity=Math.max(10000-alloc[id].foodBps,10000-alloc[id].goodsBps);
    const crowded=common>f.housing[id];
    const delta=(workforce===0n?0n:integer(T.debtUnemployment)*unemployed/workforce)
      + integer(T.debtScarcity)*integer(scarcity)/10000n+integer(T.debtTax)*integer(f.countingHouseLevels)+(crowded?integer(T.debtOvercrowding):0n);
    if(unemployed>0n) notes[id].push('unemployed');
    const increasedPressure=safe(integer(society.debtPressure[id])+delta);
    const recovery=unemployed===0n && scarcity===0 && !crowded?T.debtRecovery:0;
    let pressure=clamp(increasedPressure-recovery);
    if(pressure>=T.debtThreshold) {
      const wanted=Math.floor(common/T.debtDivisor), moved=Math.min(wanted,room,id==='free'?Math.max(0,common-reservedFree*10):common);
      if(wanted>room) notes[id].push('no-slave-room');
      if(moved>0) {
        if(id==='free') society.classes.free-=moved; else society.classes[id].common-=moved;
        society.classes.bound[id]=add(society.classes.bound[id],moved); room-=moved; enslaved[id]=moved;
        pressure=Math.max(0,pressure-T.debtRelief); notes[id].push('debt-enslavement');
      }
    }
    society.debtPressure[id]=pressure;
  }
  return {society,notes,enslaved};
}
export function resolveDesperation(before:number,foodBps:number,overcrowded:boolean,corruption:number,hospitalLevels:readonly number[]):number {
  return clamp(before+T.desperationShortage*(10000-foodBps)/10000+(overcrowded?T.desperationOvercrowding:0)
    +(corruption>T.dark?T.desperationDark:corruption<T.light?-T.desperationLight:0)
    -(foodBps===10000&&!overcrowded?T.desperationRecovery:0)-levelBonus(hospitalLevels,T.hospitalL1,T.hospitalL2));
}
export function resolveTension(before:number,foodBps:number,desperation:number):number {
  return clamp(before+T.tensionShortage*(10000-foodBps)/10000+Math.floor(desperation/T.tensionDesperationDivisor)-(foodBps===10000?T.tensionDecay:0));
}
export function resolveCorruption(before:number,slums:number,lawTarget=0):number {
  const target=Math.max(0,Math.min(100,add(T.corruptionBase,product(T.corruptionSlum,slums))+lawTarget));
  return before+Math.sign(target-before)*Math.min(T.corruptionStep,Math.abs(target-before));
}
function validateInput(i:SocietyWeekInput):void {
  if(!isSocietyState(i.society)) throw Error('Invalid society state.');
  societyPopulation(i.society);
  for(const n of [i.foodAvailableMilli,i.goodsServableMilli,i.luxuryImportedMilli,i.arrivalsBudget,i.goldAvailableMilli,
    ...Object.values(i.facilities.housing),i.facilities.academyLevels,i.facilities.countingHouseLevels,i.facilities.operatingSlumBuildings,
    ...Object.values(i.employment.workforce),...Object.values(i.employment.assigned)]) integer(n);
}
export function resolveSocietyWeek(i:SocietyWeekInput):SocietyWeekResult {
  validateInput(i);
  const before=i.society, f=i.facilities, counts=societyCounts(before), allocation=allocateRequirements(i), a=allocation.perClass,terms=i.lawTerms;
  let society=structuredClone(before);
  society.satisfaction=resolveSatisfaction(before.satisfaction,a,f,before.classes);
  for(const id of citizens)society.satisfaction[id]=clamp(society.satisfaction[id]+terms.satisfaction[id]);
  // Common housing and Elite Manor are independent pools.
  const commonCounts={...counts,...Object.fromEntries(groups.map(id=>[id,before.classes[id].common]))};
  const arrivals=distributeArrivals(i.arrivalsBudget,commonCounts,f.housing,record(id=>a[id].foodBps));
  for(const id of citizens) { if(id==='free') society.classes.free=add(society.classes.free,arrivals[id]); else society.classes[id].common=add(society.classes[id].common,arrivals[id]); }
  const eliteDemand=sum(groups.map(id=>product(before.classes[id].elite,T.luxuryElite)));
  const eliteBps=ratio(allocation.luxuryConsumedMilli,eliteDemand);
  const elite=eliteArrival(before,f.housing,eliteBps);
  if(elite!==null) society.classes[elite].elite=add(society.classes[elite].elite,T.eliteArrivalsMax);
  const reservedFree=Math.min(i.reservedBasic??0,societyWorkforce(before).free);
  const training=resolveTraining(society,f,i.goldAvailableMilli,reservedFree);
  const debt=resolveDebt(training.society,a,f,i.employment,reservedFree); society=debt.society;
  society.desperation=clamp(resolveDesperation(before.desperation,a.bound.foodBps,societyCounts(society).bound>f.housing.bound,before.corruption,f.hospitalLevels)+terms.desperation);
  society.tension=clamp(resolveTension(before.tension,a.bound.foodBps,society.desperation)+terms.tension);
  society.corruption=resolveCorruption(before.corruption,f.operatingSlumBuildings,terms.corruptionTarget);
  society.luxuryStockMilli=allocation.luxuryAfterMilli;
  if(i.levyPenalty)for(const id of citizens)society.satisfaction[id]=clamp(society.satisfaction[id]-i.levyPenalty);
  const reports=record(id=>{
    const notes:SocietyNote[]=[...debt.notes[id]];
    if(counts[id]>0) {
      if(a[id].foodBps<10000) notes.push('food-short'); if(a[id].goodsBps<10000) notes.push('goods-short');
      if(a[id].luxuryBps!==null && a[id].luxuryBps!<10000) notes.push('luxury-short');
      if(commonCounts[id]>f.housing[id]) notes.push('overcrowded');
      if(id!=='bound' && a[id].foodBps===10000 && commonCounts[id]>=f.housing[id]) notes.push('housing-full');
    }
    if(before.training.target===id) notes.push(...training.notes);
    return {...a[id],satisfactionBefore:before.satisfaction[id],satisfactionAfter:society.satisfaction[id],arrivals:id==='bound'?0:arrivals[id],
      trained:before.training.target===id?training.trained:0,enslaved:debt.enslaved[id],debtBefore:id==='bound'?null:before.debtPressure[id],
      debtAfter:id==='bound'?null:society.debtPressure[id],notes};
  });
  const expected=add(add(societyPopulation(before),sum(Object.values(arrivals))),elite===null?0:T.eliteArrivalsMax);
  if(!isSocietyState(society) || societyPopulation(society)!==expected) throw Error('Society invariant failed.');
  const happiness=cityHappiness(society.satisfaction,societyCounts(society),cityHappiness(before.satisfaction,counts,0));
  return {society,foodConsumedMilli:allocation.foodConsumedMilli,goodsConsumedMilli:allocation.goodsConsumedMilli,luxuryConsumedMilli:allocation.luxuryConsumedMilli,
    goldSpentMilli:training.goldSpentMilli,cityHappiness:happiness,report:{classes:reports,eliteArrived:elite,desperationBefore:before.desperation,
      desperationAfter:society.desperation,tensionBefore:before.tension,tensionAfter:society.tension,corruptionAfter:society.corruption}};
}
