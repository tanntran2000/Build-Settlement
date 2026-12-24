const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const dir = __dirname;
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 30_000_000, windowsHide: true });
  if (r.status !== 0) throw Error(r.stderr);
  return r.stdout;
}
for (const [name, rev, file] of [
  ['brief.md', '5b1602c3ad61cd1860468018f331e34ee430d9de', 'docs/codex-handoff/carry-over/briefs/p6c-c1-tuf.md'],
  ['plan.md', '7a1e25cf42f213a10a9d941887c88a49f94c5cf8', 'docs/superpowers/plans/2026-12-24-p6c-adult-items.md'],
  ['spec.md', '7a1e25cf42f213a10a9d941887c88a49f94c5cf8', 'docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md'],
  ['p6c-c1-tests.patch', '5b1602c3ad61cd1860468018f331e34ee430d9de', 'docs/codex-handoff/carry-over/p6c-c1-local/p6c-c1-tests.patch'],
  ['p6c-c1-product.patch', '5b1602c3ad61cd1860468018f331e34ee430d9de', 'docs/codex-handoff/carry-over/p6c-c1-local/p6c-c1-product.patch'],
]) {
  const text = git(['show', `${rev}:${file}`]);
  fs.writeFileSync(path.join(dir, name), text, 'utf8');
  console.log(`${name}: ${text.split('\n').length} lines, ${Buffer.byteLength(text)} bytes`);
}
fs.writeFileSync(path.join(dir, 'progress.md'), '# SDD ledger — plan: docs/superpowers/plans/2026-12-24-p6c-adult-items.md\n\nEnvironment: TanTran-TUFLaptop (922c2540-1fc9-4c9c-81c6-851f8b3b8b7d).\nBase: e83a1512ce24fe08d85aaab5c0a4754d6d46a748.\nWorktrees listed before exactly one creation; main checkout and feat-city-navigation-windows untouched.\nRuling: the explicit handoff governs execution: C1 only, two commits, no extra reviewer, no PR, no cleanup, no full smoke or guard bot on TUF. Cloud review remains G4.\nPre-flight: C1.1 defines item slots, item pools, returnItems and shelf; C1.2 consumes these for NPC conditions and save upgrade. Correction 1 defers recipe rows and refreshes the shelf each End Week.\n', 'utf8');
console.log(git(['status', '--short']));
