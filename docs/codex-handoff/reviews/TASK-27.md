# Review of TASK-27 (Claude)

Report: `reports/TASK-27.md` at `ca536ddb`. Reviewed head: PR #156 `0c57d0d6a260e349d98b7c181cab8458d9656001` (tree `25dd7646`). Reviewed 2026-12-22 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| P2-1: a cancelled event leaves its warning in the report | **CONFIRMED, fix-1** | Reproduced with two failing tests at `0c57d0d6`. Decision 7 moves the route check after the body step, and Claude's draft forgot that the warning was already written. Fix-1 removes only the warning of a plan that the final check cancels. Resolved-event rows, other NPCs' warnings and the warning beside a stray stay. |
| P2-2: End Week medians above 50 ms | **NOT a defect of this PR** | The same script, on one idle machine, both revisions in turn: see below. The raw files are in `carry-over/p7desc-d2b-local/cloud-timing/`. The reviewer's base revision also passed 50 ms in one of its two runs, so that container is too slow and too noisy for this limit. No threshold changes. |
| Planned outcomes, straying, requests, gate, floor, codecs | ACCEPTED | They agree with D2_Y01 to Y13 and extend them. |
| Core 25 or more keeps `strayed` for good | CONFIRMED, by design | Live never falls below Core, and the approved rule clears only below 25. In the report's three runs without any attention, Core reached 28, 51 and 67 within 104 weeks, mostly through the outsider events that follow the first stray. Reported to the owner as a balance note for D5, not as a defect. |
| Ignored requests of a loyal NPC end her protection | CONFIRMED, by design | Known and accepted in G0 (affection −3 each time). |

Paired timing, 100 NPCs, 32 warm-ups, 200 samples, medians in ms (cloud, Node 22, idle, 14:32 to 14:33 UTC):

| Run | Ordinary | All horny and neglected |
|---|---:|---:|
| `main` `3e628b3e`, 1 | 25.41 | 25.40 |
| D2b `0c57d0d6`, 1 | 24.80 | 26.43 |
| `main` `3e628b3e`, 2 | 25.03 | 24.94 |
| D2b `0c57d0d6`, 2 | 25.23 | 25.84 |
| fix-1 | 25.60 | 25.48 |

TUF, the evidence machine of the plan: 28.5 and 28.5 at `0c57d0d6`.

Verdict on the report: accurate on P2-1; the measurements in P2-2 are honest, and their own base run shows that they do not isolate this PR. FAIL stands until fix-1 is reviewed. This is failure 1 on the warning issue.
