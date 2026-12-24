const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const root = __dirname;
const hold = process.argv[2] === 'hold';
const reason = process.argv.slice(3).join(' ');
const dest = path.join(root, hold ? 'hold-3' : 'part-1');
fs.mkdirSync(dest,{recursive:true});
const scrub = s => s.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[redacted-email]');
function git(args) {
  const r=cp.spawnSync('git',args,{cwd,encoding:'utf8',windowsHide:true,maxBuffer:5_000_000});
  if(r.status!==0)throw Error(`git ${args.join(' ')} exit ${r.status}`);
  return r.stdout;
}
const head=git(['rev-parse','HEAD']).trim(),tree=git(['rev-parse','HEAD^{tree}']).trim();
const base='e83a1512ce24fe08d85aaab5c0a4754d6d46a748';
const phases=['install','red-r1','red-typecheck-r1','green-targeted-r1',...Array.from({length:6},(_,i)=>`gate-${i+1}-r1`),'fix1-targeted-r2',...Array.from({length:7},(_,i)=>`gate-${i+1}-r2`),'push-r2','browser-r2','timeout-alone-r2'];
const runs=phases.flatMap(name=>{
  const p=path.join(root,name+'.result.json');if(!fs.existsSync(p))return [];
  const r=JSON.parse(fs.readFileSync(p,'utf8'));
  const log=fs.readFileSync(path.join(root,name+'.log'),'utf8');
  const summary=log.split(/\r?\n/).filter(s=>/Test Files|^\s+Tests\s+\d|^\s*\d+ (?:passed|failed)|P7DESC_D306_SAVE_SIZE_BYTES=|D306.*\d+ms$|^ℹ (?:tests|pass|fail|duration_ms)/.test(s));
  return [{...r,summary}];
});
const current=runs.filter(r=>/-r2$/.test(r.name));
const entry=name=>runs.find(r=>r.name===name);
const commits=git(['log','--format=%H%x09%T%x09%s',base+'..HEAD']);
const budgetFile=path.join(root,'part-1/first-download.json');
const budget=fs.existsSync(budgetFile)?JSON.parse(fs.readFileSync(budgetFile,'utf8')):null;
const required=[...Array.from({length:7},(_,i)=>`gate-${i+1}-r2`),'fix1-targeted-r2','push-r2','browser-r2'];
const complete=required.every(name=>entry(name)?.exitCode===0)&&tree==='bd664c60f6efc1bdd73b5175298b494fd3cde7e1'&&commits.trim().split('\n').length===3&&git(['status','--porcelain']).trim()===''&&budget?.pass===true;
if(!hold&&!complete){console.log('HOLD: required completion evidence missing.');process.exit(1);}
const result={verdict:hold?'HOLD':'BUILDER CHECKS PASS',reason,head,tree,testsTree:'89c71ce12f09879d6ffaff66852f76478ee155d7',originalProductTree:'c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f',base,date:new Date().toISOString(),runs,budget};
const table=current.map(r=>`| ${r.name} | ${r.command} | ${r.exitCode} | ${r.seconds} s |`).join('\n');
const measured=current.map(r=>`${r.name}:\n${r.summary.join('\n')}`).join('\n\n');
const execution=hold?`HOLD: ${reason}. Execution stopped; no retry or change to test limits. Logs show which gates ran. Any timeout's standalone measurement, when required by R2, is in timeout-alone-r2.txt.`:'All gates 1–7 passed in order at the final head; feat/p6c-c1 was pushed immediately after gate 7 and its remote head was verified. Only the three released browser files ran once, after push. There is no PR or merge.';
const readme=`# P6-C C1 — ${result.verdict}\n\nHead: ${head}\nFinal tested tree: ${tree}\nBase: ${base}\nTests-only commit/tree: debbec7a3d80ed9732bb28023437d25f917d2999 / 89c71ce12f09879d6ffaff66852f76478ee155d7\nOriginal product commit/tree: c6a9bdcc132d392311dd26d6cabece584087ce83 / c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f\nFix1 is the third commit (see fix-commit.json).\nTester: Codex Builder on TanTran-TUFLaptop\nUTC: ${result.date}\nBranch: feat/p6c-c1\n\nOwner decisions: “Duyệt plan, làm C1”; “Duyệt spec P6-C”; “Giữ một PR C1”. The size decision is resolved: keep one C1 PR. The Builder does not open it.\n\n${execution}\n\n## Exact-head R2 checks\n\n| Run | Command | Exit | Duration |\n|---|---|---:|---:|\n${table}\n\n## Measured results\n\n${measured}\n\nRED was measured once: 428 failed, 5049 passed (5477), 57 failing files. R2 accepts the difference from the cloud's 430/5047 and 60 files. The three new files had the released 17/18, 22/33 and 11/11 failures. Initial targeted GREEN: 62/62. Fix1 targeted item-records and upgrade-v18: 20/20, including all five C1_P06 error-reference rows. D306 was 962 ms in that targeted run; save size 712379 bytes, under the unchanged 1048576-byte cap. The timeout remains 5000 ms.\n\nProduction initial download, independently gzipped actual HTML/static JS/linked CSS: ${budget?.gzipDefault??'not measured'} bytes (limit 250000). Details and asset hashes are in first-download.json when available; built-index-html.txt is the raw build entry. Dynamic imports are excluded.\n\n## Scope and history\n\nThe original test and product trees matched the supplied patches. R2 fix1 changes two allowed files and produces bd664c60f6efc1bdd73b5175298b494fd3cde7e1. It removes repeated whole-item-list scans on successful loads; rejected states retain the first bad-row reference by replaying row placement. No existing assertion, timeout, save-size cap, accepted state, error or worker setting was changed. R2 expressly states C1_P06 needs no RED because it protects existing behavior; the prior D306 timeout is the measured regression.\n\nHOLD 1 was the Orchestrator's incomplete Step 0 reason list, resolved by R1. HOLD 2 was correct: gate 6 at c6a9bdcc had 5509 passed and D306 timed out. R2 identifies the product cause and releases fix1. Both HOLDs are preserved in their folders and are not failed Builder repair attempts. Evidence-script repair: 1/1 used before R1 (review.cjs JSON fragments). No further script failure. Test-fixture repair: 0/1 used. No product edits beyond the supplied three patches.\n\nC1 adds 33 definitions, empty NPC condition state and a weekly shelf, storage 20, inventory-first atomic gear return and the v19 → v20 upgrade. New items remain unavailable through current recipes, market, weekly finds and shop commands. Step 0 records all changed existing tests and the twelve released reasons. Correction 1 is applied.\n\nNo PR, merge, force, amend, stash, reset, clean, execution-policy bypass, extra worktree, dependency install, full smoke or 500-seed guard run was performed during R2. Ordinary fixed guard tests remain part of npm test. Secret scan covers all added source lines. No trace.zip or email address is in this packet; all files are below 5 MB. SHA256SUMS.txt was read back with sha256sum -c. UTF-8 owner quotes and arrows were checked after writing. Commit messages are UTF-8, LF, no BOM.\n\nMain checkout and feat-city-navigation-windows remain untouched. p6c-c1 is retained with its install and build outputs for review. No deletion; storage reclaimed 0 bytes. This local delivery is for the Orchestrator to commit as §6 evidence on the docs branch. Cloud full smoke and independent Codex Cloud G4 review remain with the Orchestrator's workflow.\n\nNext action (under 2 minutes): open this README, then hand the exact pushed head and this packet to the cloud Tester and Reviewer.\n`;
const finalReadme=readme.replace('## Scope and history','Browser collection discrepancy: the exact three requested paths collect 105 tests in this checkout, while the briefs cite 121. The command and complete output are preserved in browser-r2.txt; no filter, skip, retry, project, timeout or test was changed to alter that count. The measured browser result above is the one reported.\n\n## Scope and history');
fs.writeFileSync(path.join(dest,'README.md'),finalReadme,'utf8');
fs.writeFileSync(path.join(dest,'results.json'),JSON.stringify(result,null,2)+'\n','utf8');
fs.writeFileSync(path.join(dest,'git-state.txt'),scrub(`Head: ${head}\nTree: ${tree}\nCommits (no author data):\n${commits}\nStatus:\n${git(['status','--short'])}\nWorktrees:\n${git(['worktree','list','--porcelain'])}\nDiff stat:\n${git(['diff','--stat',base+'...HEAD'])}`),'utf8');
function put(name,text){
  const bytes=Buffer.from(scrub(text),'utf8');
  if(bytes.length<5_000_000){fs.writeFileSync(path.join(dest,name),bytes);return;}
  let pos=0,n=1;while(pos<bytes.length){let end=Math.min(pos+4_000_000,bytes.length);while(end<bytes.length&&(bytes[end]&0xc0)===0x80)end--;fs.writeFileSync(path.join(dest,`${name}.part-${n++}.txt`),bytes.subarray(pos,end));pos=end;}
}
for(const r of runs){put(r.name+'.txt',fs.readFileSync(path.join(root,r.name+'.log'),'utf8'));put(r.name+'.result.json',JSON.stringify(r,null,2)+'\n');}
for(const name of ['brief.md','plan.md','spec.md','p6c-c1-tests.patch','p6c-c1-product.patch','p6c-c1-fix1.patch','progress.md','secret-scan.json','push-proof.json','test-commit.json','feat-commit.json','fix-commit.json','commit-test.txt','commit-feat.txt','commit-fix.txt','run.cjs','r1-step0.cjs','r2-prepare.cjs','red-audit.cjs','commit.cjs','gates.cjs','budget.cjs','finish-r2.cjs','review.cjs','browser-preflight.cjs']){
  const src=path.join(root,name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
if(hold)for(const name of ['brief-r1.md','brief-r2.md','step-0.md','step-0.json','red-audit.json','patch-review.md','fix1-step-0.md','first-download.json','built-index-html.txt']){
  const src=path.join(root,'part-1',name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
const historical=path.join(dest,'HOLD-2.md');
if(!hold&&fs.existsSync(historical)){
  const old=fs.readFileSync(historical,'utf8');
  if(!old.startsWith('Resolved by R2'))fs.writeFileSync(historical,'Resolved by R2 at '+head+'. Retained historical report; current status is README.md.\n\n'+old,'utf8');
}
const lastRun=path.join(cwd,'test-results/.last-run.json');if(fs.existsSync(lastRun))put('browser-last-run.json',fs.readFileSync(lastRun,'utf8'));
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
if(!back.includes('Giữ một PR C1')||!back.includes('→'))throw Error('UTF-8 read-back failed');
console.log(JSON.stringify({verdict:result.verdict,head,tree,files,totalBytes,checksumExit:check.status,folder:dest}));
