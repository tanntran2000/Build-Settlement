P7-C C1 Builder: RED HOLD 1 released. Continue the RED-only turn from step 2 of brief-red.md. No product edit, no commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-07: "Cho làm tiếp (Recommended)". Claude checked: branch feat/p7c-c1-action-points at 4f31c51, no commit, only the two new test files untracked, no runner HOLD.txt.

Added rule: before reading a path that may not exist, check it with `Test-Path` (or `git ls-files`/`git status`) and read only if it exists. Never use `-ErrorAction SilentlyContinue` on a read.

Do:
1. Write packages/simulation/src/__tests__/npc-interaction-simple.test.ts (§16 tests 12–27 with test 27 determinism only, plus the `WRONG_NOTICE` row), as brief-red.md step 2 says. Keep the two existing files unless a RED run shows a defect in them; if you change them, list the change in the report.
2. Brief-red.md steps 3 and 4 exactly (labels red-data, red-upgrade, red-simple, red-status).
3. Write RED-REPORT.md as brief-red.md asks (overwrite the incomplete one; keep a short note of HOLD 1 and this release at the top), then HOLD.

Reply with the model and effort used, the runner phases with exit codes, the pass/fail counts per file and the report path.
