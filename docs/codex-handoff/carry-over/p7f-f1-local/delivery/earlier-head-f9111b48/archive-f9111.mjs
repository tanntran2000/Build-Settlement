import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const out=path.resolve(path.dirname(fileURLToPath(import.meta.url)));
assert(out.replaceAll('\\','/').endsWith('/p7f-f1/delivery'));
const archive=path.resolve(out,'earlier-head-f9111b48');
assert(archive.startsWith(out+path.sep));
assert(!fs.existsSync(archive),'Inspect existing archive before repeating.');
const entries=fs.readdirSync(out,{withFileTypes:true});
assert(entries.filter(row=>row.isDirectory()).every(row=>row.name==='earlier-head-9661b2f9'));
const firsts=[0,63,126,189,252,314,376,438];
const progress=firsts.map(first=>JSON.parse(fs.readFileSync(path.join(out,'guard-'+first+'.progress.txt'),'utf8')));
const browser=JSON.parse(fs.readFileSync(path.join(out,'browser-progress.txt'),'utf8'));
fs.mkdirSync(archive);
for(const entry of entries.filter(row=>row.isFile())){
 const from=path.resolve(out,entry.name),to=path.resolve(archive,entry.name);
 assert(from.startsWith(out+path.sep)&&to.startsWith(archive+path.sep));
 fs.renameSync(from,to);
}
const scripts=['run.mjs','gates.mjs','browser.mjs','progress-reporter.cjs','read-progress.mjs',
 'engine-build.mjs','measure.cjs','schema-proof.mjs','scan-diff.mjs','download.mjs','REPRODUCE.md','finalize-fix1.mjs'];
for(const file of scripts)fs.copyFileSync(path.join(archive,file),path.join(out,file));
fs.writeFileSync(path.join(archive,'STOPPED.md'),`# Earlier head f9111b48: STOPPED

Head f9111b4825e47cf3882b4d9e1b6ed960f01d0bdc. Superseded by TASK-68 fix-2. The Orchestrator interrupted run 30. No thread-owned script, Playwright or preview node remained alive when the Builder resumed. These outputs are **stopped, not a pass**, and are excluded from the next head's results.

Last durable guard progress: ${progress.reduce((n,row)=>n+row.completed,0)}/1000. Browser: ${browser.completed}/${browser.total}, ${browser.failed} failures reported. Missing shard exit logs mean the logger was interrupted; no exit or pass is inferred. Previous gates and completed measurements are historical only. The final root SHA256 manifest will cover these actual archived bytes.

| First seed | Durable runs | Status |
|---:|---:|---|
${progress.map(row=>`| ${row.first} | ${row.completed}/${row.target} | stopped |`).join('\n')}
`);
console.log(JSON.stringify({archive:'earlier-head-f9111b48',files:entries.filter(row=>row.isFile()).length,
 guardCompleted:progress.reduce((n,row)=>n+row.completed,0),browserCompleted:browser.completed,status:'stopped'}));
