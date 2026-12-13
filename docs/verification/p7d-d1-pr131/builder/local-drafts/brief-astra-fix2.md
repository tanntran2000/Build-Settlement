P7-D D1 Builder: Astra round 2 fixes on PR #131 (head 41f8d75), then commit, quiet, gates, smoke and push.

Astra round 2 verdict FAIL: C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round2.md (SHA-256 71bfffae37341030d77995a51ede5b7dc735396b9fb43e07bc284038ad6054a4). Read it in full; P1 is closed, two P2 are open.
Owner (Tân), verbatim: "Sửa 2 P2 rồi review vòng 3 (Recommended)". Recorded as plan Correction 16: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-88c88e1.md (SHA-256 7a63554281853aae714cbd43593a3b0eed3ec0f4889f2d65e9792e188f6fb191). Correction 16 items 1–2 are binding.

Runner config unchanged (e68d7c8e…, 97 paths). Touch only packages/persistence/src/session-records.ts and packages/persistence/src/__tests__/upgrade-v16.test.ts; any other path is a HOLD. The Claude Tester run at 41f8d75 was stopped and its processes ended; the worktree is free (HEAD 41f8d75, clean). Labels never reused. Literal types in new fixtures: use `as const` where `StoredRecord` needs a literal (Correction 15 lesson); run typecheck on the touched package before the full run.

1. RED: add the two U005 cases (array whose element access throws → exact `StoreRecordError` class, ref `world:bonds` and message; Date-backed plain-prototype object with the six valid fields → rejected with ref `world:bonds`, original rows unchanged). red:fix2-red must fail on both for the stated reason.
2. GREEN: in the reader, run every check of the original value (week bound included) inside the row-specific error boundary; clone; validate the detached copy against the same contract before returning it. Keep the existing message text. Run the touched test file, then run:fix2-typecheck, then run:fix2-unit (`npm test`).
3. commit:fix2 with message `fix(persistence): keep bonds row checks inside the row boundary; Astra r2` and a body that quotes Correction 16.
4. quiet:fix2-quiet, gates:fix2-gates, smoke:fix2-smoke, push:fix2-push fix2-gates fix2-smoke. Do not edit any file while the smoke runs.
5. After the push: delivery/ASTRA-FIX2-REPORT.md (each finding → file:line before → after, RED reason, tests, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
