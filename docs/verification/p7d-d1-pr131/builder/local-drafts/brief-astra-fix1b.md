P7-D D1 Builder: release of HOLD 13 (run:fix1-typecheck, TS2345 at upgrade-v16.test.ts:175), then continue the Astra round 1 fixes.

Owner (Tân), verbatim: "Sửa `1 as const`, đi tiếp (Recommended)". Recorded as plan Correction 15: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-59a6723.md (SHA-256 03ec8ac2f43bffeea83b30bdf0b6f44a7ddd4ad36531b2cf030683289f33648f). Your RED (both defects reproduced), GREEN 11/11 and the no-destination tool proof are accepted.

Runner config unchanged (e68d7c8e…). Runner HOLD released: HOLD.txt renamed HOLD-13-fix1-typecheck-released.txt. Labels never reused.

1. upgrade-v16.test.ts:175: only `schemaVersion: 1` → `schemaVersion: 1 as const`. Record the diff.
2. run:fix1-green-2 (the touched test files), run:fix1-typecheck-2, run:fix1-unit (`npm test`).
3. commit:fix1 with message `fix(persistence): reject stray bonds row in historical slots; Astra r1` and a body quoting Corrections 14 and 15.
4. quiet:fix1-quiet, gates:fix1-gates, smoke:fix1-smoke, push:fix1-push fix1-gates fix1-smoke. Do not edit any file while the smoke runs.
5. After the push: finish delivery/ASTRA-FIX1-REPORT.md (each finding → file:line before → after, RED reason, tests, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
