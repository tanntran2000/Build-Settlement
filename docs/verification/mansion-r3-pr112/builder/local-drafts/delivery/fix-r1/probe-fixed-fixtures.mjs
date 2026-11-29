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

for (const free of [6,7,8,9,10]) {
  const s=tavern(town());
  stock(s).gold=0;
  const {society,world}=s.city;
  society.order.authority=0;
  Object.assign(society.classes,{ free, makers:0, luminaries:0, merchants:0 });
  world.settlements[world.activeSettlementId].cohorts.find(c=>c.id==='weekly_middle').count=free;
  for(const t of s.city.tiles)if(t.id==='field-1'||t.id==='plain-1')t.building.workers=0;
  const res=command(s,'END_WEEK',{expectedWeek:s.city.world.week});
  console.log('unfunded',free,JSON.stringify(res.success?{tax:res.report.taxMilli,activities:res.report.activities,
    mansion:res.report.mansion,afterGold:res.report.after.gold,unpaid:res.report.unpaidUpkeepMilli}:res.error));
}
const offers = w => {
  // Eligibility of the fixed test seed was checked against both dispatch results below.
  const draws = w;
  return draws[0] < .49 && draws[1] >= .875 && draws[2] > .1 && draws[3] < .49;
};
for (let seed=1;seed<20000;seed++) {
  const draws=[1,2].map(w=>{ const rng=crimeRandom(seed,w); return Array.from({length:4},()=>rng()); });
  if (!draws.every(offers)) continue;
  const s=town(seed);
  s.city.society.order={security:0,crime:100,authority:50};
  const {npc,profile}=acquisitionNpc(seed,1,'guild',0,0);
  npc.character.id=profile.id='adopted-retainer';
  Object.assign(npc.household,{home:'estate-1',room:'room-1',role:'wife',status:'lifelong',contract:null});
  s.npcs.push(npc);s.profiles.push(profile);
  s.player.character.health=53;
  const portable=serializeCharacterLifeSave(s);
  if (!portable.success) { console.log('invalid',seed,portable.error);continue; }
  const read=deserializeCharacterLifeSave(portable.text);
  const first=end(read.state);
  if(first.report.crimeEvent.event?.outcome!=='saved')continue;
  const next=succeeded(first.next,'NEXT_WEEK').next;
  const second=end(next);
  if(second.report.crimeEvent.event?.outcome!=='killed')continue;
  console.log('double fatal',seed,JSON.stringify({draws, first:{event:first.report.crimeEvent,week:first.report.week,
    health:first.next.player.character.health},second:{event:second.report.crimeEvent,week:second.report.week,
    health:second.next.player.character.health,fall:second.next.city.society.crisis.fallCause,roster:second.next.npcs,
    acquisition:second.next.city.society.acquisition}}));
  break;
}
