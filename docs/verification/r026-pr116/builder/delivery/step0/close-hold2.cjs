const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const crypto = require('node:crypto');
const root = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const delivery = 'C:/Users/Admin/.t3/local-drafts/r026/delivery';
const log = path.join(delivery, 'step0/hold2-state.txt');
if (fs.existsSync(log)) throw Error('Evidence already collected; no repeat');
const record = s => fs.appendFileSync(log, s, 'utf8');
const utc = () => new Date().toISOString();
function git(args) {
  record(`UTC start: ${utc()}\nCommand: ${JSON.stringify(['git', ...args])}\n`);
  const r = cp.spawnSync('git', args, { cwd: root, windowsHide: true, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  record(`STDOUT:\n${r.stdout || ''}\nSTDERR:\n${r.stderr || ''}\nExit code: ${r.status}\nUTC end: ${utc()}\n`);
  if (r.error || r.status !== 0) throw r.error || Error('Read-only handoff command failed');
  return r.stdout.trim();
}
const head = git(['rev-parse', 'HEAD']), tree = git(['rev-parse', 'HEAD^{tree}']);
fs.writeFileSync(log, `HEAD: ${head}\nTree: ${tree}\nHOLD 2 closure only; no retry\n` + fs.readFileSync(log, 'utf8'));
git(['branch', '--show-current']);
git(['status', '--porcelain=v1']);
git(['diff', '--stat', 'origin/main', 'HEAD']);
git(['rev-parse', 'chore/deps-02-minimatch']);
for (const file of ['run-builder.cjs', 'baseline.cjs', 'close-hold2.cjs']) fs.copyFileSync(path.join(delivery, '..', file), path.join(delivery, 'step0', file));
const previous = path.join(delivery, 'SHA256SUMS.txt');
fs.copyFileSync(previous, path.join(delivery, 'SHA256SUMS-release0.txt'));
const names = [];
function walk(dir) { for (const name of fs.readdirSync(dir)) { const p = path.join(dir, name); if (fs.statSync(p).isDirectory()) walk(p); else if (p !== previous) names.push(p); } }
walk(delivery);
const rows = names.sort().map(p => {
  const bytes = fs.readFileSync(p);
  if (/\.(txt|md|cjs|mjs)$/.test(p)) new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  return crypto.createHash('sha256').update(bytes).digest('hex') + '  ' + path.relative(delivery, p).replaceAll('\\', '/');
});
const readme = fs.readFileSync(path.join(delivery, 'README.md'), 'utf8');
for (const quote of ['Dừng, xem lại', 'Duyệt cách A', 'R-026 tối ưu perf', 'Trung vị dưới 50 ms', 'Duyệt thiết kế', 'Duyệt G1']) if (!readme.includes(quote)) throw Error('Owner quote encoding defect');
fs.writeFileSync(previous, rows.join('\n') + '\n', 'utf8');
console.log(fs.readFileSync(log, 'utf8'));
console.log('HOLD 2 evidence preserved. No command or test retried. UTF-8 owner quotes and LF manifest verified.');
