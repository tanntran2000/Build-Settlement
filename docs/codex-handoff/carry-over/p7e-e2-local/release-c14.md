# Orchestrator release — Correction 14 (owner decision): Astra round 1 fixes in E2a

Owner Tân, 2026-12-18, verbatim: "Sửa cả 5, Astra lần 2 (Recommended)". Plan Correction 14 is commit 738b17a on docs/p7-npc-design — read it first; it is binding. Astra round 1 full text: C:/Users/Admin/.t3/local-drafts/p7e-e2/astra-r1-out.txt (thread mcp:b74c21c1-aa8a-494d-bc0c-2ad6d8c5d3ee).

Notes:
- The branch feat/p7e-e2a-ntr-week is on origin at 1018fdf (Orchestrator pushed it; PR #142 is open). Work on top of 1018fdf; push normally, never force.
- The working tree has 11 stat-only paths (i/lf w/lf under system autocrlf=true; `git diff` empty). Do not refresh/checkout/reset/stash/clean. Use byte-hash and `git diff --quiet` guards, not `git status` cleanliness. In PowerShell, do not treat Git's CRLF warnings on stderr as failures (use the exit code).
- The Orchestrator's earlier Tester run was stopped (its processes ended); the worktree is free.

Steps:
1. Step 0 (short): list the exact new paths C14 needs (expected: packages/simulation/src/household-week.ts, packages/core/src/ntr/invariants.ts, plus the test files holding the regressions). If any path is outside C14's description, HOLD before editing.
2. RED: write the five regressions first; each must fail at 1018fdf for the stated reason (P3's pin must fail if a legacy stream changes — show it with a deliberate local mutation that you revert, or explain). Any other failure is a HOLD.
3. GREEN: implement C14 items 1–4 within the listed paths. Then targeted E2a suite (all green, frozen oracle SHA unchanged), candidate timing (warmed median under 50 ms at 100 NPCs on the route).
4. Commit(s), then quiet phase (same limits), gates 1–7, full CI=1 smoke, first-download size base e762c9d0 vs head (cap 250,000 B). Push to origin feat/p7e-e2a-ntr-week (no force). Confirm the remote ref. Update GREEN-REPORT.md with the owner quote.
5. Any failure: HOLD with the exact output.
