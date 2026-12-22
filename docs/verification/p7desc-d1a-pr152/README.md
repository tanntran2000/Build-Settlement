# P7-DESC D1a (NPC condition data and validator) — PR #152 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/152 (`feat/p7desc-d1a-condition-data` → `main`)
- **Tested head:** `f2d7ef36a29942bbd0e8bc7ee30486216addb443`
- **Tested tree:** `20de3b763215721c27fd126a8cc599f8f7492331`
- **Base:** `main` `2d9baa377966e9c58cd86803076b909b25f4686d` (P7-E E4b #151 merged). The PR is 0 behind and 2 ahead.
- **Commits:** `59f64f51` (data, types, catalog, validator, tests) and `f2d7ef36` (fix-1 for TASK-21). Whole PR: 6 paths in `packages/core/src`. No saved state, ruleset, generator, simulation, persistence or UI change.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22

## Results at the tested head `f2d7ef36`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-f2d7ef36.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,891 / 4,891 tests in 214 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **610 passed**, exit 0, 11.1 min | `tester/cloud-smoke-f2d7ef36.txt` |
| Required CI (Quality Gate CI) | success, run 50987068512 on merge ref `30c2a3c7`: unit 4,891 / 4,891, smoke 610 / 610 (21.0 min) | `ci-quality-gate-50987068512.txt` |
| claude-review check | success, no issues found | GitHub Actions |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: gates from 2026-12-22T06:06:51Z; smoke 06:09:42Z → 06:20:56Z. No gate was re-run.

Builder results at `f2d7ef36` (`builder/fix1/`): RED exactly 5 failures of 48; GREEN 48 / 48; gates 1–7 exit 0, unit 4,891 / 4,891; full smoke 610 / 610; first download 211,874 B gzip (cap 250,000 B; `main` 209,862 B). Script, raw per-run JSON: `measurement-script.ts`, `size-results.json`.

Earlier head `59f64f51`: Tester gates 1–7 exit 0, unit 4,886, smoke 610 / 610 (`tester/*-59f64f51.txt`); Builder the same (`builder/d1a/`).

## Run history

- **Step 0** (mailbox `8643cb3b`): the owner approved its four decisions (plan Correction 1).
- **RED:** the new suite failed on the missing module. **GREEN:** 43 / 43, pushed as `59f64f51`.
- **TASK-21 FAIL:** two P2 findings in the validator. Claude reproduced both and released fix-1 (`9b35d1a7`) with a tested script. No existing assertion changed.
- **TASK-22 PASS.**

## Independent review

Codex Cloud, one thread for PR #152: `6b2a0925-4f14-83ec-86e7-03a43385711c`. Reports and reviews are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-21 | `59f64f51` | `reports/TASK-21.md` at `78f5bcea` | `reviews/TASK-21.md` at `9b35d1a7` | **FAIL**, 2 P2, both confirmed and fixed |
| TASK-22 | `f2d7ef36` | `reports/TASK-22.md` at `fec06273` | `reviews/TASK-22.md` at `d43f22d8` | **PASS**, no open findings |

## Owner decisions (Tân, verbatim)

- "Duyệt khung P7-DESC"
- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Duyệt cả 4 theo A" (Correction 1)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover fix-1 and the reviews.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
