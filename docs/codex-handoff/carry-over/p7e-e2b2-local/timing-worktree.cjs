'use strict';
// Measurement preparation only. Reuse W; no new clone/worktree, merge, rebase or test assertion edit.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const [mode, worktree, candidate] = process.argv.slice(2);
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2';
const base = '000cf9744f44da28df01acddae0e29151889d37e';
const branch = 'feat/p7e-e2b2-ntr-behaviour';
const support = ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',
  'packages/simulation/src/__tests__/npc-interaction-simple.test.ts'];
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true });
const one = (...args) => git(...args).trim();
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
assert.equal(path.resolve(worktree), path.resolve('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2'));
assert.match(candidate, /^[0-9a-f]{40}$/);
if (mode === 'base') {
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(one('branch', '--show-current'), branch);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  const source = support.map(file => ({ file, bytes: cp.execFileSync('git', ['show', candidate + ':' + file], { cwd: worktree, windowsHide: true }) }));
  fs.writeFileSync(path.join(root, 'delivery/timing-worktree-context.json'), JSON.stringify({ base, candidate, branch,
    support: source.map(entry => ({ file: entry.file, candidateBlobSha256: sha(entry.bytes) })) }, null, 2) + '\n');
  process.stdout.write(git('switch', '--detach', base));
  for (const entry of source) {
    const file = path.join(worktree, entry.file), raw = fs.readFileSync(file, 'utf8');
    const text = entry.bytes.toString('utf8').replace(/\r\n/g, '\n');
    const bytes = Buffer.from(raw.includes('\r\n') ? text.replace(/\n/g, '\r\n') : text, 'utf8');
    fs.writeFileSync(file, bytes);
    console.log(JSON.stringify({ supportOverlay: entry.file, bytes: bytes.length, sha256: sha(bytes) }));
  }
  console.log(JSON.stringify({ phase: 'base-ready', head: one('rev-parse', 'HEAD'), branch: one('branch', '--show-current'), status: git('status', '--porcelain=v1') }));
} else if (mode === 'candidate') {
  assert.equal(one('rev-parse', 'HEAD'), base);
  const rows = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean);
  assert(rows.every(row => row.slice(0, 2) === ' M' && support.includes(row.slice(3))), 'Only owned measurement-support overlays may be restored.');
  // These are exact committed support-file overlays, not unmerged user work.
  process.stdout.write(git('checkout', '--', ...support));
  process.stdout.write(git('switch', branch));
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  console.log(JSON.stringify({ phase: 'candidate-restored', head: candidate, branch }));
} else throw Error('Expected mode base or candidate.');
