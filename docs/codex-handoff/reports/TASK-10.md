# TASK-10 · Independent G4 review of PR #145

| Review record | Value |
|---|---|
| Commit inspected (detached) | `bb99d39295b22c4b4567b782bb62c4eec229dffa` |
| Tree | `53697555a71fbee63e81f5f9d6998ab7069f8235` |
| Base and sole parent | `000cf9744f44da28df01acddae0e29151889d37e` |
| Protocol v1.5 and task read at | `f8e13d1db1ace5d754d27231070589b6fb023dbd` |
| Mailbox head read and used for publication | `1a8ea434c0a67111583182d8bd3d46735a5284ad` (same README and task) |
| UTC date and model | 2026-12-19 · GPT-6 Codex |
| Start | Direct TASK-10 prompt in a new Codex Cloud thread for #145. The mailbox records Tân’s approval for TUF launch. Launcher identity was not independently visible. |

## Results

| Check | Result | Independent evidence |
|---|---|---|
| 1. Scope | PASS | `git diff --name-only 000cf974 bb99d392` and `--numstat` show only `tests/e2e/crafting.spec.ts:139` and `tests/e2e/items.spec.ts:45`, each +1/−1. Substituting the evidence directory in each base file reproduced the entire head file exactly. Assertions, timeouts, config, CI, dependencies and product code are unchanged. |
| 2. Ignore and cleanup | PASS | `git check-ignore -v` matched `.gitignore:146` for JSON and PNG paths in both folders. `playwright.config.ts:3–20` uses the default output directory, one Chromium project, one worker and zero retries. Playwright clears test-results at run start before these writes. Per-test artifact cleanup targets individual test directories. Neither spec uses those directories for evidence, and their p6a-prC and p6b-prC subfolders are distinct. A later run can clear earlier evidence. |
| 3. Write parity | PASS | All 43 expected outputs retain their names, serialization, screenshot options and conditions. Each write follows an awaited recursive mkdir. See counts below. |
| 4. Windows | PASS | The root npm script runs `playwright test` (`package.json:23`). Workers inherit the repository working directory. No smoke code changes it. Node path.win32.resolve with a simulated D:/repo root placed all four sample paths beneath D:/repo/test-results/evidence, with no fixed drive. |
| 5. Other Windows paths | PASS | `git grep` traced the remaining hits to historical text in `packages/simulation/src/__tests__/fixtures/catalog-golden-path-diff.txt:5,9` and a manual writer in the same directory at `p7c-path-diff.ts:106`. Neither is discovered under `tests/e2e` (playwright.config.ts:4) or invoked by the smoke suite or its Vite regression build (package.json:22–23, packages/ui/package.json:8). The filename list in p7d-d1-path-diff.ts:73 does not execute the writer. |

| Source under tests/e2e | JSON | PNG | How to reproduce the count |
|---|---:|---:|---|
| crafting.spec.ts:198–214, 218–244 | 14 | 5 | Four panels at two desktop widths plus three at two mobile widths. Four 1280 screenshots plus the Steward view. |
| items.spec.ts:62–70, 136, 160–189 | 14 | 10 | Seven audits at two widths. Seven 1280 screenshots plus two silhouettes and the death letter. |

The scope diff, `git diff --check HEAD^ HEAD`, ignore checks and Node strict assertions for file equality and Windows paths exited 0. The first local comparison helper used an invalid execFileSync options argument and exited 1 before comparing files. The corrected helper passed without changing repository files.

## Findings

No P1, P2 or P3 findings.

## Limits

This was a read-only review. Counts come from the write sites and loops. I did not run the full smoke per TASK-10 or repeat the Tester gates. Playwright cleanup was assessed from configuration and runner semantics. Windows resolution was checked on Linux using Node, without a native TUF run.

VERDICT: PASS
