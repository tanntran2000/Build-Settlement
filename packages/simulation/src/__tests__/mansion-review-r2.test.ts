import {expect,it} from 'vitest';
import {compileFurniture,furnitureForNpc,mansionTerms,REQUIRED_SKILLS} from '@haven/core';
import {deserializeCharacterLifeSave,serializeCharacterLifeSave} from '@haven/persistence';
import {populate,town} from './acquisition-fixture.js';
import {runMansionWeek} from '../mansion-week.js';
function setup(){const s=town();populate(s,['estate-2']);s.city.society!.mansion.rooms.push({id:'room-'+s.city.society!.mansion.nextRoomSeq++,typeId:'training-yard',level:1,furniture:[]});return s;}
function portable(s:ReturnType<typeof town>){const encoded=serializeCharacterLifeSave(s);if(!encoded.success)throw Error(encoded.error.message);const decoded=deserializeCharacterLifeSave(encoded.text);if(!decoded.success)throw Error(decoded.error.message);return decoded.state;}
it.each(REQUIRED_SKILLS)('F8 Player %s trains unfurnished without preparing furniture or writing unrelated skills',skill=>{
  for(const start of [30,100]){
    const s=setup();s.player.needs.trainingSkill=skill;for(const key of REQUIRED_SKILLS)s.player.character.skills[key]=start;
    const loaded=portable(s),terms=mansionTerms(loaded)!;
    expect(terms.playerFurnitureSkills).toStrictEqual([]);
    const player=structuredClone(loaded.player),values={...player.character.skills},writes={management:0,technical:0,medical:0,combat:0,negotiation:0};
    for(const key of REQUIRED_SKILLS)Object.defineProperty(player.character.skills,key,{enumerable:true,get:()=>values[key],set:(value:number)=>{writes[key]++;values[key]=value;}});
    const report=runMansionWeek(loaded.npcs,player,loaded.city.world.week,{terms,paid:true});
    expect(writes).toStrictEqual(Object.fromEntries(REQUIRED_SKILLS.map(key=>[key,key===skill&&start===30?1:0])));
    expect(player.character.skills).toStrictEqual({...loaded.player.character.skills,[skill]:start===30?31:100});
    expect(report.training).toStrictEqual([{id:'player',skill,gain:start===30?1:0}]);
  }
});
it('R2-3 selects a remote trainee once with exactly the same direct furniture amounts',()=>{
  const s=setup();s.npcs[0].household.training='technical';s.npcs[0].life.hobbies=['reading','music'];
  s.city.society!.mansion.rooms.at(-1)!.furniture=['bookshelf'];const loaded=portable(s),npc=loaded.npcs[0];let reads=0;
  Object.defineProperty(npc.household,'training',{enumerable:true,get:()=>{reads++;return 'technical';}});
  const amounts=furnitureForNpc(compileFurniture(loaded.city.society!.mansion.rooms),npc);
  expect(reads).toBe(1);
  expect(amounts).toStrictEqual({'skillGrowth:management':10000n,npcJoy:10000n,npcStress:-10000n});
});
