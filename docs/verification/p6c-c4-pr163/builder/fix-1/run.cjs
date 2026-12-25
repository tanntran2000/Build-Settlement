const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const npm = 'C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js';
function raw(bin, args, options = {}) { return spawnSync(bin, args, { cwd, shell: false, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, windowsHide: true, ...options }); }
function git(args) { const r = raw('git', args); if (r.status !== 0) throw Error(r.stderr); return r.stdout.trim(); }
const [kind, label, ...args] = process.argv.slice(2);
if (kind === 'extract') {
  for (const [ref, source, file] of [
    ['171857d45dd3c8fd9003cbe85a80afdbdf8b89bc', 'docs/codex-handoff/carry-over/briefs/p6c-c4-fix1-tuf.md', 'brief.md'],
    ['aef6ca501a30f834c98ea67ee0ae48fec500da3b', 'docs/codex-handoff/reports/TASK-46.md', 'TASK-46.md'],
    ['eed90b3bb5158751956c5600e83e644ca2ee27d3', 'docs/superpowers/plans/2026-12-24-p6c-adult-items.md', 'plan.md'],
  ]) fs.writeFileSync(path.join(__dirname, file), git(['show', `${ref}:${source}`]) + '\n', 'utf8');
  console.log('Saved brief, review and approved plan.');
} else if (kind === 'gates') {
  const prefix = label ? label + '-' : '';
  for (const [tool, name, ...command] of [
    ['git', 'gate-1', 'diff', '--check', 'origin/main...HEAD'],
    ['git', 'gate-1-candidate', 'diff', '--cached', '--check', 'origin/main'],
    ['npm', 'gate-2', 'run', 'lint'], ['npm', 'gate-3', 'run', 'typecheck'],
    ['npm', 'gate-4', 'run', 'check:architecture'], ['npm', 'gate-5', 'run', 'test:architecture'],
    ['npm', 'gate-6', 'test'], ['npm', 'gate-7', 'run', 'build'],
  ]) {
    const r = raw(process.execPath, [__filename, tool, prefix + name, ...command]); console.log(r.stdout); if (r.stderr) console.error(r.stderr);
    if (r.status !== 0) { process.exitCode = r.status ?? 1; break; }
  }
} else {
  const bin = kind === 'git' ? 'git' : process.execPath, command = kind === 'npm' ? [npm, ...args] : args;
  const meta = { utc: new Date().toISOString(), cwd, bin, args: command, head: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), indexTree: git(['write-tree']) };
  const r = raw(bin, command, { env: { ...process.env, CI: '1', NO_COLOR: '1' } });
  const log = `${JSON.stringify(meta, null, 2)}\n${r.stdout || ''}${r.stderr || ''}\n${JSON.stringify({ utc: new Date().toISOString(), exitCode: r.status, error: r.error?.message })}\n`;
  fs.writeFileSync(path.join(__dirname, label + '.txt'), log, 'utf8'); console.log(log.split(/\r?\n/).slice(-35).join('\n')); process.exitCode = r.status ?? 1;
}
