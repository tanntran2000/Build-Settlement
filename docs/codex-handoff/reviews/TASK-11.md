# Review of TASK-11 (Claude)

Report: `reports/TASK-11.md` at `b7dcede4`.
- Inspected PR #146 head `ff34a58db1945ea26bbd87db3ede0a7718396cc2` (tree `327e0f85072483db1e9c01e98c359db6688d4bd4`), base `main` `6183641e`.
- Launched by T3 Claude on TUF in a new PR #146 thread. Launch details are in METRICS.
- Reviewed 2026-12-19 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| 1. Scope | CONFIRMED | `git diff --stat 000cf974 1db3bf9e`: 19 allowlist paths, +756/−33. This matches the Builder delivery and Claude's cloud GREEN tree `0aecea33`. |
| 2. Text | ACCEPTED | Checked by the report with direct validator probes. The text pins are RED tests that pass at the head. |
| 3. Determinism | ACCEPTED | Probe-based. The pinned draw tests pass at the head, in Claude's run (4,633 / 4,633) and in the Builder's. |
| 4. Posts | CONFIRMED | 85 / 59 / 2120 is the same arithmetic as GREEN r1: Ledger legendary secondary +4; floor(85 × 0.7) = 59; wheat 2000 × 106 / 100. |
| 5. Tier and discovery (P2) | CONFIRMED | Reproduced in the cloud at `ff34a58d` as a save/reload unit test. An older card with id `ntr-<week>` suppresses the new card and the confrontation line; an older card with any other id does not. Fixed by fix-1 (`carry-over/briefs/e2b2-fix1-tuf.md`), as the report suggests. |
| 6. Guard bot | ACCEPTED | Test support only; no product import. |
| 7. Timing | CONFIRMED | Medians match the Builder's delivery at `6e08113f`: S1 20.782 → 21.639, S12 26.390 → 27.050, B 24.975 → 25.179 ms. |
| 8. RED history | CONFIRMED | Matches the r2, r3 and GREEN r1 releases. |
| 9. Update | CONFIRMED | Parents `1db3bf9e` and `6183641e`; the extra diff equals PR #145's two lines. |

Claude's Tester run at `ff34a58d`:
- gates 1–7 all exit 0, with unit 4,633;
- full cloud `CI=1` smoke 554 passed, exit 0;
- `git status` empty afterwards.

The report did not run Vitest, typecheck or lint itself, because its checkout had no dependencies. Claude's runs cover those.

Verdict on the report: accurate. VERDICT FAIL stands for `ff34a58d`.
- Fix-1 follows the suggested fix: a deterministic unused id per NPC, skipping only when a card for the same event week exists.
- It adds the two save/reload cases. It runs under the owner's standing approval (mailbox v1.6).
- Re-review: TASK-12 in the same PR #146 thread.
