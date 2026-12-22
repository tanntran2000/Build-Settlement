'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const os = require('node:os');
const root = __dirname;
const pin = 'ca898bb28ec3024d6ad7ec5270026ad981ed3ab9';
const base = '0c57d0d6a260e349d98b7c181cab8458d9656001';
const gitRaw = (...args) => cp.execFileSync('git', args, { windowsHide: true });
const git = (...args) => gitRaw(...args).toString('utf8').trim();
const write = (file, value) => fs.writeFileSync(path.join(root, file), typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value, null, 2) + '\n');
assert.equal(git('rev-parse', 'HEAD'), base);
assert.equal(git('branch', '--show-current'), 'feat/p7desc-d2b-horny-rule');
assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '');
assert.equal(git('rev-parse', 'origin/feat/p7desc-d2b-horny-rule'), base);
const sources = [
  [pin, 'docs/codex-handoff/carry-over/briefs/p7desc-d2b-fix1-tuf.md', 'brief-fix1.md'],
  ['0862ca5be7a0f9c0b68bec65406290e6deecca3e', 'docs/codex-handoff/carry-over/briefs/p7desc-d2b-tuf.md', 'brief-original.md'],
  ['0be91bda89df8d55ca1491a59646b4dd030d80dc', 'docs/codex-handoff/carry-over/briefs/p7desc-d2b-r1-tuf.md', 'brief-r1.md'],
  ['b4f2f27e1ef2616b69d98db0424300707dbe3539', 'docs/codex-handoff/carry-over/briefs/p7desc-d2b-r2-tuf.md', 'brief-r2.md'],
  ['f2f701ef94d6a411550443bce97df509e8c97b32', 'docs/codex-handoff/carry-over/briefs/p7desc-d2b-r2a-tuf.md', 'brief-r2a.md'],
  [pin, 'docs/codex-handoff/carry-over/p7desc-d2b-local/d2b-fix1-tests.patch', 'd2b-fix1-tests.patch'],
  [pin, 'docs/codex-handoff/carry-over/p7desc-d2b-local/d2b-fix1-product.patch', 'd2b-fix1-product.patch'],
  ['b4f2f27e1ef2616b69d98db0424300707dbe3539', 'docs/codex-handoff/carry-over/p7desc-d2b-local/end-week-timing.mjs', 'end-week-timing.mjs'],
];
for (const [commit, file, local] of sources) write(local, gitRaw('show', commit + ':' + file));
write('SOURCE-PINS.json', { utc: new Date().toISOString(), startHead: base, startTree: git('rev-parse', 'HEAD^{tree}'), release: pin, expectedTree: 'd416b77031a0d9967ad5642798bb8e6cf267e396', sources });
write('machine.json', { utc: new Date().toISOString(), cpu: os.cpus()[0].model, logical: os.cpus().length, memory: os.totalmem(), os: process.platform + ' ' + os.release(), node: process.version, git: git('--version'), model: 'gpt-6.1-sol', effort: 'xhigh' });
write('runner-config.json', fs.readFileSync(path.join(root, '../p7desc-d2b-fix1-run.json')));
write('haven-run.cjs', fs.readFileSync(path.join(root, '../../_shared/haven-run.cjs')));
write('commit-fix1.txt', 'fix(simulation): drop the warning of a cancelled outsider event\n');
write('progress-fix1.md', '# SDD ledger — plan: brief-fix1.md\n\nStep 1: complete — released base and remote 0c57d0d6; clean assigned worktree reused; no worktrees created.\nPre-flight: test and product both use per-NPC warning rows; preserve resolved event rows and other NPC warnings.\nRuling: the released Fix-1 is the single fix pass for TASK-27; no new delegate review.\nEvidence launcher correction: initial unquoted PowerShell HEAD^{tree} was parsed as a script block, producing a read-only git argument error. Repeated once with a quoted literal, returned 25dd764686b98c92cd3a2d01c8c05d6de9868425. One allowed evidence correction used; Node git argument arrays are used below. No source edit or gate ran in that bootstrap call.\nScope: preserve all prior deliveries, branches, timeouts and thresholds. No local guard campaign per r2a.\n');
const tests = path.join(root, 'd2b-fix1-tests.patch');
gitRaw('apply', '--check', tests);
gitRaw('apply', tests);
assert.deepEqual(git('diff', '--name-only').split(/\r?\n/), ['packages/simulation/src/__tests__/npc-horny-week.test.ts']);
write('RED.patch', gitRaw('diff', '--binary', base));
console.log(JSON.stringify({ startHead: base, testsApplied: true, paths: git('diff', '--name-only').split(/\r?\n/), expectedRed: { failed: 2, passed: 32, total: 34 } }));
