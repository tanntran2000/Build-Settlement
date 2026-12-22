# E4b TASK-19 fix-2 — passed and pushed

Full report: fix2/FIX2-REPORT.md. Structured results: GREEN-RESULTS.json and fix2/RESULTS.json. Release: b588243fc4b851811430a4c5c4938fcced3694d8. Model: gpt-6.1-sol; effort: xhigh.

Commit: 0121cd446496a01f951627108728a29890161e1d. Tree: 7c3e2345fe551ff73133d1595e79b4342507a4c8. Parent: cf39bd46bfe8eb26fa11356bffcd24ade3039390. The worktree is clean. The fast-forward push and ls-remote verified refs/heads/feat/p7e-e4b-ntr-body-history at this head. No force or new PR; existing PR #151 remains linked.

RED browser scope was npc-ntr.spec.ts: 56 total, 2 intended failed, 54 passed, 0 unexpected findings. Only E4B_FIX2_COUNT failed at 1280 and 1600. GREEN: typecheck/lint/build exit 0, unit 56/56, focused browser 144/144. All six long-count viewport measurements fit the cell and end before partner text. Gates passed 7/7, including full unit 4,843/4,843 in 213 files and architecture 154/154. Full CI smoke passed 610/610 in 27.4 minutes. First-download checks passed 11/11 at 209,862 B gzip, strictly below 250,000 B. Raw output is in runner/; exact failures and summaries are in fix2/.

Both supplied scripts were copied byte-exact, matched the required SHA-256 values, parsed, and ran once without edits. The test adds two cases; no existing assertion changes. The CSS keeps the column width and limits nowrap to the Count header. Fix diff: 2 paths, +23/−1. Complete PR: 16 paths, +663/−26. No scope, threshold, timeout, skip, dependency or gameplay-state change.

New screenshots from the committed full smoke are fix2/npc-ntr-body-details-1280.png and fix2/npc-ntr-body-history-1280.png, with matching copies at delivery root. SCREENSHOTS.json inside fix2 records their head, bytes and SHA-256. Earlier fix-1 reports, patch and screenshots are preserved in fix1-accepted/; full fix-1 evidence remains in fix1/.

Every draft file is below 5,000,000 B; FILE-BUDGET.json records the final inventory. No passing trace is retained. Both new RED failure traces are below 5 MB in fix2/red/. Earlier oversized failures remain external, recorded in fix1/RED-RESULTS.json and ACCEPTED-RED.json. Current SHA256SUMS manifests cover the reports and retained artifacts. No repository deletion, stash, reset, clean or separate timing run. E4a remains for owner cleanup; E4b remains for review. Storage reclaimed: 0 B.

This is the second Count-column fix round. Another Count finding on re-review is a HOLD to the owner. Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery. T3 Claude owns mailbox relay; the Builder stops after push and report.
