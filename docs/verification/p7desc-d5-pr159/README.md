# P7-DESC D5 (body map, descriptions, badges, shop card) — PR #159 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/159 (`feat/p7desc-d5` → `main`)
- **Tested head:** `e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351`
- **Tested tree:** `f7d81886841cc2d31be973ce89f6d6540f5b6aeb`
- **Base:** `main` `89fe94f86ff8a074f2e4f21164c1aca559af3141` (P7-DESC D4 #158 merged). The PR is 0 behind and 3 ahead.
- **Scope:** 33 paths, +927 / −140, 16 product paths. UI, text and one data view. No rule, number, save key, ruleset or dependency change.
- **Plan:** `docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `2df5b6fa`, Tasks D5.1 to D5.3 with Corrections 7 and 8.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-23
- **Disclosure:** Claude wrote the product code **and** the tests of D5, fix-1 and fix-2. The Builder checked them against the plan, left the product code unchanged and added three tests (D5_T10, D5_T11, D5_E10). The Codex Cloud review is the independent check; it found six defects and one loose test.

## Results at the tested head `e3d017a3`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-e3d017a3.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0 | same |
| 6. `npm test` | exit 0, 5,388 / 5,388 tests in 230 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | exit 0, 635 / 635, no retry, 11.8m | `tester/cloud-smoke-e3d017a3.txt` |
| Required CI (Quality Gate CI) | success, run 51274538618: unit 5,388 / 5,388, smoke 635 / 635 | `ci-quality-gate-51274538618.txt` |
| claude-review check | success at this head, run 51274538546 | GitHub Actions |
| Builder gates 1–7 (TUF) | 7 / 7, unit 5,388 / 5,388; `npc-body.spec.ts` 20 / 20 | `builder/fix-2/REPORT.md`, `builder/fix-2/runner/` |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=4` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The required CI runs the repo config.

Tester UTC windows: gates 2026-12-23T07:19Z → 07:22:37Z; smoke 2026-12-23T07:22:37Z → 07:34:32Z. No gate was re-run at this head.

## Results at the earlier heads

| Head | Check | Result | Source |
|---|---|---|---|
| `bce10e6d` | Tester gates 1–7 and full cloud smoke | 7 / 7, unit 5,387; 632 / 632 | `tester/gates-1-7-bce10e6d.txt`, `tester/cloud-smoke-bce10e6d.txt` |
| `bce10e6d` | Builder full smoke (TUF, repo config, one worker) | 632 / 632, no retry | `builder/part-2/runner/smoke.txt` |
| `bce10e6d` | Required CI | success, run 51266416741: unit 5,387, smoke 632 | GitHub Actions |
| `dc11363f` | Full cloud smoke on the draft with the same tree | 634 / 634 | `tester/draft-smoke-tree-7e6b294b.txt` |
| `dc11363f` | Tester gates 1–7 | 7 / 7, unit 5,388 | not kept: see Run history |

## Measurements

| Measurement | Result | Bound | Raw data |
|---|---|---|---|
| First download (TUF, `e3d017a3`) | 220,631 B gzip (D4 219,857 B) | 250,000 B | `builder/fix-2/first-download.json` |
| Contrast of the focus ring, 24 controls at 1280 and 1600 px (TUF) | lowest 3.19 | ≥ 3 | `builder/fix-2/green-focus-1280.json`, `green-focus-1600.json` |

End Week was not timed and the guard bot did not run: D5 changes no rule and no End Week code.

One care button takes about 20 ms to compute with 100 NPCs in the cloud (12.5 ms validator, about 10 ms copies). TASK-34 measured 183 ms for five buttons. This is a known limit for a later task (Correction 8.5).

## Run history

- **RED and GREEN.** D5: 6 files fail, 3 tests failed, 5,363 passed; GREEN 5,387. Fix-1: 4 failed of 12 unit tests, and in the cloud D5_E11 and D5_E12 in the browser; GREEN 12 / 12. Fix-2: D5_E13 failed, 19 passed; GREEN 20 / 20.
- **At `dc11363f`** the Tester passed gates 1–7 and stopped the smoke when TASK-35 asked for fix-2. The partial smoke is not used as a result.
- **Before the release of fix-2** the cloud smoke on its draft was stopped at about half, with no failure, to start the full run at the exact head.
- **Builder part 1** was first relayed with a wrong README; the next relay replaced it.

## Independent review

Codex Cloud, one thread for PR #159: `6b2b6aa0-ac44-83ec-b661-bdb1e1435113`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-34 | `bce10e6d` | `reports/TASK-34.md` at `bb6d535f` | `reviews/TASK-34.md` at `a65b8c4d` | FAIL: three P2 (preview lost, "nothing" with underwear on, bruise on "even" skin), two P3 (repeated notice, slow buttons) |
| TASK-35 | `dc11363f` | `reports/TASK-35.md` at `96b2e608` | `reviews/TASK-35.md` at `702db34a` | FAIL: one P2 (Escape with the focus outside the map), one P3 (loose test) |
| TASK-36 | `e3d017a3` | `reports/TASK-36.md` at `9810fd51` | `reviews/TASK-36.md` at `8e6f3a2f` | **PASS**, nothing blocking |

Open and not blocking: the slow care buttons with 100 NPCs; one Escape closes the Actions tooltip and the card together.

## Owner decisions (Tân, verbatim)

- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Duyệt thêm 3 file" (2026-12-23: `TileManagement.svelte`, `items-view.ts`, `character-life-observation.ts`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the D5 release, both fixes and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
