P7-D D1 Builder: Astra round 1 fixes on PR #131 (head 92b91f9), then commit, quiet, gates, smoke and push.

Astra round 1 verdict FAIL: C:/Users/Admin/.t3/local-drafts/p7d-prD1/astra-review/astra-round1.md (SHA-256 762fbb38be4f8edcbdf761326bec08a5aabfc3993948fcb9474c335a1b750315). Read it in full.
Owner (Tân), verbatim: "Builder sửa P1 + 2 P2 + P3 (Recommended)". Recorded as plan Correction 14: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-914d6fd.md (SHA-256 5bceb8a8e042e4acaf6d8bcf2240aa0f5d63b487a2bb2592e832c54f121e6fdc). Correction 14 items 1–4 are binding.

Runner config unchanged (e68d7c8e…, 97 paths); every file to touch is already on it. No new path; if a fix needs one, HOLD. The Claude Tester run at 92b91f9 was stopped and its processes ended; the worktree is free (HEAD 92b91f9, clean). Labels never reused.

1. RED first: add the tests for items 1, 2 and 4 (U005 mixed historical row rejected with ref `world:bonds` and stored rows unchanged; U005 malformed/uncloneable value reports `StoreRecordError('world:bonds')`; v16-load current v17 case with one valid bond and nonzero road). red:fix1-red must fail on items 1 and 2 for the stated reason. Item 4 may already pass (it guards a regression); record it.
2. GREEN: the product fix in `persistence/src/session-records.ts` (items 1–2) and the tool fix in `simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts` (item 3: destination only when supplied; verification mode works with no outside directory — prove it by running verification mode with no destination). Run the touched test files, then typecheck, then `npm test`.
3. commit:fix1 with message `fix(persistence): reject stray bonds row in historical slots; Astra r1` and a body that quotes Correction 14. One commit is fine.
4. quiet:fix1-quiet, gates:fix1-gates, smoke:fix1-smoke, push:fix1-push fix1-gates fix1-smoke. Do not edit any file while the smoke runs.
5. After the push: delivery/ASTRA-FIX1-REPORT.md (each finding → file:line before → after, the RED reason, the tests, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test. Do not open or edit the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
