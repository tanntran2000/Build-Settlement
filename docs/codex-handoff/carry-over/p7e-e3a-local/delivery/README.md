# E3a delivery — complete

Commit: 32946978d08775abaab7c7f78ecbf21d258c4e71  
Tree: 94f8968bf71bfd3d7ce5ca95e748078d98d964fa  
Remote: refs/heads/feat/p7e-e3a-ntr-commands, verified at the same commit.

1. Read GREEN-REPORT.md for the final release result and exact evidence paths.
2. Read TIMING.md for the full base/candidate table and input/result hashes.
3. Use RELEASE-RESULTS.json for machine-readable totals; SHA256SUMS.txt lists current delivery file hashes.
4. Treat red-accepted/, green-hold-*/ and runner/released/ as historical evidence.
5. Relay p7e-e3a/ add/overwrite only to carry-over/p7e-e3a-local/ for the Orchestrator's Tester pass.

Gates 7/7; full tests 4,724/4,724; architecture tests 154/154; focused 137/137; smoke 554/554; size 11/11; first download 209,134 B gzip. Regular push completed. No PR opened.

The existing candidate worktree is retained for review. Do not rerun timing-worktree.cjs; the transition is already complete.
