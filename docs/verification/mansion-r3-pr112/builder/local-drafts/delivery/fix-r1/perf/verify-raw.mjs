import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { compare, stats } from './f3-rule.mjs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const pairedDir = 'measurement-first/';
const outsideDir = 'instrumentation-first/';
const summary = json(pairedDir + 'measurement-summary.json');
const diagnostics = json(outsideDir + 'outside-summary.json');
const rows = read(pairedDir + 'raw-paired.ndjson').trimEnd().split('\n').map(JSON.parse);
const sha = path => createHash('sha256').update(read(path)).digest('hex');
const preRun = read('../perf-first-environment.txt');
assert.equal(sha('f3-rule.mjs'), '86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36');
for (const name of ['measure-mansion-week.mjs', 'f3-rule.mjs', 'instrument-mansion.mjs',
  'fixtures/normal-full-mansion-v15.json', 'fixtures/easy-full-mansion-v15.json']) {
  assert(preRun.includes('Pre-run SHA-256 ' + name + ': ' + sha(name)), name);
}
assert.equal(summary.head, 'eda80e703862a8b38eb4936526c9ba82ef7c52bf');
assert.equal(summary.headTree, '1adada14a1fa96ba494246f04c7297db99fce6db');
assert.equal(summary.base, 'ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb');
assert.equal(summary.baseTree, '1b9a6b1a892f188400379539a1806c31b90dc0d7');
assert.equal(diagnostics.head, summary.head);
assert.equal(diagnostics.headTree, summary.headTree);
assert.equal(diagnostics.base, summary.base);
assert.equal(diagnostics.baseTree, summary.baseTree);
assert.equal(summary.blockCount, 16);
assert.equal(summary.dispatchesPerSidePerBlock, 24);
assert.equal(rows.length, 32);
assert.equal(summary.paired.length, 2);
assert.equal(summary.isolated.length, 2);
assert.equal(diagnostics.outside.length, 4);
for (const [index, difficulty] of ['normal', 'easy'].entries()) {
  const blocks = rows.filter(row => row.difficulty === difficulty);
  const fixture = sha('fixtures/' + difficulty + '-full-mansion-v15.json');
  assert.equal(blocks.length, 16);
  for (const [i, block] of blocks.entries()) {
    assert.equal(block.fixtureSha256, fixture);
    assert.equal(block.block, i + 1);
    assert.equal(block.order, i % 2 === 0 ? 'AB' : 'BA');
    for (const key of ['aa1','aa2','baseMs','headMs']) {
      assert.equal(block[key].length, 24);
      assert(block[key].every(value => Number.isFinite(value) && value > 0));
    }
  }
  const { hashA, hashB, ...paired } = summary.paired[index];
  assert.match(hashA, /^[0-9a-f]{64}$/);
  assert.match(hashB, /^[0-9a-f]{64}$/);
  assert.deepEqual({ difficulty, fixtureSha256: fixture, ...compare(blocks) }, paired);
  assert.equal(paired.met, false);
  const isolated = json(pairedDir + difficulty + '-isolated-raw-ns.json');
  assert.equal(isolated.length, 20000);
  assert(isolated.every(value => Number.isSafeInteger(value) && value > 0));
  const ms = stats(isolated.map(ns => ns / 1e6));
  assert.deepEqual({ difficulty, fixtureSha256: fixture, ms, thresholdMedianMs: 0.05, met: true }, summary.isolated[index]);
  assert(ms.median <= 0.05);
  for (const rebuilt of [false, true]) {
    const raw = json(outsideDir + difficulty + '-' + (rebuilt ? 'rebuilt' : 'reuse') + '-outside-raw-ns.json');
    assert.equal(raw.length, 128);
    assert(raw.every(row => row.rebuilt === rebuilt));
    const row = diagnostics.outside.find(row => row.difficulty === difficulty && row.rebuilt === rebuilt);
    assert.equal(row.fixtureSha256, fixture);
    for (const [key, reported] of Object.entries(row.ms)) {
      assert(raw.every(sample => Number.isSafeInteger(sample[key]) && sample[key] > 0));
      assert.deepEqual(stats(raw.map(sample => sample[key] / 1e6)), reported);
    }
  }
  console.log(difficulty + ': paired HOLD and isolated PASS reproduce from all samples; both stage scenarios verified.');
}
