const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=fs.realpathSync(process.argv[2]),variant=process.argv[3],esbuild=require(path.join(root,'node_modules/esbuild'));
const base='b8a2b5a38ed1a0c9625798bfe205a02992ff04a3';
const plugins=variant==='main'?[{name:'exact-main-tree',setup(build){build.onLoad({filter:/\.(ts|json)$/},args=>{
  if(!args.path.startsWith(root+path.sep)||args.path.includes(path.sep+'node_modules'+path.sep))return;
  const name=path.relative(root,args.path).replaceAll('\\','/');
  const r=spawnSync('git',['show',base+':'+name],{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
  if(r.status)throw Error('Missing base file: '+name);
  return{contents:r.stdout,loader:name.endsWith('.json')?'json':'ts'};
});}}]:[];
esbuild.build({stdin:{contents:`import * as core from '@haven/core'; import * as persistence from '@haven/persistence';
import {executeCharacterLifeCommand as execute} from './packages/simulation/src/character-life-command.ts';
import {runGuard,startSession} from './packages/simulation/src/__tests__/guard-bot/run.ts';
export {core,persistence,execute,runGuard,startSession};`,resolveDir:root,sourcefile:'step0-engine.ts',loader:'ts'},
  bundle:true,platform:'node',format:'cjs',target:'node24',outfile:path.join(__dirname,variant+'-engine.cjs'),
  alias:{'@haven/core':path.join(root,'packages/core/src/index.ts'),'@haven/persistence':path.join(root,'packages/persistence/src/index.ts')},plugins,
  logLevel:'silent'}).then(()=>console.log(JSON.stringify({variant,base,bundle:'temporary measurement input; omit from packet'}))).catch(e=>{console.error(e.message);process.exitCode=1;});
