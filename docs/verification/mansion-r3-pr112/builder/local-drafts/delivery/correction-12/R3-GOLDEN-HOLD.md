# Mansion R3 golden byte approval — Correction 12 HOLD

## 1. Owner decisions

1. Approve replacing the tracked `packages/simulation/src/__tests__/fixtures/catalog-golden.json` with the exact bytes in [catalog-golden.after.json](catalog-golden.after.json). The tracked golden is still the `ac47c9c` blob.
   - Old SHA-256 `249db351cb41ed547f7512837678f21f3c6c2ffd4fda41b898ce304b39f4c677`. [Exact old bytes](catalog-golden.before.json)
   - Proposed SHA-256 `2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1`. [Exact new bytes](catalog-golden.after.json)
2. Approve the single literal change in `packages/ui/src/__tests__/mansion-view.test.ts:30`. This line is still the `ac47c9c` byte sequence. [Exact additional byte delta](suite-refusal-proposed-delta.json)

```diff
-    ['room-1', 'This room is closed to moves.'],
+    ['room-1', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'],
```

Candidate local branch `feat/mansion-needs`, head `5c517bd42dd8403cbaefd4480d4aeb601aa8c85e`, tree `f837426217a47e311ace84833bffe62dbf2c1536`. Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`.

Tân, verbatim, “B: lệch mục tiêu”. Binding plan correction 12 SHA-256 `02ee5594a026479138f9aa77050aa96994ecabc98a3018eee5be1a2ea7d5b55c`. The previous golden proposal was declined. [Binding plan](../../binding-plan-ea9582c.md) · [Prior HOLD record](../R3-GOLDEN-HOLD.md)

## 2. Golden attribution

The existing generator closed 60 weeks for seeds 0, 42 and 20261028 and exported each session through the real codec. Two full candidate runs produced the proposed bytes. The archived R2 replay matches the current tracked golden.

| Seed | Semantic leaves | Needs alone | Target offset effects | Crime events | Final Gold milli |
|---|---:|---:|---:|---:|---|
| 0 | 6 | 2 | 4 | 2 → 2 | 1,249,506 → 1,200,810 |
| 42 | 6 | 2 | 4 | 5 → 5 | 1,262,911 → 1,212,319 |
| 20261028 | 6 | 2 | 4 | 4 → 4 | 1,310,359 → 1,259,767 |

- All three finish at Security 5, Crime 3 and Authority 36. Their old closing values were 15, 0 and 48. The direct Authority target offset is 10 and lower drifted Security contributes the other 2 through the existing Authority formula.
- Penalty-off changes only Player stress 20 → 100 and Arousal 0 → 100 per seed. The Order and Gold changes come from the target offset path. Crime event totals stay the same in all three replays. [Penalty-off replay](catalog-golden.penalty-off.json)
- Needs-off reproduces the raw baseline SHA-256 byte for byte. Both control runs use in-memory catalog overrides. The generator, full comparison, timeouts and Hospital-upkeep mutation guard retain their tracked bytes. [Needs-off replay](catalog-golden.needs-off.json)
- The 18 changes are enumerated as exact semantic paths. Correction 3 projection alone cannot cover changes to these existing saved values. [Semantic diff](catalog-golden.semantic-diff.json) · [Replay commands, hashes and exit code](golden-replay-and-proof.txt)

## 3. Verification at HOLD

The target-offset test first reproduced the long-run collapse at `0a1b254`. The committed calibrated head then passed all **179 focused tests** in seven files. Both names in section 1 stay at baseline bytes. [RED](RED.txt) · [GREEN at calibrated head](GREEN-calibrated.txt) · [Scope proof](scope-proof.txt)

Retune 2 passed **18/18 cells** and **6/6 levy cases**. Good achieved W8 and W20 role milestones and maximum stress 3 in W9–40. Bad reached stress 40 in W12, with first unpaid W9 on Normal and W18 on Easy. The final catalog sets Concubine Arousal relief to 29, down from 65, with direct stress relief at 5. [Calibration table and raw outputs](calibration-summary.md)

The branch is local. R3.4 gates, smoke, performance and push are outside this release of the HOLD.

