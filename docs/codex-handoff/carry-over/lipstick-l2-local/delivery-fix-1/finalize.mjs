import { appendFileSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2-fix1/delivery/', cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const facts = JSON.parse(readFileSync(out + 'facts.json', 'utf8'));
function git(...args) { const result = spawnSync('git', args, { cwd, shell: false, encoding: 'utf8' }); if (result.status !== 0) throw Error(result.stderr); return result.stdout.trim(); }
if (git('rev-parse', 'HEAD') !== facts.head || git('rev-parse', 'HEAD^{tree}') !== facts.tree || git('status', '--porcelain') || git('branch', '--show-current') !== facts.branch) throw Error('Final worktree state changed.');
if (!readFileSync(out + 'remote-head.txt', 'utf8').includes(facts.head + '\trefs/heads/feat/lipstick-rules') || !readFileSync(out + 'push.txt', 'utf8').includes('EXIT 0')) throw Error('Publication evidence incomplete.');
if (!readFileSync(out + 'report.md', 'utf8').includes('Duyệt file và test L2')) throw Error('Owner quote encoding damaged.');
appendFileSync(out + 'progress.md', '\nPush complete, exact remote head ' + facts.head + ' independently verified. PR 166 linked and new-head CI/review pending; fresh cloud Tester/review remain with Orchestrator. Clean release worktree retained. No merge or prohibited git command used. Final report, patch, logs, raw measurements and checksums staged only here.\n');
for (const args of [['--write'], []]) {
  const result = spawnSync(process.execPath, [out + 'verify-delivery.mjs', ...args], { shell: false, encoding: 'utf8' });
  process.stdout.write(result.stdout + result.stderr);
  if (result.status !== 0) throw Error('Delivery verification failed: ' + result.status);
}
