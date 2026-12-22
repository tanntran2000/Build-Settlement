# P7-DESC D1b (condition state, wider looks, ruleset 19) — PR #153 verification evidence

- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/153 (`feat/p7desc-d1b-condition-state` → `main`)
- **Tested head:** `3fe7ee8a1a94ecb0e46cdee592a14f91dd9d7691`
- **Tested tree:** `455fef910370de68e9612f73026b12c4bc672b6a`
- **Base:** `main` `118ab4ff6ac91b7fc6c10ddea3069debed41632e` (P7-DESC D1a #152 merged). The PR is 0 behind and 2 ahead.
- **Commits:** `73fc2d05` (ruleset 19 with the NPC condition upgrade) and `3fe7ee8a` (test only: one git call in the provenance check). 91 paths, exactly `builder/allowlist.json`; +1,560 / −201.
- **Tester:** Claude (Orchestrator + Tester, cloud). Auxiliary worktree `/home/user/haven-c15`, detached at the head, clean before and after.
- **Builder:** gpt-6.1-sol xhigh on the TUF PC, shared runner.
- **Date:** 2026-12-22

## Results at the tested head `3fe7ee8a`

| Check | Result | Source |
|---|---|---|
| 1. `git diff --check origin/main...HEAD` | exit 0 | `tester/gates-1-7-3fe7ee8a.txt` |
| 2. `npm run lint` | exit 0 | same |
| 3. `npm run typecheck` | exit 0 | same |
| 4. `npm run check:architecture` | exit 0 | same |
| 5. `npm run test:architecture` | exit 0, 154 / 154 | same |
| 6. `npm test` | exit 0, 4,986 / 4,986 tests in 218 files | same |
| 7. `npm run build` | exit 0 | same |
| Full `CI=1` smoke (cloud container) | **610 passed**, exit 0, 10.1 min | `tester/cloud-smoke-3fe7ee8a.txt` |
| Required CI (Quality Gate CI) | success, run 51008325761 on merge ref `4d2f11b9`: unit 4,986 / 4,986, smoke 610 / 610 (21.6 min) | `ci-quality-gate-51008325761.txt` |
| claude-review check | success | GitHub Actions run 51008325821 |

How the cloud smoke differs from the repo config: a Chromium override (`tester/pw-cloud.config.ts`) and `--workers=3` to shorten the run. The regression bundle is built first, as `pretest:smoke` does. The Builder's full smoke and the required CI run the repo config.

Tester UTC windows: gates 2026-12-22T08:11:37Z → 08:14:17Z; smoke ended 08:24:31Z. No gate was re-run.

Builder results at `3fe7ee8a` (`builder/release-3/`): gates 1–7 exit 0, unit 4,986 / 4,986; full smoke 610 / 610 (28.1 min).

## Measurements

| Measure | Value | Cap | Source |
|---|---|---|---|
| First download, JS + CSS gzip | 212,760 B (`main` 211,874 B) | 250,000 B | `builder/release-3/measurement-first-download.ts`, `size-results.json`, `d1b-size.txt` |
| Save record with 100 NPCs at maximal condition | 615,157 B | 1,048,576 B | `builder/release-2/measurement-d306.test.ts`, `d1b-r2-focused.txt` |

The save size was measured at `73fc2d05`. `3fe7ee8a` changes only the provenance test. The D306 test also runs, with its cap, in every unit run above.

## Run history

- **RED:** state suite 66 / 66 failed, upgrade and UI suites 18 / 18 failed, released pins 234 failed, all for the missing features. Raw logs: mailbox `carry-over/p7desc-d1b-local/runner/`.
- **HOLD 1:** the pin list missed the UI load shape pins. Release 1 (`e7941b65`) added the ones that follow from the approved rules.
- **HOLD 2:** the path-diff evidence script overran its output buffer. Release 2 (`550978ee`) raised that buffer and corrected the room test pin for upgraded NPCs.
- **HOLD 3:** the snapshot provenance test started 93 git processes and passed the 5,000 ms limit once under load. Release 3 (`d1c0f329`) uses one git call that checks the same list. The time limit did not change.
- Each release followed a trial run by Claude. No product rule, threshold or time limit was loosened.

Full RED and FINAL patches, the 700-NPC snapshot manifest and the path-diff script stay in the mailbox folder `carry-over/p7desc-d1b-local/` on `docs/codex-handoff`.

## Independent review

Codex Cloud, one thread for PR #153: `6b2a317e-f70c-83ec-8ee0-2fb3aad1d028`. Report and review are on `docs/codex-handoff`.

| Round | Head | Report | Claude review | Verdict |
|---|---|---|---|---|
| TASK-23 | `3fe7ee8a` | `reports/TASK-23.md` at `60ca5e55` | `reviews/TASK-23.md` at `df67829b` | **PASS**, no findings |

## Owner decisions (Tân, verbatim)

- "Duyệt khung P7-DESC"
- "Duyệt spec v0.2"
- "Duyệt plan, giao D1"
- "Duyệt cả 4 theo A" (Correction 1)
- Standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy" and "Ưu tiên tự động vận hành có lỗi hoặc cần brainstorming quan trọng để tạo tính năng mới thì kêu tôi / Hoặc những lỗi nghiêm trọng cần tôi quyết định". These cover the three releases and the review.

## Merge

G5 by dot or Tân, as a merge commit (ruleset "Protect Main"). No merge task goes to Codex Cloud.
