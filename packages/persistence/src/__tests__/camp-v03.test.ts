import { expect,it } from 'vitest';
import * as core from '@haven/core';
import { withNpcs,NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { takeNpc, returnNpc, executeCharacterLifeCommand } from '@haven/simulation';
import { serializeCharacterLifeSave,deserializeCharacterLifeSave } from '../character-life-save.js';
function town(){const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);return withNpcs(r.value,NPC_TEST_KEYS);}
it('v0.3 removes taste and Force data and appends the unused call slot',()=>{
  expect(core.NPC_CAMP).not.toHaveProperty('masochistic');expect(core.NPC_CAMP.home).not.toHaveProperty('force');
  expect(core.emptyRaiders()).not.toHaveProperty('told');expect(core.emptyRaiders()).not.toHaveProperty('intimacies');
  expect(core.emptyCamp()).toHaveProperty('call',null);
});
it('allows two unjoined without provenance, but never three',()=>{
  const s=town();takeNpc(s,s.npcs[0].character.id);takeNpc(s,s.npcs[0].character.id);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);takeNpc(s,s.npcs[0].character.id);expect(core.isCharacterLifeSessionState(s)).toBe(false);
});
it('validates a nonsexual call only for a returned Hall resident this or next week',()=>{
  let s=town();const id=s.npcs[0].character.id;
  takeNpc(s,id);s.camp.held[0].npc.raiders!.hold=40;returnNpc(s,id,null);
  Object.assign(s.npcs.find(n=>n.character.id===id)!.character.relationshipToPlayer,{affection:0,attraction:0});
  const ended=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:1});
  if(!ended.success)throw Error(ended.error.code);
  const planned=executeCharacterLifeCommand(ended.next,{type:'NEXT_WEEK',expectedRevision:ended.next.city.revision});
  if(!planned.success)throw Error(planned.error.code);s=planned.next;
  const npc=s.npcs.find(n=>n.character.id===id)!;
  for(const week of [2,3]){Reflect.set(s.camp,'call',{npcId:npc.character.id,week});const saved=serializeCharacterLifeSave(s);expect(saved.success).toBe(true);if(saved.success)expect(deserializeCharacterLifeSave(saved.text).success).toBe(true);}
  for(const call of [{npcId:'missing',week:2},{npcId:npc.character.id,week:0},{npcId:npc.character.id,week:4},{npcId:npc.character.id,week:2,scene:'peek'}]){
    Reflect.set(s.camp,'call',call);expect(serializeCharacterLifeSave(s).success).toBe(false);
  }
});
it('never accepts a leader encounter in the ordinary NTR plan',()=>{
  const s=town(),n=s.npcs[0];n.ntr.lanes.push({id:'leader',live:0,core:0});n.ntr.planned={week:1,kind:'encounter',laneId:'leader',venue:'post',part:'hand',absent:false};
  expect(core.isNpcNtr(n.ntr,1)).toBe(false);
});
it('never accepts the leader in the ordinary doorstep scene',()=>{
  const n=town().npcs[0];n.ntr.lanes.push({id:'leader',live:0,core:0});n.ntr.doorstep={week:1,laneId:'leader',colour:null};expect(core.isNpcNtr(n.ntr,2)).toBe(false);
});
