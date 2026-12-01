import {expect,it,vi} from 'vitest';
import {mansionTerms,trainingRefusal,TRAINING_REFUSALS} from '@haven/core';
import {deserializeCharacterLifeSave,serializeCharacterLifeSave} from '@haven/persistence';
import {command,populate,stock,succeeded,town} from '../../../simulation/src/__tests__/acquisition-fixture.js';
import {healthLine,workshopForecast} from '../items-view.js';
import {mansionFurnitureView,mansionTrainingView,mansionView} from '../mansion-view.js';
function portable(s:ReturnType<typeof town>){const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);const loaded=deserializeCharacterLifeSave(saved.text);if(!loaded.success)throw Error(loaded.error.message);return loaded.state;}
it('F2 Comfort selects the closing funding receipt at treasury boundaries',()=>{
  const funding: [boolean,number,number][]=[];
  for(const offset of [-1,0,1]){
    const s=town();populate(s,['estate-1']);s.npcs[0].household.role='maid';
    s.city.society!.mansion.rooms[0].furniture=['cooking-tools'];
    const classes=s.city.society!.classes;classes.free=0;
    for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});
    for(const key of ['free','makers','luminaries','merchants'] as const)classes.bound[key]=0;
    s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=0;
    for(const tile of s.city.tiles)if(tile.building){tile.building.workers=0;if(!['mansion','retainers-hall'].includes(tile.building.typeId))tile.building.enabled=false;}
    s.city.tiles.find(tile=>tile.id==='service-1')!.building={typeId:'hospital',level:2,workers:0,enabled:true};
    stock(s).gold=10000+offset;
    const loaded=portable(s),before=JSON.stringify(loaded),r=succeeded(loaded,'END_WEEK',{expectedWeek:loaded.city.world.week});
    expect(mansionView(loaded.city,loaded.npcs,loaded).summary!.comfort).toBe(r.report!.mansion!.comfortSupply+' / '+r.report!.mansion!.comfortNeed);
    expect(JSON.stringify(loaded)).toBe(before);
    funding.push([r.report!.mansion!.upkeepPaid,r.report!.mansion!.comfortSupply,r.report!.mansion!.comfortNeed]);
  }
  expect(funding).toStrictEqual([[false,2,1],[true,5,1],[true,5,1]]);
});
it('F3 exhausted returning Hall manager quotes the same one-worker capacity',()=>{
  let s=town();populate(s,['estate-2']);
  s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
  Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});
  s=succeeded(s,'BUILD',{tileId:'spec-2',typeId:'smithy'}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'plain-1',workers:0}).next;
  s=succeeded(s,'SET_WORKERS',{tileId:'spec-2',workers:1}).next;
  const id=s.npcs[0].character.id;s=succeeded(s,'ASSIGN_NPC',{npcId:id,tileId:'spec-2'}).next;
  s.npcs[0].character.skills.technical=100;s.npcs[0].life.stress=95;s.npcs[0].life.working=false;
  s=succeeded(s,'SET_TRAINING',{npcId:id,skill:'technical'}).next;
  s=succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week}).next;s=succeeded(s,'NEXT_WEEK').next;
  const loaded=portable(s);expect(loaded.npcs[0].household.training).toBeNull();expect(loaded.npcs[0].life.working).toBe(false);
  expect(workshopForecast(loaded.city,loaded.npcs,'spec-2')).toStrictEqual({capacity:1,reason:null});
});
it('F4 safe-arithmetic projection failure leaves health display and command usable',()=>{
  const s=town();s.city.society!.mansion.rooms[0].furniture=['medicine-cabinet'];stock(s).gold=Number.MAX_SAFE_INTEGER;
  const loaded=portable(s),before=JSON.stringify(loaded);
  expect(healthLine(loaded)).toBe('Health 100 / 100 · Regen unavailable this week');
  expect(command(loaded,'END_WEEK',{expectedWeek:loaded.city.world.week})).toStrictEqual({success:false,error:{code:'EXECUTION_ERROR',message:'The action failed validation or safe arithmetic; the original state was preserved.'}});
  expect(JSON.stringify(loaded)).toBe(before);
});
it('F7 sale credit boundary disables only Sell, preserving free Move',()=>{
  for(const offset of [0,1]){
    const s=town();s.city.society!.mansion.rooms[0].furniture=['bookshelf'];s.player.purse.moneyMilli=Number.MAX_SAFE_INTEGER-1000+offset;
    const loaded=portable(s),p=mansionFurnitureView(loaded.city,loaded.npcs,loaded.player,'room-1',false).placed[0];
    expect(p.reason).toBe('');expect(p.sellReason).toBe(offset?'The Money refund exceeds the safe balance limit.':'');
    expect(p.destinations[0].reason).toBe('');
    expect(command(loaded,'SELL_FURNITURE',{roomId:'room-1',furnitureId:'bookshelf'}).success).toBe(offset===0);
  }
});
it('F9 counts trainee places once while every option equals the command refusal',()=>{
  const s=town();populate(s,Array(10).fill('estate-2'));s.city.society!.mansion.rooms.push({id:'room-'+s.city.society!.mansion.nextRoomSeq++,typeId:'training-yard',level:1,furniture:[]});
  s.npcs[0].household.training='technical';s.player.needs.trainingSkill='medical';s.npcs[1].household.notice='renewal';s.npcs[1].household.contract!.weeksLeft=90;
  const filter=vi.spyOn(s.npcs,'filter');const model=mansionTrainingView(s.city,s.npcs,s.player,false);
  expect(filter).toHaveBeenCalledTimes(1);filter.mockRestore();
  expect({limit:model.limit,used:model.used}).toStrictEqual({limit:2,used:2});
  for(const candidate of model.candidates)for(const option of candidate.options){
    const npc=s.npcs.find(n=>n.character.id===candidate.id)??null;
    const code=trainingRefusal(s.city,s.npcs,s.player.needs.trainingSkill,npc,option.skill);
    expect(option.reason).toBe(code?TRAINING_REFUSALS[code]:'');
  }
  s.city.society!.mansion.rooms=s.city.society!.mansion.rooms.filter(r=>r.typeId!=='training-yard');
  expect(mansionTrainingView(s.city,s.npcs,s.player,false).candidates).toStrictEqual([]);
});
