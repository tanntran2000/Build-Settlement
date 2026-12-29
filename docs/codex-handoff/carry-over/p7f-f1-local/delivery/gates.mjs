import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const out=path.dirname(fileURLToPath(import.meta.url));
const prefix=process.env.F1_RUN_PREFIX??'';
const gates=[['git','diff','--check','origin/main...HEAD'],['npm','run','lint'],['npm','run','typecheck'],
 ['npm','run','check:architecture'],['npm','run','test:architecture'],['npm','test'],['npm','run','build']];
for(const [index,args] of gates.entries()){
 const result=spawnSync(process.execPath,[path.join(out,'run.mjs'),prefix+'gate-'+(index+1),...args],{shell:false,encoding:'utf8',maxBuffer:16*1024*1024});
 process.stdout.write(result.stdout??'');process.stderr.write(result.stderr??'');
 if(result.status!==0){process.exitCode=result.status??1;break;}
}
