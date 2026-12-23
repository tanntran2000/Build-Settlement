# P7-DESC D4 HOLD delivery

Read REPORT.md for the result and bullet-to-test table. STATUS.json identifies the exact head/base/RED tree. runner/red-unit.txt contains the complete full-unit output, exit code and UTC times; RED-results.json and RED-FAILURES.json retain machine-readable evidence. runner/HOLD.txt preserves the count-mismatch stop.

RED.patch and FINAL.patch are the actual tests-only diff at HOLD. No product was applied, committed or pushed. Proposed test additions are saved under scripts/ and were not executed. All existing branches and worktrees were retained; 0 B reclaimed.

Every file except SHA256SUMS.txt is hashed in that manifest; the packaging log is outside the delivery so read-back does not alter a hashed file. Run the shared runner with p7desc-d4-hold-config.json and run:verify-hold -- node scripts/verify-checksums.cjs <delivery> to recheck.

Next action: relay REPORT.md and the RED totals to the Orchestrator.