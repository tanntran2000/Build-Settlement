const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const root = 'C:/Users/ADMIN/Desktop/Thông tin/Build-Settlement';
const out = __dirname;
const commands = [];
function git(args, cwd = root, input) {
  const r = cp.spawnSync('git', args, { cwd, input, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, windowsHide: true });
  commands.push({ utc: new Date().toISOString(), cwd, command: ['git', ...args], exitCode: r.status, stdout: r.stdout || '', stderr: r.stderr || '' });
  if (r.status !== 0) throw Error(JSON.stringify(commands.at(-1)));
  return r.stdout.trim();
}
function requireCondition(value, message) { if (!value) throw Error(message); }
const required = ['STEP0-HOLD.md', 'allowlist.json', 'BEFORE-AFTER.md', 'VIEWS.md', 'E2E-PLAN.md', 'LINE-ESTIMATE.md', 'README.md', 'p7e-e4-run.json'];
for (const name of required) requireCondition(fs.existsSync(path.join(out, name)), 'Missing artifact ' + name);
const allow = JSON.parse(fs.readFileSync(path.join(out, 'allowlist.json'), 'utf8'));
const config = JSON.parse(fs.readFileSync(path.join(out, 'p7e-e4-run.json'), 'utf8'));
requireCondition(allow.length === 21 && new Set(allow).size === 21, 'Exact 21 unique paths required');
requireCondition(JSON.stringify(config.allowlist) === JSON.stringify(allow), 'Runner allowlist differs');
requireCondition(config.base === 'f2f0227d15939bf5ff252e469b48282f17339d89', 'Wrong base');
requireCondition(config.branch === 'feat/p7e-e4-ntr-ui', 'Wrong branch');
requireCondition(config.worktree === 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4', 'Wrong worktree');
requireCondition(config.delivery === 'C:/Users/ADMIN/.t3/local-drafts/p7e-e4/delivery/runner', 'Wrong delivery');
requireCondition(!fs.existsSync(config.worktree), 'Future E4 worktree unexpectedly exists');
requireCondition(!fs.existsSync(config.delivery), 'Unrun delivery/runner unexpectedly exists');
requireCondition(allow.every(p => /^(packages\/ui\/src\/|tests\/e2e\/)/.test(p) && !p.includes('..')), 'Unexpected edit scope');
const main = git(['rev-parse', 'origin/main']);
requireCondition(main === config.base, 'origin/main moved during preflight');
const tree = git(['rev-parse', 'origin/main^{tree}']);
const head = git(['rev-parse', 'HEAD']);
const branch = git(['symbolic-ref', '--short', 'HEAD']);
const status = git(['status', '--porcelain']);
requireCondition(head === '663446807cbae2acd9fcf41391b8e694f3754beb' && branch === 'docs/worktree-storage-rules' && status === '', 'Main checkout changed');
const worktrees = git(['worktree', 'list', '--porcelain']);
const housekeeping = JSON.parse(fs.readFileSync(path.join(out, 'HOUSEKEEPING.json'), 'utf8'));
for (const row of housekeeping.results) {
  requireCondition(git(['status', '--porcelain'], row.folder) === '', row.name + ' became dirty');
  requireCondition(git(['rev-parse', 'HEAD'], row.folder) === row.local.find(c => c.command.includes('HEAD^{tree}')).stdout.split('\n')[0], row.name + ' HEAD moved');
  git(['merge-base', '--is-ancestor', 'HEAD', 'origin/main'], row.folder);
  git(['merge-base', '--is-ancestor', row.branch, 'origin/main']);
}
const sources = JSON.parse(fs.readFileSync(path.join(out, 'source-index.json'), 'utf8'));
const blobChecks = [];
for (const [spec, source] of Object.entries(sources)) {
  const computed = git(['hash-object', '--stdin'], root, source.text);
  requireCondition(computed === source.blob, 'Committed source blob mismatch ' + spec);
  requireCondition(crypto.createHash('sha256').update(source.text).digest('hex') === source.sha256, 'Source SHA256 mismatch ' + spec);
  blobChecks.push({ spec, blob: source.blob, sha256: source.sha256 });
}
const report = {
  utc: new Date().toISOString(), kind: 'Step 0 artifact and read-only environment verification; not product tests',
  model: 'gpt-6.1-sol', effort: 'xhigh', main, tree, head, branch, status, worktrees,
  allowlistCount: allow.length, runnerInvoked: false, futureWorktreeExists: false, futureRunnerDeliveryExists: false,
  bytesReclaimed: 0, sourceBlobsVerified: blobChecks.length, blobChecks, commands,
  limitations: ['No product/unit/e2e/build/performance/CI execution', 'Process handles/CWD and 160 unavailable command lines remain unverified', 'Directory sizes are logical regular-file bytes excluding junction traversal']
};
fs.writeFileSync(path.join(out, 'FINAL-VERIFICATION.json'), JSON.stringify(report, null, 2), 'utf8');
// Normalize only draft artifacts. No checkout file is touched.
const files = fs.readdirSync(out).filter(name => fs.lstatSync(path.join(out, name)).isFile() && name !== 'SHA256SUMS.txt').sort();
for (const name of files) {
  const file = path.join(out, name), text = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, text.replace(/^\uFEFF/, '').replace(/(?:\r?\n)+$/, ''), 'utf8');
}
for (const name of required.filter(n => n.endsWith('.md'))) {
  const text = fs.readFileSync(path.join(out, name), 'utf8');
  requireCondition(!text.includes('\uFFFD'), 'Broken UTF-8 in ' + name);
}
requireCondition(fs.readFileSync(path.join(out, 'STEP0-HOLD.md'), 'utf8').includes('Tân'), 'Owner quote encoding lost');
const manifest = files.map(name => crypto.createHash('sha256').update(fs.readFileSync(path.join(out, name))).digest('hex') + '  ' + name).join('\n');
fs.writeFileSync(path.join(out, 'SHA256SUMS.txt'), manifest, 'utf8');
for (const row of manifest.split('\n')) {
  const name = row.slice(66), expected = row.slice(0, 64);
  requireCondition(crypto.createHash('sha256').update(fs.readFileSync(path.join(out, name))).digest('hex') === expected, 'Artifact hash mismatch ' + name);
}
console.log(JSON.stringify({ artifactVerification: 'consistent', productTests: 'not run', sourceBlobs: blobChecks.length, manifestEntries: files.length, allowlistCount: allow.length, originMain: main, checkoutUnchanged: true, runnerInvoked: false, worktreesRetained: housekeeping.results.map(r => r.name), bytesReclaimed: 0 }, null, 2));