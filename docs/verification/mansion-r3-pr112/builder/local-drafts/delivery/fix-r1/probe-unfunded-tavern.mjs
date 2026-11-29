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

let s=town();
stock(s).iron=10000; stock(s).wood=100000;
s=succeeded(s,'BUILD',{tileId:'service-1',typeId:'hospital'}).next;
s=succeeded(s,'UPGRADE',{tileId:'service-1'}).next;
s=succeeded(s,'BUILD',{tileId:'service-2',typeId:'tavern'}).next;
s=succeeded(s,'SET_WORKERS',{tileId:'service-2',workers:2}).next;
stock(s).gold=0;
const {society,world}=s.city;
society.order.authority=0;
Object.assign(society.classes,{free:20,makers:{common:0,elite:0},luminaries:{common:0,elite:0},merchants:{common:0,elite:0}});
world.settlements[world.activeSettlementId].cohorts.find(c=>c.id==='weekly_middle').count=20;
for(const t of s.city.tiles) if(t.id==='field-1'||t.id==='plain-1')t.building.workers=0;
const res=command(s,'END_WEEK',{expectedWeek:s.city.world.week});
console.log(JSON.stringify(res.success?{tax:res.report.taxMilli,activities:res.report.activities,report:res.report.mansion,
  upkeep:res.report.householdUpkeep,balance:res.report.after.gold}:res.error));
