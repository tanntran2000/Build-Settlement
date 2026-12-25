# End Week speed fix-1 ledger

Plan: 272e57923888062e7329473862ed4f7bb715fd1e, Correction 1. Report: c2087675, TASK-49.
Authority: Tân, “Duyệt sửa PR 164”.
Correction 1 wins: no alias map; separate repeated records intentionally. Outside/bonds return to structuredClone. Direct world-city wrapper clones NPCs with structuredClone. Existing tests outside the first-release allowance are immutable.
Delivery stays only in this fix-1 directory; the previous untracked main-checkout copy is untouched.
red: exit 1, full output in red.txt.
S_F03 already passes at the starting head; the identical report fixture fails on main with EXECUTION_ERROR while its JSON-round-trip control succeeds. See s-f03-head.txt and main-s-f03.json/txt.
RED committed: b0d69f0c1d94eab33c8e358a000b92602e055883, tree b83f3bf55d001f48e098a37de15d86d9e8dc1894.
One test-helper correction: the first GREEN had 2 S_C05 failures at canonical-state.test.ts:178 because Vitest not.toBe(proxy) itself reads input properties. Replaced only that identity assertion with expect(copy === value).toBe(false). Copy behavior and fixture are unchanged; the original RED failed earlier inside copyData. This is the release exception for one own helper/test setup correction, not a product repair. No recurrence allowed.
focused: exit 0, full output in focused.txt.
core-simulation: exit 0, full output in core-simulation.txt.
Gate 1: exit 0.
Gate 2: exit 0.
One distinct typing correction: first gate 3 exited 2, TS2322 at end-week-checks.test.ts:182, because hobbies has tuple length 2 and cannot be assigned length 0. The new S_F02 mutation now uses reverse(), preserving the tuple shape while proving the returned copy is independent. Product code unchanged. This is a separate release-allowed own typing correction; each issue corrected once, neither recurred. Original gate logs preserved as typing-attempt-1-*. Focused/core and gates rerun on the final tree.
focused: exit 0, full output in focused.txt.
core-simulation: exit 0, full output in core-simulation.txt.
Gate 1: exit 0.
Gate 2: exit 0.
Gate 3: exit 0.
Gate 4: exit 0.
Gate 5: exit 0.
Gate 6: exit 0.
Gate 7: exit 0.
Product commit pushed immediately after gates: 2c8cf904d7e96c606678fc0d3246a022aa095c6c, tree 95ac4f560e2a37d337634b771a05c4c0869620a2, remote verified.
Timing 1: exit 0, medians 22.764, 22.994, 31.500 ms, hashes equal main baseline.
Timing 2: exit 0, medians 22.600, 23.051, 30.916 ms, hashes equal main baseline.
Builder fix-1 delivery complete at 2c8cf904d7e96c606678fc0d3246a022aa095c6c; all hashes equal; local 20% threshold met: true.
