# TASK-10 · review · PR #145 · e2e evidence paths

- Kind: review (official independent G4 review, protocol v1.5). A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/145, branch `claude/admiring-maxwell-3xkr2h`
- Commit to inspect: `bb99d39295b22c4b4567b782bb62c4eec229dffa` · tree `53697555a71fbee63e81f5f9d6998ab7069f8235` (pushed PR head)
- Base: `main` `000cf9744f44da28df01acddae0e29151889d37e` (0 behind)
- Binding plan/spec: none. This is a test-hygiene fix that the owner asked for directly.
- Thread: a new Codex Cloud thread for PR #145 (one thread per PR).
- Time budget: 30 min
- Output: `docs/codex-handoff/reports/TASK-10.md`

## Context

`tests/e2e/crafting.spec.ts` and `tests/e2e/items.spec.ts` wrote accessibility JSON and screenshots to `C:/Users/Admin/.t3/local-drafts/p6b-prC` and `.../p6a-prC`. On Linux those paths are relative, so every smoke run left an untracked `C:/` folder of 43 files in the checkout. The PR now writes them under `test-results/evidence/`, which is git-ignored. One commit, two lines.

Owner decisions (Tân), verbatim:
- "Thực hiện tác vụ này tại đây: “Remove hard-coded Windows evidence paths in e2e”"
- "Mở PR cho bản sửa đường dẫn Windows"
- "Duyệt gửi TASK-10" (this review launch)

Results at the head (Claude Tester, cloud): gates 1–7 exit 0, with unit 4,561 / 4,561 and architecture 154 / 154. Full `CI=1` smoke 554 / 554. `git status --porcelain` is empty after the smoke. Evidence: `docs/verification/e2e-winpath-pr145/` on `docs/codex-orchestrator-handoff` at `db8a8132`.

## Checks

1. Scope: `git diff --name-only 000cf974 bb99d392` is exactly the two spec files, with one changed line each. No assertion, timeout, config, `.github`, dependency or product change.
2. The new paths sit under `test-results/`. Confirm that `.gitignore` covers it, and that Playwright's own `outputDir` handling does not wipe or collide with `test-results/evidence/` during a run in a way that breaks these writes. Read `playwright.config.ts` for this.
3. Both specs still write every file they wrote before (same names, same content calls). Only the folder changes. Directories are still created before the writes (`mkdirSync` with `recursive`, or the equivalent).
4. On Windows (TUF), the relative path still works: it resolves from the Playwright working directory, which is the repo root.
5. Other `C:/` hits are out of scope and should stay as they are: `packages/simulation/src/__tests__/fixtures/catalog-golden-path-diff.txt` (historical text) and `packages/simulation/src/__tests__/fixtures/p7c-path-diff.ts:106` (a manual script). Confirm that the smoke never runs them.

This review is read-only on code. You may run the two specs' unit-level checks or typecheck in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
