# P6-C C3 (Drug Store, potions, books, condoms) — PR #162 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/162 (`feat/p6c-c3` → `main`)
- **Tested head:** `2acd4b30f548c72386c65413a8cda2bc9201aa22`
- **Tested tree:** `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`
- **Base:** `main` `560dc75337c1ee9612b3f0593b41c92fa31bdf20`, tree `163e55926a16de267816da47984427733f65e896` (P6-C C2 #161 merged). The PR is 0 behind and 8 ahead.
- **Scope:** 38 files; 22 product paths +829 / −125, 16 test files +443 / −46. No dependency, ruleset or state key change.
- **Plan:** `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `ffaa7897`, PR C3 with Corrections 1 and 4 to 9.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC.
- **Date:** 2026-12-24 and 2026-12-25 (UTC)
- **Disclosure:** Claude wrote the product code and the tests, the three fix rounds included. The Builder checked the patches against the plan, ran RED, GREEN and the gates, and committed them. The Codex Cloud review is the independent check.

## Results at the tested head `2acd4b30`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-2acd4b30.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,714 / 5,714 tests in 237 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke, run 1 (4 workers) | **exit 1**, 633 / 635, two timeouts, 13.6m | `tester/cloud-smoke-2acd4b30.txt` |
| Full `CI=1` smoke, run 2 (3 workers) | exit 0, 635 / 635, no retry, 15.7m | `tester/cloud-smoke-2acd4b30-run2.txt` |
| Required CI (Quality Gate CI) | success, run 51686920053: unit 5,714 / 5,714, smoke 635 / 635 | `ci-quality-gate-51686920053.txt` |
| claude-review check | success at this head, run 51686919930 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,714 / 5,714 | `builder/fix-3/README.md`, `builder/fix-3/gate-*.txt` |

**Why the smoke ran twice.** In run 1 the test `npc-bonds.spec.ts:251` passed its 60 s limit at 1280 and 1600 px. The cloud host was slow: the whole run took 13.6 minutes instead of 7.2 to 8.4 at the earlier heads, where the same two tests took 21 to 28 s. The file alone passed 48 / 48 (`tester/rerun-npc-bonds-2acd4b30.txt`, 38 and 35 s). Run 2 used three workers and the same limits; the two tests took 55 and 52 s, still close to the limit. The required CI passed them at the same head. No code, test or limit changed in between.

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Results at the earlier heads

| Head | Tester gates and full smoke | Builder (TUF) |
|---|---|---|
| `3557d60a` (C3) | 7 / 7, unit 5,702; 635 / 635 | 7 / 7; RED 20 failed / 670 passed and one suite that cannot load, GREEN 761 / 761; `builder/c3/` |
| `81539a03` (fix-1) | 7 / 7, unit 5,709; 635 / 635 | 7 / 7; RED 7 failed / 157 passed, GREEN 164 / 164; `builder/fix-1/` |
| `e82abda4` (fix-2) | 7 / 7, unit 5,712; 635 / 635 | 7 / 7; RED 3 failed / 164 passed, GREEN 167 / 167; `builder/fix-2/` |
| `2acd4b30` (fix-3) | see above | 7 / 7; RED 2 failed / 89 passed, GREEN 91 / 91; `builder/fix-3/` |

## Measurements

**End Week with 100 NPCs** (200 samples a run, median ms). Script and raw data: `tester/end-week-timing/`, `builder/*/timing-*.json`. The limit is 50 ms and counts on TUF since Correction 8.

| Where and what | Ordinary | All horny and neglected | 14 pieces worn |
|---|---|---|---|
| **TUF, `2acd4b30`, runs 1 / 2** | 31.1 / 30.7 | 31.3 / 31.2 | **42.8 / 42.4** |
| TUF, `e82abda4`, runs 1 / 2 | 29.8 / 34.9 | 30.6 / 36.0 | 43.4 / 47.9 |
| TUF, `81539a03`, runs 1 / 2 | 26.7 / 27.0 | 27.3 / 27.2 | 37.3 / 37.6 |
| TUF, `3557d60a`, runs 1 / 2 | 26.9 / 26.2 | 26.7 / 26.7 | 35.3 / 35.1 |
| Cloud, `81539a03`, runs 1 / 2 | 23.2 / 23.1 | 23.4 / 23.9 | 31.5 / 32.3 |
| Cloud, `e82abda4`, runs 1 / 2 | 33.5 / 35.4 | 32.9 / 41.7 | **52.7 / 50.8, above 50** |

Alternating in one cloud window, 14 pieces: `main` 42.8 / 43.1 / 40.4, `81539a03` 38.2 / 35.1 / 33.2, `e82abda4` 41.9 / 39.0 / 43.9 ms, all with the same game result (`alternating-*.json`; the files name the checkout head `e82abda4`, the product sources of the other two were put in place for the run).

The faster key check of C3.0 did not survive the review: it answered differently from `main` for objects that change while they are read. Fix-2 took it back, and with it most of the gain. The two cloud runs above 50 ms broke the condition of Correction 4.2. The owner decided that the limit of C3 counts on TUF (Correction 8). A separate PR makes End Week faster before the lipstick package.

**Final head against `main` in the cloud (Correction 8.1).** The first version of this file said that no cloud timing was made at `2acd4b30`, although Correction 8.1 asks for one. The check before the merge found the gap. It was measured on 2026-12-25 from 02:51 to 03:06 UTC: eight pairs, the order changed in each pair, clean checkouts of `main` `560dc753` and `2acd4b30` in one worktree, nothing else running. The rule was written down first (`tester/end-week-timing/final-head-vs-main/METHOD.txt`): the head's median of eight run medians must not be above that of `main` for 14 worn pieces. All 16 runs count.

| Case | `main`, median of 8 (range) | `2acd4b30`, median of 8 (range) | Difference | Head slower in |
|---|---|---|---|---|
| **14 pieces worn** | 68.2 ms (61.1 to 81.0) | **64.1 ms** (60.5 to 82.5) | −6.1 % | 5 of 8 pairs |
| Ordinary | 48.4 ms (42.4 to 57.5) | 46.8 ms (43.3 to 63.5) | −3.4 % | 4 of 8 pairs |
| All horny and neglected | 47.8 ms (44.0 to 60.4) | 46.8 ms (43.8 to 56.4) | −2.1 % | 5 of 8 pairs |

**The rule is met.** The host was slow and noisy, so this shows no slowdown; it does not show that the head is faster. Both versions are above 50 ms here, which is why the script ends with exit 1 in all 16 runs; the 50 ms limit counts on TUF, where the head is at 42.8 and 42.4 ms. The game result is the same in all runs.

| Other measurement | Result | Bound | Raw data |
|---|---|---|---|
| Guard bot at `2acd4b30`, 500 seeds (1000–1499) × 2 difficulties, 104 weeks | 1,000 runs, 1,148,114 commands, 0 failures, exit 0 in all eight shards (second run, see below) | 0 | `tester/guard-bot/` |
| A bot at `2acd4b30` that dresses NPCs and gives them potions, books and condoms every week; each button answer must match its command | 240 runs, 118,107 commands, 5,239 potions and books given, 0 failures | 0 | `tester/gift-bot/` |
| NPC-weeks without work, 20 posted NPCs, 10 seeds, 60 weeks | 60.4 % without boredom, 63.0 % as shipped (+2.6 points) | +5 points | `tester/balance-2acd4b30.txt` |
| The same with all 20 Dark | 58.9 % and 67.0 % (+8.1 points) | none in the plan; told to the owner | same |
| First download (cloud build) | 229,646 B gzip | 250,000 B | `tester/first-download-2acd4b30.txt` |

**Bots at the exact head.** Both bots ran at `2acd4b30` in a clean worktree. Gift bot 2026-12-25T00:11:30Z to 00:20:50Z. The 500-seed bot ran twice. Run 1 (00:20:50Z to 01:23:35Z, four shards of 125 seeds) played all 1,000 games with 0 failures, but each shard took 60 to 62 minutes and **ended with exit 1** on the test's 60-minute limit; that is its only error (`tester/guard-bot/run1-timeout/`). Run 2 (01:23:50Z to 02:36:18Z) played the same 500 seeds in eight smaller shards of 32 to 36 minutes with the same code and limit: exit 0, and the same command total. The gift bot puts a temporary test file (`tester/gift-bot/gift-stress.test.ts.txt`) into the worktree for the run; it was removed afterwards. Three earlier runs of the 500-seed bot were stopped because the code was about to change; they have no result.

The Builder copies leave out the plan, spec, brief, AGENTS copy and patches that `builder/c3/SHA256SUMS.txt` also lists; those stay in the mailbox under `carry-over/p6c-c3-local/`.

## Independent review

Codex Cloud, one thread for PR #162: `6b2cfa4d-b970-83ee-a53d-fe2d303670b8`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-42 | `3557d60a` | `reports/TASK-42.md` at `7ecd23e3`, answer `reviews/TASK-42.md` | FAIL: four P2, three P3, all confirmed and fixed in fix-1 |
| TASK-43 | `81539a03` | `reports/TASK-43.md` at `a3ac613c`, answer `reviews/TASK-43.md` | FAIL: two P2, one P3, all confirmed and fixed in fix-2 |
| TASK-44 | `e82abda4` | `reports/TASK-44.md` at `0ecbecad`, answer `reviews/TASK-44.md` | FAIL: one P2, confirmed and fixed in fix-3 |
| TASK-45 | `2acd4b30` | `reports/TASK-45.md` at `8c087725`, answer `reviews/TASK-45.md` | **PASS**, no finding |

**AGENTS §4.** Two subjects came back in TASK-43, a command that is read more than once and the key check, and the first of them again in TASK-44. The Builder's session stopped before fix-2 and asked the owner there; Claude had missed that step in the fix-2 brief. Claude stopped after TASK-44 and asked again. Both times the owner allowed the next round, see below. The variants need an object that changes while it is read; normal play cannot make one.

## Owner decisions (Tân, verbatim)

- "Duyệt khung và 11 hướng"
- "Duyệt spec P6-C"
- "Duyệt plan, làm C1"
- "Tăng tốc ở đầu C3"
- "Duyệt file và test C3" (Correction 5)
- "Duyệt thêm 3 file" (Correction 6)
- "ok" (in the TUF session, 2026-12-24T13:30Z, to the question whether fix-2 may run under AGENTS §4)
- "Lấy TUF làm chuẩn" (Correction 8)
- "Sửa tận gốc C3" (Correction 9: fix-3 and one changed check in `character-life-command.test.ts`)
- "ok đồng ý sửa cả hai" (faster care buttons in C3, one Escape per layer in C4)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
