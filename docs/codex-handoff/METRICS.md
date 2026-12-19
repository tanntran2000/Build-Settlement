# Claude–Codex Cloud interaction metrics

Maintained by Claude. One row per task. Reviewed with Tân every 5 tasks to propose the next protocol version.

| Task | Kind | Started by | Start → report | Format OK | Findings (confirmed / refuted / unchecked) | Problems | Action |
|---|---|---|---|---|---|---|---|
| TASK-01 | cross-check (C15 sweep, PR #142 @ c193d314) | Tân, chat paste | ~60 min | yes (pre-v1 format) | 2 P2 confirmed (match Astra r2 + Builder C15 Step 0); 1 P3 confirmed by Claude probe at 8975226 (direct callers only, not player-facing); review `reviews/TASK-01.md` | Task given via chat, report also posted to T3; Cloud read the box README without being told | Protocol v1: Claude starts runs itself; no T3 for Cloud |
| TASK-02 | protocol check | Claude, `codex exec --cloud` | < 2 min | yes | 2 confirmed / 0 / 0 | Claude: short env id + open stdin failed once | README v1.1 adopts both findings |
| TASK-03 | review (PR #143 AGENTS G5 @ ce8ac0fa) | Codex Cloud scheduled fallback (no paste) | ~120 min from task commit | yes | 2 confirmed (P2, P3) / 0 / 0; review `reviews/TASK-03.md` | Run started by a Cloud-side schedule, not by Claude or Tân | FAIL → fix at `d08d7735`; protocol v1.3 (merge kind, gated); re-review TASK-04 |
| TASK-04 | review (PR #143 r2 @ d08d7735 + README v1.3) | Codex Cloud scheduled fallback (no paste), after TASK-05 | ~6 h from task commit (16:55Z → ~22:50Z) | yes | 1 P2 accepted (Cloud has no GitHub API access; not observable by Claude); TASK-03 fixes confirmed; review `reviews/TASK-04.md` | Cloud cannot execute the merge kind as configured | FAIL → §4 HOLD to Tân (second failed round on PR #143); Tân chose option 2 (2026-12-19, dde1fb30): README v1.4 executor check, PR #143 kept as written, G5 by dot or Tân; TASK-04 FAIL stays on record |
| TASK-05 | review (PR #142 E2a r3 @ 8975226) | Codex Cloud scheduled fallback (no paste) | ~214 min from task commit (17:21Z → 21:55Z) | yes | 0 new; 1 P3 carried forward, confirmed nonblocking; review `reviews/TASK-05.md` | Fallback fired after 240 min, not ~100; Cloud picked TASK-05 before TASK-04 (newest first, as specified) | PASS → PR #142 ready for G5 (dot or Tân) |
| TASK-06 | review (PR #143 @ d08d7735 + README v1.4, confirm TASK-04 P2 closed) | T3 Claude on TUF, `codex exec --cloud` (first v1.5 launch; probe at 2f5d99e3); launch 2026-12-19T01:41:34Z, thread `6b25e0d1-cba8-83ec-858d-26f6664df10d`, exit 0, 110 s; model gpt-6.3-astra, effort medium (owner's choice; `--cloud` rejects a reasoning-effort override) | ~2 min from launch (01:41:34Z → report 01:43:16Z); ~59 min from task commit (00:44Z) | yes | 0 findings; all checks confirmed; review `reviews/TASK-06.md` | Report commit authored as the owner's git identity (CLI-launched run) | PASS → PR #143 ready for G5 (dot or Tân) |
| TASK-07 | review (PR #143 @ ed2050e0, branch updated from main) | T3 Claude on TUF, `codex exec --cloud`; launch 2026-12-19T01:46:26Z, thread `6b25e1f5-9e4c-83ec-9c6f-c7e365c7e100` (PR #143 thread, owner: "Mỗi PR một thread"), exit 0, 123 s; gpt-6.3-astra medium | ~2 min from launch; ~3 min from task commit (f5f68999) | yes | 0 findings; all confirmed (diff SHA differs by environment, content identical); review `reviews/TASK-07.md` | none | PASS → PR #143 G5 once CI green |
| TASK-10 | review (PR #145 e2e evidence paths @ bb99d39; test-only) | T3 Claude on TUF, `codex exec --cloud`; launch 2026-12-19T06:22:08Z, end 06:24:43Z, exit 0, new thread `6b262295-2d98-83ec-bca5-c3d9c8f8113e`; gpt-6.3-astra medium | ~2.5 min from launch; ~16 min from task commit f8e13d1d (06:12Z → report 6d403325) | yes | 0 findings; 5/5 checks, 4 confirmed + 1 accepted (Windows via path.win32); review `reviews/TASK-10.md` | Launch waited ~15 min: TUF needed the owner's approval in its own session; the cloud-relayed approval "Duyệt gửi TASK-10" was not accepted until Tân typed "Duyệt gửi r2 và TASK-10" on TUF | PASS → PR #145 G5 once CI green. Not counted in the product assessment set (test-only PR) unless Tân says otherwise |

## Assessment set: product PRs since TASK-03

Owner (Tân, 2026-12-19, verbatim): "Ok chọn phương án 2 nhé, bạn báo lại cho Claude qua file bàn giao rồi tiếp tục theo dõi và đánh giá sau 3 PR như đã thống nhất." Codex assesses the first three distinct product PRs reviewed since TASK-03, each once it has Claude's review or 24 h after its report. PR #142 counts once; protocol PR #143 is excluded. Times are commit times, UTC.

| # | PR | Task(s) | Launch source | Retries | Intervention | Task commit | Report commit | Claude review commit | Verified findings |
|---|---|---|---|---|---|---|---|---|---|
| 1 | #142 E2a | TASK-05 | Codex Cloud scheduled fallback ("after 240 minutes without a report") | Cloud 0; Claude 1 (empty review commit 1c0c2cdc, followed by 629884ba) | none (no owner paste) | 792045e4 2026-12-18T17:21:04Z | bfb864a5 2026-12-18T21:55:34Z | 629884ba 2026-12-18T21:56:35Z | 0 new; TASK-01 P3 carried forward, CONFIRMED nonblocking; VERDICT PASS accepted |
| 2 | #144 E2b.1 | TASK-08, TASK-09 (re-review after update from main) | T3 Claude on TUF, `codex exec --cloud` (v1.5); new thread 6b25ff51-b1d0-83ec-9e66-0bd3b409f133; launch 2026-12-19T03:51:41Z, end 03:55:18Z, exit 0; TASK-09 via `codex exec resume --cloud` in the same thread, launch 04:05:12Z, end 04:06:40Z, exit 0 | Cloud 0; Claude 0 | none (owner approved the launches on TUF: "Duyệt gửi TASK-08", "Duyệt gửi TASK-09") | f4a7029b 2026-12-19T03:09:03Z; e986d39d 04:04:30Z | 30413a97 2026-12-19T03:54:58Z; 77056601 04:06:27Z | aed99113 2026-12-19T03:56:06Z; 76bc49f1 | 0; both VERDICT PASS accepted (TASK-08: Cloud replayed RED/GREEN with a Node harness, no Vitest; TASK-09: byte comparisons) |
| 3 | — | — | | | | | | | |

## Protocol changes

- v1 (2026-12-18): Claude starts Cloud runs via `codex exec --cloud`; reviews/ and METRICS added; Cloud stops posting to T3.
- v1.1 (2026-12-18): TASK-02 findings P2 + P3 adopted.
- v1.3 (2026-12-18): TASK-03 findings adopted; merge task kind, gated on PR #143 being on `main`.
- v1.4 (2026-12-19): TASK-04 finding and owner option 2; executor capability check before any merge task; scheduled-fallback launches recorded; assessment set added.
