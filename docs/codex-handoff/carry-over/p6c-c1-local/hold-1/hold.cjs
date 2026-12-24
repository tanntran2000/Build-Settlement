const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const crypto = require('node:crypto');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const dest = path.join(__dirname, 'hold-1');
fs.mkdirSync(dest, { recursive: true });
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 30_000_000 });
  if (r.status !== 0) throw Error(`git ${args.join(' ')}: ${r.status}`);
  return r.stdout;
}
const head = git(['rev-parse', 'HEAD']).trim();
const tree = git(['rev-parse', 'HEAD^{tree}']).trim();
const status = git(['status', '--short']);
const testPatch = fs.readFileSync(path.join(__dirname, 'p6c-c1-tests.patch'), 'utf8');
const blocks = testPatch.split(/(?=^diff --git )/m).filter(Boolean);
const findings = [];
const selected = new Set(['packages/core/src/__tests__/catalog-data.test.ts', 'packages/core/src/__tests__/items-catalog.test.ts', 'packages/core/src/__tests__/recipes-catalog.test.ts', 'packages/core/src/condition/__tests__/npc-condition-data.test.ts']);
for (const block of blocks) {
  const file = block.match(/^diff --git a\/(.*?) b\/(.*?)$/m)[2];
  if (!selected.has(file)) continue;
  const base = git(['show', `origin/main:${file}`]).split('\n');
  let oldLine = 0, newLine = 0, active = false;
  const changes = [];
  for (const line of block.split('\n')) {
    const h = line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (h) { oldLine = +h[1]; newLine = +h[2]; active = true; continue; }
    if (!active) continue;
    if (line.startsWith('-')) {
      if (base[oldLine - 1] !== line.slice(1)) throw Error(`Base mismatch ${file}:${oldLine}`);
      changes.push(`- before ${file}:${oldLine}: ${line.slice(1)}`); oldLine++;
    } else if (line.startsWith('+')) { changes.push(`+ after ${file}:${newLine}: ${line.slice(1)}`); newLine++; }
    else if (line.startsWith(' ')) { oldLine++; newLine++; }
  }
  findings.push(`## ${file}\n\n${changes.join('\n')}\n`);
}
const report = `# HOLD 1 — Step 0 scope conflict\n\nDate: ${new Date().toISOString()}\nEnvironment: TanTran-TUFLaptop (922c2540-1fc9-4c9c-81c6-851f8b3b8b7d).\nBranch: feat/p6c-c1\nHead: ${head}\nTree: ${tree}\nBase: e83a1512ce24fe08d85aaab5c0a4754d6d46a748\n\nThe brief at 5b1602c3ad61cd1860468018f331e34ee430d9de, Step 0, line 14 restricts changed existing tests to four reasons: ruleset 19 to 20; items.drugShelf and seven condition keys in full-state comparisons; storage 10 to 20; returned gear inventory before storage. It explicitly requires HOLD for any other reason.\n\nThe supplied tests patch also changes existing catalog assertions for the 33 new definitions, material building filters, CRAFT_TRIAL fees and slots, and NPC condition catalog data. These changes follow the approved C1 plan (Decisions 1–3 and Correction 1), but their reasons exceed the brief's narrower four-reason list. I cannot silently expand that list. No assertion is claimed to be a product defect.\n\nConcrete examples (all verified against origin/main):\n1. items-catalog.test.ts line 17: all consumable names -> first eight names only; line 18: all materials count 15 -> building-backed materials count 15. Reason: adding 33 catalog definitions.\n2. recipes-catalog.test.ts lines 114–115: old CRAFT_TRIAL hash and equality -> old shape hash plus expanded slots, fixed fees and brew list. Reason: C1 catalog extensions under Correction 1.\n3. catalog-data.test.ts line 162: old whole ITEM_CATALOG hash -> hash of filtered old entries plus new whole hash. Reason: 33 definitions.\n\nExecution stopped before applying either patch. RED, GREEN, unit gates and browser tests: NOT RUN. No build. No push, PR, merge, fixture repair, stash, reset, clean, amend, force or deletion.\nExpected tests tree: 89c71ce12f09879d6ffaff66852f76478ee155d7 (not reached).\nExpected combined tree: c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f (not reached).\n\nCompleted setup: fetch exit 0; full brief, plan including Correction 1 and spec read; worktrees listed; origin/main verified; exactly one requested worktree created; npm ci exit 0 (181 packages, 0 vulnerabilities). Main checkout and feat-city-navigation-windows retained untouched. p6c-c1 retained for resumption. Storage reclaimed: 0 bytes.\n\nEvidence-script repair 1/1: initial review.cjs tried JSON.parse on individual added lines of modified catalog-golden.json, which are fragments, and failed once. Repair reconstructs each full JSON fixture from its base plus hunks before parsing. No test or product file changed. No test-fixture repair used.\n\nNext action (under 2 minutes): read the listed before/after changes and revise the Step 0 release to explicitly include the C1 catalog and validation-test adaptations, if intended.\n`;
fs.writeFileSync(path.join(dest, 'HOLD.md'), report.replace('items-catalog.test.ts line 17:', 'items-catalog.test.ts line 18:').replace('names only; line 18:', 'names only; line 19:'), 'utf8');
fs.writeFileSync(path.join(dest, 'step-0-conflicts.txt'), findings.join('\n'), 'utf8');
fs.writeFileSync(path.join(dest, 'git-state.txt'), `Head: ${head}\nTree: ${tree}\nStatus:\n${status}\nOrigin/main: ${git(['rev-parse', 'origin/main'])}\nWorktrees:\n${git(['worktree', 'list', '--porcelain'])}`, 'utf8');
for (const name of ['brief.md', 'plan.md', 'spec.md', 'p6c-c1-tests.patch', 'p6c-c1-product.patch', 'install.log', 'install.result.json', 'progress.md', 'setup.cjs', 'read.cjs', 'review.cjs', 'run.cjs', 'hold.cjs']) fs.copyFileSync(path.join(__dirname, name), path.join(dest, name));
let sums = '';
for (const name of fs.readdirSync(dest).sort()) {
  if (name === 'SHA256SUMS.txt' || name === 'SHA256SUMS-check.txt') continue;
  const bytes = fs.readFileSync(path.join(dest, name));
  if (bytes.length >= 5_000_000) throw Error(`Oversize ${name}`);
  if (name === 'trace.zip') throw Error('Forbidden trace');
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(bytes.toString('utf8'))) throw Error(`Email in ${name}`);
  sums += `${crypto.createHash('sha256').update(bytes).digest('hex')}  ${name}\n`;
}
fs.writeFileSync(path.join(dest, 'SHA256SUMS.txt'), sums, 'utf8');
const check = cp.spawnSync('C:/Program Files/Git/usr/bin/sha256sum.exe', ['-c', 'SHA256SUMS.txt'], { cwd: dest, encoding: 'utf8', windowsHide: true });
fs.writeFileSync(path.join(dest, 'SHA256SUMS-check.txt'), `${check.stdout}${check.stderr}\nExit: ${check.status}\n`, 'utf8');
console.log(check.stdout);
if (check.status !== 0) throw Error('sha256sum -c failed');
console.log(JSON.stringify({ verdict: 'HOLD', head, tree, status, folder: dest, checksumExit: check.status }));
