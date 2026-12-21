'use strict';
// Artifact verification and read-only Git checks. Never invokes the gameplay runner.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const root = __dirname;
const repo = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const base = '618a0e9372e9496bcb6b5d7858adf40031d12794';
const commands = [];
function git(args, cwd = repo) {
 const r = cp.spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
 commands.push({ utc: new Date().toISOString(), cwd, args, exit: r.status, output: r.stdout, stderr: r.stderr });
 assert.equal(r.status, 0, JSON.stringify(commands.at(-1)));
 return r.stdout;
}
const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const allowlist = read('allowlist.json'), config = read('p7e-e3-run.json');
assert.deepEqual(config.allowlist, allowlist);
assert.equal(allowlist.length, 24); assert.equal(new Set(allowlist).size, allowlist.length);
assert.equal(config.base, base);
assert.equal(config.branch, 'feat/p7e-e3-ntr-commands');
assert.equal(config.worktree, 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3');
assert.equal(config.delivery, 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3/delivery/runner');
assert.equal(config.quietMeanMax, 30); assert.equal(config.quietPeakMax, 50);
assert.equal(fs.existsSync(config.worktree), false);
assert.equal(fs.existsSync(config.delivery), false);
assert.equal(git(['rev-parse', 'origin/main']).trim(), base);
assert.equal(git(['rev-parse', 'HEAD']).trim(), '663446807cbae2acd9fcf41391b8e694f3754beb');
assert.equal(git(['branch', '--show-current']).trim(), 'docs/worktree-storage-rules');
assert.equal(git(['status', '--porcelain']), '');
const wt = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2';
assert.equal(git(['rev-parse', 'HEAD'], wt).trim(), 'cba2b674e709cfb26cd7ca76d80d25b40fe41375');
assert.equal(git(['status', '--porcelain'], wt), '');
git(['merge-base', '--is-ancestor', 'HEAD', 'origin/main'], wt);
git(['worktree', 'list', '--porcelain']);
const bindings = {};
for (const [label, ref] of [
 ['plan', 'origin/docs/p7-npc-design:docs/superpowers/plans/2026-12-17-p7e-ntr-route.md'],
 ['spec', 'origin/docs/p7-npc-design:docs/superpowers/specs/2026-12-17-p7e-ntr-route-design.md'],
 ['oracle', 'origin/main:packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'],
]) {
 const bytes = cp.execFileSync('git', ['show', ref], { cwd: repo, windowsHide: true, maxBuffer: 64 * 1024 * 1024 });
 bindings[label] = { ref, blob: git(['rev-parse', ref]).trim(), bytes: bytes.length, sha256: sha(bytes) };
}
assert.equal(bindings.plan.sha256, '54483fd853530257baa9a81db390b9607c70fc086044699ea23cdf90bcfd35bb');
assert.equal(bindings.oracle.sha256, '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834');
const required = ['STEP0-HOLD.md', 'allowlist.json', 'BEFORE-AFTER.md', 'DETERMINISM.md', 'LINE-ESTIMATE.md', 'README.md', 'p7e-e3-run.json'];
for (const name of required) assert(fs.existsSync(path.join(root, name)), name);
const files = fs.readdirSync(root).filter(name => fs.statSync(path.join(root, name)).isFile() && !['SHA256SUMS.txt', 'FINAL-VERIFICATION.json'].includes(name));
const textChecks = [];
for (const name of files) {
 const bytes = fs.readFileSync(path.join(root, name));
 const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
 assert(!text.startsWith('\ufeff'), name + ': unexpected BOM');
 assert(!text.includes('\r'), name + ': CR detected');
 assert(!text.endsWith('\n\n'), name + ': blank final line');
 textChecks.push({ name, bytes: bytes.length, sha256: sha(bytes) });
}
const report = { utc: new Date().toISOString(), stage: 'Step 0 artifacts only', result: 'verified',
 model: 'gpt-6.1-sol', effort: 'xhigh', base, proposedPaths: allowlist.length,
 runnerInvoked: false, productTestsRun: false, worktreeCreated: false, deletionPerformed: false,
 reclaimedBytes: 0, bindings, commands, textChecks };
fs.writeFileSync(path.join(root, 'FINAL-VERIFICATION.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
const manifestFiles = [...files, 'FINAL-VERIFICATION.json'].sort();
const manifest = manifestFiles.map(name => sha(fs.readFileSync(path.join(root, name))) + '  ' + name).join('\n') + '\n';
fs.writeFileSync(path.join(root, 'SHA256SUMS.txt'), manifest, 'utf8');
for (const line of manifest.trimEnd().split('\n')) {
 const expected = line.slice(0, 64), name = line.slice(66);
 assert.equal(sha(fs.readFileSync(path.join(root, name))), expected, name);
}
console.log(JSON.stringify({ stage: report.stage, result: report.result, base, paths: allowlist.length, filesHashed: manifestFiles.length,
 allTextUtf8Lf: true, runnerInvoked: false, deletionPerformed: false, reclaimedBytes: 0, bindings }, null, 2));
