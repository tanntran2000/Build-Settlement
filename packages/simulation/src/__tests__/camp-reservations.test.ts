import { expect,it } from 'vitest';
import * as core from '@haven/core';
import { withNpcs,NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand,takeNpc,returnNpc } from '../index.js';
function step(s:core.CharacterLifeSessionState,fields:Record<string,unknown>){const r=executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r.next;}
function prepared(){const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);let s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=100000;
  s=step(s,{type:'BUILD_ROOM',typeId:'bedroom'});s=step(s,{type:'BUY_FURNITURE',roomId:'room-3',furnitureId:'single-bed'});
  for(const npc of s.npcs.slice(0,2))s=step(s,{type:'MOVE_NPC_HOME',npcId:npc.character.id,homeTileId:'estate-1',roomId:'room-3'});
  s=step(s,{type:'SET_ROLE',npcId:s.npcs[0].character.id,role:'head-maid'});
  expect(core.isCharacterLifeSessionState(s)).toBe(true);takeNpc(s,s.npcs[0].character.id);expect(core.isCharacterLifeSessionState(s)).toBe(true);return s;
}
it.each([{type:'MOVE_NPC_HOME',homeTileId:'estate-1',roomId:'room-3',code:'ROOM_FULL'},
  {type:'SET_ROLE',role:'head-maid',code:'ROLE_CAP'},
  {type:'SELL_FURNITURE',roomId:'room-3',furnitureId:'single-bed',code:'BED_IN_USE'}])('reserves a held room, role and bed: $type',fields=>{
  const s=prepared(),{code,...command}=fields,npc=fields.type==='MOVE_NPC_HOME'?s.npcs[1]:s.npcs[0],before=JSON.stringify(s);
  expect(executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,npcId:npc.character.id,...command,...(fields.type==='SELL_FURNITURE'?{npcId:undefined}:{})})).toMatchObject({success:false});
  const actual={expectedRevision:s.city.revision,...command,...(fields.type==='SELL_FURNITURE'?{}:{npcId:npc.character.id})};
  expect(executeCharacterLifeCommand(s,actual)).toMatchObject({success:false,error:{code}});expect(JSON.stringify(s)).toBe(before);
  const row=s.camp.held[0];expect(returnNpc(s,row.npc.character.id,null)).toBe('home');const back=s.npcs.at(-1)!;
  expect(back.household).toMatchObject({home:'estate-1',room:'room-3',role:'head-maid'});expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('a joined NPC does not reclaim a Mansion role that was given away',()=>{
  let s=prepared();s.camp.held[0].npc.raiders!.hold=94;
  s=step(s,{type:'END_WEEK',expectedWeek:s.city.world.week});s=step(s,{type:'NEXT_WEEK'});expect(s.camp.held[0].joined).toBe(true);
  s=step(s,{type:'SET_ROLE',npcId:s.npcs[0].character.id,role:'head-maid'});
  const id=s.camp.held[0].npc.character.id;expect(returnNpc(s,id,null)).toBe('home');expect(s.npcs.at(-1)!.household.role).toBeNull();expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
