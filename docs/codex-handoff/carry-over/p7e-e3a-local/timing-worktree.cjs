'use strict';
// Reuse the approved E2b.2 base/candidate measurement method in W; preserve exact working bytes on return.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const [mode, worktree, candidate] = process.argv.slice(2);
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3a';
const base = '618a0e9372e9496bcb6b5d7858adf40031d12794';
const branch = 'feat/p7e-e3a-ntr-commands';
const support = ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',
  'packages/simulation/src/__tests__/npc-interaction-simple.test.ts'];
const contextFile = path.join(root, 'delivery/timing-worktree-context.json');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true });
const one = (...args) => git(...args).trim();
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
assert.equal(path.resolve(worktree), path.resolve('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3a'));
assert.match(candidate, /^[0-9a-f]{40}$/);
if (mode === 'base') {
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(one('branch', '--show-current'), branch);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  const changed = git('diff', '--name-only', base, candidate).trim().split('\n');
  const working = changed.map(file => {
    const bytes = fs.readFileSync(path.join(worktree, file));
    return { file, bytes: bytes.toString('base64'), sha256: sha(bytes) };
  });
  const source = support.map(file => ({ file, bytes: cp.execFileSync('git', ['show', candidate + ':' + file], { cwd: worktree, windowsHide: true }) }));
  fs.writeFileSync(contextFile, JSON.stringify({ base, candidate, branch, working,
    support: source.map(entry => ({ file: entry.file, candidateBlobSha256: sha(entry.bytes) })) }, null, 2) + '\n', { flag: 'wx' });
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
  const context = JSON.parse(fs.readFileSync(contextFile, 'utf8'));
  assert.equal(context.candidate, candidate);
  // Restore only exact committed support overlays, then restore the saved candidate BOM/EOL bytes.
  process.stdout.write(git('checkout', '--', ...support));
  process.stdout.write(git('switch', branch));
  for (const entry of context.working) {
    const bytes = Buffer.from(entry.bytes, 'base64');
    assert.equal(sha(bytes), entry.sha256);
    fs.writeFileSync(path.join(worktree, entry.file), bytes);
  }
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  console.log(JSON.stringify({ phase: 'candidate-restored', head: candidate, branch, exactByteRestores: context.working.length }));
} else throw Error('Expected mode base or candidate.');
