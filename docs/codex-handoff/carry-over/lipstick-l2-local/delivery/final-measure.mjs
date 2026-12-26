import { appendFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/';
function git(...args) { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
function measure(label) {
  const result = spawnSync(process.execPath, [out + 'run.mjs', label, 'npm', 'test', '--', '--config', out + 'measure.config.mjs'], { cwd, shell: false, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  process.stdout.write(result.stdout + result.stderr);
  return result.status;
}
if (git('status', '--porcelain')) throw Error('Measurement requires a clean worktree.');
const branch = git('branch', '--show-current'), head = git('rev-parse', 'HEAD');
if (branch !== 'feat/lipstick-rules' || head !== '69040c5f698a060c97bb921d1b51b13f57aceda3') throw Error('Unexpected measurement head.');
git('switch', '--detach', '7348716313c78b38fae2b462c83c3c0544944c2e');
let baseExit;
try { baseExit = measure('base-measure-final'); } finally { git('switch', branch); }
if (baseExit !== 0) throw Error('Baseline measurement failed: ' + baseExit);
if (git('rev-parse', 'HEAD') !== head) throw Error('Release head changed.');
const trialExit = measure('trial-measure-final');
appendFileSync(out + 'progress.md', '\nFinal contiguous measurement: base and release head restored safely in the same clean worktree; base exit ' + baseExit + ', trial exit ' + trialExit + '.\n');
if (trialExit !== 0) throw Error('Release measurement failed: ' + trialExit);
