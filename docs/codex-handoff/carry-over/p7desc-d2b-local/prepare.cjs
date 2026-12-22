'use strict';
const fs = require('node:fs');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const root = __dirname;
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8' });
assert.equal(git('status', '--porcelain=v1'), '');
assert.equal(git('rev-parse', 'origin/main').trim(), '3e628b3e88464cf55ec9478abfb1e091379ca79b');
process.stdout.write(git('switch', '-c', 'feat/p7desc-d2b-horny-rule', 'origin/main'));
const pin = '0862ca5be7a0f9c0b68bec65406290e6deecca3e';
for (const [name, source] of Object.entries({
  'brief.md': 'briefs/p7desc-d2b-tuf.md',
  'TEST-PLAN.md': 'p7desc-d2-local/TEST-PLAN.md',
  'trial.patch': 'p7desc-d2b-local/d2b-trial-product.patch',
})) fs.writeFileSync(root + '/' + name, cp.execFileSync('git', ['show', pin + ':docs/codex-handoff/carry-over/' + source]));
const docs = git('ls-tree', '-r', '--name-only', '995e5622', 'docs').split('\n').filter(p => /plan|npc.*design|spec/i.test(p) && !/verification|codex-handoff/.test(p));
console.log(docs.join('\n'));
fs.writeFileSync(root + '/commit-d2b.txt', 'feat(simulation): horny rule and silent straying\n\ntest(simulation): body wear balance\n', 'utf8');
console.log('Base pinned; clean D2a worktree reused, no branch deleted.');
