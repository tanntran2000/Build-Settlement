# Mansion R3 golden byte approval — HOLD

## 1. Owner decisions

1. Approve replacing `packages/simulation/src/__tests__/fixtures/catalog-golden.json` with the exact bytes in [catalog-golden.after.json](catalog-golden.after.json). Correction 11 item 6 reserves this decision. The tracked file at the candidate head still matches the baseline.

- Current committed SHA-256 `249db351cb41ed547f7512837678f21f3c6c2ffd4fda41b898ce304b39f4c677`. [Exact old bytes](catalog-golden.before.json)
- Proposed SHA-256 `0dadcc9a6269c4d1bd062a48663196dbfdd675e20054bb4243115f4dfe0adb60`. [Exact new bytes](catalog-golden.after.json)
- Candidate branch `feat/mansion-needs`, head `0a1b25429b101bfc79c33daf3830d97aec92868b`, tree `13e9ab5fc2e4abd0d12ed1569c26ee8ea75744b3`. Base `ac47c9cb9957e37a8e0cb2466b54fbf79a8c57fb`, tree `1b9a6b1a892f188400379539a1806c31b90dc0d7`.
- Tân's previous decision, verbatim, “Duyệt cả 7 theo A”. [Binding correction 11](../binding-plan-5add92f.md)

2. Approve the one exact expectation change in `packages/ui/src/__tests__/mansion-view.test.ts:30`. The full unit audit found an additional literal pin for the old room-wide refusal. The new message names the role requirement for the selected resident. [Exact additional byte delta](suite-refusal-proposed-delta.json)

```diff
-    ['room-1', 'This room is closed to moves.'],
+    ['room-1', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'],
```

## 2. Replay attribution

The unchanged production generator ran seeds 0, 42 and 20261028 through 60 End Weeks and the real portable codec. The raw Git blob and the independent R2 source replay match byte for byte. The candidate replay matches its independent repeat byte for byte.

| Seed | Semantic leaves | Needs alone | Penalty effects | Crime events | Final Gold milli |
|---|---:|---:|---:|---|---|
| 0 | 8 | 2 | 6 | 2 → 3 | 1,249,506 → 1,067,581 |
| 42 | 8 | 2 | 6 | 5 → 6 | 1,262,911 → 1,074,079 |
| 20261028 | 7 | 2 | 5 | 4 → 5 | 1,310,359 → 1,121,527 |

- A replay with the stress penalty disabled changes only Player stress 20 → 100 and Arousal 0 → 100 for each seed. [Penalty-off replay](catalog-golden.penalty-off.json)
- With the R3 needs pressure, relief and penalty disabled in an in-memory catalog copy, the candidate reproduces the old golden exactly. The repository catalog, test and generator never read this copy. [Needs-off replay](catalog-golden.needs-off.json)
- The shipped penalty also moves Authority 48 → 0, Security 15 → 0, and Crime 0 → 5 for all three seeds. Gold follows the weekly Order and crime effects. Seed 0 loses 500 wool and seed 42 loses 500 cloth from their prior ending values. Crisis and outside report counts stay at 60 each. Player health stays at 100. [Full semantic paths](catalog-golden.semantic-diff.json)
- A correction 3 projection of v15-added fields by itself cannot account for existing stress, Order and economic fields. The bounded owner approval is for the full exact replay above. The generator, whole-value comparison, timeouts and Hospital-upkeep mutation guard retain their existing bytes.

## 3. Pre-approval evidence

The calibrated route met all 18 scored cells and all six 5% levy targets. The approved twelve existing source substitutions and fixture projections exactly reconstruct the candidate bytes from the base. [Calibration table](calibration-summary.md) · [Scope proof](R3-scope-proof.txt) · [Existing expectation diff](existing-expectations.diff)

The exact-head pre-approval unit run passed 3,593 of 3,597 tests in 168 files, with the three golden comparisons and the old Master Suite copy assertion failing. The four new calibrated browser cases passed. The locally committed branch stops at this approval boundary. R3.4 paired performance, quiet-machine gates, full smoke and branch push remain pending. [Unit audit](R3-pre-approval-unit-audit.txt) · [Delivery index](README.md)

