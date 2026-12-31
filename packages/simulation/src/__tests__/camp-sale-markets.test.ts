import { expect,it,vi } from 'vitest';
import * as core from '@haven/core';
import { withNpcs } from '@haven/core/testing/npcs';
import { executeCharacterLifeCommand,takeNpc } from '../index.js';
import { deserializeCharacterLifeSave,serializeCharacterLifeSave } from '@haven/persistence';
vi.mock('../../../core/src/world/npc-life.js',async load=>{const real=await load<typeof import('@haven/core')>();return {...real,npcLifeRandom:(seed:number,salt:string)=>salt.startsWith('camp-attack:')?()=>0:real.npcLifeRandom(seed,salt)};});
function step(s:core.CharacterLifeSessionState,fields:Record<string,unknown>){const r=executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});if(!r.success)throw Error(JSON.stringify({fields,error:r.error}));return r;}
it.each((['guild','auction-house','slave-market'] as const).flatMap(source=>[false,true].map(allMarkets=>({source,allMarkets}))))('keeps $source sale proof across four End Weeks, all markets=$allMarkets',({source,allMarkets})=>{
  const made=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  made.value.city.world.week=12;made.value.player.actions=core.createPlayerActionLog(12);
  const keys=Array.from({length:26},(_,i)=>({week:1+Math.floor(i/3),source,slot:i%3}));
  let s=withNpcs(made.value,keys.slice(0,25));const other=withNpcs(made.value,keys.slice(1));
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:100000000,food:100000000,wood:100000000,iron:100000000});
  takeNpc(s,s.npcs[0].character.id);const row=s.camp.held[0],id=row.npc.character.id;row.joined=true;row.npc.raiders!.hold=100;
  s.npcs.push(other.npcs[24]);s.profiles.push(other.profiles[24]);expect(core.isCharacterLifeSessionState(s)).toBe(true);
  if(allMarkets)for(const [tileId,typeId]of [['service-1','guild'],['spec-2','auction-house'],['slum-1','slave-market']])s=step(s,{type:'BUILD',tileId,typeId}).next;
  s=step(s,{type:'SET_WORKERS',tileId:'field-1',workers:0}).next;s=step(s,{type:'SET_WORKERS',tileId:'plain-1',workers:0}).next;
  s=step(s,{type:'BUILD',tileId:'service-2',typeId:'military-barracks'}).next;s=step(s,{type:'SET_WORKERS',tileId:'service-2',workers:4}).next;
  s=step(s,{type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:0,npcId:null,sell:[]}}).next;
  for(let i=0;i<4;i++){
    const ended=step(s,{type:'END_WEEK',expectedWeek:s.city.world.week});s=ended.next;
    if(i===0){expect(ended.report!.camp!.lines.some(line=>line.includes('sold at half'))).toBe(true);expect(s.npcs.some(n=>n.character.id===id)).toBe(false);expect(s.camp.held).toHaveLength(0);}
    s=step(s,{type:'NEXT_WEEK'}).next;const save=serializeCharacterLifeSave(s);expect(save.success).toBe(true);if(!save.success)throw Error(save.error.message);
    const load=deserializeCharacterLifeSave(save.text);expect(load.success).toBe(true);if(!load.success)throw Error(load.error.message);s=load.state;
    expect(core.hasAcquisitionRosterProof(s.city,[...s.npcs,...s.camp.held.map(r=>r.npc)])).toBe(true);
    if(s.camp.caught)s=step(s,{type:'ANSWER_LEADER',choice:'execute'}).next;
  }
});
