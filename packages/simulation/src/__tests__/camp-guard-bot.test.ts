import { afterEach,expect,it,vi } from 'vitest';
import * as core from '@haven/core';
import { startSession,runGuard } from './guard-bot/run.js';
import { drawCommand } from './guard-bot/commands.js';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { checkHeadcount } from './guard-bot/properties.js';
import { observeCharacterLife } from '../character-life-observation.js';
vi.mock('../../../core/src/data/npc-camp.json',async load=>{const real=await load<{default:typeof core.NPC_CAMP}>();return {default:{...real.default,get enabled(){return process.env.GUARD_BOT_CAMP==='1';}}};});
afterEach(()=>vi.unstubAllEnvs());
it('GUARD_BOT_CAMP starts with one captive, a staffed Barracks and the switch enabled',()=>{
  vi.stubEnv('GUARD_BOT_CAMP','1');const s=startSession({seed:42,difficulty:'normal',weeks:20});
  expect(core.NPC_CAMP.enabled).toBe(true);expect(s.camp.held).toHaveLength(1);
  expect(s.city.tiles.some(t=>t.building?.typeId==='military-barracks'&&t.building.workers>0)).toBe(true);
  expect(core.isCharacterLifeSessionState(s)).toBe(true);
});
it('keeps the ordinary command pool free of camp draws',()=>{
  vi.stubEnv('GUARD_BOT_CAMP','0');const s=startSession({seed:42,difficulty:'normal',weeks:20}),random=core.createSeededRandom(42);
  for(let i=0;i<100;i++)expect(['CAMP_GUARD','CAMP_ANSWER']).not.toContain((drawCommand(s,random) as {type?:string})?.type);
});
it('the prepared camp bot completes twenty weeks with the extended invariants',()=>{
  vi.stubEnv('GUARD_BOT_CAMP','1');const result=runGuard({seed:1,difficulty:'normal',weeks:20});expect(result.failure).toBeNull();expect(result.weeksPlayed).toBe(20);
  expect(result.coverage.CAMP_ANSWER.tried).toBeGreaterThan(0);
},20_000);
it('reports rescue losses as facts for conservation and observation',()=>{
  vi.stubEnv('GUARD_BOT_CAMP','1');let s=startSession({seed:42,difficulty:'normal',weeks:20});
  const a=executeCharacterLifeCommand(s,{type:'CAMP_ANSWER',expectedRevision:s.city.revision,answer:{kind:'attack',guards:4,soldiers:0,npcId:null,sell:[]}});if(!a.success)throw Error(a.error.message);s=a.next;
  const raw={type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week},r=executeCharacterLifeCommand(s,raw);if(!r.success)throw Error(r.error.message);
  expect(r.report!.camp!.deaths).toBeTypeOf('number');expect(checkHeadcount(s,raw,r)).toBeNull();
  expect(r.report!.immigration!.populationAfter).toBe(core.societyPopulation(r.next.city.society!));
  expect(observeCharacterLife(r.next,r.report!).lastReport!.camp).toEqual(r.report!.camp);
});
