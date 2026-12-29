import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const out=path.dirname(fileURLToPath(import.meta.url));
const result=spawnSync(process.execPath,[path.join(out,'run.mjs'),(process.env.F1_RUN_PREFIX??'')+'browser','npm','run','test:smoke','--',
 '--reporter','list,'+path.join(out,'progress-reporter.cjs'),'--max-failures','1'],
 {shell:false,encoding:'utf8',maxBuffer:32*1024*1024,env:{...process.env,CI:'1'}});
process.stdout.write(result.stdout??'');process.stderr.write(result.stderr??'');process.exitCode=result.status??1;
