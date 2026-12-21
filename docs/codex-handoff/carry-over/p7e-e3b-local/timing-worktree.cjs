'use strict';
// Each mode is a one-time transition. Let Git produce working EOL; never restore LF snapshots over it.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const [mode, worktree, candidate] = process.argv.slice(2);
const root = 'C:/Users/ADMIN/.t3/local-drafts/p7e-e3b';
const base = '2fdff2207835a671d79148fab1f1e50530054825';
const branch = 'feat/p7e-e3b-ntr-consent-body';
const support = ['packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts',
  'packages/simulation/src/__tests__/npc-interaction-simple.test.ts'];
const contextFile = path.join(root, 'delivery/timing-worktree-context.json');
const git = (...args) => cp.execFileSync('git', args, { cwd: worktree, encoding: 'utf8', windowsHide: true });
const one = (...args) => git(...args).trim();
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
assert.equal(path.resolve(worktree), path.resolve('C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e3b'));
assert.match(candidate, /^[0-9a-f]{40}$/);
if (mode === 'base') {
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(one('branch', '--show-current'), branch);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  const source = support.map(file => ({ file, bytes: cp.execFileSync('git', ['show', candidate + ':' + file], { cwd: worktree, windowsHide: true }) }));
  const context = { base, candidate, branch, state: 'preparing-base', support: source.map(entry => ({ file: entry.file, candidateBlobSha256: sha(entry.bytes) })) };
  fs.writeFileSync(contextFile, JSON.stringify(context, null, 2) + '\n', { flag: 'wx' });
  process.stdout.write(git('switch', '--detach', base));
  for (const entry of source) {
    const target = path.join(worktree, entry.file), raw = fs.readFileSync(target, 'utf8');
    const sourceText = entry.bytes.toString('utf8').replace(/\r\n/g, '\n');
    const bytes = Buffer.from(raw.includes('\r\n') ? sourceText.replace(/\n/g, '\r\n') : sourceText);
    fs.writeFileSync(target, bytes);
    console.log(JSON.stringify({ supportOverlay: entry.file, bytes: bytes.length, sha256: sha(bytes) }));
  }
  context.state = 'base-ready'; fs.writeFileSync(contextFile, JSON.stringify(context, null, 2) + '\n');
  console.log(JSON.stringify({ phase: context.state, head: one('rev-parse', 'HEAD'), tree: one('rev-parse', 'HEAD^{tree}'), status: git('status', '--porcelain=v1') }));
} else if (mode === 'candidate') {
  assert.equal(one('rev-parse', 'HEAD'), base);
  const context = JSON.parse(fs.readFileSync(contextFile, 'utf8'));
  assert.equal(context.candidate, candidate); assert.equal(context.state, 'base-ready');
  const rows = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean);
  assert(rows.every(row => row.slice(0, 2) === ' M' && support.includes(row.slice(3))), 'Only owned support overlays may be restored.');
  process.stdout.write(git('checkout', '--', ...support));
  process.stdout.write(git('switch', branch));
  assert.equal(one('rev-parse', 'HEAD'), candidate);
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
  context.state = 'candidate-restored'; fs.writeFileSync(contextFile, JSON.stringify(context, null, 2) + '\n');
  console.log(JSON.stringify({ phase: context.state, head: candidate, tree: one('rev-parse', 'HEAD^{tree}'), branch }));
} else throw Error('Expected mode base or candidate.');
