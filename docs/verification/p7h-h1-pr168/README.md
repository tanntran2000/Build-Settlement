# P7-H H1 (wandering women, rules and state): PR #168 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/168 (`feat/wander-rules` → `main`)
- **Tested head:** `c6873f5f63068acdc96d996d7b064c246614b292`
- **Tested tree:** `8c122288ebebd5047184c9a02a8cf867fea599d2`
- **Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` (lipstick L3 #167 merged). The PR is 0 behind and 15 ahead: 116 files, +2,028 / −211.
- **Scope:** rules, state and saves (ruleset `tile-society-22`). No button: the screens come with H2. No dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` at `237b6ae0`, section "PR H1" with its clarifications (points 1 to 24).
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests.
- **Date:** 2026-12-27 (UTC)

## Results at the tested head `c6873f5f`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-c6873f5f.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,493 / 6,493 tests in 260 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 709 / 709, no retry, 9.8 min | `tester/cloud-smoke-c6873f5f.txt` |
| Required CI (Quality Gate CI) | success, run 52075326833: unit 6,493 / 6,493, smoke 709 / 709 (28.7 min) | `ci-quality-gate-52075326833.txt` |
| claude-review check | success at this head, run 52075326838 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 6,493 / 6,493 | `builder/fix-3/gate-*.txt` |
| First download | cloud 248,228 B, TUF 248,501 B gzip; limit 250,000 B | `tester/first-download-c6873f5f.txt`, `builder/fix-3/download-trial.json` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Play and edited saves

| Run | Head | Result |
|---|---|---|
| **Guard bot, cloud: 500 seeds × 2 difficulties × 104 weeks (plan H1.5)** | `c6873f5f` | 1,000 games, 1,172,450 steps, 92,107 closed weeks, 280 falls, **0 violations** (`tester/h1-5-exact-head/guard-500.json`) |
| **Sameness, cloud: 40 games × 30 weeks without the feature, against `main` (plan H1.5)** | `c6873f5f` | equal after removing `wander` and mapping the ruleset (`tester/h1-5-exact-head/digest.json`); the three markets are byte-identical (`market.json`) |
| Guard bot, cloud: 10 seeds × 2 difficulties × 104 weeks | `c6873f5f` | 20 games, 19,455 steps, 0 violations (`tester/guard-bot-c6873f5f/`) |
| Courting bot, cloud: 12 games of up to 40 weeks, careful play | `c6873f5f` | no violation, no `EXECUTION_ERROR` (`tester/court/courting-c6873f5f.json`) |
| Three kinds of fuzz with edited saves, cloud | `c6873f5f` | 52,030 commands on 1,900 accepted saves: no `EXECUTION_ERROR` (`tester/court/c6873f5f-*.json`; `h` = weeks near the largest safe integer, `m` = edited played saves, `f` = built saves) |
| Guard bot, TUF: 20 seeds, 1,989 weeks | `73982a60` | 0 violations (`builder/fix-2/guard.json`) |
| Guard bot, TUF: 500 seeds, 44,888 weeks, 160 falls | `6db86a58` | 0 violations (`builder/guard.json`) |
| Sameness, TUF: 40 games × 30 weeks without the feature, against `main` | `6db86a58` | equal after removing `wander` and mapping the ruleset (`builder/digest.json`); the three markets are byte-identical (`builder/market.json`) |

**Update 2026-12-28.** Plan H1.5 asks for its measurements at the exact final head. The first version of this folder used the runs at `6db86a58` and `3ffe95ff` in their place, which the audit before the merge rightly refused. All of H1.5 was then repeated at `c6873f5f`: the 500 seeds, the sameness, the pace (cloud) and End Week (TUF). The older rows stay for the record.

## End Week on TUF (limit 50 ms)

| Town | `main` median | PR median | Head | Source |
|---|---|---|---|---|
| **100 NPCs, 3 known women** | 23.070 ms | **23.462 ms** | `c6873f5f` | `builder/exact-head-timing/timing.json` |
| **100 NPCs who came from the city** | 25.879 ms | **26.125 ms** | `c6873f5f` | `builder/exact-head-timing/timing-city.json` |
| 100 NPCs, 3 known women | 25.336 ms | 25.161 ms | `3ffe95ff` | `builder/fix-1/timing.json` |
| 100 NPCs who came from the city | 27.718 ms | 27.673 ms | `6db86a58` | `builder/timing-city.json` |

200 alternating pairs after 32 warm-ups each. At the final head p95 is 27.408 ms and 30.327 ms. The last two rows are the earlier runs.

## Pace against the spec's model

200 courtships for each policy until she joins. Final head `c6873f5f`, cloud (`tester/h1-5-exact-head/pace-rush.json`, `pace-careful.json`):

| Policy | Weeks, spec → real | Action points, spec → real | Husband's visits, spec → real |
|---|---|---|---|
| Rush | 14 → 15 | 24 → 29 | 1.9 → 2.82 |
| Careful | 23 → 13 | 28 → 18 | 0 → 0 |

The earlier run at `6db86a58` gave 15 / 29 / 2.83 and 14 / 19 / 0. Its script wiped the week's log after the first meeting; since fix-1 the engine refuses such a state, so the script stopped at the final head. `pace-exact-head.cjs` keeps the log and counts from the first week with two action points left. Nothing else in it changed.

Careful play is faster than the model said. Nothing was tuned; the owner was told and decides after playing H2.

## Earlier heads

| Head | Tester | Then |
|---|---|---|
| `6db86a58` | gates 7 / 7, unit 6,318, smoke 709 / 709 | TASK-60 FAIL → fix-1 |
| `3ffe95ff` | gates 7 / 7, unit 6,434, smoke 709 / 709 | TASK-61 FAIL → fix-2 |
| `73982a60` | gates 7 / 7, unit 6,477, smoke 709 / 709 | TASK-62 FAIL → fix-3 |

Logs in `tester/`, the Builder's packets in `builder/`, `builder/fix-1/`, `builder/fix-2/` and `builder/fix-3/`. Fix-1 was on hold once under AGENTS §4: the starting state of the new two-cards test failed twice, because End Week keeps back a part of the Purse for a robbery (`builder/fix-1/hold-report.md`). The owner approved the corrected starting state.

## Independent review

Codex Cloud, one thread for PR #168: `6b30864a-6540-83ee-ab7b-4caca7295090`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-60 | `6db86a58` | `reports/TASK-60.md` at `b25528ad`, answer `reviews/TASK-60.md` | FAIL: seven findings; one decided as the plan has it (cards for each woman), six fixed in fix-1 |
| TASK-61 | `3ffe95ff` | `reports/TASK-61.md` at `3a5c8005`, answer `reviews/TASK-61.md` | FAIL: two P2 on a log of another week, only in edited saves; fixed in fix-2 |
| TASK-62 | `73982a60` | `reports/TASK-62.md` at `44e0fd3c`, answer `reviews/TASK-62.md` | FAIL: one P3 near the largest safe integer, only in edited saves; fixed in fix-3 |
| TASK-63 | `c6873f5f` | `reports/TASK-63.md` at `7bc65986`, answer `reviews/TASK-63.md` | **PASS**, no finding |

## Known, outside this PR

`main` accepts a save whose log week differs from the city week. In such an edited save, Date or Intimacy with an NPC who wears lipstick ends in `EXECUTION_ERROR` on `main` too. It is on the list of later fixes.

## Owner decisions (Tân, verbatim)

- "A. Tự chọn nơi đi"; "A. Có thanh nghi ngờ"; "A. Chồng thành tình địch"; "A. Có giá phải trả"
- "Duyệt khung P7-H"; "Duyệt spec P7-H"; "Duyệt kế hoạch P7-H"
- "Duyệt file và test H1" (the clarifications, 3 more product files, the 55 existing test files, 10 fixtures)
- "Cho sửa test, làm tiếp" (AGENTS §4: second correction of the two-cards test, and the rest of fix-1)
- "Ok làm đi" (AGENTS §4: fix-2)
- "Duyệt sửa H1 lượt 3" (fix-3)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out patches, scripts and large raw files that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/p7h-h1-local/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
