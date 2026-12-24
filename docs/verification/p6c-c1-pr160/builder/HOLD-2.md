Resolved by R2 at dc59bc2e7ab82c5f52279f54d91aefca8d9a5d75. Retained historical report; current status is README.md.

# HOLD 2 — gate 6 D306 timeout

Head: c6a9bdcc132d392311dd26d6cabece584087ce83
Tests tree: 89c71ce12f09879d6ffaff66852f76478ee155d7
Product tree: c6a0bbeff5971302e58caa2f79a1b2f2ea0edd6f

Location: packages/persistence/src/__tests__/upgrade-v18.test.ts:157
Test: D306 round trips the exact U011 100-NPC workload with maximal condition and fourteen worn pieces below 1 MiB.
Failure: Test timed out in 5000ms.
Command: CI=1 npm test, gate 6, exit 1.
Observed: 5509 passed, 1 failed (5510), 232 passed files and 1 failed file (233).

The release requires HOLD for a full-suite timeout. Execution stopped. No re-run, timeout increase, test-fixture repair, concurrency change, gate 7/build, push or browser run. This was not an offline cut-off: the suite completed and returned a normal exit code with the timeout report.

Step 0 completed under all twelve R1 reasons. RED: 428 failed, 5049 passed (5477), measured once; new-file failures 17/18, 22/33 and 11/11. GREEN targeted: 62 passed (62). Both expected Git trees matched. Exactly two requested commits are local. Gates 1–5 passed. Main checkout and retained city worktree are untouched.

Evidence-script repair: 1/1 used before R1; no second script failure. Test-fixture repair: 0/1 used. HOLD 1 was an Orchestrator brief defect, not a failed attempt. No forbidden git or execution-policy command, PR, merge or deletion.
