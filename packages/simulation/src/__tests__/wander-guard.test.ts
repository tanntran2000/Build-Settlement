import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {expect,it} from 'vitest';
import * as core from '@haven/core';
import {command, town} from './acquisition-fixture.js';
import {wandering, woman} from './wander-fixture.js';
import {checkHeadcount,checkStep} from './guard-bot/properties.js';
import {Worker} from 'node:worker_threads';
import {fileURLToPath} from 'node:url';
import {buildSync} from 'esbuild';
import {drawCommand} from './guard-bot/commands.js';
import {deserializeCharacterLifeSave, serializeCharacterLifeSave} from '@haven/persistence';

it('prepared start accepts all five commands and passes the bot properties',()=>{
  let s=wandering();
  while(core.npcLifeRandom(s.outside.seed,'outing:2:0')()>=0.3)s=wandering(s.outside.seed+1);
  s.city.world.week=2;s.player.actions=core.createPlayerActionLog(2);s.player.purse.moneyMilli=1_000_000;
  const row=s.player.wander.known[0];row.card=true;row.suspicion=100;row.affection=90;
  const coverage:Record<string,number>={};
  for(const raw of [{type:'GO_OUT',place:'streets'},{type:'ANSWER_MEETING',choice:'introduce'},
    {type:'ANSWER_HUSBAND',id:row.id,choice:'pay'},{type:'VISIT',id:row.id,action:'talk'},
    {type:'PERSUADE',id:row.id,homeTileId:'estate-2'}]){
    const before=core.deepFreeze(structuredClone(s)),result=command(before,raw.type,raw);
    expect(result.success,raw.type).toBe(true);if(!result.success)throw Error(result.error.code);
    expect(checkStep(before,JSON.stringify(before),result,true)).toBeNull();expect(checkHeadcount(before,raw,result)).toBeNull();
    s=result.next;coverage[raw.type]=(coverage[raw.type]??0)+1;
  }
  if(process.env.P7H_PACKET)writeFileSync(join(process.env.P7H_PACKET,'prepared-coverage.json'),JSON.stringify(coverage,null,2)+'\n');
});
it('10,000 real engine rolls match outing, displayed consent and fixed persuasion probabilities',async()=>{
  const root=fileURLToPath(new URL('../../../../',import.meta.url));
  const bundle=buildSync({stdin:{contents:`import assert from 'node:assert/strict'; import {parentPort,workerData as job} from 'node:worker_threads';
    import * as core from '@haven/core';
    import {command,town} from './packages/simulation/src/__tests__/acquisition-fixture.ts';
    import {woman} from './packages/simulation/src/__tests__/wander-fixture.ts';
    let count=0; const s=town(0);
    for(let seed=0;seed<10000;seed++){
      s.outside.seed=s.city.world.worldMetadata.worldSeed=seed;s.city.tiles.find(t=>t.id==='service-1').building={typeId:'tavern',level:1,enabled:true,workers:core.buildingWorkerCap('tavern',1)};
      if(['market','tavern','streets'].includes(job)){const r=command(s,'GO_OUT',{place:job});assert(r.success);if(r.next.player.wander.meeting)count++;}
      else{s.player.actions.entries=[{seq:0,action:'goOut',npcId:null,outcome:'done'}];s.player.wander.known=[woman()];s.player.wander.known[0].affection=81;const row=s.player.wander.known[0];
        if(job==='date'){const shown=core.visitChance(s,row,'date').percent,roll=core.npcLifeRandom(seed,'visit:1:1')()*100;
          const r=command(s,'VISIT',{id:row.id,action:'date'});assert(r.success);assert.equal(r.next.player.actions.entries[1].outcome==='done',roll<shown);count++;}
        else{const r=command(s,'PERSUADE',{id:row.id,homeTileId:'estate-2'});assert(r.success);if(r.next.npcs.length===1)count++;}}
    }
    parentPort.postMessage({job,count});`,resolveDir:root,loader:'ts'},bundle:true,platform:'node',format:'cjs',write:false,
    alias:{'@haven/core/testing/npcs':join(root,'packages/core/src/__tests__/helpers/npcs.ts'),
      '@haven/core':join(root,'packages/core/src/index.ts'),'@haven/persistence':join(root,'packages/persistence/src/index.ts')},logLevel:'silent'});
  const results=await Promise.all(['market','tavern','streets','date','persuade'].map(job=>new Promise<{job:string;count:number}>((resolve,reject)=>{
    const worker=new Worker(bundle.outputFiles[0].text,{eval:true,workerData:job});worker.once('message',resolve);worker.once('error',reject);
    worker.once('exit',code=>{if(code!==0)reject(Error('Probability worker exited '+code));});
  })));
  const counts=Object.fromEntries(results.map(r=>[r.job,r.count])),met={market:counts.market,tavern:counts.tavern,streets:counts.streets},persuaded=counts.persuade;
  expect(counts.date).toBe(10000);
  for(const [place,want] of [['market',50],['tavern',45],['streets',30]] as const)expect(Math.abs(met[place]/100-want)).toBeLessThanOrEqual(2);
  expect(Math.abs(persuaded/100-30)).toBeLessThanOrEqual(2);
  if(process.env.P7H_PACKET)writeFileSync(join(process.env.P7H_PACKET,'roll-rates.json'),JSON.stringify({draws:10000,met,persuaded},null,2)+'\n');
},120000);
it('plays eight prepared games from Affection 85 with guard checks on every transition', () => {
  const accepted: Record<string, number> = {}, games: { seed: number; weeks: number; steps: number }[] = [];
  for (let seed = 1; seed <= 8; seed++) {
    let s = wandering(seed), weeks = 0, attempts = 0, steps = 0;
    s.player.wander.known[0].affection = 85; s.player.purse.moneyMilli = 1_000_000;
    for (const [id, typeId] of [['service-1', 'tavern'], ['spec-1', 'town-market']] as const)
      s.city.tiles.find(t => t.id === id)!.building = { typeId, level: 1, workers: core.buildingWorkerCap(typeId, 1), enabled: true };
    expect(core.isLiveCharacterLifeSessionState(s)).toBe(true);
    const random = core.createSeededRandom(seed);
    while (weeks < 4 && steps < 400) {
      const base = { expectedRevision: s.city.revision }, society = s.city.society!;
      let raw: Record<string, unknown>;
      if (s.city.phase === 'report') raw = { ...base, type: 'NEXT_WEEK' };
      else if (society.pendingCard) {
        const stock = s.city.world.settlements[s.city.world.activeSettlementId!].inventory;
        const option = core.crisisOptions(society.pendingCard.kind, { population: core.societyPopulation(society), goldMilli: stock.gold,
          security: society.order.security, promisePending: society.crisis.promise !== null }).find(row => row.available)!;
        raw = { ...base, type: 'CHOOSE_CARD_OPTION', cardId: society.pendingCard.id, option: option.option };
      } else if (s.player.purse.robbery) raw = { ...base, type: 'ANSWER_ROBBERY', option: 'let-go' };
      else if (s.player.actions.pending) raw = { ...base, type: 'ANSWER_REFUSAL', choice: 'accept' };
      else if (attempts >= 12) raw = { ...base, type: 'END_WEEK', expectedWeek: s.city.world.week };
      else raw = (drawCommand(s, random) as Record<string, unknown> | null) ?? { type: 'MALFORMED' };
      const before = core.deepFreeze(structuredClone(s)), result = command(before, raw.type as string, raw);
      expect(checkStep(before, JSON.stringify(before), result, false)).toBeNull();
      if (result.success) expect(checkHeadcount(before, raw, result)).toBeNull();
      steps++; attempts++;
      if (result.success) {
        s = result.next; accepted[raw.type as string] = (accepted[raw.type as string] ?? 0) + 1;
        if (raw.type === 'END_WEEK') { weeks++; attempts = 0; }
        if (raw.type === 'NEXT_WEEK') {
          const saved = serializeCharacterLifeSave(s); expect(saved.success).toBe(true);
          if (saved.success) expect(deserializeCharacterLifeSave(saved.text)).toStrictEqual({ success: true, state: s });
        }
      }
    }
    expect(weeks).toBe(4); games.push({ seed, weeks, steps });
  }
  if (process.env.P7H_PACKET) writeFileSync(join(process.env.P7H_PACKET, 'prepared-games.json'), JSON.stringify({ games, accepted, violations: 0 }, null, 2) + '\n');
}, 30000);
