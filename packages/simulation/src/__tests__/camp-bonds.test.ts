import {expect,it,vi} from 'vitest';
import * as core from '@haven/core';
import {withNpcs} from '@haven/core/testing/npcs';
import {takeNpc,returnNpc} from '../camp-move.js';
import {runBondStep} from '../npc-bonds-week.js';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave} from '@haven/persistence';
vi.mock('../../../core/src/world/npc-life.js',async load=>{const real=await load<typeof import('@haven/core')>();return {...real,npcLifeRandom:(seed:number,salt:string)=>salt.startsWith('lovers:')?()=>0:real.npcLifeRandom(seed,salt)};});
function town(){const made=core.createCharacterLifeSession(42,{...core.DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'});if(!made.success)throw Error(made.error.message);
  made.value.city.world.week=12;made.value.player.actions=core.createPlayerActionLog(12);
  return withNpcs(made.value,Array.from({length:7},(_,i)=>({week:1+Math.floor(i/3),source:'guild' as const,slot:i%3})));}
function bond(a:core.WorldNpc,b:core.WorldNpc,lovers=false):core.NpcBond{return {a:a.character.id,b:b.character.id,closeness:100,rivalry:0,lovers,since:1};}
function loadable(s:core.CharacterLifeSessionState){expect(core.isCharacterLifeSessionState(s)).toBe(true);const save=serializeCharacterLifeSave(s);expect(save.success).toBe(true);if(save.success)expect(deserializeCharacterLifeSave(save.text).success).toBe(true);}
it('keeps carried bonds inside the five-bond limit while their owner is held',()=>{
  const s=town(),[held,resident]=s.npcs,live=s.npcs.slice(1);s.bonds=[bond(held,resident)];
  for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++)if(i!==0||j!==live.length-1)s.bonds.push(bond(live[i],live[j]));loadable(s);
  takeNpc(s,held.character.id);runBondStep(s,{week:12,seed:42});
  expect(s.bonds.filter(b=>b.a===resident.character.id||b.b===resident.character.id)).toHaveLength(4);
  returnNpc(s,held.character.id,null);loadable(s);
});
it('keeps a carried lover exclusive while her partner is at home',()=>{
  const s=town(),[held,resident,other]=s.npcs;s.bonds=[bond(held,resident,true),bond(resident,other)];s.npcs.forEach(n=>n.interaction.weeksNeglected=10);loadable(s);
  takeNpc(s,held.character.id);runBondStep(s,{week:12,seed:42});
  expect(s.bonds.find(b=>b.a===resident.character.id&&b.b===other.character.id)!.lovers).toBe(false);
  returnNpc(s,held.character.id,null);expect(s.bonds.filter(b=>b.lovers&&[b.a,b.b].includes(resident.character.id))).toHaveLength(1);loadable(s);
});
