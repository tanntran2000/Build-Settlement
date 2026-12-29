import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const out=path.resolve(path.dirname(fileURLToPath(import.meta.url)));
assert(out.replaceAll('\\','/').endsWith('/p7f-f1/delivery'));
const archive=path.resolve(out,'earlier-head-9661b2f9');
assert(archive.startsWith(out+path.sep));
assert(!fs.existsSync(archive),'Archive already exists; inspect it before repeating.');
const files=fs.readdirSync(out,{withFileTypes:true});
assert(files.every(entry=>entry.isFile()));
const firsts=[0,63,126,189,252,314,376,438];
const progress=firsts.map(first=>JSON.parse(fs.readFileSync(path.join(out,'guard-'+first+'.progress.txt'),'utf8')));
const browser=JSON.parse(fs.readFileSync(path.join(out,'browser-progress.txt'),'utf8'));
fs.mkdirSync(archive);
for(const entry of files){
 const from=path.resolve(out,entry.name),to=path.resolve(archive,entry.name);
 assert(from.startsWith(out+path.sep)&&to.startsWith(archive+path.sep));
 fs.renameSync(from,to);
}
const tools=['run.mjs','gates.mjs','browser.mjs','progress-reporter.cjs','read-progress.mjs',
 'engine-build.mjs','measure.cjs','schema-proof.mjs','scan-diff.mjs','download.mjs','REPRODUCE.md'];
for(const name of tools)fs.copyFileSync(path.join(archive,name),path.join(out,name));
const rows=progress.map(row=>`| ${row.first} | ${row.completed}/${row.target} | stopped |`).join('\n');
fs.writeFileSync(path.join(archive,'STOPPED.md'),`# Earlier head 9661b2f9: stopped

Head: 9661b2f926af03709de13b7f0c6d66394d07bd20. Superseded by TASK-67 fix-1. The Orchestrator interrupted the turn; no thread-owned script, Playwright or preview node remained alive when the Builder resumed. These are earlier-head outputs, not results for the upcoming fix head. The long runs are **stopped, not passed**.

Last durable progress: guard ${progress.reduce((sum,row)=>sum+row.completed,0)}/1000; browser ${browser.completed}/${browser.total}, ${browser.failed} reported failures. An absent shard exit log means its logger was interrupted; no exit or pass is inferred. Old gates and completed measurements are historical only. The old SHA256SUMS.txt predates interim edits; the final root manifest will hash the actual archived bytes.

| First seed | Completed runs | Status |
|---:|---:|---|
${rows}
`);
console.log(JSON.stringify({archive:'earlier-head-9661b2f9',moved:files.length,guardCompleted:progress.reduce((sum,row)=>sum+row.completed,0),browserCompleted:browser.completed,status:'stopped'}));
