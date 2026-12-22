# P7-DESC D2b (horny rule and silent straying) — PR #156 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/156 (`feat/p7desc-d2b-horny-rule` → `main`)
- **Tested head:** `e9be2678ff0b19583b7d41624100e419aa991ba5`
- **Tested tree:** `d416b77031a0d9967ad5642798bb8e6cf267e396`
- **Base:** `main` `3e628b3e88464cf55ec9478abfb1e091379ca79b` (P7-DESC D2a #155 merged). The PR is 0 behind and 3 ahead.
- **Scope:** 17 released paths (8 product, 9 tests), +471 / −49. No data, save key, ruleset, command or screen change.
- **Plan:** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622`, Tasks D2.3 and D2.4 with Correction 3.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22
- **Disclosure:** Claude wrote the product code and the fix-1 patch as trial patches, repaired fixtures in the new tests (r1), and wrote the added cases of r1 and fix-1. The Builder wrote the first test set, checked the patches and committed them. The Codex Cloud review is the independent check.

## Results at the tested head `e9be2678`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-e9be2678.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 5,149 / 5,149 tests in 222 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **613 passed**, exit 0, 9.8 min | `tester/cloud-smoke-e9be2678.txt` |
| Guard bot, 500 seeds (1000 to 1499), 104 weeks, both difficulties | 1,000 runs, 1,103,936 steps, **0 failures** in P1 to P6, all four parts exit 0 | `tester/guard-bot/` |
| Required CI (Quality Gate CI) | success, run 51092820521 on merge ref `62164221`: unit 5,149 / 5,149, smoke 613 / 613 (19.9 min) | `ci-quality-gate-51092820521.txt` |
| claude-review check | success at this head; its one comment on the PR (14:22:44Z) says "No issues found" | GitHub Actions |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: guard bot 2026-12-22T14:35:30Z → 15:10:52Z; gates 15:14:56Z → 15:17:24Z; smoke 15:17:28Z → 15:27:14Z. The guard bot ran before the push, on a worktree with exactly the content of the tested tree `d416b770` (checked before and after). No gate was re-run at this head.

## Measurements asked for by D2.4

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| End Week, 100 NPCs, ordinary (TUF, tested head) | median 28.34 ms | < 50 ms | `builder/fix1/end-week-timing.json` |
| End Week, 100 NPCs, all horny and neglected, 68 stray (TUF, tested head) | median 29.27 ms | < 50 ms | same |
| `main` against D2b on one idle machine (cloud) | `main` 24.9 to 25.4 ms, D2b 24.8 to 26.4 ms | no change expected | `tester/end-week-timing/` |
| Wear at a 10 % outsider rate, 200 seeds × 104 weeks | mean 1.0475 | < 10 | `builder/fix1/runner/fix1-balance.txt` |
| Wear at a 50 % outsider rate | mean 45.265 | 30 to 55 | same |
| First download | 215,323 B gzip (D2a 214,663 B) | 250,000 B | `builder/fix1/first-download.json` |

Scripts: `builder/fix1/end-week-timing.mjs`, `builder/fix1/fix1-size.cjs`. In `tester/end-week-timing/`, `fix1.json` names the parent commit `0c57d0d6`, because fix-1 was not committed yet; the exact-head numbers are the Builder's.

Builder results at `e9be2678` (`builder/fix1/`): RED 2 failed and 32 passed of 34; GREEN 34 / 34; gates 1–7 exit 0, unit 5,149 / 5,149; full smoke 613 / 613 (27.9 min).

## Run history

- **RED HOLD (`builder/red/`):** two new tests had fixtures that did not match the game. Claude's trial found four more defects in the new tests. All were repaired in r1; the released expectations stayed. This was attempt 1 of 2 on that issue, and it did not recur.
- **r1 HOLD (`builder/r1/runner/HOLD.txt`):** a test over 500 seeds passed alone and exceeded the 5,000 ms default in the full suite, because it validated its session 1,000 times. r2 validates the two starting sessions once. The limit, the seeds and the assertions are unchanged.
- **r2 (`builder/r2/`):** gates, smoke and push at `0c57d0d6`. The Builder's guard bot run was stopped and moved to the cloud.
- **Guard bot, first cloud run:** two parts of 250 seeds found 0 failures but took 64 minutes each, over the test's own 60-minute limit, so they exited 1. That run does not count. The run above uses four parts of 125 seeds with the limit unchanged.
- **fix-1:** see the review.

## Independent review

Codex Cloud, one thread for PR #156: `6b2a87b2-61e8-83ec-b595-39f9d9b79111`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-27 | `0c57d0d6` | `reports/TASK-27.md` at `ca536ddb` | `reviews/TASK-27.md` at `b65b056b` | FAIL: P2-1, a cancelled event left its warning in the report (fixed in fix-1); P2-2, End Week above 50 ms in its container (withdrawn in TASK-28) |
| TASK-28 | `e9be2678` | `reports/TASK-28.md` at `6ffb39f7` | `reviews/TASK-28.md` at `21da5c84` | **PASS**, no P1 or P2, one P3 |

P3 disposition: a crisis report can keep a Demand card when the Lord dies of wounds in the same End Week. It exists on `main`, is outside this PR's files, and is hidden by the fallen screen. Kept as a follow-up.

Balance note for D5, by the approved design: `strayed` ends only when every lane is below 25, and a lane never falls below its lasting value (Core). An NPC who is neglected for a very long time can therefore stay `strayed`. The owner was told and has nothing to decide for this PR.

## Owner decisions (Tân, verbatim)

- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Tự đi tìm đàn ông: Ko cần có cảnh báo nhưng sẽ biểu thị trên lịch sử"
- "Ok theo A đi" (plan Correction 3, `995e5622`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover r1, r2, r2a, fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
