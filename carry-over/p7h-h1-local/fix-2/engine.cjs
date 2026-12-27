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
  logLevel:'silent'}).then(()=>{
  const {createHash}=require('node:crypto'),git=args=>{const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8'});if(r.status)throw Error(r.stderr);return r.stdout.trim();};
  if(git(['status','--porcelain'])!=='')throw Error('Bundle needs a clean source checkout');
  const head=variant==='main'?base:git(['rev-parse','HEAD']),tree=git(['rev-parse',head+'^{tree}']);
  const sha256=createHash('sha256').update(fs.readFileSync(path.join(__dirname,variant+'-engine.cjs'))).digest('hex');
  fs.writeFileSync(path.join(__dirname,'engine-'+variant+'.json'),JSON.stringify({variant,head,tree,sha256,node:process.version},null,2)+'\n');
  console.log(JSON.stringify({variant,head,tree,bundleSha256:sha256}));
}).catch(e=>{console.error(e.message);process.exitCode=1;});
