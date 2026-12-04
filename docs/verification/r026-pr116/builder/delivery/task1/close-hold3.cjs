const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const crypto = require('node:crypto');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/r026/delivery';
const log = path.join(delivery, 'task1/hold3-state.txt');
if (fs.existsSync(log)) throw Error('Handoff already recorded');
function git(args) {
  fs.appendFileSync(log, `UTC start: ${new Date().toISOString()}\nCommand: ${JSON.stringify(['git', ...args])}\n`);
  const r = cp.spawnSync('git', args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  fs.appendFileSync(log, `STDOUT:\n${r.stdout || ''}\nSTDERR:\n${r.stderr || ''}\nExit code: ${r.status}\nUTC end: ${new Date().toISOString()}\n`);
  if (r.error || r.status !== 0) throw r.error || Error('Read-only handoff command failed');
  return r.stdout.trim();
}
const head = git(['rev-parse','HEAD']), tree = git(['rev-parse','HEAD^{tree}']);
fs.writeFileSync(log, `HEAD: ${head}\nTree: ${tree}\nHOLD 3 handoff only; no retry\n` + fs.readFileSync(log,'utf8'));
git(['branch','--show-current']);
git(['status','--porcelain=v1']);
git(['diff','--stat','origin/main','HEAD']);
git(['rev-parse','chore/deps-02-minimatch']);
for (const name of ['run-builder-release2.cjs','release2-preflight.cjs','task1-red.cjs','close-hold3.cjs']) fs.copyFileSync(path.join(delivery,'..',name),path.join(delivery,'task1',name));
fs.appendFileSync(path.join(delivery,'progress.md'), '\nTask 1: HOLD — RED has 3 failures, expected 2; fallen-city behavior fixture returns INVALID_STATE. No implementation or retry.\nTask 2: unresolved clone-count expectation N versus inferred N+4; no implementation decision.\n');
fs.copyFileSync(path.join(delivery,'SHA256SUMS.txt'),path.join(delivery,'SHA256SUMS-release1.txt'));
const files=[];
function walk(p) { for(const name of fs.readdirSync(p)) { const file=path.join(p,name); if(fs.statSync(file).isDirectory())walk(file); else if(file!==path.join(delivery,'SHA256SUMS.txt'))files.push(file); } }
walk(delivery);
const rows=files.sort().map(file=>{const b=fs.readFileSync(file);if(/\.(md|txt|cjs|mjs)$/.test(file))new TextDecoder('utf-8',{fatal:true}).decode(b);return crypto.createHash('sha256').update(b).digest('hex')+'  '+path.relative(delivery,file).replaceAll('\\','/');});
fs.writeFileSync(path.join(delivery,'SHA256SUMS.txt'), rows.join('\n')+'\n','utf8');
console.log(fs.readFileSync(log,'utf8'));
console.log('HOLD 3 evidence preserved; no retry, production edit, commit or push.');
