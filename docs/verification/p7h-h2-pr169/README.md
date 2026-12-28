# P7-H H2 (wandering women, the screens): PR #169 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/169 (`feat/wander-screens` → `main`)
- **Tested head:** `40861c3d0565299fe75cfef54be2fd712291b49e`
- **Tested tree:** `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`
- **Base:** `main` `e5a11fbb689f17bc386287d978df66de4a5e9847` (P7-H H1 #168 merged). The PR is 0 behind and 14 ahead: 44 files (40 product, 4 test), +1,489 / −87.
- **Scope:** the screens for the rules of H1, and the check of the shipped data at build (Task H2.0). No rule, number or save format changes (ruleset stays `tile-society-22`). No dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` at `cf5f5263`, section "PR H2" with points 25 to 35.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests of the PR.
- **Date:** 2026-12-28 (UTC)

## Results at the tested head `40861c3d`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-40861c3d.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,528 / 6,528 tests in 262 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 767 / 767, no retry, 9.6 min | `tester/cloud-smoke-40861c3d.txt` |
| Required CI (Quality Gate CI) | success, run 52230893509: unit 6,528 / 6,528, smoke 767 / 767 (26.0 min), 0 vulnerabilities | `ci-quality-gate-52230893509.txt` |
| claude-review check | success at this head, run 52230893555 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 6,528 / 6,528; four browser specs 177 / 177 | `builder/final-head-fix-3/logs/` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Measurements the plan asks for, all at `40861c3d`

| Plan | Result | Source |
|---|---|---|
| First download below 250,000 B gzip | TUF 235,431 B, cloud 235,294 B | `builder/final-head-fix-3/logs/first-download.txt`, `tester/first-download-40861c3d.txt` |
| At most 1,500 B above Task H2.0 (234,075 B, TUF) | +1,356 B | same |
| End Week median below 50 ms on TUF, 100 NPCs and 3 known women | 25.337 ms (`main` 24.673), p95 28.835 | `builder/final-head-fix-3/timing.json` |
| The same, 100 NPCs who came from the city | 27.288 ms (`main` 27.051), p95 31.066 | `builder/final-head-fix-3/timing-city.json` |
| Contrast of all new screens, 1280 and 375 px | 207 and 199 texts, lowest 5.37 (needed 4.5) | `tester/contrast/` |
| No horizontal overflow at 375 px | page width 375 of 375 | same |
| Every catalog value equals `main`, still frozen | 120 exports, 10,521 values, 0 different | `tester/data-compare/` |
| A wrong number stops the build | `npc-wander.json#meetCap: expected integer in [0, 100]`, exit 1; restored | `tester/invalid-build-40861c3d.txt` |

H2.0 made the first download 14,426 B smaller than on `main` (248,501 B → 234,075 B on TUF; asked: at least 13,000 B).

## Played by the Tester at `40861c3d`

| Run | Result | Source |
|---|---|---|
| The three findings of TASK-64 by hand | gone (`task64-before-…` shows them at `5d830c68`) | `tester/play/` |
| The two findings of TASK-65 by hand, with each of the three lazy files blocked and released | gone: opening again loads it, the husband can be answered; closed parts hold no control | `tester/play/` |
| Random player on these screens: open, close, choose, press, new week, levy, Import, network down and up | 24 games, 1,824 steps, no finding | `tester/random-player/head-40861c3d.jsonl` |

The random player was checked on the older heads: it finds the defects of `ed6677e1` in 4 of 8 games (`head-ed6677e1.jsonl`) and those of `5d830c68` in 6 of 8 (that raw file was not kept), each within 25 steps.

## Earlier heads

| Head | Tester | Then |
|---|---|---|
| `0e803b4b` | gates 7 / 7, smoke 734 / 734; the Tester's own play found points to correct | fix-1 |
| `789dd9e5` | gates 7 / 7, unit 6,528, smoke 738 / 738 | `main` merged in |
| `5d830c68` | gates 7 / 7, unit 6,528, smoke 738 / 738 | TASK-64 FAIL → fix-2 |
| `ed6677e1` | gates 7 / 7, unit 6,528, smoke 754 / 754 | TASK-65 FAIL → fix-3 |

Logs in `tester/`, the Builder's packets in `builder/delivery/`, `builder/delivery-fix-1/`, `builder/final-head/` (`ed6677e1`) and `builder/final-head-fix-3/`.

## Independent review

Codex Cloud, one thread for PR #169: `6b31de1e-7bac-83ee-b6e7-1dc63214a0a4`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-64 | `5d830c68` | `reports/TASK-64.md` at `f7fc8dc5`, answer `reviews/TASK-64.md` | FAIL: two P2, one P3; fixed in fix-2 |
| TASK-65 | `ed6677e1` | `reports/TASK-65.md` at `cfa8361b`, answer `reviews/TASK-65.md` | FAIL: one P2, one P3, side effects of fix-2; fixed in fix-3 |
| TASK-66 | `40861c3d` | `reports/TASK-66.md` at `1d177790`, answer `reviews/TASK-66.md` | **PASS**, no finding |

## Tests

New: `shipped-data.test.ts`, `outing-view.test.ts`, `outing.spec.ts` (58 cases). One existing test changes with the owner's approval: `character-life-navigation.spec.ts` at 1600 px, because "Go out" now stands before City Requirements. No assertion is weaker.

## Owner decisions (Tân, verbatim)

- "A. Tự chọn nơi đi"; "A. Có thanh nghi ngờ"; "A. Chồng thành tình địch"; "A. Có giá phải trả"
- "Duyệt khung P7-H"; "Duyệt spec P7-H"; "Duyệt kế hoạch P7-H"
- "Duyệt gộp vào H2" (check the shipped data at build and in tests)
- "Duyệt file và test H2" (three more product files, the one existing test, the display copy, points 25 to 34)
- "Duyệt sửa H2 lượt 3" (AGENTS §4: fix-3, point 35)
- "Để dot merge" (2026-12-28, G5 for head `40861c3d`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out pictures, patches and large raw files that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/p7h-h2-local/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
