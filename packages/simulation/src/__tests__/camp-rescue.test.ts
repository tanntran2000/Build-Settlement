import { beforeEach, expect, it, vi } from 'vitest';
import * as core from '@haven/core';
import * as simulation from '../index.js';
import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';
import { serializeCharacterLifeSave, deserializeCharacterLifeSave } from '@haven/persistence';
import { resolveCrimeWeek } from '../crime-week.js';
import { orderFacts } from '../order-week.js';
const setup=vi.hoisted(()=>({roll:0,actual:undefined as undefined|typeof core.npcLifeRandom}));
vi.mock('../../../core/src/world/npc-life.js',async load=>{const real=await load<typeof import('@haven/core')>();setup.actual=real.npcLifeRandom;
  return {...real,npcLifeRandom:(seed:number,salt:string)=>salt.startsWith('camp-attack:')?()=>setup.roll:real.npcLifeRandom(seed,salt)};});
beforeEach(()=>{setup.roll=0;});
const attack=(guards=0,soldiers=8,npcId:string|null=null):Extract<core.CampAnswer,{kind:'attack'}>=>({kind:'attack',guards,soldiers,npcId,sell:[]});
function api(name:string){const fn=Reflect.get(core,name)??Reflect.get(simulation,name);expect(fn,name).toBeTypeOf('function');return fn;}
function town(){const made=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  const s=withNpcs(made.value,NPC_TEST_KEYS);s.city.society!.classes.free=1000;s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=core.societyPopulation(s.city.society!);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:100000000,food:100000000,wheat:100000000,wood:100000000,iron:100000000});
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:2,workers:8,enabled:true};
  s.city.society!.garrison['service-1']={soldiers:8,recruits:Array(core.NPC_POSTS.training.weeks).fill(0)};
  s.player.purse.moneyMilli=200000; simulation.takeNpc(s,s.npcs[0].character.id); expect(core.isCharacterLifeSessionState(s)).toBe(true);return s;}
function cmd(s:core.CharacterLifeSessionState,fields:Record<string,unknown>){return simulation.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});}
function phase(s:core.CharacterLifeSessionState){s.city.world.week++;s.player.actions=core.createPlayerActionLog(s.city.world.week);s.city.society!.acquisition=core.emptyAcquisition();return simulation.runCampWeek(s,{week:s.city.world.week,seed:42,away:api('campAway')(s)});}
it.each([[20,0,4,0,26],[20,0,0,4,42],[20,0,0,8,74],[60,3,4,0,40],[60,3,0,4,56],[60,3,0,8,88]])('rescue table crime %i scouting %i guards %i trained %i => %i',(crime,scouting,guards,soldiers,chance)=>{
  const s=town();s.city.society!.order.crime=crime;s.camp.scouting=scouting as core.Camp['scouting'];expect(api('rescueFacts')(s,attack(guards,soldiers)).chance).toBe(chance);
});
it('combat eighty adds fifteen and trained soldiers save lives on either outcome',()=>{
  const s=town(),n=s.npcs[0];s.city.society!.order.crime=20;n.character.skills.combat=80;
  const facts=api('rescueFacts')(s,attack(0,8,n.character.id));expect(facts.chance).toBe(89);expect(facts.lostDead).toBe(2);expect(facts.wonDead).toBe(0);
  expect(api('rescueFacts')(s,attack(0,8)).chance).toBe(74);
});
it('ransom spends Player Money, preserves hold, returns the same profile and strengthens the gang',()=>{
  const s=town(),row=s.camp.held[0],id=row.npc.character.id,profile=structuredClone(row.profile);row.npc.raiders!.hold=47;s.city.society!.order.crime=20;
  const r=cmd(s,{type:'CAMP_ANSWER',answer:{kind:'ransom'}});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.message);
  expect(r.next.player.purse.moneyMilli).toBe(140000);phase(r.next);const home=r.next.npcs.find(n=>n.character.id===id)!;
  expect(home.raiders!.hold).toBe(47);expect(r.next.profiles[r.next.npcs.indexOf(home)]).toEqual(profile);
  const a=attack(0,8),strength=api('rescueFacts')(r.next,a).strength;expect(strength).toBe(13);
  r.next.city.world.week+=4;expect(api('rescueFacts')(r.next,a).strength).toBe(12);
});
it('does not spend Money held for an unanswered robbery on a ransom',()=>{
  let s=town();const ended=cmd(s,{type:'END_WEEK',expectedWeek:1});if(!ended.success)throw Error(ended.error.message);s=ended.next;
  const planning=cmd(s,{type:'NEXT_WEEK'});if(!planning.success)throw Error(planning.error.message);s=planning.next;
  expect(s.player.purse.robbery).not.toBeNull();expect(core.canSpendMoney(s.player.purse,core.NPC_CAMP.answers.ransom.moneyMilli)).toBe(false);
  const before=JSON.stringify(s);expect(cmd(s,{type:'CAMP_ANSWER',answer:{kind:'ransom'}})).toMatchObject({success:false,error:{code:'NOT_ENOUGH_MONEY'}});expect(JSON.stringify(s)).toBe(before);
});
it('a joined NPC refuses ransom and returns by force with a fresh relationship',()=>{
  const s=town(),n=s.camp.held[0].npc;s.camp.held[0].joined=true;n.raiders!.hold=100;
  expect(cmd(s,{type:'CAMP_ANSWER',answer:{kind:'ransom'}})).toMatchObject({success:false,error:{code:'JOINED'}});
  s.camp.answer=attack();phase(s);const returned=s.npcs.find(row=>row.character.id===n.character.id)!;
  expect(returned.raiders!.hold).toBe(70);expect(returned.character.relationshipToPlayer).toEqual({...core.createDefaultRelationship(),trust:5});
});
it('a joined NPC whose bed was given away, with every bed full, is sold for half value',()=>{
  const made=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  made.value.city.world.week=12;made.value.player.actions=core.createPlayerActionLog(12);
  const keys=Array.from({length:26},(_,i)=>({week:1+Math.floor(i/3),source:'guild' as const,slot:i%3}));
  const s=withNpcs(made.value,keys.slice(0,25)),other=withNpcs(made.value,keys.slice(1));
  simulation.takeNpc(s,s.npcs[0].character.id);const row=s.camp.held[0],id=row.npc.character.id;
  row.joined=true;row.npc.raiders!.hold=100;
  s.npcs.push(other.npcs[24]);s.profiles.push(other.profiles[24]);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const stock=s.city.world.settlements[s.city.world.activeSettlementId!].inventory,gold=stock.gold,value=core.npcValueMilli(row.npc,row.npc.household.source,false);
  const departures=structuredClone(s.city.society!.acquisition.departures);
  expect(api('returnNpc')(s,id,null)).toBe('sold');expect(stock.gold).toBe(gold+Math.floor(value/2));
  expect(s.city.society!.acquisition.departures).toEqual(departures);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
  const save=serializeCharacterLifeSave(s);expect(save.success).toBe(true);if(save.success)expect(deserializeCharacterLifeSave(save.text).success).toBe(true);
});
it.each([0,0.99])('attack roll %s conserves workers, population and NPC identities',roll=>{
  const s=town();setup.roll=roll;s.city.society!.order.crime=20;const pop=core.societyPopulation(s.city.society!),all=[...s.npcs,...s.camp.held.map(r=>r.npc)].map(n=>n.character.id);
  s.camp.answer=attack();phase(s);const dead=roll===0?0:2;
  expect(s.city.tiles.find(t=>t.id==='service-1')!.building!.workers).toBe(8-dead);expect(core.societyPopulation(s.city.society!)).toBe(pop-dead);
  const count=core.barracksCounts(s.city,'service-1');expect(count.guards+count.soldiers+count.recruits.reduce((a,b)=>a+b,0)).toBe(8-dead);
  expect([...s.npcs,...s.camp.held.map(r=>r.npc)].map(n=>n.character.id).sort()).toEqual(all.sort());if(roll!==0)expect(s.camp.scouting).toBe(0);
});
it('outgoing soldiers keep upkeep and workers but give no Security and cannot die in a raid',()=>{
  const s=town();s.camp.answer=attack();const ctx=core.buildItemWeekContext(s),ids=new Set(s.city.tiles.map(t=>t.id));
  expect(ctx).toHaveProperty('campAway');const facts=orderFacts(s.city,ids,undefined,ctx);expect(facts.barracksWorkers).toBe(0);expect(facts.soldiers).toBe(core.societySoldiers(s.city)-8);
  const pop=core.societyPopulation(s.city.society!);const report=resolveCrimeWeek(s.city,ids,undefined,ctx,0,{chancePercent:100,event:{kind:'raid',severity:'severe'},goldLossMilli:0});
  expect(s.city.tiles.find(t=>t.id==='service-1')!.building!.workers).toBe(8);expect(report.event!.soldiersKilled).toBe(0);expect(core.societyPopulation(s.city.society!)).toBe(pop);
});
it.each([{type:'SET_WORKERS',workers:7},{type:'SET_ENABLED',enabled:false},{type:'REPLACE',typeId:'academy'}])('refuses $type while soldiers are out',fields=>{
  const s=town(),r=cmd(s,{type:'CAMP_ANSWER',answer:attack()});expect(r.success).toBe(true);if(!r.success)throw Error(r.error.message);
  const before=JSON.stringify(r.next);expect(cmd(r.next,{tileId:'service-1',...fields})).toMatchObject({success:false,error:{code:'SOLDIERS_OUT'}});expect(JSON.stringify(r.next)).toBe(before);
});
it.each([['an empty Purse',true],['the robbery answered',false]])('mistreated once, she works again in her third week: %s',(_name,poor)=>{
  const s=town(),row=s.camp.held[0],id=row.npc.character.id;if(poor)s.player.purse.moneyMilli=0;row.mistreated=1;api('returnNpc')(s,id,{tileId:'estate-2',roomId:null});
  let next=s;const working=()=>next.npcs.find(n=>n.character.id===id)!.life.working,seen=[working()];
  for(let i=1;i<=2;i++){if(next.player.purse.robbery){const a=cmd(next,{type:'ANSWER_ROBBERY',option:'pay'});if(!a.success)throw Error(a.error.message);next=a.next;}
    const r=cmd(next,{type:'END_WEEK',expectedWeek:next.city.world.week});if(!r.success)throw Error(r.error.message);next=r.next;
    const p=cmd(next,{type:'NEXT_WEEK'});if(!p.success)throw Error(p.error.message);next=p.next;seen.push(working());}
  expect(seen).toEqual([false,false,true]);
});
