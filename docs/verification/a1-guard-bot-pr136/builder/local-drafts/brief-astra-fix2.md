A1 Builder: Astra round 2 on PR #136 at f9f086a is FAIL (C:/Users/Admin/.t3/local-drafts/a1-guard-bot/astra-review/astra-round2.md, SHA-256 787add7e…). Owner (Tân), verbatim, 2026-12-15: "Sửa cả 4, Astra lần 3 (Recommended)". Binding: plan Correction 7 on docs/a1-guard-bot at b78caaf (local copy plan7.md, SHA-256 dad38c7d689ecb57d66967771503b1fd5bffb5d2e3bd6d3fecdfa7821ad9e72b). Read C7 and Astra round 2 findings 1–4 plus the P3 checkpoint note in full first. Runner config unchanged (a1-run.json 39c8782e…). Note: Claude's stopped Tester run left nothing running; check quiet as usual.

Fix R1–R5 in bot code only (same 8 paths). guard-bot-self.test.ts byte-frozen (dbd0c6aa…) and 17/17; the existing 11 tests in guard-bot-fixes.test.ts stay unchanged and passing; add new tests to that file.

Order (TDD):
1. Add one test per item: R1 a draw-only P4 divergence (same state and refusals, different generated commands, e.g. null vs []) fails through recording and fixture playback with the fault and passes without it; R2 Astra's tape (12 SET_LEVY, three stale END_WEEK at revision 11, then a valid END_WEEK) is not a stall and reaches week 1; R3 an END_WEEK result with cohorts +1 and roster −1 fails; R4 a post-reload P1 fault's record keeps the checkpoint and its replay reproduces the failure; R5 a P5 fixture with reloadAt beyond the tape is rejected.
2. RUN red:fix2-red on that file; each new test fails for the predicted reason (say which assertion); the 11 old ones still pass.
3. Fix. RUN run:fix2-new, run:fix2-self (17/17), run:fix2-typecheck, run:fix2-lint, run:fix2-fixed-1 / -2 / -3 (median ≤ 30 s), run:deep-50e with GUARD_BOT_SEEDS=50 GUARD_BOT_WEEKS=104 GUARD_BOT_OUT=C:/Users/Admin/.t3/local-drafts/a1-guard-bot/delivery/deep-50e.
4. A game failure: bug list with replay, HOLD, no game fix.
5. If all passed: commit:a1-6, message `test(simulation): guard bot keeps both P4 tapes, separate headcounts, reload checkpoints`, body citing Correction 7. Then quiet:fix2-quiet, gates:fix2-gates, smoke:fix2-smoke, push:fix2-push fix2-gates fix2-smoke, read back remote head and tree. Smoke failure: copy its test-results folder into delivery/ first, then HOLD, no rerun.
6. HOLD with delivery/FIX2-REPORT.md: per item the test, RED reason and fix; timings; deep-50e counts; gate/smoke exits; head/tree; SHA-256.

Shared runner only; labels never reused; runner failure = stop and HOLD; no sed or native text pipes; never edit while a run is going. Reply with model and effort, phases with exits, counts, timings and the report path.
