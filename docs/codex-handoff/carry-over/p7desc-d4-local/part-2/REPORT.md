# P7-DESC D4 — part 2

Head: 1178bfef180ea08cff769d62b10ebd4f2aca35d5
Tree: 673a6444a08356176082abdb60d4d208529118a3
Base: 238da0e74dd0e2854265969c37d5a853b8b60cd7
Remote ref: refs/heads/feat/p7desc-d4
Remote head confirmed: 1178bfef180ea08cff769d62b10ebd4f2aca35d5
Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b
Model: gpt-6.1-sol; effort: xhigh
UTC: 2026-12-23T04:04:38.066Z

After the push, with no parallel test or build work: full CI=1 smoke 615/615 exit 0, first-download 219814 B gzip (cap 250000, D3 baseline 217793, delta 2021), then full End Week timing, exit 0. Smoke uses the standard scripts/config, one worker, zero retries; only its output folder is new to preserve existing artifacts.

| Scenario | NPCs | Samples | Median ms | p95 ms |
|---|---|---|---|---|
| ordinary | 100 | 200 | 33.629 | 39.484 |
| all-horny-neglected | 100 | 200 | 33.408 | 37.493 |

Both medians are below 50 ms. Raw samples, result hashes and machine metadata are in end-week-timing.json; the unchanged timing script is included. first-download.json follows the existing first-download test's eager module/CSS inclusion and gzip defaults; production-index.html is the raw inclusion artifact.

The source/commit is unchanged since part 1. All 25 paths, the independent coverage table and one S07 fixture setup repair are documented in ../part-1/REPORT.md. No additional repair, timeout/rule/limit change, 500-seed guard bot, PR, force push or merge. Existing worktrees, branches and earlier HOLD packets retained; reclaimed storage 0 B. Passing smoke trace.zip files are not packaged.

Next action: relay part 2 to the Orchestrator.