# P7-F F1 (teams at work, rules and state): PR #170 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/170 (`feat/work-slots-rules` → `main`)
- **Tested head:** `1acc80addb9ada5a297bd9b2849a9822526fb4c0`
- **Tested tree:** `9760af0b4b6d5c349aa0d3713093dc6906e1d283`
- **Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc` (P7-H H2 #169 merged). The PR is 0 behind and 11 ahead: 164 files, +1,885 / −523, fixtures included.
- **Scope:** rules, state, commands, reports and saves of teams at work; ruleset `tile-society-23`. Barracks training and the new screens come in F2. No dependency or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` at `d555b307`, section "PR F1" with its clarifications, fix-1 and fix-2.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests of the PR.
- **Date:** 2026-12-29 (UTC)

## Results at the tested head `1acc80ad`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-1acc80ad.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,642 / 6,642 tests in 267 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 767 / 767, no retry, 14.2 min | `tester/cloud-smoke-1acc80ad.txt` |
| Required CI (Quality Gate CI) | success, run 52470197246: unit 6,642 / 6,642, smoke 767 / 767 (34.3 min), 0 vulnerabilities | `ci-quality-gate-52470197246.txt` |
| claude-review check | success at this head, run 52470197252 | GitHub Actions |
| Builder on TUF | gates 7 / 7, unit 6,642 / 6,642, full smoke 767 / 767 | `builder/fix2-final-*.txt` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Measurements the plan asks for, all at `1acc80ad`

| Plan | Result | Source |
|---|---|---|
| Guard bot, 500 seeds × 2 difficulties × 104 weeks | 1,000 games, 91,038 weeks, 0 violations; 294 cities fell, a normal end of a game | `builder/guard-summary.txt` |
| At most one NPC per building equals `main`, 40 seeds × 30 weeks | equal states and reports, twice: Farm, Barracks and Watch House; all 16 post types | `builder/sameness.txt`, `builder/sameness-all.txt` |
| The same with the bot's own commands (Tester) | seeds 1–6, two difficulties, 52 weeks: 7,519 commands, 0 different | `tester/compare/results/h3-same-*.txt` |
| End Week median below 50 ms on TUF, 100 NPCs in full teams | 29.318 ms (`main`, leads only: 28.729), p95 33.135; 250 bonds, three Barracks with soldiers | `builder/timing.txt` |
| The two 100-NPC towns of P7-H, TUF | 24.947 ms (`main` 24.969) and 28.586 ms (`main` 28.082) | same |
| In the cloud not slower than `main` | **slightly slower.** Two runs, medians: P7-H guild town 29.04 and 27.78 ms (`main` 29.40, 27.48); P7-H city town 30.11 and 31.59 (`main` 29.24, 30.61); full teams 34.67 and 34.28 against 33.01 and 32.53 for `main` with the leads only, because `main` cannot hold a team | `tester/timing-cloud.txt` |
| 100-NPC save at most 1,048,576 B | 419,420 B | `builder/timing.txt` |
| First download below 250,000 B gzip, F1 below 240,000 B | TUF 237,822 B, cloud 237,924 B (with `index.html`); `main` 235,431 B on TUF | `builder/download.txt`, `tester/first-download-1acc80ad.txt` |

The cloud line is told to the owner with the G5 question: about 0 to 3 % on towns that `main` can have too, about 5 % (1.7 ms) with full teams. On TUF, the machine the owner chose as the measure, the same three towns differ by −0.1 %, +1.8 % and +2.1 %.

### Balance, for the owner to read

30 NPCs over 52 weeks: one NPC in each of 30 buildings, against 11 buildings with full teams.

The Builder's town (`builder/balance.txt`) gives the same totals for both. It says nothing about teams: its 5,000 people run out of food, its stores fall to the storage limit, and its NPCs are too unskilled for any bonus. The Tester therefore measured a town whose food is supplied and whose other stores are set to half every week, the same in both layouts, with NPC skills from 60 to 95 (`tester/balance/`, five seeds, average):

| | One NPC each | Full teams |
|---|---:|---:|
| Item prices in the market, against the list price | −7.0 % | −13.6 % |
| Security, average of the year | 22.9 | 29.5 |
| Gold gained in the year | 35,833 | 36,115 |
| Goods sold | 395 Gold | 395 Gold |
| Raw materials | wood, wool and herbs differ by 6 to 30 units a year; the rest is equal | |

The best NPC leads in both layouts. In both, NPCs at work fall from 30 to about 10 in a year, because nobody rests or cares for them in this run; `main` has the same rules for that.

## Checked by the Tester at `1acc80ad`

| Check | Result | Source |
|---|---|---|
| Teams against a second, separate calculation: 8 towns, 40 weeks, 2,123 team weeks | 0 differences in bonus, attendance, friends and rivals, leads, garrison; 2,220 changes of the lead, 11 promotions | `tester/compare/results/h3-teams*.txt` |
| Saves of every version from 14 to 22, file and records, against `main` | 162 cases, 0 differences | `h3-chain.txt` |
| Damaged version 22 saves, one to three faults, against `main` | the same row is named; version 21 refused as on `main` | `fz3-*.txt`, `fz4-*.txt`, `fuzz-new.txt`, `h3-v21.txt` |
| The findings of TASK-67 and TASK-68 | gone | `h3-review-findings.txt`, `h3-v21.txt` |

**A known difference from `main`:** version 22 records with values the game never writes (an NPC older than 90, two NPCs with one `order`, a pending condom number that does not exist yet, wrong terrain or id of an empty tile) are refused with `city:city`; `main` reads them as its own version and accepts them. Version 21 records are treated the same way on `main`. The reviewer was told and saw no harm.

**A limit of the guard bot:** it seldom has two NPCs in one building, so it tried `SET_POST_LEAD` 4 times and it was accepted twice. The Tester's team run above covers that command.

## Earlier heads

| Head | Tester | Then |
|---|---|---|
| `9661b2f9` | gates 7 / 7, unit 6,609, smoke 767 / 767 | TASK-67 FAIL → fix-1 |
| `f9111b48` | gates 7 / 7, unit 6,632; the smoke was stopped, no result | TASK-68 FAIL → fix-2 |

The Builder's long runs at these heads were stopped and are not counted (`builder/earlier-heads/`).

## Independent review

Codex Cloud, one thread for PR #170: `6b3307a8-e854-83ee-b5bf-32dff19280a2`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-67 | `9661b2f9` | `reports/TASK-67.md` at `301ef68b`, answer `reviews/TASK-67.md` | FAIL: three P2, one P3; fixed in fix-1 |
| TASK-68 | `f9111b48` | `reports/TASK-68.md` at `4473c0d3`, answer `reviews/TASK-68.md` | FAIL: two P2 in damaged saves; fixed in fix-2 |
| TASK-69 | `1acc80ad` | `reports/TASK-69.md` at `d713f8da`, answer `reviews/TASK-69.md` | **PASS**, no finding |

## Tests

Existing tests change only for the new fields, the ruleset number, the 68th command and the rule of two places (`builder/extra-existing-tests.md` and the Step 0 list in the plan), each with the owner's approval. No digest or number of the game changes. The End Week tests for friends, rivals and the Mine roll were shown to fail when the rule is broken (`builder/earlier-heads/mutation-proof.txt`).

## Owner decisions (Tân, verbatim)

- "A. Trưởng và phụ"; "A. Tân binh lên lính"
- "Duyệt khung P7-F"; "Duyệt spec P7-F"; "Duyệt kế hoạch P7-F"
- "Duyệt file và test F1"
- "Cho sửa tiếp F1"; "Cho sửa thêm test F1"; "Cho sửa 23 test"; "Cho sửa lượt 3 F1" (AGENTS §4 and existing tests, before the first review)
- "Cho sửa lượt 3 fix-1"; "Cho sửa 2 lỗi bản lưu" (AGENTS §4: fix-1 and fix-2 after the reviews)
- "Để dot merge" (2026-12-29, G5 for head `1acc80ad`, asked together with End Week in the cloud up to about 5 % slower than `main`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out the engine bundles and the files of the stopped runs, which its `SHA256SUMS-packet.txt` also lists; those stay in the mailbox under `carry-over/p7f-f1-local/delivery/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
