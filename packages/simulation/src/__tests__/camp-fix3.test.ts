import {expect,it} from 'vitest';
import * as core from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from '@haven/core/testing/npcs';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave,recordsToSession,sessionToRecords} from '@haven/persistence';
import {executeCharacterLifeCommand,takeNpc} from '../index.js';
type Session=core.CharacterLifeSessionState;
const cmd=(s:Session,fields:Record<string,unknown>)=>executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});
function step(s:Session,fields:Record<string,unknown>):Session{const r=cmd(s,fields);if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r.next;}
function town():Session{const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);const s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=400000;return s;}
const bond=(x:string,y:string,lovers=false):core.NpcBond=>{const [a,b]=[x,y].sort();return {a,b,closeness:90,rivalry:0,lovers,since:1};};

// A is held and bonded with B; B and C are lovers at home.
function apart():Session{const s=town(),[a,b,c]=s.npcs.map(n=>n.character.id);s.bonds=[bond(a,b),bond(b,c,true)];expect(core.isCharacterLifeSessionState(s)).toBe(true);
  takeNpc(s,a);expect(s.camp.held[0].bonds).toHaveLength(1);return step(s,{type:'CAMP_ANSWER',answer:{kind:'ransom'}});}
const refused=(s:Session)=>{
  expect(core.isLiveCharacterLifeSessionState(s)).toBe(false);expect(core.isCharacterLifeSessionState(s)).toBe(false);
  expect(serializeCharacterLifeSave(s)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});expect(()=>recordsToSession(sessionToRecords('camp',s))).toThrow();};
it('bonds that fit together survive a save and her return',()=>{
  const s=apart(),saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);
  expect(deserializeCharacterLifeSave(saved.text)).toEqual({success:true,state:s});expect(recordsToSession(sessionToRecords('camp',s))).toEqual(s);
  const next=step(s,{type:'END_WEEK',expectedWeek:1});expect(next.npcs).toHaveLength(3);expect(next.bonds).toHaveLength(2);
});
it('refuses a second lover hidden in the bonds of a captive',()=>{const s=apart();s.camp.held[0].bonds[0].lovers=true;refused(s);});
it('refuses one pair in the bonds of two captives',()=>{
  const s=town(),[a,b]=s.npcs.map(n=>n.character.id);s.bonds=[bond(a,b)];takeNpc(s,a);takeNpc(s,b);s.camp.held[0].joined=true;s.camp.held[0].npc.raiders!.hold=core.NPC_CAMP.joined.at;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);s.camp.held[1].bonds.push(structuredClone(s.camp.held[0].bonds[0]));refused(s);
});

function refusal(s:Session,id:string):Session{s.player.actions.entries.push({seq:0,action:'date',npcId:id,outcome:'refused'});s.player.actions.pending={seq:0,npcId:id,action:'date',part:null};
  expect(core.isCharacterLifeSessionState(s)).toBe(true);return s;}
const answer=(kind:string)=>({type:'CAMP_ANSWER',answer:{kind}});
it.each(['word','scout'])('an open refusal comes first, then %s',kind=>{
  const s=town();takeNpc(s,s.npcs[0].character.id);refusal(s,s.npcs[0].character.id);
  expect(cmd(s,answer(kind))).toMatchObject({success:false,error:{code:'REFUSAL_OPEN'}});
  expect(cmd(step(s,{type:'ANSWER_REFUSAL',choice:'accept'}),answer(kind))).toMatchObject({success:true});
});
it('an open refusal comes first, then the guard',()=>{
  const s=town(),npcId=s.npcs[0].character.id;s.camp.leader={name:'Aldric',week:1};s.camp.plan={npcId,week:1,guarded:false};refusal(s,s.npcs[1].character.id);
  expect(cmd(s,{type:'CAMP_GUARD',npcId})).toMatchObject({success:false,error:{code:'REFUSAL_OPEN'}});
  expect(cmd(step(s,{type:'ANSWER_REFUSAL',choice:'accept'}),{type:'CAMP_GUARD',npcId})).toMatchObject({success:true});
});
it('an answer without an action point does not wait for a refusal',()=>{
  const s=town();takeNpc(s,s.npcs[0].character.id);refusal(s,s.npcs[0].character.id);expect(cmd(s,answer('ransom'))).toMatchObject({success:true});
});
