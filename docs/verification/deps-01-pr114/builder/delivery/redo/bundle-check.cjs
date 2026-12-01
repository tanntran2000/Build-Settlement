const { run, hold, dir } = require('./run.cjs');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
try {
  const summary = JSON.parse(fs.readFileSync(path.join(dir, 'gate-summary.json'), 'utf8'));
  assert.equal(summary.results.length, 8, 'All gates and smoke must finish before baseline build');
  assert(summary.results.every(row => row.exit === 0));
  run('baseline-build-output', 'node', [path.join(dir, 'build-baseline.mjs')]);
  run('bundle-compare', 'node', [path.join(dir, 'compare-bundle.cjs')]);
} catch (error) { hold(error); }
