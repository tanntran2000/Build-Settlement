# P7-DESC D2b Fix-1 — pushed

Cancelled next-week events now lose their warning in the report. Resolved-event rows and other NPC warnings remain. Both released regression cases failed first and passed after the unchanged released product patch.

| Identity | Value |
| --- | --- |
| Head | `e9be2678ff0b19583b7d41624100e419aa991ba5` |
| Tree | `d416b77031a0d9967ad5642798bb8e6cf267e396` (exact released tree) |
| Fix base / parent | `0c57d0d6a260e349d98b7c181cab8458d9656001` |
| Main / D2a base | `3e628b3e88464cf55ec9478abfb1e091379ca79b` |
| Remote ref | `refs/heads/feat/p7desc-d2b-horny-rule` |
| Verified remote head | `e9be2678ff0b19583b7d41624100e419aa991ba5` |
| Existing PR | https://github.com/tanntran2000/Build-Settlement/pull/156 |
| Release brief pin | `ca898bb28ec3024d6ad7ec5270026ad981ed3ab9` |
| Execution model / effort | `gpt-6.1-sol` / `xhigh` |
| Delivery | `C:/Users/ADMIN/.t3/local-drafts/p7desc-d2b/delivery-fix1/` |

| Acceptance | Observed result and evidence |
| --- | --- |
| RED | Exactly 2 failed, 32 passed (34), intentional test exit 1; runner exit 0. RED-results.json and runner/fix1-red.txt. No build at RED. |
| GREEN | 34/34, exit 0; typecheck exit 0. GREEN-results.json and runner/fix1-typecheck.txt. |
| Gates | 7/7 exit 0 at this head: diff check, lint, typecheck, architecture, 154 architecture tests, 5,149 unit tests in 222 files, build. runner/fix1-gates-inner.txt. |
| Full smoke | CI=1, one worker, 613/613, 27.9 minutes, exit 0. runner/fix1-smoke-inner.txt; current D2_E01 screenshot retained. |
| First download | 215323 B gzip <250,000 B; +23 B from D2b r2, +660 B from D2a. Production eager JS/CSS with the existing browser size inclusion rule. first-download.json. |
| End Week, 100 NPCs | Ordinary median 28.34460 ms; all-horny-neglected median 29.27485 ms. Both <50 ms; 32 warmups and 200 recorded samples per case, 68 stray in the latter. Unchanged pinned script, raw samples, hashes and machine data in end-week-timing.mjs/json. |
| Balance | 200 seeds, 104 weeks: 1.0475 at 10 percent (<10), 45.265 at 50 percent (30–55), 2/2 exit 0. runner/fix1-balance.txt. |
| Push | Normal push, no force, ls-remote matched this head; both git commands exit 0. runner/fix1-push-inner.txt. No new PR. |
| Integrity | 61 manifest-listed files, 565755 listed bytes; every hash read back by fix1-package.cjs. See successful finalization transcript runner/fix1-package.txt. All files and total delivery <5 MB; no email addresses or trace.zip. |

Fix-1 changes only npc-horny-week.test.ts and npc-interaction-week.ts: 22 insertions and 4 deletions. The complete main-base D2b diff stays on the 17-path allowlist. Source, exact-tree, cleanliness and sensitive-data checks passed; see SOURCE-CHECKS.json. Differences from the released patches: none. No assertion, fixture, timeout, threshold, schema, balance value or dependency was loosened or changed. PRODUCT-REVIEW.md records the source check.

Cloud guard remains pending at this pushed tree. Per r2a and Fix-1, no local 500-seed campaign was started. No older cloud result is presented as evidence for this head. The Orchestrator owns that campaign; guard-bot/STATUS.json records its parameters.

One read-only bootstrap inspection needed a quoting correction: PowerShell parsed unquoted HEAD^{tree}; repeating once with a quoted literal succeeded. Counted as the sole allowed evidence correction. No later script failed, and packaging needed no retry. There was no full-suite-only unit timeout. Details: BOOTSTRAP-NOTE.md. Existing Vite chunk-size and FORCE_COLOR/NO_COLOR warnings remain informational; their commands exited 0.

This is the released single fix pass for TASK-27; no extra delegate re-review was started. No product deviation or deferred finding was added. The sole execution ruling is to consume the already-reviewed Fix-1 as that fix pass. Its remaining review and cloud guard result belong to the Orchestrator.

Earlier deliveries and branches are preserved. The assigned execution worktree remains clean and retained for PR follow-up; the main and unrelated auxiliary worktrees are untouched. Storage reclaimed: 0 B. See LOCAL-STATUS.md. SHA256SUMS.txt excludes itself and its still-active finalization log; README.md explains verification.
