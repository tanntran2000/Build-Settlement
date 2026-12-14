P7-D D3 Builder: Astra round 1 fixes on branch feat/p7d-d3-arcs-secrets (head fa660ca), then commit, quiet, gates, smoke and push.

Astra round 1 verdict FAIL: C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round1.md (SHA-256 eeecf2f38b4e2cc3d5370a526455abe2eb6b2990ff14bf7e9c57240b3ed90c55). Read it in full.
Owner (Tân), verbatim: "Sửa cả 2 P1 (Recommended)". Recorded as plan Correction 28 at e0b4fcc: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-e0b4fcc.md (SHA-256 b46ce4da689f1c1ea5762e44b38c62800184ad8c03827e34cf142f133b0502e4). Correction 28 items 1–2 are binding. Do NOT do the P3 notes or the legacy R-038 target aliasing.

Runner config unchanged (delivery/runner/p7d-d3-run.json, 0f35015c…, 15 paths); every file to touch is already on it. No new path; if a fix needs one, HOLD. Claude stopped its own Tester run at fa660ca (gates 1–7 had passed, smoke interrupted) and stopped its preview servers; ports 4173/4174 are free and the worktree is yours (HEAD fa660ca, clean). Labels never reused.

1. RED first: add the two Correction 28 tests (npc-secrets.test.ts, npc-arcs.test.ts). red:fix1-red must fail on both for the stated reason (item 1: `counters.trust` 60 live, or live ≠ round trip; item 2: bystander Light increment 2 live vs 0 after reload). If either fails for a different reason (fixture, type, setup), HOLD.
2. GREEN: the product fixes in npc-secret-command.ts and npc-interaction-command.ts only. Run the two touched test files, then `npm run typecheck`, then `npm test`.
3. commit:fix1 with message `fix(simulation): D3 answer counter and Light gate read opening state` and a body that quotes Correction 28 and the owner quote verbatim. One commit.
4. quiet:fix1-quiet, gates:fix1-gates, smoke:fix1-smoke, push:fix1-push fix1-gates fix1-smoke. Do not edit any file while the smoke runs.
5. After the push: delivery/ASTRA-FIX1-REPORT.md (each finding → file:line before → after, the RED reason per test, the tests, phases, totals, pushed head and tree). A failed report edit is reported, not a HOLD on the push.

Any failure in steps 1–4 is a HOLD; no retry, no `git stash`, never weaken or skip a test, never change an existing assertion. Do not open or edit any PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
