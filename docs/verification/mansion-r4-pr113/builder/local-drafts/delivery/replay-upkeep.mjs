import {writeFileSync} from 'node:fs';
import {town,stock,succeeded} from 'file:///C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts';
import {mansionTerms} from '@haven/core';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave} from '@haven/persistence';
const rows=[];
for(const gold of [2200,2500,2600]){
  const s=town(5),classes=s.city.society.classes;
  classes.free=0;
  for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});
  for(const key of ['free','makers','luminaries','merchants'])classes.bound[key]=0;
  s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=0;
  for(const tile of s.city.tiles)if(tile.building&&!tile.id.startsWith('estate-'))Object.assign(tile.building,{workers:0,enabled:false});
  stock(s).gold=gold;
  Object.assign(s.city.society.order,{security:0,crime:60,authority:50});
  s.city.society.mansion.rooms[1].level=2;
  const saved=serializeCharacterLifeSave(s);
  if(!saved.success)throw Error(JSON.stringify(saved));
  const loaded=deserializeCharacterLifeSave(saved.text);
  if(!loaded.success)throw Error(JSON.stringify(loaded));
  const original=JSON.stringify(loaded.state),quote=mansionTerms(loaded.state);
  const result=succeeded(loaded.state,'END_WEEK',{expectedWeek:s.city.world.week});
  if(original!==JSON.stringify(loaded.state))throw Error('Source mutated');
  rows.push({gold,portableInput:JSON.parse(saved.text),quote:{upkeepMilli:quote.upkeepMilli,building:quote.buildingUpkeepMilli,rooms:quote.roomUpkeepMilli,factors:quote.upkeepFactors},
    report:result.report,closingGold:stock(result.next).gold});
}
writeFileSync(process.argv[2],JSON.stringify(rows,null,2)+'\n','utf8');
console.log(JSON.stringify(rows.map(r=>({gold:r.gold,quote:r.quote,mansion:r.report.mansion,targets:r.report.order.targets,
 theft:r.report.order.theftMilli.gold,crime:r.report.crimeEvent.event,householdUpkeep:r.report.householdUpkeep,closingGold:r.closingGold})),null,2));
