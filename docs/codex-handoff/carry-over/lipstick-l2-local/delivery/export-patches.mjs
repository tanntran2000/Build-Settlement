import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1', out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l2/delivery/';
for (const [name, base] of [['release.patch', '7348716313c78b38fae2b462c83c3c0544944c2e'], ['difference-to-trial.patch', 'd83848c1036e461c08d0a9e264820150854619dd']]) {
  const result = spawnSync('git', ['diff', '--binary', base, 'HEAD'], { cwd, shell: false, maxBuffer: 10 * 1024 * 1024 });
  if (result.status !== 0) throw Error(String(result.stderr));
  writeFileSync(out + name, result.stdout);
}
console.log('Exported base and trial patches without author metadata.');
