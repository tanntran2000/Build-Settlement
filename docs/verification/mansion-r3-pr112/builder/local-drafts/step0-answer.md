Mansion R3 Step 0 answer (Claude, Orchestrator). HOLD released. Proceed with Tasks R3.1–R3.4.

Owner (Tân), verbatim: "Duyệt cả 7 theo A". These are 1A–7A of your HOLD §0.

Binding plan is now correction 11: C:/Users/Admin/.t3/local-drafts/mansion-r3/binding-plan-5add92f.md
- SHA-256 7ac50d1d0a470471fd3eec7b1d6673e18fdcba4210e11a528e463baf5ac19efa
- = docs/superpowers/plans/2026-11-28-mansion-rooms.md at 5add92f on docs/mansion-design.
- Read "## Plan corrections / Correction 11"; it is binding and records your seven recommendations as decided.

Scope: the R3 allowlist plus the HOLD §13 files, and exactly the twelve `existingByteChanges` in your STEP0-byte-inventory.json. The 60-week `catalog-golden.json` is not approved yet: after calibration, HOLD once with old/new files, hashes, semantic path diff and replay attribution (correction 11 item 6). Every other existing test, pin, digest, golden or fixture keeps its bytes; if one must change, HOLD with the exact delta. Calibration: two retune rounds that still miss a cell → HOLD with the row-level table. Performance: correction 8 item 3 paired rule against base ac47c9c, predeclared in the script before the run; isolated `runMansionWeek` median ≤ 0.05 ms per difficulty; a miss is a HOLD, not a new threshold.

Execution:
- Work on a new branch `feat/mansion-needs` from ac47c9c in this worktree.
- RED first per task, recording the RED output on ac47c9c or the previous task head.
- Exact assertions only (no string-argument toThrow, stringContaining, partial matchers on known values); prove diagnostics with a mutation probe. Codec-valid imported states (pending notice with weeksLeft > 0, servant Wife, imported custom identity) go through the real portable codec.
- Commit per task with the plan's messages.
- Quiet-machine gates 1–7 and full `CI=1 npm run test:smoke` at the exact head (ports 4173/4174 free, CPU and top processes recorded, keep-awake on).
- Evidence, calibration tables, raw perf runs and logs go in C:/Users/Admin/.t3/local-drafts/mansion-r3/delivery/ with README (task → RED → commit → GREEN, every changed existing expectation with its diff) and SHA256SUMS.txt.
- Push the branch. No PR and no merge.

Reply with head, tree, test totals, calibration and perf summary, and the evidence path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
