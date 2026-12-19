# Evidence: PR #145, e2e evidence paths (AGENTS.md §6)

- PR: [tanntran2000/Build-Settlement#145](https://github.com/tanntran2000/Build-Settlement/pull/145), "test(e2e): write P6 evidence under test-results, not a Windows path"
- Tested head: `bb99d39295b22c4b4567b782bb62c4eec229dffa`
- Tested tree: `53697555a71fbee63e81f5f9d6998ab7069f8235`
- Base: `main` `000cf9744f44da28df01acddae0e29151889d37e` (0 behind)
- Tester: Claude (Orchestrator + Tester, cloud session), Claude Code cloud container, 4 CPU, node v22.23.5, npm 10.9.9, Linux
- Date: 2026-12-19

## Scope

The PR changes two test lines and nothing else:
- `tests/e2e/crafting.spec.ts:139`: `C:/Users/Admin/.t3/local-drafts/p6b-prC` → `test-results/evidence/p6b-prC`.
- `tests/e2e/items.spec.ts:45`: `C:/Users/Admin/.t3/local-drafts/p6a-prC` → `test-results/evidence/p6a-prC`.

`test-results/` is already git-ignored. On Linux the old paths were relative, so every smoke run left an untracked `C:/` folder of 43 files.

## Results

| Check | Command | Result | Log |
|---|---|---|---|
| Gate 1 | `git diff --check origin/main...HEAD` | exit 0 | `gates-1-7-bb99d39.txt` |
| Gate 2 | `npm run lint` | exit 0 | same |
| Gate 3 | `npm run typecheck` | exit 0 | same |
| Gate 4 | `npm run check:architecture` | exit 0 | same |
| Gate 5 | `npm run test:architecture` | exit 0; 154/154 | same |
| Gate 6 | `npm test` | exit 0; 4,561/4,561 tests in 209 files | same |
| Gate 7 | `npm run build` | exit 0; main chunk 201.01 kB gzip | same |
| Full smoke | `npm run pretest:smoke && CI=1 npx playwright test` (cloud Chromium override) | exit 0; **554/554** (16.4 min) | `smoke-bb99d39.txt` |
| Done criterion | `git status --porcelain` after the full smoke | **empty**; 43 evidence files under `test-results/evidence/` | `smoke-bb99d39.txt` (last lines) |

Gates ran 05:31:33Z–05:33:06Z; the smoke ran 05:33:11Z–05:49:38Z. Both ran once, with no re-runs. The worktree was clean before and after.

The container ships Chromium revision 1243, and the repo pins `@playwright/test` 1.65.1. The smoke therefore used a Tester-only config (`pw-cloud.config.ts.txt`) that sets the browser path, the output folder and the worktree path. Everything else comes from the repo's `playwright.config.ts`. The gate script is `gates.sh.txt`.

## Required CI

- Quality Gate run [50452810225](https://github.com/tanntran2000/Build-Settlement/actions/runs/50452810225): **success**, event `pull_request`, head `bb99d392`, merge ref `47ae60a6` (bb99d39 into 000cf974). Unit 4,561/4,561 in 209 files; smoke 554/554 (26.9 min). Completed 2026-12-19T06:41:44Z.
- claude-review run 50452810254: success ("No issues found").
- GitHub `mergeable_state`: clean.

## Independent review

- Codex Cloud TASK-10: **VERDICT: PASS**, 0 findings, 5/5 checks. Report `docs/codex-handoff/reports/TASK-10.md` at `6d40332523a179fdc59d9d3871e16c7bac66f65e`. New PR #145 thread `6b262295-2d98-83ec-bca5-c3d9c8f8113e`; launched by T3 Claude on TUF 06:22:08Z, end 06:24:43Z, exit 0.
- Claude review of the report: accurate, PASS stands. `docs/codex-handoff/reviews/TASK-10.md` at `97e7b7b45df9510a8fa55dbadd463b413a1f8f7f`.

## Owner decisions (Tân, verbatim)

- "Thực hiện tác vụ này tại đây: “Remove hard-coded Windows evidence paths in e2e”"
- "Mở PR cho bản sửa đường dẫn Windows"
- "Duyệt gửi TASK-10" (cloud chat) and "Duyệt gửi r2 và TASK-10" (TUF session)
