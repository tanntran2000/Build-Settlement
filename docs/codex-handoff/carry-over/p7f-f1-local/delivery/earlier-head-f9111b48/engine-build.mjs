import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=process.cwd(),out=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire(path.join(root,'package.json'));
const esbuild=require('esbuild');
const base='73ec00aa3d04655fdc469fd3f9075d0fc82344fc';
function git(args){const r=spawnSync('git',args,{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout.trim();}
if(git(['status','--porcelain']))throw Error('Exact-head bundle needs a clean worktree');
for(const variant of ['main','f1']){
 const plugins=variant==='main'?[{name:'exact-base',setup(build){build.onLoad({filter:/\.(ts|json)$/},args=>{
  if(!args.path.startsWith(root+path.sep)||args.path.includes(path.sep+'node_modules'+path.sep))return;
  const file=path.relative(root,args.path).replaceAll('\\','/');
  const r=spawnSync('git',['show',base+':'+file],{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
  if(r.status!==0)throw Error('Missing base file: '+file);
  return {contents:r.stdout,loader:file.endsWith('.json')?'json':'ts'};
 });}}]:[];
 const outfile=path.join(out,variant+'-engine.cjs');
 await esbuild.build({stdin:{contents:`import * as core from '@haven/core'; import * as persistence from '@haven/persistence';
import {executeCharacterLifeCommand as execute} from './packages/simulation/src/character-life-command.ts';
import {runGuard} from './packages/simulation/src/__tests__/guard-bot/run.ts';
export {core,persistence,execute,runGuard};`,sourcefile:'f1-measure-engine.ts',loader:'ts',resolveDir:root},
  bundle:true,platform:'node',format:'cjs',target:'node24',outfile,plugins,logLevel:'silent',
  alias:{'@haven/core':path.join(root,'packages/core/src/index.ts'),'@haven/persistence':path.join(root,'packages/persistence/src/index.ts')}});
 const head=variant==='main'?base:git(['rev-parse','HEAD']);
 const data={variant,head,tree:git(['rev-parse',head+'^{tree}']),sha256:createHash('sha256').update(fs.readFileSync(outfile)).digest('hex'),node:process.version};
 fs.writeFileSync(path.join(out,variant+'-engine.txt'),JSON.stringify(data)+'\n');
 console.log(JSON.stringify(data));
}
