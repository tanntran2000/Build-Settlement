# P7-DESC D2a r1 delivery — packaging HOLD
Read REPORT.md first. Product verification and normal push are complete: unit 5,111/5,111, smoke 612/612, first download 214,663 B gzip; remote head matches tested head. Final checksum generation failed afterward. SHA256SUMS.txt is invalid and must not be used. The packet is not sealed.

Head: 27186bccb1d64e316f77042e32812d4b7ce4a89d. Tree: e5a63e957b246ab799d275efb9ba880e2c94ac76. Base: 0f302a91df67a86387c4622d06b5c8dcf6055d7c. Remote ref: refs/heads/feat/p7desc-d2a-body-week. No PR.

runner/ contains complete shared-runner logs. RED.patch is the corrected tests-only RED tree, including the new test file. FINAL.patch is the full committed change. ACCEPTANCE.md maps requirements to tests; BUILDER-REVIEW.md records the fresh-context Builder review. The two release patches are included for comparison.

metrics/ preserves raw 1280/1600-px DOM measurements before a subsequent Playwright run replaces test-results. first-download.json is the JSON reporter output; RESULTS.json extracts the measured gzip bytes and tested identity. SOURCE-CHECKS.json and PACKAGE-CHECKS.json record completed scope, draft, format, address, secret-pattern and size checks. runner/HOLD.txt and POST-SEAL-ERROR.txt describe the second packaging failure; checksum validation did not complete.

The old delivery/ folder remains untouched. Retain all old branches and worktrees. This packet is for the Orchestrator relay under carry-over/p7desc-d2a-local/r1/; it is not G4 approval or merge authorization.
