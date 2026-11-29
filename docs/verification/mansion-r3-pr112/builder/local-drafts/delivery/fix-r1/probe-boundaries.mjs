import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Session } from 'node:inspector/promises';
import { createRequire, registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { performance, PerformanceObserver } from 'node:perf_hooks';
import { getHeapStatistics } from 'node:v8';
import { pathToFileURL } from 'node:url';

const headDir = process.cwd(), baseDir = headDir;
const mode = process.argv[6] ?? 'cpu';
assert(['cpu', 'audit', 'allocation', 'verify'].includes(mode));
const audit = mode === 'audit';
const allocation = mode === 'allocation';
const roots = [baseDir, headDir].map(dir => pathToFileURL(dir + '/').href);
const ts = createRequire(resolve(headDir, 'package.json'))('typescript');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const hash = value => sha(JSON.stringify(value));
const save = (name, value) => writeFileSync(resolve(outputDir, name), JSON.stringify(value) + '\n', 'utf8');
const read = name => readFileSync(resolve(fixtureDir, name), 'utf8');
const transpiled = new Map();

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@haven/')) {
      const root = roots.find(url => context.parentURL?.startsWith(url));
      assert(root, context.parentURL);
      const [, workspace, ...subpath] = specifier.split('/');
      const file = subpath.join('/') === 'testing/npcs' ? '__tests__/helpers/npcs.ts' : 'index.ts';
      return next(new URL('packages/' + workspace + '/src/' + file, root).href, context);
    }
    if (specifier.startsWith('.') && specifier.endsWith('.js') && context.parentURL?.endsWith('.ts')) {
      const candidate = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(candidate)) return next(candidate.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (roots.some(root => url.startsWith(root)) && url.endsWith('.ts')) {
      const source = ts.transpileModule(readFileSync(new URL(url), 'utf8'), {
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
        fileName: url,
      }).outputText;
      if (audit) transpiled.set(url, source);
      return { format: 'module', source, shortCircuit: true };
    }
    return next(url, context);
  },
});


const root=roots[0];
const load=path=>import(new URL('packages/'+path,root).href);
const { homeRobberyRoll, safeAmountMilli, crimeRandom, CRIME_TRIAL, acquisitionNpc }=await load('core/src/index.ts');
const { deserializeCharacterLifeSave, serializeCharacterLifeSave }=await load('persistence/src/index.ts');
const { town, stock, succeeded, populate, command }=await load('simulation/src/__tests__/acquisition-fixture.ts');
const end=s=>succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});
function tavern(s){
  const built=succeeded(s,'BUILD',{tileId:'service-1',typeId:'tavern'}).next;
  return succeeded(built,'SET_WORKERS',{tileId:'service-1',workers:2}).next;
}
let u=tavern(town());
stock(u).gold=0;
u.city.society.order.authority=0;
const unfunded=end(u);
console.log('unfunded candidate',JSON.stringify({buildings:u.city.tiles.filter(t=>t.building),activities:unfunded.report.activities,
  report:unfunded.report.mansion,tax:unfunded.report.taxMilli,stocks:unfunded.report.after}));
for (const a of [79,80]){
  let s=tavern(town());
  populate(s,['estate-1']);
  s.npcs[0].household.role='concubine';
  s.npcs[0].character.relationshipToPlayer.affection=a;
  const x=end(s);
  console.log('affection',a,JSON.stringify(x.report.mansion),x.next.npcs[0].character.relationshipToPlayer.affection);
}
{
  let s=tavern(town());
  populate(s,['estate-1','estate-1','estate-1','estate-1']);
  s.player.character.emotions.stress=60;
  for (const [i,role] of ['concubine','concubine','wife','concubine'].entries()){
    s.npcs[i].household.role=role;
    s.npcs[i].character.relationshipToPlayer.affection=80;
  }
  s.npcs[3].household.notice='renewal';
  const saved=serializeCharacterLifeSave(s);
  assert(saved.success);
  const p=deserializeCharacterLifeSave(saved.text);
  assert(p.success);
  const r=end(p.state);
  console.log('count',JSON.stringify({mansion:r.report.mansion,household:r.report.household,roles:r.next.npcs.map(n=>n.household.role)}));
}
for(let seed=1; seed<500; seed++){
 if(homeRobberyRoll(seed,1,'home-robbery')>=150) continue;
 const s=town(seed);
 s.city.society.order.security=10;
 s.player.needs.graceEndsWeek=1;
 s.player.purse.moneyMilli=safeAmountMilli(10,'normal');
 let checks=[];
 for(const stress of [40,100]){
   s.player.character.emotions.stress=stress;
   const x=end(s);
   checks.push({order:x.report.order, purse:x.report.purse, crime:x.report.crimeEvent,fall:x.next.city.society.crisis.stage});
 }
 if(checks[0].purse.robbery || checks[1].purse.robbery){
   console.log('purse',seed,homeRobberyRoll(seed,1,'home-robbery'),JSON.stringify(checks));
   if(!checks[0].purse.robbery&&checks[1].purse.robbery)break;
 }
}
{
 const saved=readFileSync(resolve('packages/persistence/src/__tests__/fixtures/society-v15/life-crime-death.json'),'utf8');
 const p=deserializeCharacterLifeSave(saved);
 assert(p.success);
 let s=p.state;
 const seed=s.city.world.worldMetadata.worldSeed;
 console.log('crime',JSON.stringify({seed,order:s.city.society.order,corruption:s.city.society.corruption,desperation:s.city.society.desperation,city:s.city.society.crisis}));
 for(let week=1;week<150;week++){
   const rng=crimeRandom(seed,week);
   const draws=Array.from({length:4},()=>rng());
   if(draws[0]<.6&&draws[1]>.7&&draws[3]<CRIME_TRIAL.fatal.chance)console.log('candidate',week,draws);
 }
 stock(s).gold=1000000;
 const {npc,profile}=acquisitionNpc(seed,1,'guild',0,0);
 npc.character.id=profile.id='adopted-retainer';
 Object.assign(npc.household,{home:'estate-1',room:'room-1',role:'wife'});
 s.npcs.push(npc);s.profiles.push(profile);
 for(let i=0;i<30;i++){
   let r=command(s,'END_WEEK',{expectedWeek:s.city.world.week});
   if(!r.success){console.log('fatal loop stop',s.city.world.week,r.error);break;}
   console.log('close',s.city.world.week,JSON.stringify({event:r.report.crimeEvent,order:r.report.order.after,stage:r.next.city.society.crisis.stage,pending:r.next.city.society.pendingCard}));
   if(r.next.city.society.crisis.stage==='fallen')break;
   s=succeeded(r.next,'NEXT_WEEK').next;
 }
}
