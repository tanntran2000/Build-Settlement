# P7-DESC D1c (an NPC's figure fits her build) — PR #154 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/154 (`feat/p7desc-d1c-figure` → `main`)
- **Tested head:** `2d606fadaad33a3de147bddddb2e682a2e7ff289`
- **Tested tree:** `a0bd194524911a4f59c968ebda958ca21c7bade8`
- **Base:** `main` `3bd5b84cf37014a1f41f80f71c6d64d154655430` (P7-DESC D1b #153 merged). The PR is 0 behind and 2 ahead.
- **Commits:** `3d6e0329` (data, validator, generator, tests) and `2d606fad` (fix-1 for TASK-24). Whole PR: the 6 released paths in `packages/core/src`. No save key, ruleset, upgrade or UI change.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22
- **Disclosure:** Claude wrote the tests and the code of both commits as trial patches; the Builder checked them and committed them unchanged. The Codex Cloud review is the independent check of the design.

## Results at the tested head `2d606fad`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-2d606fad.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 5,052 / 5,052 tests in 219 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **610 passed**, exit 0, 10.4 min | `tester/cloud-smoke-2d606fad.txt` |
| Required CI (Quality Gate CI) | success, run 51030408441 on merge ref `c11db5e8`: unit 5,052 / 5,052, smoke 610 / 610 (18.9 min) | `ci-quality-gate-51030408441.txt` |
| claude-review check | success, no issues found | GitHub Actions |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: gates 2026-12-22T10:10:32Z → 10:13:23Z; smoke after that. No gate was re-run.

Builder results at `2d606fad` (`builder/fix1/`): RED exactly 38 failures of 66; GREEN 141 / 141 in three files; gates 1–7 exit 0, unit 5,052 / 5,052; full smoke 610 / 610 (28.9 min); first download 213,487 B gzip (cap 250,000 B; `main` 212,760 B). Script: `builder/measurement-first-download.ts`; raw JSON: `first-download.json`.

Earlier head `3d6e0329`: Tester gates 1–7 exit 0, unit 5,014, smoke 610 / 610 (`tester/*-3d6e0329.txt`); Builder the same (`builder/d1c/`).

## Run history

- **RED:** 29 expected failures; the three D1C04 pins, taken from the generator on `main`, passed before the product edit. **GREEN:** 103 / 103, pushed as `3d6e0329`.
- **TASK-24 FAIL:** two P2 findings in the `figure` validation (a hidden build skipped the weight check; getters, symbols and inherited entries were accepted). Claude reproduced both and released fix-1 (`2c6b287c`). The shipped data was valid throughout, and no released assertion changed.
- **TASK-25 PASS.**

## Independent review

Codex Cloud, one thread for PR #154: `6b2a417d-c3cc-83ec-aad6-64c519e9a09a`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-24 | `3d6e0329` | `reports/TASK-24.md` at `c06fb11f` | `reviews/TASK-24.md` at `2c6b287c` | **FAIL**, 2 P2, both confirmed and fixed |
| TASK-25 | `2d606fad` | `reports/TASK-25.md` at `d5d86bb3` | `reviews/TASK-25.md` at `78f859f1` | **PASS**, no open findings |

## Owner decisions (Tân, verbatim)

- "Thêm PR vóc dáng"
- "Duyệt số vóc dáng" (plan Correction 2, `b5529139`)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
