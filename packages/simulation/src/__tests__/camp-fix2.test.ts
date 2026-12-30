import {expect,it} from 'vitest';
import * as core from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from '@haven/core/testing/npcs';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave,recordsToSession,sessionToRecords} from '@haven/persistence';
import {executeCharacterLifeCommand,returnNpc,takeNpc} from '../index.js';
type Session=core.CharacterLifeSessionState;
const cmd=(s:Session,fields:Record<string,unknown>)=>executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});
function step(s:Session,fields:Record<string,unknown>):Session{const r=cmd(s,fields);if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r.next;}
const endWeek=(s:Session)=>step(s,{type:'END_WEEK',expectedWeek:s.city.world.week});
function town(seed=42):Session{const r=core.createCharacterLifeSession(seed,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);const s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=400000;return s;}
const reload=(s:Session):Session=>{const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);const back=deserializeCharacterLifeSave(saved.text);if(!back.success)throw Error(back.error.message);
  expect(recordsToSession(sessionToRecords('camp',s))).toEqual(s);return back.state;};

// In this town the first outings of weeks 1 and 2 draw the same name. The first woman joins the household and is taken.
const FIRST='npc_w1_city_0';
function taken(joined:boolean):{s:Session;name:string}{
  let s=town(15173);s=step(step(s,{type:'GO_OUT',place:'streets'}),{type:'ANSWER_MEETING',choice:'introduce'});s.player.wander.known[0].affection=90;
  s=step(s,{type:'PERSUADE',id:FIRST,homeTileId:'estate-2'});const name=s.npcs.find(n=>n.character.id===FIRST)!.character.name;takeNpc(s,FIRST);
  s=step(endWeek(s),{type:'NEXT_WEEK'});
  if(joined){s.camp.event=null;s.camp.held[0].joined=true;s.camp.held[0].npc.raiders!.hold=core.NPC_CAMP.joined.at;}
  expect(core.cityNpcName(15173,2,0,0)).toBe(name);expect(core.isCharacterLifeSessionState(s)).toBe(true);return {s,name};}
const metName=(s:Session)=>core.wanderNpc(s.city.world.worldMetadata.worldSeed,s.player.wander.meeting??s.player.wander.known[0]).npc.character.name;
it.each([[false],[true]])('a woman met while a captive is away never gets her name; joined: %s',joined=>{
  const {s,name}=taken(joined);let next=step(s,{type:'GO_OUT',place:'streets'});
  expect(next.player.wander.meeting).not.toBeNull();expect(metName(next)).not.toBe(name);
  next=reload(step(next,{type:'ANSWER_MEETING',choice:'introduce'}));
  if(joined){returnNpc(next,FIRST,null);expect(core.isCharacterLifeSessionState(next)).toBe(true);return;}
  next=endWeek(step(next,{type:'CAMP_ANSWER',answer:{kind:'ransom'}}));expect(next.npcs.some(n=>n.character.id===FIRST)).toBe(true);
  reload(step(next,{type:'NEXT_WEEK'}));
});
it.each([[false],[true]])('refuses a save where a known woman has the name of a captive; joined: %s',joined=>{
  const {s,name}=taken(joined),bad=step(step(s,{type:'GO_OUT',place:'streets'}),{type:'ANSWER_MEETING',choice:'introduce'});
  bad.player.wander.known[0].nameSalt=0;expect(metName(bad)).toBe(name);
  expect(core.isLiveCharacterLifeSessionState(bad)).toBe(false);expect(core.isCharacterLifeSessionState(bad)).toBe(false);
  expect(serializeCharacterLifeSave(bad)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});
  expect(()=>recordsToSession(sessionToRecords('camp',bad))).toThrow();
});

const captive=()=>{const s=town();takeNpc(s,s.npcs[0].character.id);return s;};
const planned=()=>{const s=town();s.camp.leader={name:'Aldric',week:1};s.camp.plan={npcId:s.npcs[0].character.id,week:1,guarded:false};return s;};
const proofs:[string,()=>Session][]=[
  ['word',()=>step(captive(),{type:'CAMP_ANSWER',answer:{kind:'word'}})],
  ['scout',()=>step(captive(),{type:'CAMP_ANSWER',answer:{kind:'scout'}})],
  ['guard',()=>{const s=planned();return step(s,{type:'CAMP_GUARD',npcId:s.npcs[0].character.id});}],
];
it.each(proofs)('refuses a paid %s whose log is of another week',(_name,make)=>{
  const good=make();reload(good);
  const bad=structuredClone(good);bad.player.actions.week=good.city.world.week+1;
  expect(core.isLiveCharacterLifeSessionState(bad)).toBe(false);expect(core.isCharacterLifeSessionState(bad)).toBe(false);
  expect(serializeCharacterLifeSave(bad)).toMatchObject({success:false});expect(()=>recordsToSession(sessionToRecords('camp',bad))).toThrow();
});
it('refuses a scout paid last week and keeps a guard whose plan is over',()=>{
  let s=captive();s=step(endWeek(s),{type:'NEXT_WEEK'});s=step(s,{type:'CAMP_ANSWER',answer:{kind:'scout'}});reload(s);
  s.player.actions.week=1;expect(core.isLiveCharacterLifeSessionState(s)).toBe(false);expect(()=>recordsToSession(sessionToRecords('camp',s))).toThrow();
  const over=planned(),paid=step(over,{type:'CAMP_GUARD',npcId:over.npcs[0].character.id});paid.camp.plan=null;reload(paid);
});

const suites:[string,core.MansionRole|null,core.MansionRole][]=[['concubine','concubine','concubine'],['fucktoy','fucktoy','fucktoy'],['wife','wife','concubine'],['no role after her contract',null,'concubine']];
it.each(suites)('her bed in the Master Suite waits for her: %s',(_name,role,other)=>{
  const s=town(),room=s.city.society!.mansion.rooms.find(r=>r.typeId==='master-suite')!.id;
  s.npcs.slice(0,2).forEach((npc,i)=>Object.assign(npc.household,{home:core.MANSION_TILE_ID,room,role:i?other:role}));
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const id=s.npcs[0].character.id;takeNpc(s,id);
  const next=endWeek(step(s,{type:'CAMP_ANSWER',answer:{kind:'ransom'}}));
  expect(next.npcs.find(n=>n.character.id===id)?.household).toMatchObject({home:core.MANSION_TILE_ID,room,role});
  reload(step(next,{type:'NEXT_WEEK'}));
});
it('who joined gets no bed in the Master Suite',()=>{
  const s=town(),room=s.city.society!.mansion.rooms.find(r=>r.typeId==='master-suite')!.id,npc=s.npcs[0];
  Object.assign(npc.household,{home:core.MANSION_TILE_ID,room,role:'concubine'});takeNpc(s,npc.character.id);
  s.camp.held[0].joined=true;s.camp.held[0].npc.raiders!.hold=core.NPC_CAMP.joined.at;
  expect(returnNpc(s,npc.character.id,null)).toBe('home');expect(npc.household.room).not.toBe(room);expect(core.isCharacterLifeSessionState(s)).toBe(true);
});

it.each([['harassment',true],['encounter',true],['encounter',false]])('the leader has no boundary: %s, %s',(kind,allowed)=>{
  const s=captive(),id=s.camp.held[0].npc.character.id;returnNpc(s,id,null);expect(core.isCharacterLifeSessionState(s)).toBe(true);
  expect(cmd(s,{type:'NTR_BOUNDARY',npcId:id,laneId:'leader',kind,allowed})).toMatchObject({success:false,error:{code:'UNKNOWN_LANE'}});
});
