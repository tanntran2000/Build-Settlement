const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const cwd = 'C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01';
const git = (...args) => cp.execFileSync('git', args, { cwd, encoding: 'utf8', windowsHide: true });
const head = git('rev-parse', 'HEAD').trim();
const tree = git('rev-parse', 'HEAD^{tree}').trim();
const header = `HEAD: ${head}\nTREE: ${tree}\nBASE: 3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9\nUTC: ${new Date().toISOString()}\n`;
const commands = [
  ['show', '--format=fuller', '--stat', '--oneline', 'HEAD'],
  ['diff', '--numstat', 'origin/main...HEAD'],
  ['diff', '--ignore-space-at-eol', '--numstat', 'origin/main...HEAD'],
  ['status', '--short', '--branch'],
  ['rev-parse', 'feat/mansion-furniture'],
  ['diff', '--name-only', 'origin/main...HEAD'],
];
let report = header + '\nHOLD: post-commit scope validation failed. No repair, gates, smoke or push attempted.\n';
for (const args of commands) report += `\nCOMMAND: git ${args.join(' ')}\n${git(...args)}EXIT CODE: 0\n`;
fs.writeFileSync(path.join(__dirname, 'HOLD.txt'), report, 'utf8');
fs.writeFileSync(path.join(__dirname, 'committed-diff.txt'), header + '\nCOMMAND: git diff origin/main...HEAD\n' + git('diff', 'origin/main...HEAD') + '\nEXIT CODE: 0\n', 'utf8');
fs.writeFileSync(path.join(__dirname, 'committed-diff-ignore-eol.txt'), header + '\nCOMMAND: git diff --ignore-space-at-eol origin/main...HEAD\n' + git('diff', '--ignore-space-at-eol', 'origin/main...HEAD') + '\nEXIT CODE: 0\n', 'utf8');
fs.writeFileSync(path.join(__dirname, 'gates-and-smoke.txt'), header + '\nNOT RUN: HOLD occurred during commit step, before quiet-machine recording and gates.\nGate 1: git diff --check origin/main...HEAD — NOT RUN; no exit code\nGate 2: npm run lint — NOT RUN; no exit code\nGate 3: npm run typecheck — NOT RUN; no exit code\nGate 4: npm run check:architecture — NOT RUN; no exit code\nGate 5: npm run test:architecture — NOT RUN; no exit code\nGate 6: npm test — NOT RUN; no exit code; unit total unavailable\nGate 7: npm run build — NOT RUN; no exit code; bundle comparison unavailable\nFull smoke: CI=1 npm run test:smoke — NOT RUN; no exit code; smoke total unavailable\nPush: NOT ATTEMPTED\n', 'utf8');
console.log(report);
