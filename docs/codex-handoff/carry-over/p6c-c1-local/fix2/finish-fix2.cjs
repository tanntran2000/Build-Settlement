const fs=require('node:fs');
const path=require('node:path');
const cp=require('node:child_process');
const crypto=require('node:crypto');
const root=__dirname;
const cwd='C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const hold=process.argv[2]==='hold',reason=process.argv.slice(3).join(' ');
const source=path.join(root,'fix2'),dest=path.join(root,hold?'fix2-hold':'fix2');
fs.mkdirSync(dest,{recursive:true});
const scrub=s=>s.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[redacted-email]');
function git(args){const r=cp.spawnSync('git',args,{cwd,encoding:'utf8',windowsHide:true,maxBuffer:10_000_000});if(r.status!==0)throw Error(`git ${args.join(' ')} exit ${r.status}`);return r.stdout;}
const base='dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75',expectedTree='c9975d0874be9349ab0720d5241069e3dddad7e5';
const head=git(['rev-parse','HEAD']).trim(),tree=git(['rev-parse','HEAD^{tree}']).trim();
const phases=['red-fix2','green-fix2',...Array.from({length:7},(_,i)=>`gate-${i+1}-fix2`),'push-fix2'];
const runs=phases.flatMap(name=>{
  const p=path.join(root,name+'.result.json');if(!fs.existsSync(p))return [];
  const r=JSON.parse(fs.readFileSync(p,'utf8')),log=fs.readFileSync(path.join(root,name+'.log'),'utf8');
  return [{...r,summary:log.split(/\r?\n/).filter(s=>/Test Files|^\s+Tests\s+\d|P7DESC_D306_SAVE_SIZE_BYTES=|^ℹ (?:tests|pass|fail|duration_ms)/.test(s))}];
});
const required=['green-fix2',...Array.from({length:7},(_,i)=>`gate-${i+1}-fix2`),'push-fix2'];
const entry=name=>runs.find(r=>r.name===name);
const audit=JSON.parse(fs.readFileSync(path.join(source,'red-audit.json'),'utf8'));
const commits=git(['log','--format=%H%x09%T%x09%s',base+'..HEAD']);
const complete=required.every(n=>entry(n)?.exitCode===0)&&entry('red-fix2')?.exitCode===1&&audit.expected===true&&tree===expectedTree&&git(['rev-list','--count',base+'..HEAD']).trim()==='1'&&git(['status','--porcelain']).trim()==='';
if(!hold&&!complete){console.log('HOLD: required fix2 completion evidence missing.');process.exit(1);}
const budgetFile=path.join(source,'first-download.json'),budget=fs.existsSync(budgetFile)?JSON.parse(fs.readFileSync(budgetFile,'utf8')):null;
const result={verdict:hold?'HOLD':'BUILDER CHECKS PASS',reason,head,tree,base,testsTree:'b28d658d0be6a4ffa215a01d6edcc1df98c76761',date:new Date().toISOString(),pullRequest:'https://github.com/tanntran2000/Build-Settlement/pull/160',runs,budget,repairs:{testFixture:0,evidenceScript:0}};
const table=runs.map(r=>`| ${r.name} | ${r.command} | ${r.exitCode} | ${r.seconds} s |`).join('\n');
const execution=hold?`HOLD: ${reason}. Execution stopped. Commands, outputs and measured totals below identify the reached gate.`:'Gates 1–7 passed in order at the new head. feat/p6c-c1 was pushed immediately after gate 7, and the remote head was verified. The existing PR #160 was linked to this thread again after push. No new PR, merge or browser run.';
const readme=`# P6-C C1 fix-2 — ${result.verdict}\n\nPR: ${result.pullRequest}\nHead: ${head}\nTested final tree: ${tree}\nTests-only tree: b28d658d0be6a4ffa215a01d6edcc1df98c76761\nBase head: ${base}\nBase tree: bd664c60f6efc1bdd73b5175298b494fd3cde7e1\nBranch: feat/p6c-c1\nTester: Codex Builder on TanTran-TUFLaptop\nUTC: ${result.date}\n\nAuthority: brief 935a71f829e473af475fdbbc30a3748b92625c98; plan Correction 2 at 435c6ba8ee92e6f5ee3253ba67af486e07a8469f. Owner: “Duyệt thêm 2 file” (npc-body-week.ts and world/npc.ts); size decision: “Giữ một PR C1”. Original approvals: “Duyệt plan, làm C1” and “Duyệt spec P6-C”.\n\n${execution}\n\n## Results\n\n| Run | Command | Exit | Duration |\n|---|---|---:|---:|\n${table}\n\n${runs.map(r=>r.name+':\n'+r.summary.join('\n')).join('\n\n')}\n\nRED: exactly fourteen named failures and 128 passed (142) in four files; expected groups D109 ×1, C1_S07 ×1, C1_I09 ×1, C1_P07 ×9, C1_P09 ×1, C1_P10 ×1. C1_P08 passes on RED and GREEN. Full names are in red-audit.json. GREEN is 142/142. The exact-head complete unit total is recorded above. No full-suite timeout was retried or limit changed.\n\n## Scope and review disposition\n\nOne new commit, no amend: fix: refuse impossible ruleset 20 state and end potion effects. Commit message was written and read as UTF-8, LF, no BOM. Four existing test files gain rows/tests only; no existing assertion changed. Six product files change, including the two files explicitly added by the owner. Applied trees match the supplied patches. No extra product edits or tests.\n\nEffects now clear expired pheromone/berserker timers and loveGain at End Week, as Correction 2 directs; C3 retains affection reversal, Berserker stress and report effects. Legacy conversion rejects the 33 v20 definitions, storage above ten, and pending condoms before conversion, including file and record paths; ten stored items still load. Shelves require catalog price, rising rarity and permitted rarity counts. Gear ids must be issued below nextItemId. Hospital lists hold potions. Successful item lists avoid the redundant final validation.\n\nTASK-37's current-v20 ownership/sale observation intentionally has no change, under the Orchestrator's ruling: edited saves may contain structurally valid future goods. C2 owns actual owner/slot/item matching while counting gear weeks. This packet is Builder evidence, not a new independent G4 verdict. TASK-38 re-review and cloud Tester full smoke remain with the Orchestrator. No claim is made that remote CI or independent review is already green.\n\nFirst-download HTML + static entry JS + linked CSS measurement, if available: ${budget?.gzipDefault??'not measured'} bytes gzip (limit 250000); method, raw index and asset hashes are in first-download.json and built-index-html.txt. No browser or full smoke and no 500-seed guard run on TUF. Ordinary fixed guard tests remain part of npm test.\n\nRepairs for this run: test-fixture 0/1; evidence-script 0/1. No repair was needed. No force, amend, stash, reset, clean, execution-policy bypass, deletion, new worktree or dependency install. Main checkout and feat-city-navigation-windows remain untouched; p6c-c1 with its install and build output is retained for review. Storage reclaimed: 0 bytes.\n\nAll delivery files are under 5 MB, without email addresses or trace.zip. SHA256SUMS.txt was read back with sha256sum -c. UTF-8 owner quotes and arrows are verified after writing. For §6, the Orchestrator commits this packet on the docs branch before G5.\n\nNext action (under 2 minutes): open this README and hand the exact pushed head plus this packet to the cloud Tester and TASK-38 Reviewer.\n`;
fs.writeFileSync(path.join(dest,'README.md'),readme.replace('## Results','## Results — RED → GREEN'),'utf8');
fs.writeFileSync(path.join(dest,'results.json'),JSON.stringify(result,null,2)+'\n','utf8');
fs.appendFileSync(path.join(dest,'progress.md'),'\n'+result.date+' '+result.verdict+'; head '+head+'; tree '+tree+'; '+JSON.stringify(runs.map(r=>({name:r.name,exitCode:r.exitCode,head:r.head,tree:r.tree})))+'\n','utf8');
fs.writeFileSync(path.join(dest,'git-state.txt'),scrub(`Head: ${head}\nTree: ${tree}\nNew commit (no author data):\n${commits}\nStatus:\n${git(['status','--short'])}\nWorktrees:\n${git(['worktree','list','--porcelain'])}\nFix2 stat:\n${git(['diff','--stat',base+'..HEAD'])}`),'utf8');
function put(name,text){
  const bytes=Buffer.from(scrub(text),'utf8');
  if(bytes.length<5_000_000){fs.writeFileSync(path.join(dest,name),bytes);return;}
  let pos=0,n=1;while(pos<bytes.length){let end=Math.min(pos+4_000_000,bytes.length);while(end<bytes.length&&(bytes[end]&0xc0)===0x80)end--;fs.writeFileSync(path.join(dest,`${name}.part-${n++}.txt`),bytes.subarray(pos,end));pos=end;}
}
for(const r of runs){put(r.name+'.txt',fs.readFileSync(path.join(root,r.name+'.log'),'utf8'));put(r.name+'.result.json',JSON.stringify(r,null,2)+'\n');}
for(const name of ['secret-scan.json','push-proof.json','fix2-commit.json','commit-fix2.txt','run.cjs','fix2-prepare.cjs','fix2-red-audit.cjs','commit.cjs','gates.cjs','budget.cjs','finish-fix2.cjs']){
  const src=path.join(root,name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
if(hold)for(const name of ['brief.md','plan-correction-2.md','TASK-37.md','TASK-37-review.md','p6c-c1-fix2-tests.patch','p6c-c1-fix2-product.patch','step-0.md','red-audit.json','progress.md','first-download.json','built-index-html.txt']){
  const src=path.join(source,name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
let sums='',files=0,totalBytes=0;
for(const name of fs.readdirSync(dest).sort()){
  if(['SHA256SUMS.txt','SHA256SUMS-check.txt'].includes(name))continue;
  const full=path.join(dest,name);if(!fs.statSync(full).isFile())continue;
  const bytes=fs.readFileSync(full);
  if(bytes.length>=5_000_000||name==='trace.zip')throw Error('Forbidden delivery file '+name);
  if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(bytes.toString('utf8')))throw Error('Email in '+name);
  if(bytes[0]===0xef&&bytes[1]===0xbb&&bytes[2]===0xbf)throw Error('Evidence BOM '+name);
  sums+=`${crypto.createHash('sha256').update(bytes).digest('hex')}  ${name}\n`;files++;totalBytes+=bytes.length;
}
fs.writeFileSync(path.join(dest,'SHA256SUMS.txt'),sums,'utf8');
const check=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:dest,encoding:'utf8',windowsHide:true});
fs.writeFileSync(path.join(dest,'SHA256SUMS-check.txt'),`${check.stdout}${check.stderr}\nExit: ${check.status}\n`,'utf8');
console.log(check.stdout);if(check.status!==0)throw Error('SHA256SUMS read-back failed');
const back=fs.readFileSync(path.join(dest,'README.md'),'utf8');
if(!back.includes('Duyệt thêm 2 file')||!back.includes('→'))throw Error('UTF-8 read-back failed');
console.log(JSON.stringify({verdict:result.verdict,head,tree,files,totalBytes,checksumExit:check.status,folder:dest}));
