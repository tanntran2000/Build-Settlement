import { expect, it } from 'vitest';
import { createSocietyState } from '@haven/core';
import { insideTiers, buildOptions, staffPools, plannedHousing, wallStatus, effectLine, noteSentence, buildingColour, workforceSummary } from '../society-view.js';
it('groups all plots by tier and locks later rings', () => {
 const tiers=insideTiers(createSocietyState());
 expect(tiers.map(t=>[t.tier,t.label])).toEqual([['estate','Estates'],['housing','Housing'],['service','Services'],['specialist','Specialist'],['slum','Slum']]);
 expect(tiers.map(t=>t.plots.length)).toEqual([2,14,8,12,9]);
 expect(tiers.map(t=>t.plots.filter(p=>!p.locked).length)).toEqual([2,4,2,3,1]);
 const plots=tiers.flatMap(t=>t.plots);
 for(const id of ['house-5','slum-2']) expect(plots.find(p=>p.tileId===id)).toEqual({tileId:id,ring:2,locked:true});
 for(const id of ['house-12','house-13','house-14','service-7','service-8','spec-11','spec-12','slum-7','slum-8','slum-9']) {
  expect(plots.find(p=>p.tileId===id)).toEqual({tileId:id,ring:4,locked:true});
 }
});
it('offers tier-matching active buildings then disabled reserved entries',()=>{
 const city=createSocietyState();
 expect(buildOptions(city,'service-1')).toEqual([{typeId:'tavern',label:'Tavern',available:true},{typeId:'hospital',label:'Hospital',available:true},{typeId:'town-hall',label:'Town Hall',available:true},{typeId:'military-barracks',label:'Military Barracks',available:true},{typeId:'watch-house',label:'Watch House',available:true},{typeId:'guild',label:'Guild',available:true}]);
 expect(buildOptions(city,'house-1').map(x=>x.typeId)).not.toContain('market');
 expect(buildOptions(city,'house-1').map(x=>x.typeId)).not.toContain('tavern');
 expect(buildOptions(city,'plain-2').map(x=>x.typeId)).toEqual(['sheep-pasture','herb-garden','quarry','weaver','farm','processor','logging','mine','workshop']);
 expect(buildOptions(city,'house-5')).toEqual([]);
 expect(buildOptions(city,'estate-1')).toEqual([]);
 expect(buildOptions(city,'estate-2')).toEqual([]);
 expect(buildOptions(city,'house-12')).toEqual([]);
});
it('reports the four starting staff pools',()=>{
 const city=createSocietyState();
 expect(staffPools(city)).toEqual({basic:{assigned:2,available:5},makers:{assigned:2,available:2},luminaries:{assigned:0,available:1},merchants:{assigned:0,available:1}});
 expect(workforceSummary(city)).toBe('Basic 2/5 · Makers 2/2 · Luminaries 0/1 · Merchants 0/1 WF assigned');
});
it('sums enabled planned housing from catalogue levels',()=>{
 const city=createSocietyState();
 expect(plannedHousing(city)).toEqual({free:70,makers:25,luminaries:18,merchants:15,elite:0,bound:0});
 city.tiles.find(t=>t.id==='house-1')!.building!.enabled=false;
 expect(plannedHousing(city).free).toBe(0);
});
it('describes the next wall and completed wall',()=>{
 const city=createSocietyState();
 expect(wallStatus(city)).toEqual({ring:1,openPlots:10,next:{ring:2,text:"Needs an operating Builders' Yard. Cost: 30 Gold, 20 Wood, 10 Iron."}});
 city.society!.wallRing=3;expect(wallStatus(city)).toEqual({ring:3,openPlots:33,next:{ring:4,text:'Needs an operating Counting House. Cost: 100 Gold, 60 Wood, 30 Iron, 45 Stone.'}});
 city.society!.wallRing=4;expect(wallStatus(city)).toEqual({ring:4,openPlots:43,next:null});
});
it('uses exact effect, note and colour copy',()=>{
 expect(effectLine('makers-rowhouses',2)).toBe('Houses 25 Makers');
 expect(effectLine('trading-post',2)).toBe('Imports 4 Luxury per week for 6 Gold');
 expect(effectLine('brothel',1)).toBe('');
 expect(noteSentence('makers','housing-full',0)).toBe("No Makers arrived: Makers' housing is full.");
 expect(noteSentence('bound','food-short',0)).toBe('The Bound went short of Food.');
 expect(noteSentence('free','debt-enslavement',2)).toBe('2 Free residents fell into debt slavery.');
 expect(buildingColour('hospital')).toBe('luminaries');expect(buildingColour('tavern')).toBe('none');expect(buildingColour('processor')).toBe('makers');
 expect(['mansion','retainers-hall','guild','auction-house','slave-market'].map(buildingColour)).toEqual(['merchants','luminaries','makers','free','bound']);
 expect(effectLine('mansion',1)).toBe('10 NPC beds');
 expect(effectLine('retainers-hall',2)).toBe('50 NPC beds');
});
import {orderRows,orderReportLines,RESEARCH_LABELS} from '../society-view.js';
it('offers the complete E1 Slum list with Brothel active and the other reserved entries disabled', () => {
  expect(buildOptions(createSocietyState(), 'slum-1')).toStrictEqual([
    { typeId: 'slave-quarters', label: 'Slave Quarters', available: true },
    { typeId: 'watch-house', label: 'Watch House · +5 Security in the Slum', available: true },
    { typeId: 'brothel', label: 'Brothel', available: true },
    { typeId: 'drug-store', label: 'Drug Store', available: true },
    { typeId: 'slave-market', label: 'Slave Market', available: true },
    { typeId: 'black-market', label: 'Black Market — Not available yet', available: false },
    { typeId: 'arena', label: 'Arena — Not available yet', available: false },
  ]);
});
it('offers Slum Watch House and previews new city order',()=>{
 const city=createSocietyState();
 expect(buildOptions(city,'slum-1')).toContainEqual({typeId:'watch-house',label:'Watch House · +5 Security in the Slum',available:true});
 expect(orderRows(city).map(r=>[r.label,r.value,r.band])).toEqual([['Security',30,'Low'],['Crime',10,'Low'],['Authority',50,'Fair']]);
 expect(RESEARCH_LABELS).toEqual({'deep-mining':'Deep Mining','watch-patrols':'Watch Patrols','barracks-drill':'Barracks Drill'});
});
it('renders exact order report copy and omits zero effects',()=>{
 const order={before:{security:25,crime:60,authority:25},after:{security:30,crime:55,authority:28},targets:{security:40,crime:10,authority:50},theftMilli:{wood:500,gold:1200,food:300},tensionAdded:2,satisfactionLost:1,taxModifierBps:-1000,taxDeltaMilli:-100,arrivalsBudgetBefore:3,arrivalsBudgetAfter:1};
 const report={order} as import('@haven/core').TileTrialReport;
 expect(orderReportLines(report)).toEqual(['Security 25 → 30 (target 40)','Crime 60 → 55 (target 10)','Authority 25 → 28 (target 50)','Theft: −1.2 Gold, −0.3 Food, −0.5 Wood','Crime raised Tension by 2.','Crime lowered satisfaction by 1.','Authority 25: taxes −10%.','Authority 25: half of the newcomers turned away.']);
 Object.assign(order,{theftMilli:{},tensionAdded:0,satisfactionLost:0,taxModifierBps:0,arrivalsBudgetAfter:3});expect(orderReportLines(report)).toHaveLength(3);
 Object.assign(order,{taxModifierBps:2000,arrivalsBudgetAfter:4});order.before.authority=100;
 expect(orderReportLines(report).slice(3)).toEqual(['Authority 100: taxes +20%.','Authority 100: one more newcomer stayed.']);
});
