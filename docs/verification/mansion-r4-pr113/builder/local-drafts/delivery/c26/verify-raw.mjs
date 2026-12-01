import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { compare, stats } from '../perf/f3-rule.mjs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));
const hash = path => createHash('sha256').update(readFileSync(new URL(path, import.meta.url))).digest('hex');
const summary = json('perf/measurement/measurement-summary.json');
const outside = json('perf/instrumentation-quiet/outside-summary.json');
const blocks = read('perf/measurement/raw-paired.ndjson').trim().split('\n').map(JSON.parse);
assert.equal(hash('../perf/f3-rule.mjs'), '86c323d2707249187ded1749d99b0f789c8b5d7686c18441997f83010acc4c36');
assert.equal(summary.head, '9112b09d17d9edc95e788fd7d14ed7afefa0a3b6');
assert.equal(summary.headTree, '1a44a197a11eb2b9a7fc2c1745cfe40b655b6848');
assert.equal(summary.base, '3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9');
assert.equal(summary.baseTree, '2809ad0ecab5d01de194ce1ee618cc97c5558f07');
for (const field of ['head','headTree','base','baseTree']) assert.equal(outside[field], summary[field]);
assert.equal(summary.blockCount, 16);
assert.equal(summary.dispatchesPerSidePerBlock, 24);
assert.equal(blocks.length, 32);
const replay = [];
for (const difficulty of ['normal','easy']) {
  const rows = blocks.filter(row => row.difficulty === difficulty);
  assert.equal(rows.length, 16);
  const fixture = hash('../perf/fixtures/' + difficulty + '-full-mansion-v15.json');
  for (const [index, row] of rows.entries()) {
    assert.equal(row.block, index + 1);
    assert.equal(row.order, index % 2 === 0 ? 'AB' : 'BA');
    assert.equal(row.fixtureSha256, fixture);
    for (const side of ['aa1','aa2','baseMs','headMs']) {
      assert.equal(row[side].length, 24);
      assert(row[side].every(value => Number.isFinite(value) && value > 0));
    }
  }
  const { difficulty: unusedDifficulty, fixtureSha256, hashA, hashB, ...expected } = summary.paired.find(row => row.difficulty === difficulty);
  assert.equal(unusedDifficulty, difficulty); assert.equal(fixtureSha256, fixture);
  assert.equal(hashA.length, 64); assert.equal(hashB.length, 64);
  const result = compare(rows);
  assert.deepEqual(result, expected);
  const samples = json('perf/measurement/' + difficulty + '-isolated-raw-ns.json');
  assert.equal(samples.length, 20000);
  assert(samples.every(value => Number.isSafeInteger(value) && value > 0));
  const ms = stats(samples.map(value => value / 1e6));
  assert.deepEqual(summary.isolated.find(row => row.difficulty === difficulty), { difficulty, fixtureSha256: fixture, ms, thresholdMedianMs: 0.05, met: ms.median <= 0.05 });
  replay.push({ difficulty, pairedMet: result.met, isolatedMet: ms.median <= 0.05, medianMs: ms.median });
  for (const rebuilt of [false,true]) {
    const raw = json('perf/instrumentation-quiet/' + difficulty + '-' + (rebuilt ? 'rebuilt' : 'reuse') + '-outside-raw-ns.json');
    assert.equal(raw.length, 128);
    const row = outside.outside.find(row => row.difficulty === difficulty && row.rebuilt === rebuilt);
    assert.equal(row.fixtureSha256, fixture);
    for (const [field, value] of Object.entries(row.ms)) assert.deepEqual(stats(raw.map(sample => sample[field] / 1e6)), value);
  }
}
const result = { verificationOnly: true, benchmarkRerun: false, head: summary.head, replay, pairedDispatchSamples: blocks.length * 24 * 4, isolatedSamples: 40000, retainedProfileRows: 512 };
writeFileSync(new URL('raw-verification.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
