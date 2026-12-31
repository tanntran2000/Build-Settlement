import {spawnSync} from 'node:child_process';
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const drafts=dirname(fileURLToPath(import.meta.url)),npm=join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const files=readdirSync('tests/e2e').filter(f=>f.endsWith('.spec.ts')&&/importLife\(|seedBrowserNpcs\(|selectPerson\(|Import checkpoint|Load locally|Continue/.test(readFileSync(join('tests/e2e',f),'utf8'))).map(f=>'tests/e2e/'+f);
writeFileSync(join(drafts,'measurements/browser-files.txt'),files.join('\n')+'\n');
let log='',failed=false;
for(const args of [['run','build:regression','--workspace=@haven/ui'],['exec','--','playwright','test',...files,'--trace','off']]){
 const r=spawnSync(process.execPath,[npm,...args],{shell:false,encoding:'utf8',maxBuffer:32*1024*1024});
 log+=`UTC ${new Date().toISOString()}\nCOMMAND npm ${args.join(' ')}\n${r.stdout??''}${r.stderr??''}\nEXIT ${r.status}\n`;
 writeFileSync(join(drafts,'runs/browser-selected.txt'),log,'utf8');failed||=r.status!==0;console.log('exit '+r.status+' '+args.slice(0,4).join(' '));if(r.status!==0)break;
}
process.exitCode=failed?1:0;
