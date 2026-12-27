const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = fs.realpathSync(process.argv[2]), out = __dirname;
if (path.basename(root) !== 'p6c-c1' || path.basename(path.dirname(root)) !== 'Build-Settlement') throw Error('Unexpected execution environment');
const info = JSON.parse(fs.readFileSync(path.join(out, 'trial-inventory.json'), 'utf8'));
function git(args, env = {}) {
  const result = spawnSync('git', args, {cwd: root, shell: false, encoding: 'utf8', env: {...process.env, ...env}});
  if (result.status !== 0) throw Error(result.stderr);
  return result.stdout;
}
if (git(['rev-parse', 'HEAD']).trim() !== info.base) throw Error('HEAD moved');
const currentTracked = git(['diff', '--name-only', info.base]).trim().split('\n').filter(Boolean).sort();
const currentAdded = git(['ls-files', '--others', '--exclude-standard']).trim().split('\n').filter(Boolean).sort();
if (JSON.stringify(currentTracked) !== JSON.stringify([...info.tracked].sort()) || JSON.stringify(currentAdded) !== JSON.stringify([...info.added].sort()))
  throw Error('Working files changed after capture; preserve before restoring');
const checkIndex = path.join(out, '.verify-index'), env = {GIT_INDEX_FILE: checkIndex};
git(['read-tree', info.base], env);
git(['apply', '--cached', path.join(out, 'trial.patch')], env);
const replayTree = git(['write-tree'], env).trim();
fs.unlinkSync(checkIndex);
if (replayTree !== info.tree) throw Error('Patch does not reproduce captured tree');
git(['restore', '--source=HEAD', '--staged', '--worktree', '--', ...info.tracked]);
let removedLogicalBytes = 0;
for (const file of info.added) {
  const absolute = path.resolve(root, file);
  if (!absolute.startsWith(root + path.sep)) throw Error('Path escaped the worktree');
  if (!fs.statSync(absolute).isFile()) throw Error('Only named trial files may be removed');
  removedLogicalBytes += fs.statSync(absolute).size;
  fs.unlinkSync(absolute);
}
const status = git(['status', '--porcelain']);
if (status !== '') throw Error('Worktree did not become clean: ' + status);
git(['apply', '--check', path.join(out, 'trial.patch')]);
const report = {utc: new Date().toISOString(), base: info.base, baseTree: git(['rev-parse', 'HEAD^{tree}']).trim(),
  detached: git(['branch', '--show-current']).trim() === '', statusPorcelain: status,
  restoredTrackedFiles: info.tracked.length, removedNamedTrialFiles: info.added.length,
  removedLogicalBytes, storageReclaimedClaimBytes: 0, patchApplyCheckExit: 0, patchReplayTree: replayTree,
  reason: 'No worktree/cache/build cleanup; packet retains copied results. Logical removals are not claimed as net disk savings.'};
fs.writeFileSync(path.join(out, 'restoration.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report));
