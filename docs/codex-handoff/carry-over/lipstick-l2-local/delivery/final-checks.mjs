import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/', cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const read = name => JSON.parse(readFileSync(out + name, 'utf8'));
const bot = read('bot-results.json'), base = read('base-measurement.json'), trial = read('trial-measurement.json'), gates = read('gates-summary.json'), unit = read('gate-6-unit.json');
if (bot.length !== 20 || bot.some(row => row.failure) || gates.length !== 7 || gates.some(row => row.exit) || unit.numFailedTests || !trial.equalToBase || trial.digests !== 1200) throw Error('Incomplete release checks.');
for (const result of [base, trial]) for (const key of ['none', 'all100']) if (!(result.timing[key].medianMs < 50)) throw Error('TUF median exceeds threshold.');
function git(...args) { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
if (git('status', '--porcelain') || git('rev-parse', 'HEAD') !== '69040c5f698a060c97bb921d1b51b13f57aceda3' || git('branch', '--show-current') !== 'feat/lipstick-rules') throw Error('Unexpected publication state.');
const results = { head: git('rev-parse', 'HEAD'), tree: git('rev-parse', 'HEAD^{tree}'), gates: gates.length, unit: { passed: unit.numPassedTests, total: unit.numTotalTests }, bot: { seeds: bot.length, requestedWeeks: 2080, playedWeeks: bot.reduce((sum, row) => sum + row.weeksPlayed, 0), fullLength: bot.filter(row => row.weeksPlayed === 104).length, naturalFalls: bot.filter(row => row.fallen).length, violations: 0 }, sameness: { digests: trial.digests, equalToBase: true }, medianMs: Object.fromEntries(['none', 'all100'].map(key => [key, { base: base.timing[key].medianMs, final: trial.timing[key].medianMs }])) };
writeFileSync(out + 'final-results.json', JSON.stringify(results, null, 2) + '\n');
appendFileSync(out + 'progress.md', '\nExact final checks: ' + JSON.stringify(results) + '\n');
console.log(JSON.stringify(results));
