import {expect,it} from 'vitest';
import {applyNpcFurniture, compileFurniture, compileNpcFurniture, furnitureForNpc, mansionTerms} from '@haven/core';
import {deserializeCharacterLifeSave,serializeCharacterLifeSave} from '@haven/persistence';
import {command,populate,succeeded,town} from './acquisition-fixture.js';
import {runMansionWeek} from '../mansion-week.js';

function setup(){const s=town();populate(s,['estate-1','estate-1']);return s;}
function portable(s:ReturnType<typeof town>){const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);const loaded=deserializeCharacterLifeSave(saved.text);if(!loaded.success)throw Error(loaded.error.message);return loaded.state;}
it('F1 only the Vault Pen reaches a remote Accountant, preserving structural effects',()=>{
  const s=setup(),npc=s.npcs[0];npc.household.role='accountant';npc.life.hobbies=['reading','music'];
  const vault={id:'room-'+s.city.society!.mansion.nextRoomSeq++,typeId:'vault',level:3 as const,furniture:['bookshelf','shackles','pen-and-quill','cooking-tools']};
  s.city.society!.mansion.rooms.push(vault);
  const loaded=portable(s),before=structuredClone(loaded.npcs[0]),expected=structuredClone(before),actual=structuredClone(before);
  const pen={...vault,furniture:['pen-and-quill']};
  applyNpcFurniture(expected,furnitureForNpc(compileFurniture([pen]),expected));
  const terms=mansionTerms(loaded)!;terms.npcFurniture(actual).forEach(value=>expect(Number.isFinite(value)).toBe(true));
  applyNpcFurniture(actual,furnitureForNpc(compileFurniture([vault]),actual));
  expect(actual).toStrictEqual(expected);
  const prepared=structuredClone(before);const values=terms.npcFurniture(prepared);
  expect(values).toStrictEqual([0,0,0,0,0,0,0,0,0,0,0,3,0]);
  expect([terms.paid.comfortSupply,terms.paid.safeAmount.accountant]).toStrictEqual([2,1725]);
});
it('F6 validates same or missing destination before occupied-bed transfer, with unchanged source bytes',()=>{
  const s=setup(),room=s.city.society!.mansion.rooms.find(r=>r.id===s.npcs[0].household.room)!;
  s.npcs[1].household.room=room.id;room.typeId='bedroom';room.furniture=['single-bed'];
  const loaded=portable(s),before=JSON.stringify(loaded);
  for(const toRoomId of [room.id,'missing']){
    expect(command(loaded,'MOVE_FURNITURE',{fromRoomId:room.id,toRoomId,furnitureId:'single-bed'})).toStrictEqual({success:false,error:{code:'INVALID_COMMAND',message:'Select a placed piece and a different destination room.'}});
    expect(JSON.stringify(loaded)).toBe(before);
  }
  expect(command(loaded,'MOVE_FURNITURE',{fromRoomId:room.id,toRoomId:'room-1',furnitureId:'single-bed'})).toStrictEqual({success:false,error:{code:'BED_IN_USE',message:'A resident is using that bed.'}});
  expect(JSON.stringify(loaded)).toBe(before);
});
it('F8 empty furniture compilation reads no recipients and paid application writes no furniture stats',()=>{
  const s=setup();s.city.society!.mansion.rooms.push({id:'room-'+s.city.society!.mansion.nextRoomSeq++,typeId:'training-yard',level:1,furniture:[]});
  s.npcs[0].household.training='technical';
  const hostile=Object.defineProperty({},'household',{get(){throw Error('Empty preparation visited recipient');}}) as typeof s.npcs[0];
  expect(compileNpcFurniture([],[hostile])(s.npcs[0])).toStrictEqual(Array(13).fill(0));
  const terms=mansionTerms(s)!,before=structuredClone(s.npcs),player=structuredClone(s.player);
  let hopeWrites=0;const emotions=s.npcs[0].character.emotions,hope=emotions.hope;
  Object.defineProperty(emotions,'hope',{enumerable:true,get:()=>hope,set:()=>{hopeWrites++;}});
  const report=runMansionWeek(s.npcs,player,s.city.world.week,{terms,paid:true});
  expect(hopeWrites).toBe(0);
  expect(report.training).toStrictEqual([{id:s.npcs[0].character.id,skill:'technical',gain:1}]);
  const control=structuredClone(before),controlPlayer=structuredClone(s.player);
  const controlReport=runMansionWeek(control,controlPlayer,s.city.world.week,{terms,paid:true});
  expect(JSON.stringify({npcs:s.npcs,player,report})).toBe(JSON.stringify({npcs:control,player:controlPlayer,report:controlReport}));
  expect(succeeded(portable(setup()),'END_WEEK',{expectedWeek:s.city.world.week}).success).toBe(true);
});
