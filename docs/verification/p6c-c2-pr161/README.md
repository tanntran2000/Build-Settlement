# P6-C C2 (weekly rules of worn items) — PR #161 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/161 (`feat/p6c-c2` → `main`)
- **Tested head:** `531be7584f855c38418598f672630e1fe44fcd92`
- **Tested tree:** `709d595c5b3f08ce76ab44be87d27d1b1488d754`
- **Base:** `main` `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`, tree `c9975d0874be9349ab0720d5241069e3dddad7e5` (P6-C C1 #160 merged). The PR is 0 behind and 2 ahead.
- **Scope:** 17 files; ten product paths +154 / −25, seven test files +372 / −1. No dependency, ruleset, command or state key change.
- **Plan:** `docs/superpowers/plans/2026-12-24-p6c-adult-items.md`, PR C2 with Corrections 3 and 4.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC.
- **Date:** 2026-12-24
- **Disclosure:** Claude wrote the product code and the tests. The Builder checked the patches against the plan, ran RED, GREEN and the gates, and committed them. The Codex Cloud review is the independent check.

## Results at the tested head `531be758`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-531be758.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,576 / 5,576 tests in 236 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | exit 0, 635 / 635, no retry, 8.3m | `tester/cloud-smoke-531be758.txt` |
| Required CI (Quality Gate CI) | pending, run 51520940454 | GitHub Actions |
| claude-review check | success at this head, run 51520940560 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,576 / 5,576 | `builder/README.md`, `builder/gate-*-r2.txt` |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=4`. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC window: 2026-12-24T05:29:27Z (gate 1) → 05:40:16Z (smoke end). No gate and no test was re-run at this head.

## Measurements

**End Week with 100 NPCs** (200 samples a run, median ms, limit 50 ms). Script and raw data: `tester/end-week-timing/`, `builder/timing-*.json`.

| Where and what | Ordinary | All horny and neglected | 14 pieces worn |
|---|---|---|---|
| TUF, head, runs 1 / 2 | 30.7 / 30.7 | 31.8 / 31.7 | 43.8 / 44.9 |
| Cloud, head, runs 1 / 2 | 37.5 / 35.6 | 41.8 / 33.2 | **57.7 / 52.7** |
| Cloud, head, runs 3 / 4 | 33.5 / 28.7 | 32.8 / 28.8 | **50.9** / 45.3 |
| Cloud, head, runs 5 / 6 | 31.7 / 29.9 | 30.8 / 31.6 | 41.9 / 49.7 |
| Cloud, `main`, same window as runs 5 / 6 | 30.3 / 29.5 | 30.6 / 30.6 | 41.9 / 43.9 |

The limit for the 14-piece case is met on TUF and in three of six cloud runs; the other three are above it. The shared cloud machine changes its speed between windows. No play can reach this case before C3. The owner decided to keep C2 as it is and to start C3 with a speed-up (plan, Correction 4).

An earlier `main` figure (51.9 and 44.7 ms, quoted in the plan and in TASK-40) came from a scratch copy whose product source equals `main` but whose development dependencies were those of PR #147. It is replaced by the clean checkout above.

| Other measurement | Result | Bound | Raw data |
|---|---|---|---|
| Guard bot, 500 seeds × 2 difficulties, 104 weeks | 1,000 runs, 1,124,970 commands, 0 failures | 0 | `tester/guard-bot/` |
| Guard bot with pieces given to NPCs every week, 39 weeks, boredom on for every second seed | 1,000 runs, 486,260 commands, 0 failures | 0 | `tester/gear-stress/` |
| NPC-weeks without work, 20 posted NPCs, 10 seeds, 60 weeks | as shipped 60.4 %, boredom on 63.0 % (+2.6 points) | +5 points | `tester/balance-531be758.txt` |
| The same with all 20 Dark | 58.9 % and 67.0 % (+8.1 points) | none in the plan; told to the owner | same |
| First download (cloud build) | 226,338 B gzip | 250,000 B | sum of the `gzip -c` sizes of the built HTML, JS and CSS |

Both bot runs used the cloud draft before the commit. Its tree is `709d595c`, the tree of the tested head.

## Run history

- **RED and GREEN (TUF).** 44 failed, 248 passed in six files on the tests-only tree `910d04ea`; GREEN 292 / 292.
- **Three HOLDs before the push,** all in helper commands of the Builder, none in code: a `node -e` quotation, a quoted patch path (AGENTS §4, released by the owner), an unexpanded wildcard in an optional search. Gate 6 was interrupted by the third; all seven gates then ran again in order (`-r2`). See `builder/HOLD*.md`.

## Independent review

Codex Cloud, one new thread for PR #161. Reports are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-40 | `531be758` | running | pending |

## Owner decisions (Tân, verbatim)

- "Duyệt khung và 11 hướng"
- "Duyệt spec P6-C"
- "Duyệt plan, làm C1"
- "Duyệt thêm 1 file" (`simulation/src/household-week.ts`)
- "Cho T3 làm tiếp C2"
- "Tăng tốc ở đầu C3"
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
