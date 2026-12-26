import { appendFileSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/';
const facts = JSON.parse(readFileSync(out + 'release-facts.json', 'utf8'));
const remote = readFileSync(out + 'remote-head.txt', 'utf8');
if (!facts.clean || !remote.includes(facts.head + '\trefs/heads/feat/lipstick-rules') || !readFileSync(out + 'push.txt', 'utf8').includes('EXIT 0')) throw Error('Publication evidence is incomplete.');
appendFileSync(out + 'progress.md', '\nPublication complete: feat/lipstick-rules pushed at ' + facts.head + ', remote head independently matches, worktree clean. No PR opened. Report, base/trial patches, all RED/final logs and raw bot/sameness/timing evidence staged here only. Existing worktrees and protected branches retained; reclaimed 0 bytes. Final checksum/size/email/secret checks follow.\n');
for (const args of [['--write'], []]) {
  const result = spawnSync(process.execPath, [out + 'verify-delivery.mjs', ...args], { shell: false, encoding: 'utf8' });
  process.stdout.write(result.stdout + result.stderr);
  if (result.status !== 0) throw Error('Delivery verification failed: ' + result.status);
}
