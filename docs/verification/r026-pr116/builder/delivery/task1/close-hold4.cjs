const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const crypto = require('node:crypto');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/r026/delivery';
const log = path.join(delivery,'task1/hold4-state.txt');
if(fs.existsSync(log))throw Error('Handoff already recorded');
function git(args){
  fs.appendFileSync(log,`UTC start: ${new Date().toISOString()}\nCommand: ${JSON.stringify(['git',...args])}\n`);
  const r=cp.spawnSync('git',args,{cwd:root,windowsHide:true,encoding:'utf8',maxBuffer:8*1024*1024});
  fs.appendFileSync(log,`STDOUT:\n${r.stdout||''}\nSTDERR:\n${r.stderr||''}\nExit code: ${r.status}\nUTC end: ${new Date().toISOString()}\n`);
  if(r.error||r.status!==0)throw r.error||Error('Read-only handoff command failed');
  return r.stdout.trim();
}
const head=git(['rev-parse','HEAD']),tree=git(['rev-parse','HEAD^{tree}']);
fs.writeFileSync(log,`HEAD: ${head}\nTree: ${tree}\nHOLD 4 handoff only\n`+fs.readFileSync(log,'utf8'));
git(['branch','--show-current']);git(['status','--porcelain=v1']);git(['diff','--stat','origin/main','HEAD']);
const readme=fs.readFileSync(path.join(delivery,'README.md'),'utf8');
fs.writeFileSync(path.join(delivery,'README.md'),'# Current disposition — HOLD 4: existing-test allowlist conflict\n\nRelease 3 was accepted and the authorized corrected Task 1 RED rerun matched exactly: two count failures / four behavior passes. No unexpected runtime failure occurred. Subsequent source inspection found four existing cases in character-life-command.test.ts tied to the exported handlers that D2 replaces. Retargeting these cases to the internal handlers requires an explicit allowlist amendment; see task1/existing-test-scope.md. No production code or outside-allowlist file changed. No GREEN, Task 2, gates, smoke, bundle, commit or push.\n\n'+readme);
fs.appendFileSync(path.join(delivery,'progress.md'),'\nRelease 3: corrected RED rerun verified exactly 2 failures / 4 passes.\nTask 1: HOLD — D2 conflicts with four existing dispatcher test cases outside allowlist; proposed narrow test-only adjustment recorded, no production implementation.\n');
for(const f of ['run-builder-release3.cjs','release3-tasks.cjs','close-hold4.cjs'])fs.copyFileSync(path.join(delivery,'..',f),path.join(delivery,'task1',f));
fs.copyFileSync(path.join(delivery,'SHA256SUMS.txt'),path.join(delivery,'SHA256SUMS-release2.txt'));
const files=[];function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(p!==path.join(delivery,'SHA256SUMS.txt'))files.push(p);}}walk(delivery);
const rows=files.sort().map(p=>{const b=fs.readFileSync(p);if(/\.(md|txt|cjs|mjs)$/.test(p))new TextDecoder('utf-8',{fatal:true}).decode(b);return crypto.createHash('sha256').update(b).digest('hex')+'  '+path.relative(delivery,p).replaceAll('\\','/');});
fs.writeFileSync(path.join(delivery,'SHA256SUMS.txt'),rows.join('\n')+'\n','utf8');
console.log(fs.readFileSync(log,'utf8'));
console.log('HOLD 4 evidence preserved; no implementation, test retry, commit or push.');
