const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = process.cwd(), esbuild = require(path.join(root, 'node_modules/esbuild'));
const base = 'c1b2e54464e4045b6ee85da7afe7b9322218353f';
function git(args) {
  const r = spawnSync('git', args, { shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (r.status !== 0) throw Error(`git ${args[0]} failed (${r.status})`);
  return r.stdout;
}
async function build(ref, file) {
  const files = ref ? new Set(git(['ls-tree','-r','--name-only',ref,'--','packages']).trim().split('\n')) : null;
  const exists = p => files ? files.has(p) : fs.existsSync(path.join(root,p));
  const cache = new Map();
  await esbuild.build({ stdin: { contents: `import * as core from '@haven/core'; import * as persistence from '@haven/persistence';
    import { executeCharacterLifeCommand as execute } from './packages/simulation/src/character-life-command.ts';
    import { resolveWorkshopOperation as operation } from './packages/simulation/src/workshop-operation.ts';
    import { resolveCrimeWeek as crime } from './packages/simulation/src/crime-week.ts';
    import { releaseSocietyWorkers as release } from './packages/simulation/src/society-facilities.ts';
    import { orderFacts } from './packages/simulation/src/order-week.ts';
    import { drawCommand } from './packages/simulation/src/__tests__/guard-bot/commands.ts';
    import { runGuard, startSession, runReplay, toReplay } from './packages/simulation/src/__tests__/guard-bot/run.ts';
    export {core,persistence,execute,operation,crime,release,orderFacts,drawCommand,runGuard,startSession,runReplay,toReplay};`, resolveDir: root, sourcefile: 'trial-entry.ts' },
    bundle: true, platform: 'node', format: 'cjs', minify: true, logLevel: 'silent', outfile: path.join(__dirname,file),
    plugins: [{ name: 'git-source', setup(build) {
      build.onResolve({filter: /^(?:@haven\/|\.)/}, args => {
        let p = args.path.startsWith('@haven/') ? `packages/${args.path.split('/')[1]}/src/index.ts`
          : path.posix.normalize(path.posix.join(args.importer ? path.posix.dirname(args.importer) : '',args.path));
        if(args.path === '@haven/core/testing/npcs') p = 'packages/core/src/__tests__/helpers/npcs.ts';
        if(p.endsWith('.js') && !exists(p)) p = p.slice(0,-3)+'.ts';
        if(!exists(p)) throw Error(`Unresolved source ${p}`);
        return {path:p,namespace:'source'};
      });
      build.onLoad({filter:/.*/,namespace:'source'}, args => {
        if(!cache.has(args.path)) {
          let source=ref?git(['show',`${ref}:${args.path}`]):fs.readFileSync(path.join(root,args.path),'utf8');
          cache.set(args.path,source);
        }
        return {contents:cache.get(args.path),loader:args.path.endsWith('.json')?'json':'ts'};
      });
    }}] });
  console.log(`${file}: ${fs.statSync(path.join(__dirname,file)).size} B; ${ref || 'working trial'}`);
}
(async()=>{if(process.argv.includes('base'))await build(base,'f1-engine.cjs');else await build(null,'f2-engine.cjs');})().catch(e=>{console.error(e.message);process.exitCode=1;});
