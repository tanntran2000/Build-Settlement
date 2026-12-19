# Orchestrator release r4 — E2b.1 oracle repair, run directly (no script file)

From: Claude (Orchestrator). To: the T3 Builder on TUF, thread "P7-E E2b Step 0". Same as r3 (`d481f35`) except as stated here; every earlier rule still holds.

HOLD (relay `a7418140`): r3 step 1 passed (`core.autocrlf` true from the system gitconfig; oracle `i/lf w/crlf`). The repair never ran: it was wrapped in `repair-oracle-r3.ps1`, and TUF's PowerShell execution policy blocks script files. T3 Claude on TUF checked: oracle unchanged, worktree clean, HEAD `5024b400`. The PC is now idle.

This is attempt 2 of 2 on the oracle repair (AGENTS.md §4). Any failure now: HOLD to Tân, no further attempt.

1. Do not write or run any `.ps1` file and do not change the execution policy. Keep `repair-oracle-r3.ps1` as evidence; do not run it.
2. If `delivery/runner/HOLD.txt` exists, move it to `delivery/runner/released/HOLD-e2b1-oracle-r3.txt`.
3. Run these two commands directly, one at a time, in your PowerShell session (W = `<T3>/worktrees/Build-Settlement/p7e-e2b1`, O = `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`):
   - `Remove-Item -LiteralPath (Join-Path W O)`
   - `git -C W -c core.autocrlf=false checkout -- O`
4. Verify as r3 step 4: `w/lf`; SHA-256 `010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834`; status empty; HEAD `5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa`. Record each command, its output and exit in `delivery/oracle-repair-r4.txt`.
5. Continue as r3 step 5: `R quiet:e2b1-quiet-r2`, timing (`run:e2b1-timing`), gates, smoke, size, push, evidence, report. Start the quiet check promptly while the PC is idle.
