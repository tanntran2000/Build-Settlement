# HEADROOM-01 — Step 0 measurement and preflight

Status: completed preflight, HOLD for Claude/owner review before RED. Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11.

Read [STEP0-HOLD.md](C:/Users/Admin/.t3/local-drafts/headroom-01/STEP0-HOLD.md) for the complete numbered packet: decisions, measurements, exhaustive importers/exports, focus matrix, failure/log-once contract, exact existing-test changes, final 11-path allowlist and exact RED names/assertions/predicted failures. All four HOLD 1 decisions are incorporated.

| Measurement | Default gzip bytes |
|---|---:|
| Fresh base first download | 200123 |
| Throwaway report split | 188892 |
| Saving | **11231** |
| Headroom under 200000 | **11108** |
| Deferred report JS + CSS | 12759 |

Base/final HEAD: ca6afd9410df451b68a6904d62a14ff9e5c6b85d. Tree: 5ee600386e3f92b593e396980b17987d97cb63dc. The worktree was restored, is detached and clean, and contains no report-labels.ts. Logs step0-clean-status and step0-base-head prove that state; the final status log repeats it. No source/test edit is retained. No branch, install, server, test run, commit, push, PR or merge occurred in this Step 0.

The two builds and both size measurements exited 0. The second draft-edit attempt succeeded. The first attempt's released failure is preserved in STEP0-HOLD-1-partial.md and the runner HOLD release record; no third attempt occurred. Two unused Plan-button CSS selectors produced non-failing warnings in the draft and are listed for removal with the button. No unrelated performance work is proposed.

Evidence under delivery/step0/:

- base-measurement.json / draft-measurement.json: exact asset list, raw/gzip sizes and hashes, gzipSync default level, matching first-download.spec.ts.
- base-index.html / draft-index.html and draft-assets/: raw artifacts.
- draft-complete.patch, draft-tracked.patch, draft-report-labels.ts and draft-sources/: preserved throwaway code.
- base-byte-inventory.json, draft-byte-inventory.json and final-restored-byte-inventory.json: CR/LF/BOM/raw byte facts, including Git's autocrlf restoration of NpcActionsPanel.
- existing-test-byte-edits.json and proposed-existing-test-edits/: exact locator-only after-images and the first-download existing-line portion, never applied to the repo.
- runner logs retain commands, output, UTC times and exit codes; the only failed phase is the explicitly released first draft precondition.

STEP0-byte-inventory.json indexes the source/test changes and final restored bytes. SHA256SUMS.txt covers every current file in this folder tree except itself, including the completed final hashing log. It is a point-in-time snapshot: launcher-owned reply files are included as their current bytes (an open zero-length response is hashed as empty); after the launcher writes the final response those externally changed files must be rehashed before git evidence publication.

The measured draft is not a final implementation claim: held-load focus and report-specific result sharing still need RED/GREEN verification. The §8 proposal has 13 cases: 11 expected failures and two controls at base. No PASS is claimed for tests not run. No new saved field, ruleset, report text or fixture is needed. Claude's attribution script is retained unchanged; it is not the default-gzip budget method.
