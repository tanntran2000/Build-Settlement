import {expect,it} from 'vitest';
import * as core from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from '@haven/core/testing/npcs';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave,recordsToSession,sessionToRecords} from '@haven/persistence';
import {executeCharacterLifeCommand,runCampWeek,takeNpc} from '../index.js';
type Session=core.CharacterLifeSessionState;
const cmd=(s:Session,fields:Record<string,unknown>)=>executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});
const answer=(kind:string)=>({type:'CAMP_ANSWER',answer:{kind}});
function town(week=1):Session{const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);
  r.value.city.world.week=week;r.value.player.actions=core.createPlayerActionLog(week);const s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});s.player.purse.moneyMilli=80000;return s;}
function loads(s:Session):void{expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);
  expect(deserializeCharacterLifeSave(saved.text)).toEqual({success:true,state:s});expect(recordsToSession(sessionToRecords('camp',s))).toEqual(s);}
function refused(s:Session):void{expect(core.isLiveCharacterLifeSessionState(s)).toBe(false);expect(core.isCharacterLifeSessionState(s)).toBe(false);
  expect(serializeCharacterLifeSave(s)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});expect(()=>recordsToSession(sessionToRecords('camp',s))).toThrow();}

it('refuses an event at the door of a captive, which her capture ends',()=>{
  const s=town(12);takeNpc(s,s.npcs[0].character.id);const r=cmd(s,answer('ransom'));if(!r.success)throw Error(r.error.message);
  loads(r.next);expect(cmd(r.next,{type:'END_WEEK',expectedWeek:12})).toMatchObject({success:true});
  r.next.camp.held[0].npc.ntr.doorstep={week:11,laneId:'strangers',colour:null};refused(r.next);
});
it('a warning loads while the camp is empty and is refused beside a captive',()=>{
  const s=town(12),[a,b,c]=s.npcs.map(n=>n.character.id);s.camp.leader={name:'Aldric',week:12};s.camp.plan={npcId:c,week:12,guarded:false};loads(s);
  expect(cmd(s,{type:'END_WEEK',expectedWeek:12})).toMatchObject({success:true});
  takeNpc(s,a);refused(s);takeNpc(s,b);refused(s);
});
it('the camp takes nobody above its limit',()=>{
  const s=town(12),[a,b,c]=s.npcs.map(n=>n.character.id);takeNpc(s,a);takeNpc(s,b);expect(s.camp.held).toHaveLength(core.NPC_CAMP.kidnap.heldMax);
  s.camp.plan={npcId:c,week:12,guarded:false};runCampWeek(s,{week:13,seed:42,away:[]});
  expect(s.camp.held).toHaveLength(core.NPC_CAMP.kidnap.heldMax);expect(s.npcs.map(n=>n.character.id)).toEqual([c]);
});
it.each(['word','scout','guard'])('%s needs the action log of this week',kind=>{
  const s=town(),npcId=s.npcs[0].character.id;if(kind==='guard'){s.camp.leader={name:'Aldric',week:1};s.camp.plan={npcId,week:1,guarded:false};}else takeNpc(s,npcId);
  const fields=kind==='guard'?{type:'CAMP_GUARD',npcId}:answer(kind);expect(cmd(s,fields)).toMatchObject({success:true});
  s.player.actions.week=2;loads(s);expect(cmd(s,fields)).toMatchObject({success:false,error:{code:'STALE_COMMAND'}});
});
it('a ransom needs no action log',()=>{const s=town();takeNpc(s,s.npcs[0].character.id);s.player.actions.week=2;expect(cmd(s,answer('ransom'))).toMatchObject({success:true});});
