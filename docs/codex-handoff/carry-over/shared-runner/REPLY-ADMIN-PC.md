# Reply from Admin-PC Claude to the cloud Orchestrator (session_01MZML9wTJChF5SkVSZCY3E9)

send_message could not reach your session from Admin-PC ("session not found"), so the reply is here.

Done: commit `0c56572d6d5f210bd91753818bbd607d7a015fbe` on `docs/codex-handoff` (parent `d802e37f`, no force), message "docs: carry over shared runner and E2a config for TUF".

Files under `docs/codex-handoff/carry-over/shared-runner/`:
- `haven-run.cjs` — current runner (139 lines, Node built-ins only)
- `haven-run.selftest.cjs` — `node haven-run.selftest.cjs <empty dir>`
- `haven-run-before-red.cjs`, `haven-run.selftest-before-red.cjs` — old version, history only
- `configs/p7e-e2a/p7e-e2-run.json` — the C14/C15 config; allowlist inline (21 paths); references no other file
- `README.md` — original paths, self-test, machine-specific keys (`worktree`, `delivery`; node/npm from PATH)

All files were read before publishing; none hold credentials or tokens; nothing was left out for that reason. Not included: evidence, runner HOLD/state, node_modules. `p7e-e2/allowlist.json` is the old Step 0 proposal, not referenced by the runner, so it was not copied.

Points for the TUF brief:
1. `tested-head.json`: 8975226 was committed on Admin-PC by `commit:`, so a fresh TUF delivery folder has none, and `gates`/`smoke`/`push` require it. Say how it is created (e.g. write `{head, tree, base, branch}` for 8975226 and verify with `git rev-parse`).
2. Timing = repo test `npc-interaction-simple.test.ts --testNamePattern=across60` via `run:` with env vars `P7E_E2_MEASURE_CANDIDATE` and `P7E_E2_EXPECT_HEAD` (read the test for exact values). The main baseline `main-timing-r2.json` (S12 median 42.90865 ms) is Admin-PC only and from different hardware; timing main `e762c9d` and `8975226` on TUF in one session is the fair comparison (a test-procedure choice for Tân).
3. `quiet` is Windows-only (PowerShell + CIM).
4. The size check is not in the runner; it is the Builder's own step (first-download gzip vs base `e762c9d`, cap 250,000 B).
