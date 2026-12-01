import { registerHooks, createRequire } from 'node:module';
import { readFileSync, writeFileSync, openSync, writeSync, closeSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/';
const url = pathToFileURL(root).href;
const ts = createRequire(url + 'package.json')('typescript');
const ref = process.argv[2], name = process.argv[3];
await import(url + 'scripts/p7b-road-balance.ts');
const changed = new Set(['packages/core/src/mansion/furniture.ts','packages/core/src/mansion/effects.ts','packages/simulation/src/mansion-week.ts']);
registerHooks({ load(id, context, next) {
  if (!id.startsWith(url) || !id.endsWith('.ts')) return next(id, context);
  const path = decodeURIComponent(id.slice(url.length));
  let source = ref !== 'working' && changed.has(path) ? execFileSync('git',['show',ref + ':' + path],{cwd:root,encoding:'utf8'}) : readFileSync(fileURLToPath(id),'utf8');
  if (path === 'packages/simulation/src/character-life-command.ts') {
    const anchor = 'export function executeCharacterLifeCommand(';
    if (source.split(anchor).length !== 2) throw Error('Wrapper anchor');
    source = source.replace(anchor,'function executeCharacterLifeCommandInternal(') + '\nexport function executeCharacterLifeCommand(session, raw) { const result = executeCharacterLifeCommandInternal(session, raw); if (raw.type === "END_WEEK" && result.success) globalThis.__r4Record(session, result); return result; }\n';
  }
  return { format:'module',shortCircuit:true,source:ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText };
} });
const hash = text => createHash('sha256').update(text).digest('hex');
let label = '', count = 0;
const output = new URL(name + '-end-week.ndjson', import.meta.url), fd = openSync(output,'w');
globalThis.__r4Record = (before,result) => {
  const state = JSON.stringify(result.next), report = JSON.stringify(result.report);
  writeSync(fd,JSON.stringify({index:++count,label,seed:before.city.world.worldMetadata.worldSeed,difficulty:before.city.society.difficulty,week:before.city.world.week,stateBytes:Buffer.byteLength(state),reportBytes:Buffer.byteLength(report),stateSha256:hash(state),reportSha256:hash(report)})+'\n');
};
const api = await import(url + 'scripts/mansion-calibration.ts');
const artifacts = [];
for (const [tag,fn,old] of [['primary','runMansionCalibration','calibration-r4.json'],['pace','runMansionMoneyPace','money-pace-r4.json'],['affordability','runMansionAffordability','affordability-r4.json']]) {
  label = tag; const result = api[fn](), bytes = JSON.stringify(result,null,2)+'\n';
  const previous = readFileSync(new URL(old,import.meta.url),'utf8');
  artifacts.push({label,bytes:Buffer.byteLength(bytes),sha256:hash(bytes),previousSha256:hash(previous),byteIdentical:bytes===previous,misses:result.misses});
}
const persistence = await import(url + 'packages/persistence/src/index.ts'), simulation = await import(url + 'packages/simulation/src/character-life-command.ts');
for (const difficulty of ['normal','easy']) {
  label = 'perf-' + difficulty;
  const saved = readFileSync(new URL('perf/fixtures/'+difficulty+'-full-mansion-v15.json',import.meta.url),'utf8');
  const parsed = persistence.deserializeCharacterLifeSave(saved); if (!parsed.success) throw Error(JSON.stringify(parsed));
  const state = parsed.state;
  const result = simulation.executeCharacterLifeCommand(state,{type:'END_WEEK',expectedRevision:state.city.revision,expectedWeek:state.city.world.week});
  if (!result.success) throw Error(JSON.stringify(result));
}
closeSync(fd);
const result = { ref,utc:new Date().toISOString(),count,digestFileSha256:hash(readFileSync(output)),artifacts };
writeFileSync(new URL(name+'-summary.json',import.meta.url),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
if (artifacts.some(row=>!row.byteIdentical || row.misses.length)) process.exitCode=1;
