import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, emptyRaiders } from '@haven/core';
import { withNpcs } from '@haven/core/testing/npcs';
import { buildNpcSheetView } from '../npc-sheet-view.js';
import { cardFor } from '../acquisition-view.js';
import { acquisitionView } from '../acquisition-view.js';
import { mansionFurnitureView,mansionRoleOptions,mansionRoomChoices,mansionView } from '../mansion-view.js';
import { executeCharacterLifeCommand,takeNpc } from '@haven/simulation';

it('uses the same scar-adjusted Beauty on the sheet and recruitment card',()=>{
  const made=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'}); if(!made.success) throw Error(made.error.message);
  const npc=withNpcs(made.value,[{week:1,source:'guild',slot:0}]).npcs[0];
  npc.life.beauty=80; npc.raiders={...emptyRaiders(),scars:3}; const before=JSON.stringify(npc);
  expect(buildNpcSheetView(npc).beauty).toBe(65); expect(cardFor(npc,1000).beauty).toBe(65); expect(JSON.stringify(npc)).toBe(before);
});
it('previews held rooms, roles, beds and the cap through the same occupancy roster',()=>{
  const made=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  let s=withNpcs(made.value,[{week:1,source:'guild',slot:0},{week:1,source:'guild',slot:1},{week:1,source:'guild',slot:2}]);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=100000;
  const step=(fields:Record<string,unknown>)=>{const r=executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});if(!r.success)throw Error(r.error.message);s=r.next;};
  step({type:'BUILD_ROOM',typeId:'bedroom'});step({type:'BUY_FURNITURE',roomId:'room-3',furnitureId:'single-bed'});
  for(const npc of s.npcs.slice(0,2))step({type:'MOVE_NPC_HOME',npcId:npc.character.id,homeTileId:'estate-1',roomId:'room-3'});
  step({type:'SET_ROLE',npcId:s.npcs[0].character.id,role:'head-maid'});takeNpc(s,s.npcs[0].character.id);
  expect(mansionRoomChoices(s.city,s.npcs,s.npcs[1],s).find(r=>r.id==='room-3')!.reason).toBe('That room has no free bed.');
  expect(mansionRoleOptions(s.city,s.npcs,s.npcs[0],s).find(r=>r.role==='head-maid')!.reason).toBe('That Mansion role is full.');
  expect(mansionFurnitureView(s.city,s.npcs,s.player,'room-3',false,s).placed[0].reason).toBe('A resident is using that bed.');
  expect(mansionView(s.city,s.npcs,s).rooms.find(r=>r.id==='room-3')!.occupied).toBe(2);
  expect(acquisitionView(s.city,s.npcs,'guild',s).homes.find(r=>r.id==='estate-1')!.free).toBe(0);
});
