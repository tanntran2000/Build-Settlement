const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const base = 'c1b2e54464e4045b6ee85da7afe7b9322218353f';
const env = { ...process.env, GIT_INDEX_FILE: path.join(__dirname, 'trial.index') };
function git(args) {
  const r = spawnSync('git', args, { shell: false, env, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  if (r.status !== 0) throw Error(`git ${args[0]} failed, exit ${r.status}`);
  return r.stdout;
}
git(['read-tree', base]);
git(['add', '--', 'packages/simulation/src/__tests__/garrison-training.test.ts', 'packages/simulation/src/garrison-week.ts']);
fs.writeFileSync(path.join(__dirname, 'trial.patch'), git(['diff', '--cached', '--binary', base]));
const tree = git(['write-tree']).trim();
fs.writeFileSync(path.join(__dirname, 'identity.txt'), `Base ${base}\nBase tree 9760af0b4b6d5c349aa0d3713093dc6906e1d283\nTrial tree ${tree}\nHEAD ${git(['rev-parse','HEAD']).trim()}\nF1 branch ${git(['rev-parse','feat/work-slots-rules']).trim()}\nBranch ${git(['branch','--show-current']).trim()}\nExit: 0\n`);
for (const file of ['f20-red-import.txt', 'f20-red.txt', 'progress.md', 'run.cjs']) {
  fs.copyFileSync(path.join(__dirname, '../step-0', file), path.join(__dirname, file));
}
// Only the isolated index created by this collector is removed. The real index is untouched.
fs.unlinkSync(env.GIT_INDEX_FILE);
console.log(`Trial tree ${tree}; capture exit 0`);
