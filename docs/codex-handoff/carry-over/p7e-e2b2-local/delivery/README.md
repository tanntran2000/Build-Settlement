# E2b.2 fix-1 delivery

Current entry: [FIX1-REPORT.md](FIX1-REPORT.md). Commit `cba2b674e709cfb26cd7ca76d80d25b40fe41375`; tree `a1132ace5cf36de7ed63fcad214ec5ec3c6b8628`.

Steps 1-10 completed. Focused 342/342; typecheck/lint exit 0; gates 7/7; unit 4635/4635; smoke 554/554; first-download 208218 B gzip.

Raw results: `FIX1-RESULTS.json`, `fix1-vitest.json`, `fix1-first-download.json`, `e2b2-fix1-timing.json` plus inputs, `FIX1.patch`, and `runner/e2b2-fix1-*.txt`. See `FIX1-FILES.txt` for the full retained inventory and `SHA256SUMS.txt` for hashes.

T3 Claude on TUF relays add/overwrite only and handles the review launch separately. W is retained for review. This Builder stopped after step 10.

## Preserved prior GREEN handback

# E2b.2 GREEN r1 — pushed; ready for Tester

Open [GREEN-REPORT.md](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/GREEN-REPORT.md). Builder gpt-6.1-sol / xhigh.

Commit 1db3bf9ee9ce2e31dcc02e6592f22bd3769692ba; tree 0aecea3359d12ab36c4e4bef4ff3d079c5ff44c6; base 000cf9744f44da28df01acddae0e29151889d37e.

GREEN 340/340; typecheck/lint exit 0; gates 1–7 exit 0; architecture 154/154; unit 4633/4633 in 210 files; smoke 554 passed. Timing base/candidate medians <50 ms at all three identical-input checkpoints. First-download 208159 B gzip, cap 250,000 B.

Size 789 changed lines across 19 allowed paths. The only post-RED test edit is the four-value owner-approved arithmetic repair. No merge/rebase, PR, evidence branch, dependency or oracle rewrite.

Remote refs/heads/feat/p7e-e2b2-ntr-behaviour points to the tested commit. W retained clean for Tester; 0 bytes reclaimed.

GREEN-RESULTS.json, GREEN.patch, raw timing inputs/results, first-download.json and runner logs form this handback. red-accepted/, green-hold-1/ and r1/r2/r3 HOLD history are preserved.

Relay add/overwrite only. Preserve both Orchestrator redfix scripts and honor LOCAL-ONLY-ARTIFACTS.txt. No separate evidence branch.

Next action (under two minutes): relay p7e-e2b2/ and begin the Tester pass at the pushed head.
