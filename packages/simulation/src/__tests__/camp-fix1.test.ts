import {beforeEach,expect,it,vi} from 'vitest';
import * as core from '@haven/core';
import {withNpcs,NPC_TEST_KEYS} from '@haven/core/testing/npcs';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave,recordsToSession,sessionToRecords} from '@haven/persistence';
import {executeCharacterLifeCommand,returnNpc,takeNpc} from '../index.js';
type Session=core.CharacterLifeSessionState;
const random=vi.hoisted(()=>({rolls:[] as number[]}));
vi.mock('../../../core/src/world/npc-life.js',async load=>{const real=await load<typeof import('@haven/core')>();return {...real,npcLifeRandom:(seed:number,salt:string)=>salt.startsWith('camp-attack:')?()=>random.rolls.shift()??.99:real.npcLifeRandom(seed,salt)};});
beforeEach(()=>{random.rolls=[];});
const stock=(s:Session)=>s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
const cmd=(s:Session,fields:Record<string,unknown>)=>executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});
function step(s:Session,fields:Record<string,unknown>):Session{const r=cmd(s,fields);if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r.next;}
function week(s:Session){const r=cmd(s,{type:'END_WEEK',expectedWeek:s.city.world.week});if(!r.success)throw Error(JSON.stringify(r.error));return r;}
function made(seed=42):Session{const r=core.createCharacterLifeSession(seed,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!r.success)throw Error(r.error.message);const s=withNpcs(r.value,NPC_TEST_KEYS);
  Object.assign(stock(s),{gold:1000000,food:1000000,wood:1000000,iron:1000000});return s;}
function camp(seed=42):Session{let s=made(seed);for(const tileId of ['field-1','plain-1'])s=step(s,{type:'SET_WORKERS',tileId,workers:0});
  s=step(s,{type:'BUILD',tileId:'service-1',typeId:'military-barracks'});s=step(s,{type:'SET_WORKERS',tileId:'service-1',workers:4});takeNpc(s,s.npcs[0].character.id);return s;}
const attack=(over:Partial<Extract<core.CampAnswer,{kind:'attack'}>>={})=>({type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:0,npcId:null,sell:[],...over}});
const itemIds=(s:Session)=>{const i=s.city.society!.items;return [...i.inventory,...i.storage.map(row=>row.item),...Object.values(i.equipped).flatMap(worn=>Object.values(worn))].map(row=>row!.id).sort((a,b)=>a-b);};

function dressed(free:number):Session{const s=made(),items=s.city.society!.items,def=core.ITEM_CATALOG;
  const wear=(kind:string)=>Object.keys(def).filter(id=>def[id].kind===kind&&core.isWearable(def[id])&&core.isOpenItemSlot(def[id].slot)&&def[id].slot!=='set');
  const weapon=wear('npc')[0],other=wear('npc').find(id=>def[id].slot!==def[weapon].slot)!,filler=wear('player')[0];
  const total=core.ITEM_TRIAL.inventoryCap+core.ITEM_TRIAL.storageCap-free;let id=1;
  while(id<=Math.min(total,core.ITEM_TRIAL.inventoryCap))items.inventory.push({id:id++,defId:filler});
  while(id<=total)items.storage.push({item:{id:id++,defId:filler},expiresWeek:3});
  items.equipped[s.npcs[0].character.id]={[def[weapon].slot as string]:{id:id++,defId:weapon},[def[other].slot as string]:{id:id++,defId:other}};items.nextItemId=id;
  expect(core.isCharacterLifeSessionState(s)).toBe(true);return s;}
it.each([[0,false],[1,false],[2,true]])('with %i free places her two pieces are never lost; stored: %s',(free,stored)=>{
  const s=dressed(free),id=s.npcs[0].character.id,before=itemIds(s);
  takeNpc(s,id);
  expect(itemIds(s)).toEqual(before);expect(Object.hasOwn(s.city.society!.items.equipped,id)).toBe(!stored);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
  const slot=Object.keys(core.ITEM_CATALOG).find(d=>core.ITEM_CATALOG[d].kind==='npc'&&core.isWearable(core.ITEM_CATALOG[d]))!;
  expect(cmd(s,{type:'UNEQUIP_ITEM',characterId:id,slot:core.ITEM_CATALOG[slot].slot})).toMatchObject({success:false,error:{code:'ITEM_UNKNOWN'}});
  expect(cmd(s,{type:'SELL_ITEM',itemId:1})).toMatchObject({success:true});
  const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);expect(deserializeCharacterLifeSave(saved.text)).toEqual({success:true,state:s});
  expect(recordsToSession(sessionToRecords('camp',s))).toEqual(s);
  returnNpc(s,id,null);
  expect(itemIds(s)).toEqual(before);expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('a sold NPC leaves no equipped row behind',()=>{
  const s=dressed(0),id=s.npcs[0].character.id;takeNpc(s,id);s.camp.held[0].joined=true;s.camp.held[0].npc.raiders!.hold=100;
  expect(returnNpc(s,id,null,true)).toBe('sold');expect(Object.hasOwn(s.city.society!.items.equipped,id)).toBe(false);
});

function academy():Session{const s=camp(),society=s.city.society!,barracks=s.city.tiles.find(t=>t.id==='service-1')!.building!;
  Object.assign(society.classes,{free:40});society.classes.luminaries.common=20;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts.find(c=>c.id==='weekly_middle')!.count=core.societyPopulation(society);
  s.city.tiles.find(t=>t.id==='spec-2')!.building={typeId:'academy',level:1,workers:core.buildingWorkerCap('academy',1),enabled:true};
  society.training={target:'makers',progressMilli:0};barracks.workers=4;society.garrison['service-1']={soldiers:1,recruits:[0,0,0,0]};return s;}
it.each([[.99,'lost'],[0,'won']])('roll %f, %s: a worker released while guards are out is the one at home',roll=>{
  random.rolls=[roll as number,.99];let s=academy();expect(core.isCharacterLifeSessionState(s)).toBe(true);
  s=step(s,attack({guards:3}));const r=week(s);
  expect(r.report!.camp!.deaths).toBe(2);const b=r.next.city.tiles.find(t=>t.id==='service-1')!.building!;
  expect(b.workers).toBe(1);expect(core.barracksCounts(r.next.city,'service-1')).toMatchObject({guards:1,soldiers:0});
  expect(Object.hasOwn(r.next.city.society!.garrison,'service-1')).toBe(false);
});

it('the roll uses the chance the Player was shown, not the Crime of the new week',()=>{
  let s=camp();s.city.society!.order.crime=20;s=step(s,attack());
  const shown=core.rescueFacts(s,s.camp.answer as Extract<core.CampAnswer,{kind:'attack'}>);expect(shown.chance).toBe(26);
  random.rolls=[.28,.99];const r=week(s);
  expect(r.next.city.society!.order.crime).toBeLessThan(20);
  expect(r.report!.camp!.lines).toContain(core.NPC_CAMP_TEXT.lost);expect(r.report!.camp!.deaths).toBe(shown.lostDead);
});

it.each([['renewal',0,'NPC_BUSY'],['last week',1,'NPC_BUSY'],['two weeks',2,null]] as const)('a leader whose contract stands at %s',(name,weeksLeft,code)=>{
  const s=camp(),npc=s.npcs.find(n=>n.household.contract!==null)!;npc.household.contract!.weeksLeft=weeksLeft;if(name==='renewal')npc.household.notice='renewal';
  expect(core.isCharacterLifeSessionState(s)).toBe(true);const before=JSON.stringify(s),r=cmd(s,attack({npcId:npc.character.id}));
  if(code){expect(r).toMatchObject({success:false,error:{code}});expect(JSON.stringify(s)).toBe(before);
    s.camp.answer={kind:'attack',guards:4,soldiers:0,npcId:npc.character.id,sell:[]};expect(core.isCharacterLifeSessionState(s)).toBe(false);}
  else{if(!r.success)throw Error(r.error.message);const next=week(r.next).next;
    expect([...next.npcs,...next.camp.held.map(row=>row.npc)].some(n=>n.character.id===npc.character.id)).toBe(true);}
});

it('an unposted NPC who leads has the Stress of a working week',()=>{
  const s=camp(),npc=s.npcs[0];npc.life.stress=40;expect(npc.postTileId).toBeNull();
  const rest=week(structuredClone(s)).next.npcs.find(n=>n.character.id===npc.character.id)!.life.stress;
  random.rolls=[0,.99];const led=week(step(s,attack({npcId:npc.character.id}))).next.npcs.find(n=>n.character.id===npc.character.id)!.life.stress;
  expect(led-rest).toBe(core.P7A_TRIAL.stressWork+core.P7A_TRIAL.stressRest);
});

it('only an NPC who joined can be sold on return',()=>{
  const s=camp();takeNpc(s,s.npcs[0].character.id);const [first,second]=s.camp.held;first.joined=true;first.npc.raiders!.hold=100;
  const a=first.npc.character.id,b=second.npc.character.id,before=JSON.stringify(s);
  for(const sell of [[b],[a,b]]){expect(cmd(s,attack({sell}))).toMatchObject({success:false,error:{code:'INVALID_COMMAND'}});expect(JSON.stringify(s)).toBe(before);}
  expect(cmd(s,attack({sell:[a]}))).toMatchObject({success:true});
  s.camp.answer={kind:'attack',guards:4,soldiers:0,npcId:null,sell:[b]};expect(core.isCharacterLifeSessionState(s)).toBe(false);
});
