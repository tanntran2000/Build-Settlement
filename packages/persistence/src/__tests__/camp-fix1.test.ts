import {expect,it} from 'vitest';
import * as core from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from '@haven/core/testing/npcs';
import {executeCharacterLifeCommand,takeNpc} from '@haven/simulation';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave} from '../character-life-save.js';
import {recordsToSession,sessionToRecords} from '../session-records.js';
type Session=core.CharacterLifeSessionState;
function town():Session{const r=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);return withNpcs(r.value,NPC_TEST_KEYS);}
function held():Session{const s=town();takeNpc(s,s.npcs[0].character.id);return s;}
function joined():Session{const s=held(),row=s.camp.held[0];row.joined=true;row.npc.raiders!.hold=core.NPC_CAMP.joined.at;return s;}
const house=(s:Session,over:Partial<core.NpcHousehold>)=>{Object.assign(s.camp.held[0].npc.household,over);};
const home=(s:Session,over:Partial<core.Raiders>)=>{s.npcs[0].raiders={...core.emptyRaiders(),homeWeek:1,...over};s.npcs[0].ntr.lanes.push({id:'leader',live:0,core:0});};
const id=(s:Session)=>s.camp.held[0].npc.character.id;
const rows:[string,()=>Session,(s:Session)=>void][]=[
  ['a captive without the lane of the leader',held,s=>{s.camp.held[0].npc.ntr.lanes=s.camp.held[0].npc.ntr.lanes.filter(l=>l.id!=='leader');}],
  ['a resident with that lane who was never taken',town,s=>{s.npcs[0].ntr.lanes.push({id:'leader',live:99,core:99});}],
  ['a return in the future',town,s=>home(s,{homeWeek:999})],
  ['a rest longer than the rule',town,s=>home(s,{wornOutUntil:1+core.NPC_CAMP.events.men.wornOutWeeks+1})],
  ['an event of another week',held,s=>{s.camp.event={week:2,kind:'men',npcId:id(s)};}],
  ['a plan of another week',town,s=>{s.camp.leader={name:'Aldric',week:1};s.camp.plan={npcId:s.npcs[0].character.id,week:2,guarded:false};}],
  ['a pause longer than the rule',town,s=>{s.camp.nextPlanWeek=1+core.NPC_CAMP.kidnap.waitWeeks+2;}],
  ['a quiet time longer than the rule',town,s=>{s.camp.quietUntil=1+core.NPC_CAMP.leader.execute.quietWeeks+1;}],
  ['more bad weeks than she was away',held,s=>{s.camp.held[0].mistreated=1;}],
  ['a captive inside the walls',held,s=>{s.camp.held[0].npc.raiders!.inside=true;}],
  ['a captive in the Hospital',held,s=>{s.camp.held[0].npc.raiders!.patient='service-1';}],
  ['a captive who heals at home',held,s=>{s.camp.held[0].npc.raiders!.healed=1;}],
  ['a captive older than anyone can be',held,s=>{s.camp.held[0].npc.character.age=core.CHARACTER_LIMITS.ageMax+1;}],
  ['one who joined with a room outside the Mansion',joined,s=>house(s,{room:'room-1'})],
  ['one who joined with a role outside the Mansion',joined,s=>house(s,{role:'wife'})],
  ['one who joined from the Mansion without a room',joined,s=>house(s,{home:core.MANSION_TILE_ID})],
  ['one who joined and still trains',joined,s=>house(s,{training:'combat'})],
  ['a guard nobody paid for',town,s=>{s.camp.leader={name:'Aldric',week:1};s.camp.plan={npcId:s.npcs[0].character.id,week:1,guarded:true};}],
  ['word nobody sent',held,s=>{s.camp.answer={kind:'word'};}],
  ['a scout nobody sent',held,s=>{s.camp.answer={kind:'scout'};}],
  ['an answer with nobody held',town,s=>{s.camp.answer={kind:'ransom'};}],
  ['an answer in the report',held,s=>{s.camp.answer={kind:'ransom'};s.city.phase='report';}],
];
it.each(rows)('refuses %s from a file and from the store, and keeps the text',(_name,make,damage)=>{
  const good=make();if(good.camp.held.some(row=>!row.joined))good.camp.event={week:1,kind:'men',npcId:id(good)};
  const saved=serializeCharacterLifeSave(good);expect(saved.success).toBe(true);
  const bad=structuredClone(good);damage(bad);expect(serializeCharacterLifeSave(bad)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});
  if(!saved.success)throw Error('unreachable');const file=JSON.parse(saved.text) as {state:Session};damage(file.state);const text=JSON.stringify(file);
  expect(deserializeCharacterLifeSave(text)).toMatchObject({success:false,error:{code:'INVALID_SAVE_STATE'}});
  expect(()=>recordsToSession(sessionToRecords('camp',bad))).toThrow();
});
it('refuses the lane of the leader in a save of ruleset 23',()=>{
  const old=JSON.parse(JSON.stringify(town())) as Session;Reflect.deleteProperty(old,'camp');for(const npc of old.npcs)Reflect.deleteProperty(npc,'raiders');Reflect.set(old.city.society!,'rulesetId','tile-society-23');
  const text=(state:unknown)=>JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-23',state});
  expect(deserializeCharacterLifeSave(text(old)).success).toBe(true);
  old.npcs[0].ntr.lanes.push({id:'leader',live:9,core:9});expect(deserializeCharacterLifeSave(text(old)).success).toBe(false);
});
it('keeps every real answer through a save',()=>{
  for(const answer of [{kind:'word'},{kind:'scout'},{kind:'ransom'}]){
    const s=held();s.player.purse.moneyMilli=500000;const r=executeCharacterLifeCommand(s,{type:'CAMP_ANSWER',expectedRevision:s.city.revision,answer});if(!r.success)throw Error(r.error.message);
    const saved=serializeCharacterLifeSave(r.next);if(!saved.success)throw Error(saved.error.message);expect(deserializeCharacterLifeSave(saved.text)).toMatchObject({success:true,state:{camp:{answer}}});
  }
});
