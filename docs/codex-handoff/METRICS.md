# Claude–Codex Cloud interaction metrics

Maintained by Claude. One row per task. Reviewed with Tân every 5 tasks to propose the next protocol version.

| Task | Kind | Started by | Start → report | Format OK | Findings (confirmed / refuted / unchecked) | Problems | Action |
|---|---|---|---|---|---|---|---|
| TASK-01 | cross-check (C15 sweep, PR #142 @ c193d314) | Tân, chat paste | ~60 min | yes (pre-v1 format) | 2 P2 confirmed (match Astra r2 + Builder C15 Step 0); 1 P3 confirmed by Claude probe at 8975226 (direct callers only, not player-facing); review `reviews/TASK-01.md` | Task given via chat, report also posted to T3; Cloud read the box README without being told | Protocol v1: Claude starts runs itself; no T3 for Cloud |
| TASK-02 | protocol check | Claude, `codex exec --cloud` | < 2 min | yes | 2 confirmed / 0 / 0 | Claude: short env id + open stdin failed once | README v1.1 adopts both findings |
| TASK-03 | review (PR #143 AGENTS G5 @ ce8ac0fa) | Codex Cloud scheduled fallback (no paste) | ~120 min from task commit | yes | 2 confirmed (P2, P3) / 0 / 0; review `reviews/TASK-03.md` | Run started by a Cloud-side schedule, not by Claude or Tân | FAIL → fix at `d08d7735`; protocol v1.3 (merge kind, gated); re-review TASK-04 |
| TASK-04 | review (PR #143 r2 @ d08d7735 + README v1.3) | Codex Cloud scheduled fallback (no paste), after TASK-05 | ~6 h from task commit (16:55Z → ~22:50Z) | yes | 1 P2 accepted (Cloud has no GitHub API access; not observable by Claude); TASK-03 fixes confirmed; review `reviews/TASK-04.md` | Cloud cannot execute the merge kind as configured | FAIL → §4 HOLD to Tân (second failed round on PR #143) |
| TASK-05 | review (PR #142 E2a r3 @ 8975226) | Codex Cloud scheduled fallback (no paste) | ~214 min from task commit (17:21Z → 21:55Z) | yes | 0 new; 1 P3 carried forward, confirmed nonblocking; review `reviews/TASK-05.md` | Fallback fired after 240 min, not ~100; Cloud picked TASK-05 before TASK-04 (newest first, as specified) | PASS → PR #142 ready for G5 (dot or Tân) |

## Protocol changes

- v1 (2026-12-18): Claude starts Cloud runs via `codex exec --cloud`; reviews/ and METRICS added; Cloud stops posting to T3.
- v1.1 (2026-12-18): TASK-02 findings P2 + P3 adopted.
- v1.3 (2026-12-18): TASK-03 findings adopted; merge task kind, gated on PR #143 being on `main`.
