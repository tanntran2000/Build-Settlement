import { expect,it } from 'vitest';
import * as core from '@haven/core';
import { withNpcs,NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { takeNpc,executeCharacterLifeCommand } from '@haven/simulation';
import { serializeCharacterLifeSave,deserializeCharacterLifeSave } from '../character-life-save.js';
import { recordsToSession,sessionToRecords } from '../session-records.js';
function town(){const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);return withNpcs(r.value,NPC_TEST_KEYS);}
function held(){const s=town();takeNpc(s,s.npcs[0].character.id);return s;}
const corruptions:[string,unknown][]=[['leader',1],['scouting',4],['ransoms',-1],['ransomWeek',0],['quietUntil',0],['executed',1],['jailed',{}],['caught',{}],['nextPlanWeek',-1],['plan',{npcId:'missing',week:1,guarded:false}],['event',{npcId:'missing',week:1,kind:'quiet'}],['answer',{kind:'unknown'}],['held',{}],['call',{npcId:'missing',week:1}]];
it.each(corruptions)('rejects camp.%s alone with the existing file/store error and preserves input',(key,value)=>{
  const s=held();Reflect.set(s.camp,key,value);const source=JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-24',state:s}),before=JSON.stringify(s);
  expect(deserializeCharacterLifeSave(source)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});expect(JSON.stringify(s)).toBe(before);
  const good=held(),records=sessionToRecords('camp',good),row=records.find(r=>r.table==='world'&&r.id==='camp')!;Reflect.set(row.value as object,key,value);
  expect(()=>recordsToSession(records)).toThrow('world:camp');
});
it.each([['npc',null],['profile',{}],['bonds',[{}]],['week',0],['mistreated',-1],['joined',1]] as const)('rejects held.%s independently',(key,value)=>{
  const s=held();Reflect.set(s.camp.held[0],key,value);expect(serializeCharacterLifeSave(s)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});
});
it('keeps P7-F first-fault precedence when an earlier room conflict precedes a damaged raiders row',()=>{
  let s=town();Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,wood:1000000,iron:1000000});
  for(const fields of [{type:'BUILD_ROOM',typeId:'bedroom'},{type:'MOVE_NPC_HOME',npcId:s.npcs[0].character.id,homeTileId:'estate-1',roomId:'room-3'}]){
    const r=executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});if(!r.success)throw Error(r.error.message);s=r.next;
  }
  const records=sessionToRecords('camp',s),rows=records.filter(r=>r.table==='characters'&&r.id!=='player');
  const first=(rows[0].value as {npc:core.WorldNpc}).npc,second=(rows[1].value as {npc:core.WorldNpc}).npc,bad=(rows[2].value as {npc:core.WorldNpc}).npc;
  Object.assign(second.household,{home:first.household.home,room:first.household.room});bad.raiders=core.emptyRaiders();bad.raiders.hold=101;
  expect(()=>recordsToSession(records)).toThrow('characters:'+second.character.id);
});
it('never lets a held NPC take the Player identity',()=>{
  const s=held(),row=s.camp.held[0];row.npc.character.id=row.profile.id='player';expect(core.isCamp(s.camp,s.city,s.npcs)).toBe(false);
});
