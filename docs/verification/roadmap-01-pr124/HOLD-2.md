# ROADMAP-01 PR #124 — HOLD 2 (Astra round 1 FAIL), 2026-12-07

Astra 6.2 high, round 1, thread `mcp:9b4e60b8-3f83-49dc-98e7-e456bb86a1d3`, head `8e36b6d`, evidence `12dec92`, verdict SHA-256 `295bfa4d3b8c99a9e513e4e73f99d4e05152b92dd5bf025b159802388ff29ff1`: **FAIL**.
Passed: all 12 Done rows checked against GitHub, P7 order, tracker move (pointer + three fixes, all 488 old main lines kept), gates 1–7, §6 smoke N/A, 17/17 hashes, R-034, owner quotes.

Findings:
- **P1:** the roadmap and the PR body still call #121 "in progress"; #121 merged at 03:33:55Z (`1bfab41`). The branch was behind protected main (already updated to `43ce2a0` on the owner's "Duyệt test lại #124").
- **P2:** the approved P7 split lists **Expedition** as a prerequisite of P7-G; the roadmap shows P7-G at step 5 and Expedition only in the unordered queue, without that link.
- **P3:** HOLD-1 says the CI range of the 60 s test is 20.8–27.8 s; #123's CI log has 28.0 s, so the range is 20.8–28.0 s.

Proposed fix (one docs commit on top of `43ce2a0`, then re-test and Astra round 2):
1. Maintenance row: PRs `#114–#123`, finished 2026-12-07, Dependabot #121 named; remove the "In progress" line.
2. P7-G row: "crime chain (also needs Expedition, see the queue)"; Expedition queue line: "P7-G needs it".
3. P7-E label: "NPC ↔ city residents (NTR route)", as in the split.
4. Evidence: HOLD-1 timing range 20.8–28.0 s; Astra verdict, brief and thread committed; README, manifest and PR body refreshed.

## Release
Owner (Tân), verbatim: "Duyệt sửa cả 4". Fixes 1–3 are commit `33b7fb3cf022a25b7ebb0a60a6c2b294682eed90` (parent `43ce2a0`, only `docs/MASTER_ROADMAP.md`, full diff in `content-check/content-check-33b7fb3.txt`). Fix 4 is this evidence round: `HOLD-1.md` correction, `review/` (round 1 brief, verdict, thread), refreshed README, manifest and PR body. Gates 1–7 re-run at the new head; local smoke N/A under §6 as in round 1, cited from the PR's required CI at the new head.
