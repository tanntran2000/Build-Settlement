# E4b TASK-18 fix-1 — passed and pushed

Read fix1/FIX1-REPORT.md for the full report and GREEN-RESULTS.json for structured results. Release: 214c24408e2a48abdb5319bd2073e5104f7792af. Model: gpt-6.1-sol; effort: xhigh.

Commit: cf39bd46bfe8eb26fa11356bffcd24ade3039390. Tree: 9ec781f99f85c5a2285fad27e0edabee6a35af90. Parent: fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee. The worktree is clean. The regular fast-forward push and ls-remote verified refs/heads/feat/p7e-e4b-ntr-body-history at this head. Existing PR #151 remains linked; no new PR or force.

RED: 142 tests, 4 intended failed, 138 passed, 0 unexpected findings. RESET retained mouth/item 2 at both widths; HEADER wrapped at both widths. Strengthened E04 already passed twice. GREEN: typecheck and lint exit 0, unit 56/56, browser 142/142. Gates passed 7/7, including full unit 4,843/4,843 and architecture 154/154. Full CI smoke passed 608/608 with 0 failed/skipped/flaky in 26.3 minutes. First-download checks passed 11/11 at 209,871 B gzip, strictly under 250,000 B. Raw output is in runner/; current summaries and exact RED errors are in fix1/.

Fix: 3 files, +69/−3. Complete PR: 16 files, +641/−26. NpcActionsPanel resets the part and first storage item on NPC/revision changes; NpcBodyHistory fits Count on one line. The sole existing assertion edit is the authorized E04 strengthening. Four new regression cases cover both desktop widths. No assertion is weakened and no timeout, threshold, skip, dependency or gameplay state is changed.

Updated screenshots from the committed full smoke are fix1/npc-ntr-body-history-1280.png and fix1/npc-ntr-body-details-1280.png, with matching copies at delivery root. Count is on one line. Metrics and screenshot hashes are in fix1/GREEN-RESULTS.json and fix1/SCREENSHOTS.json. Previous GREEN r1 evidence and original screenshots are in green-r1-accepted/.

Every draft file is below 5,000,000 B; FILE-BUDGET.json records the final inventory. No passing-run trace is retained. Two oversized reset RED traces remain outside this folder, with paths, bytes and SHA-256 in fix1/RED-RESULTS.json and fix1/RED-REPORT.md. The earlier two external traces remain recorded in ACCEPTED-RED.json. Current manifests cover all retained artifacts. No repository deletion, stash, reset, clean or separate timing run. E4a remains for owner cleanup; E4b remains for review. Storage reclaimed: 0 B.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery. Next action under two minutes: relay p7e-e4b/ add/overwrite only.
