# Lipstick L3 (screens for lipstick, prints and clue scenes): PR #167 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/167 (`feat/lipstick-screens` → `main`)
- **Tested head:** `522da51df6def2042e86cfcc77a1994439b922b1`
- **Tested tree:** `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`
- **Base:** `main` `f017c90aca4c2feecb12281ba915e36e31eb9482` (lipstick L2 #166 merged). The PR is 0 behind and 6 ahead: 38 files, +820 / −74.
- **Scope:** screens, and the switch `scene.enabled` true. One rule line changes: History names an allowed man only after the Player has discovered him. No new number, command, save field, dependency, fixture or CI change (`tester/engine-diff-522da51d.txt`).
- **Plan:** `docs/superpowers/plans/2026-12-25-lipstick.md` at `f928b661`, "PR L3: screens" with its two decisions.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests.
- **Date:** 2026-12-26 (UTC)

## Results at the tested head `522da51d`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-522da51d.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,199 / 6,199 tests in 251 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 709 / 709, no retry, 9.6 min, three workers | `tester/cloud-smoke-522da51d.txt` |
| Required CI (Quality Gate CI) | success, run 51968065400: unit 6,199 / 6,199, smoke 709 / 709 (31.3 min) | `ci-quality-gate-51968065400.txt` |
| claude-review check | success at this head, run 51968065413 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 6,199 / 6,199 | `builder/fix-1/gate-*.txt` |
| Builder browser set, 20 files (TUF) | 430 / 430 | `builder/fix-1/final-browser.txt` |
| First download | cloud 239,795 B, TUF 240,521 B gzip; limit 250,000 B | `tester/first-download-522da51d.txt`, `builder/fix-1/final-download.json` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Random play, sameness and End Week

- **At this head:** guard bot, 20 seeds × 2 difficulties × 104 weeks with the repository's own settings, scenes on: 40 games, 46,165 steps, **0 violations** (`tester/guard-bot/`). As in L2 the ordinary bot rarely reaches a scene and answered none; the prepared-town game of L2 and `lipstick-guard.test.ts` (gate 6) cover that.
- **From PR #166:** 1,000 games with scenes on, 1,477 weeks of prepared lipstick play, 45 games equal to `main` before lipstick, archived saves and End Week times, all in `docs/verification/lipstick-l2-pr166/`. They ran on tree `dcb70ba5`, which is `main` now. The engine differs from it only in the switch, which those scene runs had on, and in the History line, which draws nothing and changes no meter. They were not run again.

## Pictures

`pictures/`: Drug Store, gift panel, the Lord's page, an open and an answered scene, the End Week reminder (Builder, `3dd4d932`); blocked relationship tab and equipment at 1280 and 375 px (Builder, `522da51d`).

## Earlier head and hold

- `3dd4d932`, the head of TASK-58: Tester gates 7 / 7, unit 6,170, smoke 689 / 689 (`tester/*-3dd4d932.txt`); Builder in `builder/`.
- fix-1 was on hold once under AGENTS §4: the new test L3_F02 set up a replacement that its field does not allow, twice (`builder/fix-1/hold-report.md`, `hold-browser.txt`). The Tester found the cause and tried the corrected setup on the Builder's patch; the owner approved the third try. The pushed tree is the one of that trial.

## Independent review

Codex Cloud, one thread for PR #167: `6b2f9622-7a9c-83ec-9b06-85370dfc1089`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-58 | `3dd4d932` | `reports/TASK-58.md` at `3847c3c1`, answer `reviews/TASK-58.md` | FAIL: three P2, all confirmed and fixed in fix-1 |
| TASK-59 | `522da51d` | `reports/TASK-59.md` at `bf840f70`, answer `reviews/TASK-59.md` | **PASS**, no finding |

In TASK-59 the cloud executor did not start: the reviewer read the files through GitHub and ran 840 checks in memory, but no repository test.

## Owner decisions (Tân, verbatim)

- "Duyệt spec son môi v0.2"
- "Duyệt kế hoạch son môi"
- "Duyệt cả 4 điểm L3" (files and tests outside the plan's list, missing texts, the reminder beside End Week, the colour of a smear)
- "Duyệt sửa 3 lỗi L3" (the three findings of TASK-58, 12 more files, the change of L3_E06)
- "Ok làm đi" (third correction of L3_F02, on `plain-1`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out patches, scripts and large raw files that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/lipstick-l3-local/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
