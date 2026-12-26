import { appendFileSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/';
function git(...args) { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
function measure(label) {
  const result = spawnSync(process.execPath, [out + 'run.mjs', label, 'npm', 'test', '--', '--config', out + 'measure.config.mjs'], { cwd, shell: false, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  process.stdout.write(result.stdout + result.stderr); return result.status;
}
const facts = JSON.parse(readFileSync(out + 'facts.json', 'utf8')), gates = JSON.parse(readFileSync(out + 'gates-summary.json', 'utf8'));
if (gates.length !== 7 || gates.some(gate => gate.exit !== 0) || git('status', '--porcelain') || git('branch', '--show-current') !== 'feat/lipstick-rules' || git('rev-parse', 'HEAD') !== facts.head) throw Error('Gates or measurement state invalid.');
git('switch', '--detach', facts.base);
let baseExit;
try { baseExit = measure('base-measure-final'); } finally { git('switch', facts.branch); }
if (baseExit !== 0 || git('rev-parse', 'HEAD') !== facts.head) throw Error('Baseline measurement or head restore failed.');
const finalExit = measure('trial-measure-final');
appendFileSync(out + 'progress.md', '\nContiguous timing/sameness runs: base exit ' + baseExit + ', final exit ' + finalExit + '; clean branch restored to ' + facts.head + '.\n');
if (finalExit !== 0) throw Error('Final measurement failed.');
const base = JSON.parse(readFileSync(out + 'base-measurement.json', 'utf8')), trial = JSON.parse(readFileSync(out + 'trial-measurement.json', 'utf8'));
if (trial.equalToBase !== true || trial.digests !== 1200) throw Error('Sameness mismatch.');
for (const data of [base, trial]) for (const key of ['none', 'all100']) if (!(data.timing[key].medianMs < 50)) throw Error('TUF median failed.');
console.log(JSON.stringify({ sameness: trial.digests, none: { base: base.timing.none.medianMs, final: trial.timing.none.medianMs }, all100: { base: base.timing.all100.medianMs, final: trial.timing.all100.medianMs } }));
