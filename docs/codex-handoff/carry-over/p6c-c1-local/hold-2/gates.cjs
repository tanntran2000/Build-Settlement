const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const base = 'e83a1512ce24fe08d85aaab5c0a4754d6d46a748';
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 5_000_000 });
  if (r.status !== 0) throw Error(`git ${args.join(' ')} exit ${r.status}: ${r.stderr}`);
  return r.stdout;
}
const head = git(['rev-parse','HEAD']).trim();
const tree = git(['rev-parse','HEAD^{tree}']).trim();
if (tree !== 'c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f' || git(['status','--porcelain']).trim()) throw Error('HOLD: wrong tree or dirty tracked workspace');
if (git(['ls-remote','origin','refs/heads/main']).split(/\s+/)[0] !== base) throw Error('HOLD: main moved');
const diff = git(['diff',base+'...HEAD','--']);
const added = diff.split('\n').filter(s => s.startsWith('+')&&!s.startsWith('+++'));
const patterns = [/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/, /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[A-Z0-9]{16})\b/, /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/];
const hits = added.filter(s=>patterns.some(p=>p.test(s)));
const scan = {head,tree,started:new Date().toISOString(),scope:'All added diff lines from the approved base through HEAD',rules:['private-key headers','GitHub and AWS credential formats','API secret formats'],matches:hits.length,exitCode:hits.length?1:0};
fs.writeFileSync(path.join(__dirname,'secret-scan.json'),JSON.stringify(scan,null,2)+'\n');
if(hits.length)throw Error('HOLD: credential-pattern finding (values suppressed)');
const stages = [
  ['gate-1-r1','git','diff','--check','origin/main...HEAD'],
  ['gate-2-r1','npm','run','lint'],
  ['gate-3-r1','npm','run','typecheck'],
  ['gate-4-r1','npm','run','check:architecture'],
  ['gate-5-r1','npm','run','test:architecture'],
  ['gate-6-r1','npm','test'],
  ['gate-7-r1','npm','run','build']
];
for (const args of stages) {
  console.log(`Starting ${args[0]} at ${new Date().toISOString()}`);
  const run = cp.spawnSync(process.execPath, [path.join(__dirname,'run.cjs'),...args], { cwd, windowsHide: true, stdio:'inherit' });
  if (run.status !== 0) { console.log(`HOLD: ${args[0]} exit ${run.status}`); process.exit(run.status ?? 1); }
}
if(git(['rev-parse','HEAD']).trim()!==head || git(['status','--porcelain']).trim())throw Error('HOLD: head or workspace changed during gates');
if(git(['ls-remote','origin','refs/heads/main']).split(/\s+/)[0]!==base)throw Error('HOLD: main moved during gates');
console.log('Gates 1–7 passed; pushing feat/p6c-c1 immediately.');
const pushed = cp.spawnSync(process.execPath,[path.join(__dirname,'run.cjs'),'push-r1','git','push','-u','origin','HEAD:refs/heads/feat/p6c-c1'],{cwd,windowsHide:true,stdio:'inherit'});
if(pushed.status!==0)process.exit(pushed.status??1);
const remote = git(['ls-remote','origin','refs/heads/feat/p6c-c1']).split(/\s+/)[0];
if(remote!==head)throw Error('HOLD: pushed remote head mismatch');
fs.writeFileSync(path.join(__dirname,'push-proof.json'),JSON.stringify({head,tree,remote,verifiedAt:new Date().toISOString()},null,2)+'\n');
console.log(`Pushed and verified ${remote}`);
