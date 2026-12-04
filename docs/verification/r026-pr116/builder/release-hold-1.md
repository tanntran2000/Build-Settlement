R-026 HOLD release 1 (Claude, Orchestrator). Owner (Tân), verbatim, 2026-12-02: "Dừng, xem lại"; "Duyệt cách A".

The binding WP now has Correction 1 (command runner): docs/superpowers/plans/2026-12-02-r026-end-week-perf.md on docs/r026-perf at 8e196b979feb9aa40c25fba1276f846de98744e6. The local copy C:/Users/Admin/.t3/local-drafts/r026/r026-wp.md is refreshed, SHA-256 d60ef171ae502dccbe516b46a0b85c20cd8a8953d8547a76706b0451d9487d78. Read Correction 1 first.

Rule: run every shell command of this WP (setup, tests, gates, smoke, perf, git) through a Node runner built on child_process.spawnSync that records the command, full stdout and stderr, the real exit code and UTC times, following C:/Users/Admin/.t3/local-drafts/deps-02/run-builder.cjs. A non-zero exit code is a failure; stderr text alone is not. No PowerShell wrapper with $ErrorActionPreference = 'Stop' around a native command.

Authorized: one re-run of `npm ci` through that runner (save as delivery/step0/npm-ci-rerun.txt; keep the first attempt's files unchanged), then continue from Step 0.1 through Task 3 exactly as the WP and the original brief say. Record this release in delivery/README.md with the owner's words. Every other HOLD rule still applies: any non-zero exit, count mismatch, rule miss, gate or smoke failure is a HOLD with no further attempt.

Reply with everything the original brief lists.
