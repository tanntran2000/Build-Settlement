import { expect, it } from 'vitest';
import { buildItemWeekContext, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { command, market, populate, stock, succeeded, town } from './acquisition-fixture.js';

const failed = (code:string,message:string) => ({success:false,error:{code,message}});
function setup(count=3,level:1|2|3=1) {
  let s=town();populate(s,Array(count).fill('estate-1'));
  for(const n of s.npcs){ n.household.contract!.weeksLeft=100;n.character.relationshipToPlayer.affection=0; }
  s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
  s.city.society!.mansion.rooms.find(r=>r.typeId==='training-yard')!.level=level;
  return s;
}
function assign(s:CharacterLifeSessionState,npcId:string,skill:string|null) {
  return succeeded(s,'SET_TRAINING',{npcId,skill}).next;
}
function end(s:CharacterLifeSessionState){return succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});}
function roundtrip(s:CharacterLifeSessionState){
  const save=serializeCharacterLifeSave(s);if(!save.success)throw Error(save.error.message);
  const result=deserializeCharacterLifeSave(save.text);if(!result.success)throw Error(result.error.message);
  expect(result.state).toStrictEqual(s);return result.state;
}
it.each([1,2,3] as const)('limits Yard level%i to2/4/6 including Player and permits skill replacement at capacity',level=>{
  let s=setup(7,level);s=assign(s,'player','management');
  for(const npc of s.npcs.slice(0,level*2-1))s=assign(s,npc.character.id,'combat');
  const before=JSON.stringify(s),npcId=s.npcs[level*2-1].character.id;
  expect(command(s,'SET_TRAINING',{npcId,skill:'combat'})).toStrictEqual(failed('TRAINEE_LIMIT','The Training Yard has no free trainee place.'));
  expect(JSON.stringify(s)).toBe(before);
  s=assign(s,'player','medical');expect(s.player.needs.trainingSkill).toBe('medical');
  s=assign(s,'player',null);s=assign(s,npcId,'combat');expect(s.npcs[level*2-1].household.training).toBe('combat');
});
it.each(['management','technical','medical','combat','negotiation'] as const)('grows %s permanently for Mansion/Player across weeks and reports actual capped gain',skill=>{
  let s=setup(1,3);const id=s.npcs[0].character.id;
  s.npcs[0].character.skills[skill]=50;s.player.character.skills[skill]=99;
  s=roundtrip(assign(assign(s,id,skill),'player',skill));
  const before=JSON.stringify(s),r=end(s);
  expect(r.next.npcs[0].character.skills[skill]).toBe(52);
  expect(r.next.player.character.skills[skill]).toBe(100);
  expect(r.report!.mansion!.training).toStrictEqual([{id,skill,gain:2},{id:'player',skill,gain:1}]);
  expect(r.next.npcs[0].household.training).toBe(skill);expect(r.next.player.needs.trainingSkill).toBe(skill);
  expect(JSON.stringify(s)).toBe(before);
  const second=end(succeeded(r.next,'NEXT_WEEK').next);
  expect(second.next.npcs[0].character.skills[skill]).toBe(54);
  expect(second.report!.mansion!.training).toStrictEqual([{id,skill,gain:2},{id:'player',skill,gain:0}]);
});
it('suppresses a Hall post context for one closing week then resumes the saved post',()=>{
  let s=setup(1);const id=s.npcs[0].character.id;
  s=succeeded(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-2'}).next;
  s=succeeded(s,'ASSIGN_NPC',{npcId:id,tileId:'field-1'}).next;
  s.npcs[0].character.skills.management=80;s.npcs[0].life.stress=50;
  const control=buildItemWeekContext(s).posts['field-1'].members[0].skills;expect(control.management).toBe(80);
  s=roundtrip(assign(s,id,'management'));
  expect(s.npcs[0].postTileId).toBe('field-1');expect(buildItemWeekContext(s).posts['field-1'].members[0].skills).toBeUndefined();
  const r=end(s);
  expect(r.next.npcs[0].postTileId).toBe('field-1');expect(r.next.npcs[0].household.training).toBeNull();
  expect(r.next.npcs[0].character.skills.management).toBe(81);
  expect(r.next.npcs[0].life.stress).toBe(41);
  expect(r.report!.mansion!.training).toStrictEqual([{id,skill:'management',gain:1}]);
  expect(buildItemWeekContext(r.next).posts['field-1'].members[0].skills.management).toBe(81);
  const next=end(succeeded(r.next,'NEXT_WEEK').next);
  expect(next.next.npcs[0].character.skills.management).toBe(81);
  expect(next.next.npcs[0].life.stress).toBe(41);
});
it('keeps Mansion/Player training but grants no gain while Mansion upkeep is unpaid',()=>{
  let s=setup(1);const id=s.npcs[0].character.id;
  s=assign(assign(s,id,'combat'),'player','combat');stock(s).gold=0;
  const classes=s.city.society!.classes;classes.free=0;
  for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});
  for(const key of ['free','makers','luminaries','merchants'] as const)classes.bound[key]=0;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=0;
  for(const tile of s.city.tiles)if(tile.building&&!tile.id.startsWith('estate-'))Object.assign(tile.building,{workers:0,enabled:false});
  const r=end(s);
  expect(r.report!.mansion!.upkeepPaid).toBe(false);expect(r.report!.mansion!.training).toStrictEqual([]);
  expect(r.next.npcs[0].character.skills).toStrictEqual(s.npcs[0].character.skills);
  expect(r.next.player.character.skills).toStrictEqual(s.player.character.skills);
  expect(r.next.npcs[0].household.training).toBe('combat');expect(r.next.player.needs.trainingSkill).toBe('combat');
});
it('retains legacy Academy payload and refuses mixed/extra/unknown Mansion payload atomically',()=>{
  const s=setup(1),id=s.npcs[0].character.id;
  expect(succeeded(s,'SET_TRAINING',{target:'makers'}).next.city.society!.training.target).toBe('makers');
  for(const fields of [{npcId:id,skill:'combat',target:'makers'},{npcId:id,skill:'combat',extra:1},{npcId:id}]){
    const before=JSON.stringify(s);
    expect(command(s,'SET_TRAINING',fields)).toStrictEqual(failed('INVALID_COMMAND','Unknown Mansion command fields.'));
    expect(JSON.stringify(s)).toBe(before);
  }
  expect(command(s,'SET_TRAINING',{npcId:id,skill:'missing'})).toStrictEqual(failed('INVALID_COMMAND','Choose a known trainee and skill.'));
});
it.each([false,true])('refuses an over-limit codec import (Player included=%s) and preserves original',player=>{
  const s=setup(3),save=serializeCharacterLifeSave(s);if(!save.success)throw Error(save.error.message);
  const envelope=JSON.parse(save.text),original=JSON.stringify(s);
  for(const n of envelope.state.npcs.slice(0,player?2:3))n.household.training='combat';
  if(player)envelope.state.player.needs.trainingSkill='combat';
  expect(deserializeCharacterLifeSave(JSON.stringify(envelope))).toStrictEqual(failed('INVALID_SAVE_STATE','Checkpoint must contain a valid complete Character Life session in Planning.'));
  expect(JSON.stringify(s)).toBe(original);
});
it('refuses training without a Yard through the real portable reader',()=>{
  const s=town(),save=serializeCharacterLifeSave(s);if(!save.success)throw Error(save.error.message);
  const envelope=JSON.parse(save.text);envelope.state.player.needs.trainingSkill='combat';
  expect(deserializeCharacterLifeSave(JSON.stringify(envelope))).toStrictEqual(failed('INVALID_SAVE_STATE','Checkpoint must contain a valid complete Character Life session in Planning.'));
});
it('masks imported positive-weeks pending renewal for eligibility/count and clears it before Renew',()=>{
  let s=setup(3),npc=s.npcs[0];npc.household.notice='renewal';npc.household.contract!.weeksLeft=90;npc.household.training='combat';
  s=roundtrip(s);const id=npc.character.id;
  s=assign(assign(s,s.npcs[1].character.id,'combat'),'player','combat');
  const before=JSON.stringify(s);
  expect(command(s,'SET_TRAINING',{npcId:id,skill:'medical'})).toStrictEqual(failed('INVALID_COMMAND','Renew the contract before assigning training.'));
  expect(JSON.stringify(s)).toBe(before);
  s=succeeded(s,'ANSWER_NOTICE',{npcId:id,choice:'renew'}).next;
  expect(s.npcs[0].household.training).toBeNull();expect(s.npcs[0].household.notice).toBeNull();
  const r=end(s);expect(r.report!.mansion!.training).toStrictEqual([
    {id:s.npcs[1].character.id,skill:'combat',gain:1},{id:'player',skill:'combat',gain:1},
  ]);
});
it('clears training on home moves and contract end while preserving the renewal room',()=>{
  let s=setup(1),id=s.npcs[0].character.id;
  s=assign(s,id,'combat');s=succeeded(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-2'}).next;
  expect(s.npcs[0].household.training).toBeNull();
  s=assign(s,id,'combat');const roomId=s.city.society!.mansion.rooms.find(r=>r.typeId==='maids-quarters')!.id;
  s=succeeded(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-1',roomId}).next;
  expect(s.npcs[0].household.training).toBeNull();
  s=assign(s,id,'combat');s.npcs[0].household.contract!.weeksLeft=1;
  const r=end(s);
  expect(r.next.npcs[0].household.training).toBeNull();expect(r.next.npcs[0].household.room).toBe(roomId);
  expect(r.next.npcs[0].household.notice).toBe('renewal');expect(r.report!.mansion!.training).toStrictEqual([]);
});
it.each([
  ['RELEASE_NPC','guild','released'],['ANSWER_NOTICE','guild','released'],['SELL_NPC','slave-market','sold'],
] as const)('departure control excludes %s trainee from roster, capacity and subsequent report', (type,source,kind)=>{
  let s=succeeded(market(),'BUY_NPC',{source,slot:0,homeTileId:'estate-1'}).next;
  s.city.tiles.find(t=>t.id==='estate-1')!.building!.level=2;
  const mansion=s.city.society!.mansion;
  mansion.rooms.push({id:'room-'+mansion.nextRoomSeq++,typeId:'training-yard',level:1,furniture:[]});
  const id=s.npcs[0].character.id,name=s.npcs[0].character.name;
  s=assign(assign(s,id,'combat'),'player','combat');
  if(type==='ANSWER_NOTICE'){s.npcs[0].household.notice='renewal';s.npcs[0].household.contract!.weeksLeft=0;}
  s=roundtrip(s);
  const r=succeeded(s,type,{npcId:id,...(type==='ANSWER_NOTICE'?{choice:'release'}:{})});
  expect(r.next.npcs).toStrictEqual([]);expect(r.next.profiles).toStrictEqual([]);
  expect(r.next.city.society!.acquisition.departures).toStrictEqual([{kind,id,name}]);
  const closed=end(r.next);
  expect(closed.report!.mansion!.training).toStrictEqual([{id:'player',skill:'combat',gain:1}]);
});
