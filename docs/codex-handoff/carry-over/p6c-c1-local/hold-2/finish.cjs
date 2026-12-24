const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const root = __dirname;
const mode = process.argv[2] ?? 'complete';
const reason = process.argv.slice(3).join(' ');
const dest = path.join(root, mode === 'complete' ? 'part-1' : 'hold-2');
fs.mkdirSync(dest,{recursive:true});
const scrub = s => s.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[redacted-email]');
function git(args) {
  const r=cp.spawnSync('git',args,{cwd,encoding:'utf8',windowsHide:true,maxBuffer:5_000_000});
  if(r.status!==0)throw Error(`git ${args.join(' ')} exit ${r.status}`);
  return r.stdout;
}
const head=git(['rev-parse','HEAD']).trim(),tree=git(['rev-parse','HEAD^{tree}']).trim();
const stages=['install','red-r1','red-typecheck-r1','green-targeted-r1',...Array.from({length:7},(_,i)=>`gate-${i+1}-r1`),'push-r1','browser-r1'];
const runs=stages.flatMap(name=>{
  const file=path.join(root,name+'.result.json');
  if(!fs.existsSync(file))return [];
  const result=JSON.parse(fs.readFileSync(file,'utf8'));
  const log=fs.readFileSync(path.join(root,name+'.log'),'utf8');
  const lines=log.split(/\r?\n/).filter(s=>/Test Files|^\s+Tests\s+\d|^\s*\d+ (?:passed|failed)|P7DESC_D306_SAVE_SIZE_BYTES=|^ℹ (?:tests|pass|fail|duration_ms)/.test(s));
  return [{...result,summary:lines}];
});
const commits=git(['log','--format=%H%x09%T%x09%s','e83a1512ce24fe08d85aaab5c0a4754d6d46a748..HEAD']);
const gitState=`Head: ${head}\nTree: ${tree}\nCommits (no author data):\n${commits}\nStatus:\n${git(['status','--short'])}\nWorktrees:\n${git(['worktree','list','--porcelain'])}\nDiff stat:\n${git(['diff','--stat','e83a1512ce24fe08d85aaab5c0a4754d6d46a748...HEAD'])}`;
const entry=name=>runs.find(r=>r.name===name);
const downloadFile=path.join(root,'part-1/first-download.json');
const budget=fs.existsSync(downloadFile)?JSON.parse(fs.readFileSync(downloadFile,'utf8')):null;
const required=[...Array.from({length:7},(_,i)=>`gate-${i+1}-r1`),'green-targeted-r1','push-r1','browser-r1'];
const pass=required.every(n=>entry(n)?.exitCode===0)&&tree==='c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f'&&commits.trim().split('\n').length===2&&git(['status','--porcelain']).trim()===''&&budget?.pass===true;
const metadata={verdict:mode==='complete'&&pass?'BUILDER CHECKS PASS':'HOLD',reason,head,tree,testsTree:'89c71ce12f09879d6ffaff66852f76478ee155d7',base:'e83a1512ce24fe08d85aaab5c0a4754d6d46a748',date:new Date().toISOString(),runs,budget};
if(mode==='complete'&&!pass){console.log('Required evidence incomplete; use HOLD packet.');process.exit(1);}
const table=runs.map(r=>`| ${r.name} | ${r.command} | ${r.exitCode} | ${r.seconds} s |`).join('\n');
const summaries=runs.map(r=>`${r.name}:\n${r.summary.join('\n')}`).join('\n\n');
const readme=`# P6-C C1 — ${metadata.verdict}\n\nHead: ${head}\nTested tree: ${tree}\nTests-only commit/tree: debbec7a3d80ed9732bb28023437d25f917d2999 / 89c71ce12f09879d6ffaff66852f76478ee155d7\nBase: ${metadata.base}\nTester: Codex Builder on TanTran-TUFLaptop\nUTC: ${metadata.date}\nBranch: feat/p6c-c1\n\n${reason}\n\nOwner approvals quoted in the plan: “Duyệt plan, làm C1” and “Duyệt spec P6-C”. R1 releases twelve Step 0 reasons. HOLD 1 was an Orchestrator brief defect and does not count as a failed attempt.\n\n| Run | Command | Exit | Duration |\n|---|---|---:|---:|\n${table}\n\n## Measured results\n\n${summaries}\n\nRED was run once: 428 failed and 5049 passed (5477), 57 failing files. These differ from the cloud reference 430/5047 and 60 files; the three new-file failure counts match 17/18, 22/33 and 11/11. No RED timeout or unhandled error. Both measured logs and this discrepancy are preserved. GREEN targeted is 62/62; exact-head complete unit total is recorded above.\n\nProduction initial download gzip bytes: ${budget?.gzipDefault ?? 'not measured'} (limit 250000); method and raw file sizes/hashes in first-download.json. The maximal 100-NPC save measurement is in gate-6-r1.txt. No extra 500-seed guard run or full browser smoke was run on TUF. The ordinary fixed guard tests remain part of npm test.\n\n## Scope and delivery\n\n33 definitions, new empty condition state and shelf, storage 20, atomic inventory-first gear return and v19 → v20 upgrade are covered. New items remain unavailable through recipes, market, weekly finds or shop commands in C1. Correction 1 is applied. No product or test-fixture repair was required. Evidence-script repair allowance 1/1 was consumed before R1 by review.cjs JSON-fragment parsing; no further script failure occurred. Commit messages were written and read as UTF-8, LF, no BOM.\n\nBoth commits and Git trees match the supplied patches. Gates 1–7 run in order at the feature head; the branch is pushed immediately after their success and the remote head is verified. Secret-pattern scan is in secret-scan.json. There is no PR and no merge. The owner decides the PR boundary because the patch exceeds about 1500 changed lines excluding fixtures. Cloud Tester full smoke and independent Codex Cloud G4 review remain outside this Builder delivery. This local folder is for the Orchestrator to commit on the docs branch before G5; it is not itself committed §6 evidence.\n\nRetained environments: main checkout and feat-city-navigation-windows untouched; p6c-c1 kept with its install and build outputs for resumption/review. No deletion; storage reclaimed 0 bytes. No stash, reset, clean, force, amend, execution-policy bypass or trace.zip copied.\n\nNext action (under 2 minutes): open this README and select the C1 PR boundary before handing this exact head to the cloud Tester and Reviewer.\n`;
const finalReadme = mode === 'complete' ? readme : readme
  .replace('Production initial download gzip bytes: not measured (limit 250000); method and raw file sizes/hashes in first-download.json. The maximal 100-NPC save measurement is in gate-6-r1.txt.', 'Production initial download: not measured because gate 7/build was not reached. D306 timed out in the full suite; no isolated re-run was attempted. The unchanged test budget is 5000 ms and the unchanged save-size limit is 1 MiB.')
  .replace('Gates 1–7 run in order at the feature head; the branch is pushed immediately after their success and the remote head is verified.', 'Gates 1–5 passed in order at the feature head. Gate 6 failed with the single D306 timeout. Gate 7, push and the three browser files were not run. Both commits remain local on feat/p6c-c1. No completion or cloud success is claimed.')
  .replace('Next action (under 2 minutes): open this README and select the C1 PR boundary before handing this exact head to the cloud Tester and Reviewer.', 'Next action (under 2 minutes): read the D306 failure in gate-6-r1.txt and issue an Orchestrator release for the timing/environment assumption. The doubtful assumption is that the maximal 100-NPC/14-piece D306 workload fits its existing 5000 ms timeout while the full suite runs on TUF. No timeout, assertion, threshold or worker setting was changed.');
fs.writeFileSync(path.join(dest,'README.md'),finalReadme,'utf8');
fs.writeFileSync(path.join(dest,'results.json'),JSON.stringify(metadata,null,2)+'\n','utf8');
fs.writeFileSync(path.join(dest,'git-state.txt'),scrub(gitState),'utf8');
function put(name,content){
  const bytes=Buffer.isBuffer(content)?content:Buffer.from(scrub(content),'utf8');
  if(bytes.length<5_000_000){fs.writeFileSync(path.join(dest,name),bytes);return;}
  let pos=0,n=1;
  while(pos<bytes.length){let end=Math.min(pos+4_000_000,bytes.length);while(end<bytes.length&&(bytes[end]&0xc0)===0x80)end--;fs.writeFileSync(path.join(dest,`${name}.part-${n++}.txt`),bytes.subarray(pos,end));pos=end;}
}
for(const run of runs){put(run.name+'.txt',fs.readFileSync(path.join(root,run.name+'.log'),'utf8'));put(run.name+'.result.json',fs.readFileSync(path.join(root,run.name+'.result.json'),'utf8'));}
for(const name of ['brief.md','plan.md','spec.md','p6c-c1-tests.patch','p6c-c1-product.patch','progress.md','secret-scan.json','push-proof.json','test-commit.json','feat-commit.json','commit-test.txt','commit-feat.txt','run.cjs','r1-step0.cjs','red-audit.cjs','commit.cjs','gates.cjs','budget.cjs','finish.cjs','review.cjs']){
  const src=path.join(root,name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
if(mode!=='complete')for(const name of ['brief-r1.md','step-0.md','step-0.json','red-audit.json','patch-review.md','first-download.json','built-index-html.txt']){
  const src=path.join(root,'part-1',name);if(fs.existsSync(src))put(name,fs.readFileSync(src,'utf8'));
}
const lastRun=path.join(cwd,'test-results/.last-run.json');
if(fs.existsSync(lastRun))put('browser-last-run.json',fs.readFileSync(lastRun,'utf8'));
let sums='';let count=0,total=0;
for(const name of fs.readdirSync(dest).sort()){
  if(name==='SHA256SUMS.txt'||name==='SHA256SUMS-check.txt')continue;
  const full=path.join(dest,name);if(!fs.statSync(full).isFile())continue;
  const bytes=fs.readFileSync(full);
  if(bytes.length>=5_000_000||name==='trace.zip')throw Error('Forbidden delivery file '+name);
  if(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(bytes.toString('utf8')))throw Error('Email in '+name);
  if(bytes[0]===0xef&&bytes[1]===0xbb&&bytes[2]===0xbf)throw Error('Unexpected evidence BOM '+name);
  sums+=`${crypto.createHash('sha256').update(bytes).digest('hex')}  ${name}\n`;count++;total+=bytes.length;
}
fs.writeFileSync(path.join(dest,'SHA256SUMS.txt'),sums,'utf8');
const check=cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe',['-c','SHA256SUMS.txt'],{cwd:dest,encoding:'utf8',windowsHide:true});
fs.writeFileSync(path.join(dest,'SHA256SUMS-check.txt'),`${check.stdout}${check.stderr}\nExit: ${check.status}\n`,'utf8');
console.log(check.stdout);
if(check.status!==0)throw Error('SHA256SUMS read-back failed');
const readBack=fs.readFileSync(path.join(dest,'README.md'),'utf8');
if(!readBack.includes('Duyệt plan, làm C1')||!readBack.includes('→'))throw Error('UTF-8 round trip failed');
console.log(JSON.stringify({verdict:metadata.verdict,head,tree,files:count,totalBytes:total,checksumExit:check.status,folder:dest}));
