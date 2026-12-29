# P7-F F2 (the Barracks and all team screens): PR #171 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/171 (`feat/work-slots-screens` → `main`)
- **Tested head:** `90eeca4987533ac10a1927a2631072fd5c8755bf`
- **Tested tree:** `b663f270ddfc650578e0fbfafd20ab5d15965c59`
- **Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f` (P7-F F1 #170 merged). The PR is 0 behind and 17 ahead: 44 files, +1,060 / −156.
- **Scope:** Barracks training (guards, recruits, soldiers), its part in Security and raids, and the screens for teams, posts and training. Ruleset stays `tile-society-23`; no new save field, dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` at `47d6dab8`, section "PR F2", points 18 to 28, "Fix-1 after TASK-70" and "Before G5 of F2".
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all product code.
- **Date:** 2026-12-29 (UTC)

## Results at the tested head `90eeca49`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-90eeca49.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,706 / 6,706 tests in 270 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 777 / 777, no retry, 13.7 min | `tester/cloud-smoke-90eeca49.txt` |
| Required CI (Quality Gate CI) | success, run 52534160489: unit 6,706 / 6,706, smoke 777 / 777 (31.6 min), 0 vulnerabilities | `ci-quality-gate-52534160489.txt` |
| claude-review check | success at this head, run 52534160502 | GitHub Actions |
| Builder on TUF | gates 7 / 7, unit 6,706 / 6,706, ten browser files 136 / 136 | `builder/packet.md`, `builder/logs/` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Measurements the plan asks for, all at `90eeca49`

| Plan | Result | Source |
|---|---|---|
| Guard bot, 500 seeds × 2 difficulties × 104 weeks | 1,000 games, 91,038 weeks, 0 violations; 294 cities fell, a normal end of a game | `builder/logs/guard-aggregate.txt`, `builder/tables/` |
| The same bot with Barracks in training, 500 seeds × 2 | 1,000 games, 98,883 weeks, 0 violations; training in 995 games, 9,785 changes of the lead; 169 cities fell. Seeds 1 to 250 on TUF, 251 to 500 in the cloud | `builder/tables/guard-posts-all.csv`, `tester/guard-posts-251-500/` |
| Without an NPC in a Barracks or Watch House equal to `main`, 40 seeds × 30 weeks | 1,200 / 1,200 equal | `builder/logs/same.txt` |
| End Week median below 50 ms on TUF, 100 NPCs in full teams, three training Barracks | 26.059 ms (`main` 26.371) | `builder/logs/timing.txt`, `builder/tables/timing.csv` |
| In the cloud not slower than `main` | **slightly slower in two of three towns.** Two runs, medians against `main`: guild town −0.4 and −0.3 %; city town +2.7 and +3.1 %; full teams +2.3 and +1.7 % (0.6 to 1.1 ms). Accepted by the owner: "Nhận mức 3% cloud" | `tester/timing/` |
| 100-NPC save at most 1,048,576 B | 398,721 B | `builder/packet.md` |
| First download below 250,000 B gzip, at most +2,000 B over F1 | 239,244 B, +1,422 B, the same on TUF and in the cloud | `builder/final-size.txt`, `tester/first-download-90eeca49.txt` |

Seeds 251 to 500 were added after dot held the merge: the plan asks for 500 seeds with Barracks in training, and the F2 brief of the Orchestrator had asked for 250. The cloud worker is the Builder's own with another range and an engine bundled from this head; seeds 1 and 2 give the same command hashes as on TUF (`check-seed-*-against-tuf.csv`).

## Checked by the Tester

The comparison engine is bundled from the product source. The bundle of `d6562643`, on which these ran, and that of `90eeca49` have the same hash (`tester/compare/results/engine-hash.txt`), because the last commit changes one test only.

| Check | Result | Source |
|---|---|---|
| Barracks rules against a second, separate calculation: training, volunteers, guards signed, raids, deaths, trims, team sums | 30 towns × 52 weeks = 1,560 weeks, 0 different | `results/oracle-*.txt` |
| Every Barracks card, team card, crime forecast and workshop forecast against the End Week that followed, with Love Potions, unpaid wages and paused posts | 24 towns × 52 weeks = 1,248 weeks, 3,208 cards, 0 different. In 308 cases an NPC's attendance in Planning differs from that in End Week. The code before fix-1 fails this check 106 times on the first eight towns | `results/g6-*.txt` |
| Against `main` with the bot's own commands | 11 seeds × 2 difficulties, 40 and 52 weeks: 13,559 commands, 0 different | `results/s-*.txt` |
| Against `main` in towns with 51 NPCs | 6 towns × 20 weeks, 0 different | `results/dense.txt` |
| Hand play at 320 and 1280 px | 4 / 4: assign, team, Make lead, training, the pause question, Escape and focus, letters; no overflow. One 404 in the console, the missing `/favicon.ico`, as on `main` | `tester/play/` |

The comparison with the bot's commands leaves out a posting that `main` cannot hold; that was one command (`results/s-1.txt`).

Balance was measured before the build, in Step 0, and told to the owner: Security over a year averages 22.9 → 44.2 with one NPC in each building and 29.5 → 50.7 with full teams, because a Barracks now fills itself. The rules have not changed since.

## Earlier heads

| Head | Tester | Then |
|---|---|---|
| `43dfb620` | gates 7 / 7, unit 6,695, smoke 776 / 776 | TASK-70 FAIL → fix-1 |
| `d6562643` | gates 7 / 7, unit 6,706; the smoke was stopped, no result | TASK-71 FAIL → fix-2 |

Files in `tester/earlier-heads/`. Nothing measured there is counted above. The Builder's runs at `d6562643` were stopped.

## Independent review

Codex Cloud, one thread for PR #171: `6b33af24-6f74-83ee-8b72-3c4ac765a0a8`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-70 | `43dfb620` | `reports/TASK-70.md` at `e759a60a`, answer `reviews/TASK-70.md` | FAIL: three P2, one P3, all wrong texts or numbers on the new screens; fixed in fix-1 |
| TASK-71 | `d6562643` | `reports/TASK-71.md` at `46eb370c`, answer `reviews/TASK-71.md` | FAIL: one P2, a test of the Orchestrator that could not fail; fixed in fix-2 |
| TASK-72 | `90eeca49` | `reports/TASK-72.md` at `6edcf335`, answer `reviews/TASK-72.md` | **PASS**, no finding |

The reviewer could not run Vitest, a browser, the bots or the timing. The rows above cover those.

## Tests

Eight existing test files change labels and texts, and one expected number: the crime forecast of the ledger, 10 % → 7 %, because the preview now counts the NPC who works there. The owner approved these before the build. The eleven unit tests of fix-1: eight fail on the product files of `43dfb620` (`builder/logs/old-product-red.txt`), three are controls. The new browser test for a vanished post fails with the old component.

**Known and left as is:** `mansion-projection.ts` pays the wages without settling a Love Potion first, as on `main`; it is outside this PR.

## Owner decisions (Tân, verbatim)

- "A. Trưởng và phụ"; "A. Tân binh lên lính"
- "Duyệt khung P7-F"; "Duyệt spec P7-F"; "Duyệt kế hoạch P7-F"
- "Duyệt file và test F2" (2026-12-29: the existing tests that change, the files outside the first list, the texts, one PR)
- "Nhận mức 3% cloud" (2026-12-29 UTC, for this PR: End Week in the cloud 1.7 to 3.1 % slower than `main` in two of three towns)
- Standing approval, used for fix-1 and fix-2: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
