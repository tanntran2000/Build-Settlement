const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = process.cwd(), esbuild = require(path.join(root, 'node_modules/esbuild'));
const base = 'c1b2e54464e4045b6ee85da7afe7b9322218353f';
const prepared=process.argv.includes('prepared')||process.argv.includes('focused');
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
    import { runGuard } from './packages/simulation/src/__tests__/guard-bot/run.ts';
    export {core,persistence,execute,operation,crime,release,orderFacts,drawCommand,runGuard};`, resolveDir: root, sourcefile: 'trial-entry.ts' },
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
          if((process.argv.includes('bot')||prepared)&&args.path==='packages/simulation/src/__tests__/guard-bot/commands.ts'){
            const replacements=[
              ["    'town-hall', 'guild',",prepared?"    'town-hall', 'guild',":"    'town-hall', 'guild', 'military-barracks',"],
              ["  const emptyPosts = c.slots.filter(id => !s.npcs.some(npc => npc.postTileId === id));","  const teamPosts = c.slots.filter(id => s.npcs.some(npc => npc.postTileId === id));\n  const barracks = c.slots.filter(id => c.city.tiles.find(t => t.id === id)?.building?.typeId === 'military-barracks');\n  const preferredPosts = barracks.length ? barracks : teamPosts.length ? teamPosts : c.slots;"],
              ["    (emptyPosts.length > 0 || n.postTileId === null));","    n.postTileId === null);"],
              ["tileId: pick(emptyPosts.length ? emptyPosts : c.slots, random, 'field-1')","tileId: pick(preferredPosts, random, 'field-1')"]
            ];
            for(const [from,to] of replacements){if(source.split(from).length!==2)throw Error('Bot proposal context did not match');source=source.replace(from,to);}
            if(prepared)source=source.replace('const weights = types.map(type => ready(s, c, type) ? 3 : 1);',process.argv.includes('focused')?"const weights = types.map(type => ready(s, c, type) ? (['SET_WORKERS','ASSIGN_NPC','SET_POST_LEAD'].includes(type) ? 12 : 3) : 1);":"const weights = types.map(type => ready(s, c, type) ? (type === 'ASSIGN_NPC' || type === 'SET_POST_LEAD' ? 12 : 3) : 1);");
            if(process.argv.includes('focused'))source=source.replace('    ...workshopFocus(c),',"    'military-barracks',\n    ...workshopFocus(c),");
            fs.writeFileSync(path.join(__dirname,process.argv.includes('focused')?'bot-focused-commands.ts':prepared?'bot-prepared-commands.ts':'bot-proposed-commands.ts'),source);
          }
          if(prepared&&args.path==='packages/simulation/src/__tests__/guard-bot/run.ts'){
            source="import { withNpcs, NPC_TEST_KEYS } from '@haven/core/testing/npcs';\n"+source;
            source=source.replace('export function startSession(run: GuardRun): CharacterLifeSessionState {','export function startSession(run: GuardRun, preparedPosts=false): CharacterLifeSessionState {');
            source=source.replace('return result.value;',`if(!preparedPosts)return result.value;
  const s=withNpcs(result.value,NPC_TEST_KEYS);
  s.city.society!.classes.free=120;
  s.city.world.settlements[s.city.world.activeSettlementId!].cohorts[0].count=societyPopulation(s.city.society!);
  Object.assign(s.city.world.settlements[s.city.world.activeSettlementId!].inventory,{gold:1000000,food:1000000,wood:1000000,iron:1000000});
  s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'military-barracks',level:1,workers:0,enabled:true};
  s.npcs.forEach((n,i)=>{n.character.skills.combat=[100,80,60][i];});
  return s;`);
            source=source.replace('opts: { execute?: Execute; commands?: unknown[]; reloadAt?: number;','opts: { execute?: Execute; commands?: unknown[]; reloadAt?: number; preparedPosts?: boolean;');
            source=source.replace('let state = startSession(run), actions = 0','let state = startSession(run,opts.preparedPosts), actions = 0');
            fs.writeFileSync(path.join(__dirname,process.argv.includes('focused')?'bot-focused-run.ts':'bot-prepared-run.ts'),source);
          }
          cache.set(args.path,source);
        }
        return {contents:cache.get(args.path),loader:args.path.endsWith('.json')?'json':'ts'};
      });
    }}] });
  console.log(`${file}: ${fs.statSync(path.join(__dirname,file)).size} B; ${ref || 'working trial'}`);
}
(async()=>{ if(process.argv.includes('base'))await build(base,'f1-engine.cjs'); else await build(null,process.argv.includes('focused')?'bot-focused-engine.cjs':prepared?'bot-prepared-engine.cjs':process.argv.includes('bot')?'bot-engine.cjs':'f2-engine.cjs'); })().catch(e=>{console.error(e.message);process.exitCode=1;});
