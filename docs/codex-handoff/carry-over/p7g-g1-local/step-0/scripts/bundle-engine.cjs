const path = require('node:path');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const root = process.cwd().replaceAll('\\', '/');
const esbuild = require(path.join(root, 'node_modules/esbuild'));
const revision = process.argv[2], name = process.argv[3];
if (!name) throw new Error('Usage: bundle-engine.cjs <revision|working> <output name>');
const plugins = revision === 'working' ? [] : [{ name: 'pinned-git-source', setup(build) {
  build.onLoad({filter:/\.(ts|json)$/}, args => {
    const absolute = args.path.replaceAll('\\', '/');
    if (!absolute.startsWith(root + '/') || absolute.includes('/node_modules/')) return;
    const rel = absolute.slice(root.length + 1);
    const r = spawnSync('git', ['show', `${revision}:${rel}`], { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
    if (r.status !== 0) throw new Error(`Cannot read pinned source ${rel}`);
    return { contents: r.stdout, loader: rel.endsWith('.json') ? 'json' : 'ts', resolveDir: path.dirname(args.path) };
  });
} }];
if(process.env.CAMP==='1')plugins.unshift({name:'camp-trial-switch',setup(build){build.onLoad({filter:/npc-camp[.]json$/},args=>({contents:JSON.stringify({...JSON.parse(fs.readFileSync(args.path,'utf8')),enabled:true}),loader:'json'}));}});
if(process.env.CAMP_DEBUG==='1')plugins.unshift({name:'camp-local-diagnostic',setup(build){build.onLoad({filter:/character-life-command[.]ts$/},args=>{let src=fs.readFileSync(args.path,'utf8');src="import * as diagnosticCore from '@haven/core';\n"+src;src=src.replace("    if (isLiveCharacterLifeSessionState(next)) return", "    if (!isLiveCharacterLifeSessionState(next)) console.error('CAMP_DEBUG_VALIDATION', {city:diagnosticCore.isTileTrialState(next.city),npcs:diagnosticCore.isWorldNpcList(next.npcs,next.city),player:diagnosticCore.isPlayerCharacter(next.player),camp:diagnosticCore.isCamp(next.camp,next.city,next.npcs)});\n    if (isLiveCharacterLifeSessionState(next)) return");src=src.replace("  } catch { return fail('EXECUTION_ERROR'", "  } catch (error) { console.error('CAMP_DEBUG_EXCEPTION',error); return fail('EXECUTION_ERROR'");return {contents:src,loader:'ts',resolveDir:path.dirname(args.path)};});}});
(async () => {
  const outfile = path.join(__dirname, name + '-engine.cjs');
  const sourceHead=revision==='working'?spawnSync('git',['rev-parse','HEAD'],{shell:false,encoding:'utf8'}).stdout.trim():revision;
  const sourceTree=spawnSync('git',['rev-parse',sourceHead+'^{tree}'],{shell:false,encoding:'utf8'}).stdout.trim();
  const extras=process.env.EXTRA==='1'?`export {resolveCrimeWeek} from './packages/simulation/src/crime-week.ts';export {releaseSocietyWorkers} from './packages/simulation/src/society-facilities.ts';export {runGarrisonWeek} from './packages/simulation/src/garrison-week.ts';export * from './packages/simulation/src/__tests__/guard-bot/run.ts';export * from './packages/simulation/src/__tests__/guard-bot/commands.ts';`:'';
  await esbuild.build({ stdin: { contents: `import * as core from './packages/core/src/index.ts'; export {core}; export * from './packages/simulation/src/index.ts'; export * from './packages/persistence/src/index.ts';`+extras, resolveDir: root, loader: 'ts' },
    alias: { '@haven/core/testing/npcs':root+'/packages/core/src/__tests__/helpers/npcs.ts','@haven/core': root + '/packages/core/src/index.ts', '@haven/simulation': root + '/packages/simulation/src/index.ts', '@haven/persistence': root + '/packages/persistence/src/index.ts' },
    bundle: true, format: 'cjs', platform: 'node', target: 'node24', outfile, plugins, logLevel: 'silent',footer:{js:'module.exports.__sourceHead='+JSON.stringify(sourceHead)+';module.exports.__sourceTree='+JSON.stringify(sourceTree)+';module.exports.__campFixtureSwitch='+(process.env.CAMP==='1')+';'} });
  console.log(`Bundled ${revision} as ${name}; ${fs.statSync(outfile).size} B`);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
