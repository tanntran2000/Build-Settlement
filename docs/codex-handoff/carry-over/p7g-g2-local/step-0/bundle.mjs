import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = process.cwd(), drafts = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(root, 'package.json')), { build } = require('esbuild');
const base = 'e7391919c1433bbe0f2f6e55b4f3d56c31b1d022';
const mode = process.argv[2] ?? 'trial';
const trace = process.argv[3] === 'trace';
if (!['trial','main','camp'].includes(mode)) throw Error('Choose main, trial or camp');
const entry = `export * as core from './packages/core/src/index.ts';
export * as sim from './packages/simulation/src/index.ts';
export * as pers from './packages/persistence/src/index.ts';
export * as bot from './packages/simulation/src/__tests__/guard-bot/run.ts';
export * as props from './packages/simulation/src/__tests__/guard-bot/properties.ts';
export * as tnpc from './packages/core/src/__tests__/helpers/npcs.ts';
export * as cm from './packages/simulation/src/__tests__/guard-bot/commands.ts';
export * as fx from './packages/simulation/src/__tests__/acquisition-fixture.ts';
export * as sv from './packages/ui/src/society-view.ts';
export * as pv from './packages/ui/src/posts-view.ts';
export * as hw from './packages/simulation/src/household-week.ts';
export * as ls from './packages/simulation/src/npc-lipstick-command.ts';
export * as iv from './packages/ui/src/items-view.ts';
export * from './packages/core/src/index.ts';
export * from './packages/simulation/src/index.ts';
export * from './packages/persistence/src/index.ts';
export * from './packages/core/src/__tests__/helpers/npcs.ts';
export * from './packages/simulation/src/__tests__/guard-bot/run.ts';
export * from './packages/simulation/src/__tests__/guard-bot/commands.ts';
export * from './packages/simulation/src/__tests__/guard-bot/properties.ts';
export * from './packages/simulation/src/crime-week.ts';
export * from './packages/simulation/src/order-week.ts';`;
const git = args => { const r = spawnSync('git', args, { encoding:'utf8', shell:false, cwd:root, maxBuffer:32*1024*1024 }); if (r.status !== 0) throw Error(r.stderr); return r.stdout; };
const plugins = [];
function instrument(contents, path) {
  if (!trace || !path.replaceAll('\\','/').endsWith('/trial/crime.ts')) return contents;
  const before = 'export function crimeRandom(seed: number, week: number): () => number { return createSeededRandom(mixSeed(seed, week)); }';
  if (!contents.includes(before)) throw Error('Crime trace insertion point changed');
  return contents.replace(before, 'export function crimeRandom(seed: number, week: number): () => number { const rng=createSeededRandom(mixSeed(seed,week)); return ()=>{const value=rng(); globalThis.__g2CrimeDraws?.push([seed,week,value]); return value;}; }');
}
if (mode === 'main') {
  const files = new Set(git(['ls-tree','-r','--name-only',base]).trim().split(/\r?\n/));
  plugins.push({ name:'assigned-base', setup(b) {
    b.onResolve({filter:/.*/}, args => {
      if (args.path.startsWith('node:')) return {path:args.path,external:true};
      let path = args.path;
      const aliases = {'@haven/core':'packages/core/src/index.ts','@haven/simulation':'packages/simulation/src/index.ts','@haven/persistence':'packages/persistence/src/index.ts','@haven/core/testing/npcs':'packages/core/src/__tests__/helpers/npcs.ts'};
      if (aliases[path]) path = aliases[path];
      else if (path.startsWith('.')) path = posix.normalize(posix.join(args.importer ? posix.dirname(args.importer) : '', path));
      if (path.endsWith('.js') && files.has(path.slice(0,-3)+'.ts')) path = path.slice(0,-3)+'.ts';
      if (!files.has(path)) throw Error('Base import missing: '+path);
      return {path,namespace:'assigned-base'};
    });
    b.onLoad({filter:/.*/,namespace:'assigned-base'}, args => ({contents:instrument(git(['show',`${base}:${args.path}`]),args.path),loader:args.path.endsWith('.json')?'json':'ts'}));
  }});
}
if (mode === 'camp') plugins.push({name:'fixture-switch',setup(b){
  b.onLoad({filter:/npc-camp\.json$/}, async args => {
    const {readFile}=await import('node:fs/promises'); const data=JSON.parse(await readFile(args.path,'utf8'));data.enabled=true;
    return {contents:JSON.stringify(data),loader:'json'};
  });
}});
if (trace && mode !== 'main') plugins.push({name:'crime-draw-proof',setup(b){b.onLoad({filter:/[\\/]trial[\\/]crime\.ts$/},async args=>{
  const {readFile}=await import('node:fs/promises');return {contents:instrument(await readFile(args.path,'utf8'),args.path),loader:'ts'};
});}});
const result = await build({stdin:{contents:entry,resolveDir:root,loader:'ts'},bundle:true,format:'cjs',platform:'node',write:false,logLevel:'silent',plugins});
mkdirSync(join(drafts,'engines'),{recursive:true});
const name=mode+(trace?'-trace':'');
const head=mode==='main'?base:git(['rev-parse','HEAD']).trim(),tree=git(['rev-parse',head+'^{tree}']).trim();
writeFileSync(join(drafts,'engines',name+'.cjs'),result.outputFiles[0].text+`\nmodule.exports.__base=${JSON.stringify(base)};module.exports.__sourceHead=${JSON.stringify(head)};module.exports.__sourceTree=${JSON.stringify(tree)};\n`,'utf8');
console.log(`${name} engine: ${result.outputFiles[0].contents.length} B; head ${head}; tree ${tree}`);
