'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const root='C:/Users/ADMIN/.t3/local-drafts/p7desc-d5',local='C:/Users/ADMIN/.t3/local-drafts',mode=process.argv[2],cfg=JSON.parse(fs.readFileSync(local+'/p7desc-d5-config.json','utf8'));
assert(['part-1','part-2','hold-1'].includes(mode));
const git=(...a)=>cp.execFileSync('git',a,{cwd:cfg.worktree,encoding:'utf8',windowsHide:true,maxBuffer:16*1024*1024});
const head=git('rev-parse','HEAD').trim(),tree=git('rev-parse','HEAD^{tree}').trim(),out=root+'/'+mode;
assert(!fs.existsSync(out),'New delivery folder required');fs.mkdirSync(out);
const write=(name,text)=>{const file=path.join(out,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,text,'utf8');};
const copy=(source,name)=>{if(fs.existsSync(source)){fs.mkdirSync(path.dirname(path.join(out,name)),{recursive:true});fs.copyFileSync(source,path.join(out,name));}};
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const utc=new Date().toISOString(),clean=s=>s.replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');
const red=JSON.parse(fs.readFileSync(root+'/RED-SUMMARY.json','utf8'));
const green=fs.existsSync(root+'/GREEN-SUMMARY.json')?JSON.parse(fs.readFileSync(root+'/GREEN-SUMMARY.json','utf8')):null;
const tested=fs.existsSync(root+'/runner/tested-head.json')?JSON.parse(fs.readFileSync(root+'/runner/tested-head.json','utf8')):null;
const summary=mode==='part-2'?JSON.parse(fs.readFileSync(root+'/SMOKE-SUMMARY.json','utf8')):null;
const size=mode==='part-2'?JSON.parse(fs.readFileSync(root+'/first-download.json','utf8')):null;
const focus=mode==='part-2'?JSON.parse(fs.readFileSync(root+'/FOCUS-CAPTURE.json','utf8')):null;
const review=fs.readFileSync(root+'/REVIEW.md','utf8');
if(mode!=='hold-1'){
  assert(tested);assert.equal(head,tested.head);assert.equal(tree,tested.tree);assert.equal(git('status','--porcelain=v1'),'');
  const gates=clean(fs.readFileSync(root+'/runner/gates.txt','utf8'));assert(gates.startsWith('HEAD: '+head+'\n'));assert(gates.includes('Phase completed: gates'));assert.deepEqual([...gates.matchAll(/^Exit code: (.*)$/gm)].map(m=>m[1]),Array(7).fill('0'));
  assert.equal(git('ls-remote','origin','refs/heads/feat/p7desc-d5').split(/\s/)[0],head);
}
const logs=fs.readdirSync(root+'/runner').filter(n=>n.endsWith('.txt')&&(mode==='part-2'?['smoke.txt','size.txt','progress-repair-check.txt','focus-capture.txt'].includes(n):mode==='part-1'?!['smoke.txt','size.txt'].includes(n):true));
for(const name of logs)copy(root+'/runner/'+name,'runner/'+name);
copy(root+'/RED.patch','RED.patch');copy(root+'/FINAL.patch','FINAL.patch');
for(const name of ['RED-SUMMARY.json','GREEN-SUMMARY.json','PRODUCT-TREE.json','PRECOMMIT.json'])copy(root+'/'+name,name);
copy(root+'/runner/tested-head.json','tested-head.json');copy(local+'/p7desc-d5-config.json','runner-config.json');copy(local+'/p7desc-d5-commit.txt','commit-message.txt');
for(const name of ['prepare','check','smoke','size','package','progress','verify-packet','focus-capture','focus-reporter'])copy(local+'/p7desc-d5-'+name+'.cjs','evidence-tools/'+name+'.cjs');
copy(root+'/REPAIRS.md','REPAIRS.md');
copy(local+'/_shared/haven-run.cjs','evidence-tools/haven-run.cjs');
let artifacts=0;
if(mode==='part-2'){
  copy(root+'/first-download.json','first-download.json');copy(root+'/SMOKE-SUMMARY.json','SMOKE-SUMMARY.json');copy(root+'/production-index.html','production-index.html');
  assert.equal(focus.status,'passed');assert.equal(focus.cases.length,2);
  for(const name of ['FOCUS-CAPTURE.json','focus-1280.json','focus-1600.json'])copy(root+'/'+name,name);
  const raw=local+'/p7desc-d5-smoke-artifacts';
  for(const file of walk(raw)){
    const relative=path.relative(raw,file).replace(/\\/g,'/');
    const chosen=/npc-body-/.test(relative)&&/\.(json|png|txt)$/.test(relative)||/npc-bonds-accessibility-(?:1280|1600)\.json$/.test(relative)||/npc-ntr-body-(?:history|details)-1280\.png$/.test(relative);
    if(chosen&&!relative.endsWith('trace.zip')){copy(file,'artifacts/'+relative);artifacts++;}
  }
}
const status=mode==='hold-1'?'HOLD':mode==='part-1'?'PART 1 COMPLETE; full smoke and size pending':'PART 2 COMPLETE';
const hold=mode==='hold-1'?fs.existsSync(root+'/runner/HOLD.txt')?fs.readFileSync(root+'/runner/HOLD.txt','utf8'):'See runner output for the blocking condition.':'';
const report=`# P7-DESC D5 ${mode}\n\nStatus: ${status}\nUTC: ${utc}\nModel: gpt-6.1-sol; effort: xhigh; runtime: T3 Code through Codex harness.\n\nHead: ${head}\nTree: ${tree}\nBase: ${cfg.base}\nBase tree: 9b4c46b38304236a1f3019ef24b2f31ea28650c5\nMailbox source: 410a564f8f82f227f2d95b01e58978d50c1baa79\nRemote ref: refs/heads/feat/p7desc-d5${mode==='hold-1'?' (not asserted)':' = '+head}\n\nRED: six expected failing files; 3 failed, 5,363 passed, 5,366 collected, exit 1. Three suites cannot load new modules. Typecheck expected exit 2; no RED build. RED tree including added tests: ${red.tree}.\nGREEN: ${green?green.passed+'/5387 in 230 files; exit 0':'not completed'}.\nGates 1–7: ${mode==='hold-1'?'see individual logs':'all seven exit 0 at the committed head'}.\nSmoke: ${summary?summary.passed+'/632, CI=1, one worker, retries 0, exit 0':'pending / not claimed'}.\nFirst download: ${size?size.gzipBytes+' B gzip < '+size.capBytes+' B; D4 '+size.baselineD4Bytes+' B; delta '+size.deltaBytes+' B':'pending / not measured'}.\n\nOne final feature commit; no RED commit. Product differences from supplied patches: zero. The only extra source changes are two unit tests and one browser test at each desktop width. Final diff: 33 files, 843 insertions, 140 deletions.\nTest-fixture repairs: 0. Evidence/packaging-script repairs: 0. No full-suite rerun, no changed limits or timeouts. Raw acceptance logs are included.\n\n${review}\n\n## Delivery and retention\n\nPart 1: ${root}/part-1/\nPart 2: ${root}/part-2/\nWorktree retained: ${cfg.worktree} on feat/p7desc-d5, for the Orchestrator's review. Other worktrees untouched. Storage reclaimed: 0 B. No PR or merge.\n${mode==='part-2'?'Selected D5 browser focus artifacts: '+artifacts+'. Full raw browser outputs retained locally at '+local+'/p7desc-d5-smoke-artifacts/. No trace archive included.':''}\n${hold?'\n## Blocking condition\n\n'+hold:''}`;
const repairedReport=report.replace('Evidence/packaging-script repairs: 0.',fs.existsSync(root+'/REPAIRS.md')?'Evidence/packaging-script repairs: 1 (read-only progress observer ENOENT race; see REPAIRS.md).':'Evidence/packaging-script repairs: 0.').replace('Selected D5 browser focus artifacts:','Selected body-map/focus/contrast artifacts:').replace('No full-suite rerun, no changed limits or timeouts.','No failed-suite retry. Unit ran at RED, GREEN and mandatory committed-head gate 6; full smoke ran once. No changed limits or timeouts.');
const finalReport=focus?repairedReport.replace('First download:', 'Focused artifact capture: 2/2 unchanged D5_E10 cases replayed after the full suite to save the body-only raw focus attachments; '+focus.cases.map(row=>row.width+' px: '+row.records+' records, minimum contrast '+row.minContrast).join('; ')+'. This is evidence collection, not a failure retry.\nFirst download:'):repairedReport;
write('REPORT.md',finalReport.trimEnd()+'\n');
write('README.md',`# P7-DESC D5 ${mode}\n\n${status}.\n\nHead: ${head}\nTree: ${tree}\nBase: ${cfg.base}\n\nRead REPORT.md for totals, the complete bullet-to-test table, Step 0 and every difference from the supplied patches. Runner logs include commands, stdout, stderr, UTC times and exit codes. RED.patch and FINAL.patch are Git-tree diffs. No raw worktree hash is used to decide source identity.\n\nVerify the complete packet from this folder with: sha256sum -c SHA256SUMS.txt\n\nEach file is smaller than 5,000,000 B; trace archives are excluded; text files were checked for address strings. Source hashes come from Git trees. SHA256SUMS protects the delivery files only.\n`);
const files=walk(out).sort();
for(const file of files){const b=fs.readFileSync(file);assert(b.length<5000000,file+' size');assert(!/trace\.zip$/i.test(file));if(!file.endsWith('.png'))assert(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(b.toString('utf8')),file+' contains an address');}
write('SHA256SUMS.txt',files.map(file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')+'  '+path.relative(out,file).replace(/\\/g,'/')).join('\n')+'\n');
const verified=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:out,encoding:'utf8',windowsHide:true,maxBuffer:8*1024*1024});
assert(!verified.error,verified.error?.message);assert.equal(verified.status,0,verified.stdout+'\n'+verified.stderr);
fs.writeFileSync(root+'/'+mode+'-sha256sum-check.txt',verified.stdout+'\nExit code: '+verified.status+'\nUTC: '+new Date().toISOString()+'\n');
console.log('Packet '+out+': '+(files.length+1)+' files, '+files.reduce((s,file)=>s+fs.statSync(file).size,0)+' B before checksum file; all files < 5 MB; no addresses; no trace archive. sha256sum -c exit 0.');
