# P7-DESC D2a local delivery — HOLD
Read REPORT.md first. Head/base 0f302a91df67a86387c4622d06b5c8dcf6055d7c, tree a0bd194524911a4f59c968ebda958ca21c7bade8. No push or PR.

RED.patch and FINAL.patch are identical tests-only diffs. They contain the new untracked simulation test as well as the five edited existing test files. Product code remains at the base.

d2a-red.txt contains the complete expected and unexpected RED failures. d2a-red-build.txt and HOLD.txt record the stopped build preparation. No passing-run trace.zip is included. PACKAGE-CHECKS.json records size, path, format and address checks; SHA256SUMS.txt hashes every other delivery file.

The config preserves the requested base, branch, worktree and 14-path allowlist. Keep the dirty worktree and old branches; do not apply a fixture repair or rerun the held runner without an Orchestrator release.
