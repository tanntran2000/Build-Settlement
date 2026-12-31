import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const d=dirname(fileURLToPath(import.meta.url)),npm=join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const git=args=>spawnSync('git',args,{shell:false,encoding:'utf8'}).stdout.trim(),head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
assert(!git(['status','--porcelain']));mkdirSync(join(d,'browser-results'),{recursive:true});
const files=readFileSync(join(d,'measurements/browser-files.txt'),'utf8').trim().split(/\r?\n/);
const jobs=[['run','build','--workspace=@haven/ui'],['run','build:regression','--workspace=@haven/ui'],['exec','--','playwright','test','tests/e2e/smoke.spec.ts','--grep','regression build cannot overwrite','--trace','off','--workers','1','--output',join(d,'browser-smoke')],['exec','--','playwright','test',...files,'--grep-invert','regression build cannot overwrite','--trace','off','--workers','2','--output',join(d,'browser-results')]];
let log=`HEAD ${head}\nTREE ${tree}\n`,failed=false;
for(const args of jobs){
 assert.equal(git(['rev-parse','HEAD']),head);assert(!git(['status','--porcelain']));
 const when=new Date().toISOString(),r=spawnSync(process.execPath,[npm,...args],{shell:false,encoding:'utf8',maxBuffer:64*1024*1024});
 log+=`UTC ${when}\nCOMMAND npm ${args.join(' ')}\n${r.stdout??''}${r.stderr??''}\nEXIT ${r.status}\n`;writeFileSync(join(d,'runs/final-browser.txt'),log,'utf8');console.log('exit',r.status,args.slice(0,6).join(' '));
 failed||=r.status!==0;if(failed)break;
}
assert.equal(git(['rev-parse','HEAD']),head);assert(!git(['status','--porcelain']));process.exitCode=failed?1:0;
