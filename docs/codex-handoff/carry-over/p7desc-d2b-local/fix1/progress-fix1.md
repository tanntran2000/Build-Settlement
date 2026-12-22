# SDD ledger — plan: brief-fix1.md

Step 1: complete — released base and remote 0c57d0d6; clean assigned worktree reused; no worktrees created.
Pre-flight: test and product both use per-NPC warning rows; preserve resolved event rows and other NPC warnings.
Ruling: the released Fix-1 is the single fix pass for TASK-27; no new delegate review.
Evidence launcher correction: initial unquoted PowerShell HEAD^{tree} was parsed as a script block, producing a read-only git argument error. Repeated once with a quoted literal, returned 25dd764686b98c92cd3a2d01c8c05d6de9868425. One allowed evidence correction used; Node git argument arrays are used below. No source edit or gate ran in that bootstrap call.
Scope: preserve all prior deliveries, branches, timeouts and thresholds. No local guard campaign per r2a.
Step 2 RED: exactly 2 failed, 32 passed; both retained-warning assertions fail as expected. Product patch read critically and applied unchanged.
Step 2 GREEN: 34/34 passed; D2_Y11 333.31639999999993 ms. Exact released patches verified with reverse --check. Commit message UTF-8 LF, no BOM verified.
Step 2: complete — new commit e9be2678ff0b19583b7d41624100e419aa991ba5, released tree d416b77031a0d9967ad5642798bb8e6cf267e396; typecheck exit 0, clean.
Step 3: gates 7/7, unit 5149/5149, smoke 613/613 exit 0; size 215323 B gzip <250000. Timing next.
Step 3: complete — timing medians 28.344600000000355, 29.274849999999788 ms <50, balance 1.0475, 45.265 within bounds.
Step 4 pre-push: clean, exact released tree, 17 main-base paths and only 2 Fix-1 paths; source and delivery scans clear.
Step 4: complete — normal push and ls-remote confirm e9be2678ff0b19583b7d41624100e419aa991ba5 on refs/heads/feat/p7desc-d2b-horny-rule; existing PR 156 linked, no new PR.
Step 5: complete if runner/fix1-package.txt exits 0 — reports, scope and delivery scans, manifest generation and full readback verification; cloud guard remains pending.
