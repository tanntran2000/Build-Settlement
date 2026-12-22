'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const root = __dirname, out = path.join(root, 'delivery-r2');
const git = (...args) => cp.execFileSync('git', args, { encoding: 'utf8', windowsHide: true });
if (process.argv[2] === 'precommit') {
  const r = JSON.parse(fs.readFileSync(path.join(out, 'GREEN-results.json'), 'utf8'));
  assert.equal(r.numTotalTests, 210); assert.equal(r.numPassedTests, 210); assert.equal(r.numFailedTests, 0);
  const target = r.testResults.flatMap(file => file.assertionResults).find(test => test.fullName === 'D2_Y11 500 fixed seeds forbid unapproved Encounter from affection81 at NTR entry');
  assert(target && target.status === 'passed');
  const msg = fs.readFileSync(path.join(root, 'commit-d2b-r2.txt'));
  assert(!msg.subarray(0, 3).equals(Buffer.from([239, 187, 191])) && !msg.includes(Buffer.from('\r')));
  git('diff', '--check');
  fs.writeFileSync(path.join(out, 'FOCUSED-SUMMARY.json'), JSON.stringify({ total: 210, passed: 210, failed: 0, plannerTest: target.fullName, durationMs: target.duration, precommitHead: git('rev-parse', 'HEAD').trim(), sourceChange: 'Only the released r2 preparation hunk;500 seeds,both grid settings,assertions and5000ms limit retained.' }, null, 2) + '\n');
  console.log('Focused210/210; D2_Y11 ' + target.duration + 'ms; UTF-8 LF no-BOM commit message verified.');
} else if (process.argv[2] === 'committed') {
  const head = git('rev-parse', 'HEAD').trim(), tree = git('rev-parse', 'HEAD^{tree}').trim();
  assert.equal(tree, '25dd764686b98c92cd3a2d01c8c05d6de9868425');
  assert.equal(git('rev-parse', 'HEAD^').trim(), 'c0b555a01ad77221df47ece14d504819c9c5d43a');
  assert.equal(git('status', '--porcelain=v1'), '');
  fs.writeFileSync(path.join(out, 'FINAL.patch'), git('diff', '--binary', '3e628b3e88464cf55ec9478abfb1e091379ca79b', head), 'utf8');
  fs.writeFileSync(path.join(out, 'DIFF-STAT.txt'), git('diff', '--stat', '3e628b3e88464cf55ec9478abfb1e091379ca79b', head), 'utf8');
  console.log('New commit ' + head + '; expected tree ' + tree + '; parentc0b555a0; clean source.');
} else throw Error('Unknown checkpoint');
