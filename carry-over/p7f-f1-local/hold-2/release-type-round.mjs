import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const folder=path.dirname(fileURLToPath(import.meta.url));
const round=process.argv[2];
const npm=path.join(path.dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const logs=[];
let failed=false;
for(const part of ['core','simulation','persistence','content','ui']){
 const result=spawnSync(process.execPath,[npm,'run',`typecheck:${part}`],{shell:false,encoding:'utf8',maxBuffer:32*1024*1024});
 logs.push(`Part ${part}, EXIT ${result.status}\n${result.stdout??''}${result.stderr??''}`);
 failed ||= result.status!==0;
}
const text=logs.join('\n').replaceAll(process.cwd(),'<worktree>').replace(/[A-Z]:[\\/][^\s\n"'<>)]*/gi,'<local-path>');
fs.writeFileSync(path.join(folder,`release-type-round-${round}.txt`),text);
console.log(text);
process.exitCode=failed?1:0;
