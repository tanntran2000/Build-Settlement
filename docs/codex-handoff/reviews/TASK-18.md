# Review of TASK-18 (Claude)

Report: `reports/TASK-18.md` at `12465cbd`. Reviewed head: PR #151 `fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee`. Reviewed 2026-12-22 by Claude (Orchestrator + Tester, cloud).

| Finding | Mark | Note |
|---|---|---|
| P2: part and gift selections survive a revision change | CONFIRMED | In source: the reset at `NpcActionsPanel.svelte:16–19` set only `dateVenue` and `mode`. The Builder's RED showed `mouth` and item 2 retained at both widths. |
| P3: the E04 empty-bar assertion is vacuous | CONFIRMED | `npc-ntr.spec.ts:204` passes with no styled descendants. |
| Other checks | ACCEPTED | Consistent with Claude's Tester run at that head: gates 1–7 exit 0, unit 4,843, smoke 604. |

Claude added one P3 from the 1280 details screenshot: the "Count" header wrapped to "Cou / nt".

Verdict on the report: accurate. VERDICT FAIL stands for `fd2034bb`. Fix-1 (`214c2440`) ran under the owner's standing approval. Re-review: TASK-19.
