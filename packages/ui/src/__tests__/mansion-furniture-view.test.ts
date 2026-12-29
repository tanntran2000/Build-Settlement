import {expect,it} from 'vitest';
import * as views from '../mansion-view.js';
import {executeCharacterLifeCommand} from '@haven/simulation';
import {command,populate,stock,succeeded,town} from '../../../simulation/src/__tests__/acquisition-fixture.js';
import {healthLine,workshopForecast} from '../items-view.js';
import {mansionTerms} from '@haven/core';

function setup(){const s=town();populate(s,['estate-1']);s.player.purse.moneyMilli=2000;return s;}
it('lists all sixteen pieces with exact Money prices and shipped English mechanics',()=>{
  expect(typeof views.mansionFurnitureView).toBe('function');
  const s=setup(),model=views.mansionFurnitureView(s.city,s.npcs,s.player,'room-3',false);
  expect(model.catalog.map(r=>[r.id,r.price,r.effects])).toStrictEqual([
    ['single-bed','10 Money','Adds 1 bed; no furniture slot.'],
    ['bookshelf','2 Money','Management growth +1/week.'],['armchair','4 Money','NPC Stress −2/week.'],
    ['sofa','6 Money','NPC Stress −2/week; Joy +1/week.'],['sex-toys','8 Money','sexExp growth +2/week; Player Arousal relief 2/week.'],
    ['mini-shrine','4 Money','Mind 1 toward Light/week; Hope +1/week.'],['cooking-tools','6 Money','Nutrition +1/week; Comfort +2/week.'],
    ['pen-and-quill','6 Money','Negotiation growth +2/week; Accountant effects +10%.'],['incense-jar','4 Money','NPC Stress −1/week; Shame −1/week.'],
    ['weapon-rack','2 Money','Combat growth +1/week.'],['medicine-cabinet','4 Money','Medical growth +1/week; Player regen +1/week.'],
    ['tool-bench','2 Money','Technical growth +1/week.'],['lute','2 Money','Joy +1/week.'],
    ['game-table','2 Money','Joy +1/week.'],['telescope','2 Money','Joy +1/week.'],['shackles','4 Money','Obedience +2/week.'],
  ]);
  expect(model.catalog[1].fitRooms).toBe("Maids' Quarters, Bedrooms");
  expect(model.slots).toStrictEqual({used:0,limit:2});
});
it('uses the debit guard at every held Money boundary and the command slot/limit rules',()=>{
  expect(typeof views.mansionFurnitureView).toBe('function');
  const s=setup(),room=s.city.society!.mansion.rooms.find(r=>r.id==='room-3')!;
  s.player.purse.robbery={id:'home-robbery-w1',week:1,excessMilli:3000};
  for(const money of [4999,5000]){
    s.player.purse.moneyMilli=money;
    const row=views.mansionFurnitureView(s.city,s.npcs,s.player,room.id,false).catalog.find(r=>r.id==='bookshelf')!;
    expect(row.reason).toBe(money===5000?'':'Not enough Money. Held for robbery: 3 Money.');
    expect(command(s,'BUY_FURNITURE',{roomId:room.id,furnitureId:'bookshelf'}).success).toBe(money===5000);
  }
  s.player.purse.robbery=null;s.player.purse.moneyMilli=100000;room.furniture=['bookshelf','armchair'];
  const rows=views.mansionFurnitureView(s.city,s.npcs,s.player,room.id,false).catalog;
  expect(rows.find(r=>r.id==='bookshelf')!.reason).toBe('That piece has reached its room limit.');
  expect(rows.find(r=>r.id==='sofa')!.reason).toBe('That room has no free furniture slot.');
});
it('uses the shared training limit, persistent assignment and pending-renewal eligibility',()=>{
  expect(typeof views.mansionTrainingView).toBe('function');
  let s=setup();s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
  s=succeeded(s,'SET_TRAINING',{npcId:'player',skill:'medical'}).next;
  s.npcs[0].household.notice='renewal';s.npcs[0].household.contract!.weeksLeft=90;s.npcs[0].household.training='combat';
  const model=views.mansionTrainingView(s.city,s.npcs,s.player,false);
  expect({limit:model.limit,used:model.used}).toStrictEqual({limit:2,used:1});
  expect(model.candidates[0].skill).toBeNull();
  expect(model.candidates[0].options.find(r=>r.skill==='combat')!.reason).toBe('Renew the contract before assigning training.');
  expect(model.candidates.at(-1)!.skill).toBe('medical');
});
it('includes furniture regen in the same funded health quote the week applies',()=>{
  const s=setup();s.city.society!.mansion.rooms[0].furniture=['medicine-cabinet'];s.player.character.health=50;
  expect(healthLine(s)).toBe('Health 50 / 100 · Regen +2/week');
  const result=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});
  if(!result.success)throw Error(result.error.message);
  expect(result.next.player.character.health).toBe(52);
});
it('quotes furniture regen at the exact paid/unpaid upkeep boundary',()=>{
  for(const offset of [-1,0,1]){
    const s=town();s.player.character.health=50;s.city.society!.mansion.rooms[0].furniture=['medicine-cabinet'];
    const classes=s.city.society!.classes;classes.free=0;
    for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});
    for(const key of ['free','makers','luminaries','merchants'] as const)classes.bound[key]=0;
    s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=0;
    for(const tile of s.city.tiles)if(tile.building&&!tile.id.startsWith('estate-'))Object.assign(tile.building,{workers:0,enabled:false});
    stock(s).gold=mansionTerms(s)!.upkeepMilli+offset;
    const expected=offset<0?1:2;
    expect(healthLine(s)).toBe('Health 50 / 100 · Regen +'+expected+'/week');
    const r=succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});
    expect(r.report!.mansion!.upkeepPaid).toBe(offset>=0);
    expect(r.next.player.character.health).toBe(50+expected);
  }
});
it('removes a Hall trainee skill from the workshop capacity quote just as from the week context',()=>{
  let s=setup();s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
  const id=s.npcs[0].character.id;
  s=succeeded(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-2'}).next;
  Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});
  s=succeeded(s,'BUILD',{tileId:'spec-2',typeId:'smithy'}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'spec-2',workers:1}).next;
  s=succeeded(s,'ASSIGN_NPC',{npcId:id,tileId:'spec-2'}).next;s.npcs[0].character.skills.technical=100;
  const control=structuredClone(s);(control.npcs[0].postTileId=null, Reflect.set(control.npcs[0], 'postLead', control.npcs[0].postTileId !== null), control.npcs[0].postTileId);
  s=succeeded(s,'SET_TRAINING',{npcId:id,skill:'technical'}).next;
  expect(workshopForecast(control.city,control.npcs,'spec-2')).toStrictEqual({capacity:1,reason:null});
  expect(workshopForecast(s.city,s.npcs,'spec-2')).toStrictEqual({capacity:1,reason:null});
});
