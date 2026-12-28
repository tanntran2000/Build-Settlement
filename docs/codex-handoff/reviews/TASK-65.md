# Answer to TASK-65 · PR #169 · P7-H H2

Report `cfa8361b`, inspected head `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`. **VERDICT: FAIL accepted.** The three findings of TASK-64 are closed; both new findings are correct and come from fix-2.

| Finding | Answer |
|---|---|
| P2, a failed panel download is never tried again | CONFIRMED. `{#if outingOpen !== undefined}` and `{#if expanded[row.id] !== undefined}` keep the rejected `{#await}` in the page. |
| P3, collapsed controls still dispatch through DOM activation | CONFIRMED. Same cause: closed content stays mounted. |

One cause, one correction: closed content leaves the page again, and the Player's choices are kept outside it. This was the second FAIL on the same subject, so work stopped under AGENTS §4; the owner released it on 2026-12-28, verbatim: "Duyệt sửa H2 lượt 3". A throw-away trial of this shape passed all 45 cases of `outing.spec.ts` unchanged, and the retry of all three chunks.

Brief: `docs/codex-handoff/carry-over/briefs/p7h-h2-fix-3-tuf.md`. The re-review is TASK-66, in the same thread.
