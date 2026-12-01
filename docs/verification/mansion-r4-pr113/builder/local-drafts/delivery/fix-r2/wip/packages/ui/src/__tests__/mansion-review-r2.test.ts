import {expect,it} from 'vitest';
import {ITEM_CATALOG,RECIPES} from '@haven/core';
import {deserializeCharacterLifeSave,serializeCharacterLifeSave} from '@haven/persistence';
import {populate,stock,succeeded,town} from '../../../simulation/src/__tests__/acquisition-fixture.js';
import {workshopForecast} from '../items-view.js';

function portable(s:ReturnType<typeof town>){const encoded=serializeCharacterLifeSave(s);if(!encoded.success)throw Error(encoded.error.message);const decoded=deserializeCharacterLifeSave(encoded.text);if(!decoded.success)throw Error(decoded.error.message);return decoded.state;}
function returnedManager(){
  let s=town(42);populate(s,['estate-2']);Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=0;
  s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
  s=succeeded(s,'BUILD',{tileId:'spec-2',typeId:'smithy'}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'spec-2',workers:1}).next;
  const id=s.npcs[0].character.id;s=succeeded(s,'ASSIGN_NPC',{npcId:id,tileId:'spec-2'}).next;
  s.npcs[0].character.skills.technical=100;s.npcs[0].life.stress=95;s.npcs[0].life.working=false;
  s=succeeded(s,'SET_TRAINING',{npcId:id,skill:'technical'}).next;
  s=succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week}).next;s=succeeded(s,'NEXT_WEEK').next;
  const classes=s.city.society!.classes;classes.free=1;
  for(const [key,group] of [['makers',classes.makers],['luminaries',classes.luminaries],['merchants',classes.merchants]] as const){group.common=key==='makers'?10:0;group.elite=0;}
  for(const key of ['free','makers','luminaries','merchants'] as const)classes.bound[key]=0;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=11;
  for(const tile of s.city.tiles)if(tile.building)tile.building.workers=tile.id==='spec-2'?1:0;
  s.player.purse.moneyMilli=100000;
  for(const input of RECIPES['refine-silver'].inputs){expect(ITEM_CATALOG[input.defId].category).toBe('material');s.city.society!.items.materials[input.defId]=3*input.count;}
  for(let i=0;i<3;i++)s=succeeded(s,'PLACE_CRAFT_ORDER',{tileId:'spec-2',recipeId:'refine-silver'}).next;
  return s;
}
it.each([[1999,0,1,1,2],[2000,2000,0,0,3],[2001,2000,0,0,3],[1000000,2000,1,1,2]])
('R2-1 opening Gold %i quotes the post-wage dispatch exactly',(gold,wages,capacity,completed,retained)=>{
  const s=returnedManager();stock(s).gold=gold;const loaded=portable(s),before=JSON.stringify(loaded);
  expect(loaded.npcs[0].postTileId).toBe('spec-2');expect(loaded.npcs[0].household.training).toBeNull();expect(loaded.npcs[0].life.working).toBe(false);
  expect(workshopForecast(loaded.city,loaded.npcs,'spec-2',loaded)).toStrictEqual({capacity,reason:capacity?null:'Idle this week: upkeep unpaid.'});
  const result=succeeded(loaded,'END_WEEK',{expectedWeek:loaded.city.world.week});
  expect(result.report!.household!.wagesPaidMilli).toBe(wages);
  expect((result.report!.items.crafted??[]).filter(row=>row.tileId==='spec-2').length).toBe(completed);
  expect(result.next.city.society!.items.workshops!['spec-2'].orders.length).toBe(retained);
  expect(JSON.stringify(loaded)).toBe(before);
});
