const fs = require('node:fs');
const cp = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const cwd = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const rev = '1a82eb94cc9b1ddea861d4673acfbaf621038f5c';
const folder = 'docs/codex-handoff/carry-over/';
function git(args) {
  const r = cp.spawnSync('git', args, { cwd, encoding:'utf8', windowsHide:true, maxBuffer:5_000_000 });
  assert.equal(r.status,0,`git ${args.join(' ')}: ${r.stderr}`);return r.stdout;
}
assert.equal(git(['rev-parse','HEAD']).trim(),'c6a9bdcc132d392311dd26d6cabece584087ce83');
assert.equal(git(['status','--porcelain']).trim(),'');
assert.equal(git(['ls-remote','origin','refs/heads/feat/p6c-c1']).trim(),'');
assert.equal(git(['rev-parse','origin/main']).trim(),'e83a1512ce24fe08d85aaab5c0a4754d6d46a748');
const patch = git(['show',`${rev}:${folder}p6c-c1-local/p6c-c1-fix1.patch`]);
const files = [...patch.matchAll(/^diff --git a\/(.*?) b\/(.*?)$/gm)].map(m=>m[2]);
assert.deepEqual(files,['packages/persistence/src/__tests__/item-records.test.ts','packages/persistence/src/session-records.ts']);
fs.writeFileSync(path.join(__dirname,'p6c-c1-fix1.patch'),patch,'utf8');
fs.writeFileSync(path.join(__dirname,'part-1/brief-r2.md'),git(['show',`${rev}:${folder}briefs/p6c-c1-r2-tuf.md`]),'utf8');
fs.writeFileSync(path.join(__dirname,'part-1/fix1-step-0.md'),'# Fix1 review — R2\n\nAuthority: '+rev+'; owner: “Giữ một PR C1”.\n\nOnly session-records.ts and five new C1_P06 cases in item-records.test.ts change. No existing assertion, accepted save, error reference, timeout or budget changes. The previous full-suite D306 timeout is the measured regression; R2 explicitly releases C1_P06 without RED because it protects existing error behavior.\n\nThe row-placement rules and ordering are unchanged. The success path validates the completed item state, removing per-row scans. For rejected states without workshops, it rebuilds a fresh set of lists row by row to preserve the first bad row, including two-fault cases. Workshop failures still throw directly, matching the previous behavior. Final validation is retained. No input record is changed: the city was cloned before list reconstruction.\n\nExpected final tree: bd664c60f6efc1bdd73b5175298b494fd3cde7e1.\n\n```diff\n'+patch+'```\n','utf8');
fs.appendFileSync(path.join(__dirname,'progress.md'),'\nR2 resumes after correct HOLD 2, not a failed attempt. Fix1 release '+rev+'; owner “Giữ một PR C1”. Script repair 1/1 already used; test-fixture repair 0/1. No new worktree or install.\n','utf8');
console.log(JSON.stringify({head:git(['rev-parse','HEAD']).trim(),clean:true,remoteBranchAbsent:true,files}));
