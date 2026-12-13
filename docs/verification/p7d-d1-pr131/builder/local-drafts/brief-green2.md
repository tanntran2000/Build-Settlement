P7-D D1 Builder: release of the GREEN HOLD at run:green-ui, then finish GREEN, gates, smoke and push.

Claude's probe at your GREEN working tree (temporary copy of v16-load.test.ts, removed; status unchanged): `toEqual` passes for L001, L002 and L004, so values are equal. L002 differs only by prototype: the existing loaders return null-prototype objects from `captureSaveData` (behaviour on main; the existing loader tests compare with `toEqual`). L001 and L004 also differ in key order at byte 19,966: the product writes `...npcs, bonds, player...` (correct, as S001 pins) while the test helper `expected()` appends `bonds` after `profiles`. The product is right; the test has two defects.

Owner (Tân), verbatim, 2026-12-12: "Sửa 2 chỗ test (Recommended)". Recorded as plan Correction 3: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-fda43c0.md (SHA-256 376c236b8dacf4436c904f523f0ab51529fd29375d37ea5bface3d382c165eef).

Runner HOLD released by Claude: HOLD.txt renamed HOLD-1-green-ui-released.txt. Same runner and config; labels never reused (green-ui is spent; use green-ui-2).

1. Test-only fix in packages/ui/src/__tests__/v16-load.test.ts, nothing else:
   - `expected()` inserts `bonds: []` directly after `npcs` (same key order as the product and S001).
   - L001, L002 and L004: each loader-result `toStrictEqual(X)` becomes `toEqual(X)` plus `expect(JSON.stringify(result)).toBe(JSON.stringify(X))` on the same X. No other assertion, value, name or timeout changes.
   Record the diff in GREEN-REPORT.md.
2. RUN run:green-ui-2 -- npx vitest run packages/ui/src/__tests__/v16-load.test.ts (4/4).
3. Continue the GREEN brief from its step 4: the remaining targeted files and e2e specs (one run: label each), run:green-typecheck, run:green-unit (npm test); then step 5 commit:d1-2 (body adds the Correction 3 quote); step 6 quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; step 7 GREEN-REPORT.md.

Any further failure is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
