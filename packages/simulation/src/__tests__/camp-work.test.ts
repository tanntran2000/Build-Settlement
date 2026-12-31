import { beforeEach,expect,it,vi } from 'vitest';
import * as core from '@haven/core';
import { withNpcs,NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand,takeNpc,returnNpc,runCampWeek } from '../index.js';
const random=vi.hoisted(()=>({rolls:[0.99,0]}));
vi.mock('../../../core/src/world/npc-life.js',async load=>{const real=await load<typeof import('@haven/core')>();return {...real,npcLifeRandom:(seed:number,salt:string)=>salt.startsWith('camp-attack:')?()=>random.rolls.shift()??0:real.npcLifeRandom(seed,salt)};});
beforeEach(()=>{random.rolls=[0.99,0];});
function made(){const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);const s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});return s;}
function step(s:core.CharacterLifeSessionState,fields:Record<string,unknown>){const r=executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r.next;}
function callTown(){let s=made();const id=s.npcs[0].character.id;takeNpc(s,id);s.camp.held[0].npc.raiders!.hold=40;returnNpc(s,id,null);
  Object.assign(s.npcs.find(n=>n.character.id===id)!.character.relationshipToPlayer,{affection:0,attraction:0});
  s=step(s,{type:'END_WEEK',expectedWeek:1});s=step(s,{type:'NEXT_WEEK'});s.camp.call={npcId:id,week:s.city.world.week};return {s,id};}
function attackTown(){let s=made();s=step(s,{type:'SET_WORKERS',tileId:'field-1',workers:0});s=step(s,{type:'SET_WORKERS',tileId:'plain-1',workers:0});s=step(s,{type:'BUILD',tileId:'service-1',typeId:'military-barracks'});s=step(s,{type:'SET_WORKERS',tileId:'service-1',workers:4});
  s=step(s,{type:'ASSIGN_NPC',npcId:s.npcs[1].character.id,tileId:'field-1'});takeNpc(s,s.npcs[0].character.id);
  s=step(s,{type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:0,npcId:s.npcs[0].character.id,sell:[]}});return s;}
it('an attack leader cannot receive another action and is absent from post work',()=>{
  const s=attackTown(),id=s.npcs[0].character.id,before=JSON.stringify(s);
  expect(core.buildItemWeekContext(s).workedAt!.has(id)).toBe(false);
  expect(executeCharacterLifeCommand(s,{type:'NPC_ACTION',expectedRevision:s.city.revision,npcId:id,action:'talk'})).toMatchObject({success:false,error:{code:'NPC_BUSY'}});
  expect(JSON.stringify(s)).toBe(before);
});
it.each([true,false])('a lost leader captured=%s receives only the specified consequence',captured=>{
  const s=attackTown(),id=s.npcs[0].character.id,npc=s.npcs[0],stress=npc.life.stress,body=JSON.stringify(npc.body);random.rolls=[0.99,captured?0:0.99];
  const away=core.campAway(s);s.city.world.week++;s.player.actions=core.createPlayerActionLog(s.city.world.week);s.city.society!.acquisition=core.emptyAcquisition();
  runCampWeek(s,{week:s.city.world.week,seed:42,away});
  if(captured){expect(s.camp.held.some(r=>r.npc.character.id===id)).toBe(true);expect(npc.life.stress).toBe(stress);expect(npc.condition.marks).toEqual([]);expect(npc.life.history.counters).not.toHaveProperty('camp.lostAttackWeek');}
  else{expect(s.npcs.some(n=>n.character.id===id)).toBe(true);expect(npc.life.stress).toBe(100);expect(npc.condition.marks).toHaveLength(1);expect(npc.condition.marks[0].kind).toBe('bruise');}
  expect(JSON.stringify(npc.body)).toBe(body);expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('closes an unused call when its resident moves into the Mansion',()=>{
  let {s,id}=callTown();s=step(s,{type:'BUILD_ROOM',typeId:'bedroom'});const npc=s.npcs.find(n=>n.character.id===id)!;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);s=step(s,{type:'MOVE_NPC_HOME',npcId:npc.character.id,homeTileId:'estate-1',roomId:'room-3'});expect(s.camp.call).toBeNull();
});
it('an outgoing Mansion leader gives no staff contribution while her room stays occupied',()=>{
  let s=attackTown();s.camp.answer=null;const id=s.npcs[0].character.id;
  s=step(s,{type:'BUILD_ROOM',typeId:'bedroom'});s=step(s,{type:'UNASSIGN_NPC',npcId:id});
  s=step(s,{type:'MOVE_NPC_HOME',npcId:id,homeTileId:'estate-1',roomId:'room-3'});s=step(s,{type:'SET_ROLE',npcId:id,role:'head-maid'});
  const without=core.mansionTerms({...s,npcs:s.npcs.filter(n=>n.character.id!==id)})!.paid.comfortSupply;
  s=step(s,{type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:0,npcId:id,sell:[]}});random.rolls=[0,0.99];
  const r=executeCharacterLifeCommand(s,{type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week});if(!r.success)throw Error(r.error.message);
  expect(r.report!.mansion!.comfortSupply).toBe(without);expect(r.next.npcs.find(n=>n.character.id===id)!.household.room).toBe('room-3');
});
it('restores a carried bond when both endpoints come back in roster order',()=>{
  const s=made(),[a,b]=s.npcs;s.bonds=[{a:a.character.id,b:b.character.id,closeness:50,rivalry:0,lovers:false,since:1}];
  const bond=structuredClone(s.bonds[0]);expect(core.isCharacterLifeSessionState(s)).toBe(true);
  takeNpc(s,a.character.id);takeNpc(s,b.character.id);returnNpc(s,a.character.id,null);expect(core.isCharacterLifeSessionState(s)).toBe(true);
  returnNpc(s,b.character.id,null);expect(s.bonds).toEqual([bond]);expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('closes the validated call slot when its NPC is released',()=>{
  let {s,id}=callTown();const n=s.npcs.find(n=>n.character.id===id)!;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);s=step(s,{type:'RELEASE_NPC',npcId:n.character.id});expect(s.camp.call).toBeNull();
});
