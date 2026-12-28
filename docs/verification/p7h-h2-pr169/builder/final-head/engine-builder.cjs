const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process'),{createHash}=require('node:crypto');
const root=fs.realpathSync(process.argv[2]),variant=process.argv[3],commit=process.argv[4],out=process.argv[5];
const esbuild=require(path.join(root,'node_modules/esbuild'));
const git=args=>{const r=spawnSync('git',args,{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout.trim();};
if(git(['status','--porcelain']))throw Error('Engine build requires a clean worktree');
const plugin={name:'exact-commit-tree',setup(build){build.onLoad({filter:/\.(ts|json)$/},args=>{
 if(!args.path.startsWith(root+path.sep)||args.path.includes(path.sep+'node_modules'+path.sep))return;
 const name=path.relative(root,args.path).replaceAll('\\','/');
 const r=spawnSync('git',['show',commit+':'+name],{cwd:root,shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 if(r.status!==0)throw Error('Missing source at commit: '+name);
 return{contents:r.stdout,loader:name.endsWith('.json')?'json':'ts'};
});}};
esbuild.build({stdin:{contents:`import * as core from '@haven/core'; import * as persistence from '@haven/persistence';
import {executeCharacterLifeCommand as execute} from './packages/simulation/src/character-life-command.ts';
import {runGuard,startSession} from './packages/simulation/src/__tests__/guard-bot/run.ts';
export {core,persistence,execute,runGuard,startSession};`,resolveDir:root,sourcefile:'step0-engine.ts',loader:'ts'},
 bundle:true,platform:'node',format:'cjs',target:'node24',outfile:path.join(out,variant+'-engine.cjs'),
 alias:{'@haven/core':path.join(root,'packages/core/src/index.ts'),'@haven/persistence':path.join(root,'packages/persistence/src/index.ts')},plugins:[plugin],logLevel:'silent'
}).then(()=>{
 const file=path.join(out,variant+'-engine.cjs'),data={variant,head:git(['rev-parse',commit]),tree:git(['rev-parse',commit+'^{tree}']),
 sha256:createHash('sha256').update(fs.readFileSync(file)).digest('hex'),bytes:fs.statSync(file).size,node:process.version};
 fs.writeFileSync(path.join(out,'engine-'+variant+'.json'),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify(data));
}).catch(error=>{console.error(error.message);process.exitCode=1;});
