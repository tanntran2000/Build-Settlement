import { awayCount, trimGarrison, OUTSIDE_PLOTS, SOCIETY_BUILDINGS, societyStaff, buildingWorkerCap,trialBuilding, type CampAway, type TileTrialState } from '@haven/core';
import { societyWorkforce, type SocietyFacilities, type SocietyEmployment } from './society-week.js';

const add = (a: number, b: number): number => {
 const n = a + b;
 if (!Number.isSafeInteger(n) || n < 0) throw Error('Society facility arithmetic overflow.');
 return n;
};
export function societyFacilities(city: TileTrialState, fundedTileIds: ReadonlySet<string>): SocietyFacilities {
 const result: SocietyFacilities = { housing: {free:0,makers:0,luminaries:0,merchants:0,elite:0,bound:0}, tavernLevels:[], hospitalLevels:[], academyLevels:0, countingHouseLevels:0, operatingSlumBuildings:0 };
 const taverns: number[] = [], hospitals: number[] = [];
 for (const tile of city.tiles) {
  const b=tile.building;
  if (!b?.enabled || !fundedTileIds.has(tile.id)) continue;
  const d=trialBuilding(b.typeId);
  if (!d || b.workers!==buildingWorkerCap(b.typeId,b.level)) continue;
  const info=Object.hasOwn(SOCIETY_BUILDINGS,b.typeId)?SOCIETY_BUILDINGS[b.typeId]:undefined;
  if (info?.housing) {
   const h=info.housing;
   result.housing[h.class]=add(result.housing[h.class],h.byLevel[b.level-1]);
  }
  if(b.typeId==='tavern') taverns.push(b.level);
  if(b.typeId==='hospital') hospitals.push(b.level);
  if(b.typeId==='academy') result.academyLevels=add(result.academyLevels,b.level);
  if(b.typeId==='counting-house') result.countingHouseLevels=add(result.countingHouseLevels,b.level);
 }
 result.tavernLevels=taverns; result.hospitalLevels=hospitals;
 return result;
}
export function societyEmployment(city: TileTrialState): SocietyEmployment {
 if(!city.society) throw Error('Society employment requires society state.');
 const workforce=societyWorkforce(city.society), assigned={free:0,makers:0,luminaries:0,merchants:0,bound:0};
 let basic=0;
 for(const tile of city.tiles) {
  const b=tile.building; if(!b?.enabled) continue;
  const staff=societyStaff(b.typeId);
  if(staff==='basic') basic=add(basic,b.workers);
  else if(staff) assigned[staff]=add(assigned[staff],b.workers);
 }
 for(const plot of OUTSIDE_PLOTS)basic=add(basic,city.society.outside[plot.id].clearWorkers);
 assigned.free=Math.min(basic,workforce.free); assigned.bound=basic-assigned.free;
 return {workforce,assigned};
}
export function releaseSocietyWorkers(city: TileTrialState, away:readonly CampAway[]=[]): string[] {
 const employment=societyEmployment(city), activities:string[]=[];
 const excess={basic:Math.max(0,employment.assigned.free+employment.assigned.bound-employment.workforce.free-employment.workforce.bound),
  makers:Math.max(0,employment.assigned.makers-employment.workforce.makers),
  luminaries:Math.max(0,employment.assigned.luminaries-employment.workforce.luminaries),
  merchants:Math.max(0,employment.assigned.merchants-employment.workforce.merchants)};
 for(let i=city.tiles.length-1;i>=0;i--) {
  const tile=city.tiles[i], b=tile.building;
  if(!b?.enabled) continue;
  const pool=societyStaff(b.typeId); if(!pool) continue;
  const sent=away.find(r=>r.tileId===tile.id);
  const released=Math.min(b.workers-(sent?awayCount(sent):0),excess[pool]);
  if(released===0) continue;
  b.workers-=released; excess[pool]-=released;
  if(sent) {
   const g=city.society!.garrison[tile.id];
   if(g){let left=Math.max(0,g.soldiers+g.recruits.reduce((a,b)=>a+b,0)-(b.workers-sent.guards));
    for(let j=0;j<g.recruits.length;j++){const n=Math.min(left,g.recruits[j]-sent.recruits[j]);g.recruits[j]-=n;left-=n;}
    g.soldiers-=Math.min(left,g.soldiers-sent.soldiers);
    if(!g.soldiers&&!g.recruits.some(n=>n>0))delete city.society!.garrison[tile.id];
   }
  } else trimGarrison(city.society!, tile.id, b.workers);
  activities.push(`${tile.id}: released ${released} ${pool} worker(s) after society population changes.`);
 }
 for(let i=OUTSIDE_PLOTS.length-1;i>=0&&excess.basic>0;i--){
  const id=OUTSIDE_PLOTS[i].id, plot=city.society!.outside[id];
  const released=Math.min(plot.clearWorkers,excess.basic);
  if(released===0)continue;
  plot.clearWorkers-=released;excess.basic-=released;
  activities.push(`${id}: released ${released} clearing worker(s) after society population changes.`);
 }
 return activities;
}
