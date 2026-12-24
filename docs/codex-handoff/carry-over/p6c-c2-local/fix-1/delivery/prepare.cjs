const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const dir = __dirname;
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const ref = '5eca89324cd66ee34e535e941bc73e4202d91536';
const sources = [
  ['docs/codex-handoff/carry-over/briefs/p6c-c2-fix1-tuf.md', 'brief.md'],
  ['docs/codex-handoff/carry-over/p6c-c2-local/fix-1/p6c-c2-fix1-tests.patch', 'p6c-c2-fix1-tests.patch'],
  ['docs/codex-handoff/carry-over/p6c-c2-local/fix-1/p6c-c2-fix1-product.patch', 'p6c-c2-fix1-product.patch'],
];
const copied = [];
for (const [source, name] of sources) {
  const r = cp.spawnSync('git', ['show', `${ref}:${source}`], { cwd: wt, shell: false, encoding: null, windowsHide: true });
  if (r.error || r.status !== 0) throw Error(`Export failed: ${source}, exit ${r.status}`);
  const destination = path.join(dir, name);
  if (fs.existsSync(destination)) throw Error(`Export destination already exists: ${name}`);
  fs.writeFileSync(destination, r.stdout);
  const saved = fs.readFileSync(destination);
  if (!saved.equals(r.stdout)) throw Error(`Export byte mismatch: ${name}`);
  copied.push({ name, source, sourceCommit: ref, bytes: saved.length, sha256: crypto.createHash('sha256').update(saved).digest('hex'), byteExact: true });
  console.log(`===== ${name} =====\n${saved.toString('utf8')}`);
}
const timing = fs.readFileSync(path.join(dir, '..', 'end-week-timing.mjs'));
fs.writeFileSync(path.join(dir, 'end-week-timing.mjs'), timing);
copied.push({ name: 'end-week-timing.mjs', source: 'unchanged original C2 evidence script', bytes: timing.length, sha256: crypto.createHash('sha256').update(timing).digest('hex') });
fs.writeFileSync(path.join(dir, 'artifact-integrity.json'), JSON.stringify({ utc: new Date().toISOString(), method: 'git show via spawnSync argument array, shell:false; raw buffer copied and verified byte-equal', copied }, null, 2) + '\n');
