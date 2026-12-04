// R-026 predeclared perf rule (WP decision D7; Claude Tester under correction 2; owner: "Duyệt cách B").
// Per difficulty, on paired AB/BA blocks with a matched base-vs-base (A/A) control:
//   (a) head pooled median End Week < 50 ms;
//   (b) gain = base pooled median - head pooled median > noise,
//       noise = max(|A2 - A1| pooled median, Q87.5 of |A2 - A1| block medians).
//   (c) result hashes equal (checked in r026-measure.mjs before any timing).
// p95 and the first End Week in a fresh process are reported, not gated.
import assert from 'node:assert/strict';

export function quantile(samples, fraction) {
  assert(samples.length > 0);
  return [...samples].sort((a, b) => a - b)[Math.ceil(samples.length * fraction) - 1];
}
export const stats = s => ({ n: s.length, median: quantile(s, 0.5), p95: quantile(s, 0.95), min: Math.min(...s), max: Math.max(...s) });

export function decide(blocks, budgetMs = 50) {
  const sides = ['baseMs', 'headMs', 'aa1', 'aa2'];
  const pooled = Object.fromEntries(sides.map(side => [side, stats(blocks.flatMap(b => b[side]))]));
  const blockControl = blocks.map(b => Math.abs(stats(b.aa2).median - stats(b.aa1).median));
  const pooledControl = Math.abs(pooled.aa2.median - pooled.aa1.median);
  const noise = Math.max(pooledControl, quantile(blockControl, 0.875));
  const gain = pooled.baseMs.median - pooled.headMs.median;
  const a = pooled.headMs.median < budgetMs, b = gain > noise;
  return { met: a && b, a, b, gainMs: gain, noiseMs: noise, pooledControlMs: pooledControl,
    blockControlQ875Ms: quantile(blockControl, 0.875), pooled,
    p95GainMs: pooled.baseMs.p95 - pooled.headMs.p95 };
}

// Self-check: a clear 10 ms gain inside 1 ms noise passes; a 0.5 ms gain inside 1 ms noise fails;
// a head median of 50 ms fails (a) even with a large gain.
const block = (base, head, a1, a2) => ({ baseMs: Array(5).fill(base), headMs: Array(5).fill(head), aa1: Array(5).fill(a1), aa2: Array(5).fill(a2) });
assert.equal(decide([block(40, 30, 40, 41), block(40, 30, 41, 40)]).met, true);
assert.equal(decide([block(40, 39.5, 40, 41), block(40, 39.5, 41, 40)]).met, false);
assert.equal(decide([block(70, 50, 70, 70), block(70, 50, 70, 70)]).a, false);
