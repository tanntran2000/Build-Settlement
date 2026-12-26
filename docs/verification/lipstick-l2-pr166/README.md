# Lipstick L2 (colours, prints, Tsundere, the bath, clue scenes): PR #166 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/166 (`feat/lipstick-rules` → `main`)
- **Tested head:** `bfaeeb0358a9911fb5a748533f72b24ea6144e18`
- **Tested tree:** `dcb70ba5747ff58b506ff67d57416a405cb0e496`
- **Base:** `main` `7348716313c78b38fae2b462c83c3c0544944c2e` (lipstick L1 #165 merged). The PR is 0 behind and 10 ahead.
- **Scope:** rules only. Clue scenes ship switched off (`scene.enabled: false`) until L3 shows them. No screen, dependency, fixture or CI change.
- **Plan:** `docs/superpowers/plans/2026-12-25-lipstick.md` at `279473fc`, "Decision on the L2 Step 0 packet" and Tasks L2.1 to L2.4.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC. The Builder wrote all code and tests.
- **Date:** 2026-12-26 (UTC)

## Results at the tested head `bfaeeb03`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-bfaeeb03.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 6,155 / 6,155 tests in 249 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke | exit 0, 668 / 668, no retry, 7.3 min, three workers | `tester/cloud-smoke-bfaeeb03.txt` |
| Required CI (Quality Gate CI) | success, run 51907363546: unit 6,155 / 6,155, smoke 668 / 668 (24.5 min) | `ci-quality-gate-51907363546.txt` |
| claude-review check | success at this head, run 51907363540 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 6,155 / 6,155 | `builder/fix-1/gate-*.txt` |

The cloud smoke differs from the repo config in a Chromium override (`tester/pw-cloud.config.ts`) and the number of workers. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

## Random play

| Check | Result | Source |
|---|---|---|
| Guard bot, 500 seeds × 2 difficulties × 104 weeks, clue scenes on | 1,000 games, 91,466 weeks, 1,157,082 steps, **0 violations** | `tester/guard-bot/` |
| Lipstick play: a prepared town with a Drug Store, six NPCs on the route, scenes on, 40 seeds | 1,477 weeks, 0 violations, no `EXECUTION_ERROR`; 2,048 lipsticks put on, 48 baths, 39 scenes answered by the Player | `tester/play/` |

The ordinary bot rarely reaches the new commands: 200 accepted lipsticks, 2 baths and no answered scene. That is why the second game exists; the Builder's `lipstick-guard.test.ts` keeps a short form of it in the repository. The bot reads `scene.enabled` as true through a Vitest setting outside the checkout (`scenes-on.config.mjs`); `scenes-on-check.txt` shows that it works.

## Same game as before without lipstick

| Check | Result | Source |
|---|---|---|
| 45 seeds, up to 30 weeks, `main` and head step by step with the same commands | 16,803 steps, no difference, no field left out | `tester/sameness/same-*.txt` |
| Saves of `main` from those games | 135 / 135 load, content equal | same |
| Archived saves of v14 to v21 | 72 / 72 load, equal to `main`; v1 to v13 are refused on both | `tester/sameness/old.txt` |
| 40 seeds × 30 weeks (TUF) | 1,200 / 1,200 equal | `builder/fix-1/report.md` |

The labels `v20SavesUpgraded` and the lines `bathe ACCEPTED` to `npcField ACCEPTED` come from the L1 version of these scripts. Here the saves are v21 on both sides, where these fields are valid, so acceptance is right.

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| End Week, 100 NPCs, nobody wears lipstick (TUF) | 31.2 ms, `main` 31.8 | 50 ms, counted on TUF | `builder/fix-1/trial-timing.json`, `base-timing.json` |
| End Week, all 100 wear lipstick (TUF) | 30.2 ms, `main` 29.9 | same | same |
| End Week, ordinary / neglected / fourteen worn pieces (cloud, in turn with `main`, two runs) | head / `main` 0.97 to 1.04 | equal within the noise; same code against itself gave 0.94 to 0.99 | `tester/end-week.txt`, `ew-1.json`, `ew-2.json` |
| First download | 238,603 B gzip | 250,000 B | `tester/first-download-bfaeeb03.txt` |
| Runtime import cycles in `packages/core/src` | the nine files of `main`, nothing new | no new one | `tester/import-cycles-bfaeeb03.txt` |

## Earlier head

`69040c5f` (before fix-1): Tester gates 7 / 7, unit 6,138, smoke 668 / 668 (`tester/*-69040c5f.txt`); Builder gates 7 / 7 (`builder/gate-*.txt`). The Builder's first gate 6 at `04e219c5` failed: the new prepared-start test took 14.5 s against its limit of 10 s (`builder/gates-at-04e219c5/`). It was shortened from three seeds and eight weeks to two seeds and four weeks; its checks stayed. The guard bot on this head was stopped after 252 seeds without a violation, because fix-1 had arrived, and ran again in full on the final head.

## Independent review

Codex Cloud, one thread for PR #166: `6b2f5677-b0ec-83ee-b087-2bc28982d12d`. Reports and answers are on `docs/codex-handoff`.

| Round | Head | Report | Verdict |
|---|---|---|---|
| TASK-56 | `69040c5f` | `reports/TASK-56.md` at `0d39172b`, answer `reviews/TASK-56.md` | FAIL: one P2, one P3, both confirmed and fixed in fix-1 |
| TASK-57 | `bfaeeb03` | `reports/TASK-57.md` at `f353f44b`, answer `reviews/TASK-57.md` | **PASS**, no finding |

## Owner decisions (Tân, verbatim)

- "Duyệt spec son môi v0.2"
- "Duyệt kế hoạch son môi"
- "Duyệt file và test L2" (one data file outside the plan's list, three changed existing test files, three open points of the plan)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định"

The Builder copies leave out patches, scripts and large raw files that its `SHA256SUMS.txt` files also list; those stay in the mailbox under `carry-over/lipstick-l2-local/`.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
