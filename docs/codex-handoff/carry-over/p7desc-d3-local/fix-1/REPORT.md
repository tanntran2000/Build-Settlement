# P7-DESC D3 fix-1 delivery

The validator now refuses a secondary skill on a common NPC work outfit. A new common craft set and the old common field set both fail before the fix and pass after it. Shipped catalog records and gameplay values are unchanged. The fix was committed as a new commit and pushed normally to the existing PR #157 branch immediately after gates 1-7.

| Identity | Value |
|---|---|
| Head | eb68fbe756ed7bd150711fddff3d963e2adb5fdf |
| Tree | ff81c5c79ebddecbe87cc125e5d7486ef0f5f124 |
| Base/parent | 05352b2b1365ad6ae1a0426a5416c96447a9879c |
| Remote ref | origin refs/heads/feat/p7desc-d3, confirmed equal to head |
| PR | https://github.com/tanntran2000/Build-Settlement/pull/157 |
| Binding brief | 591fd49d72965eb179f66bbdd76fe15844a44329 |
| Builder | Codex on TUF, gpt-6.1-sol, xhigh effort |
| UTC | 2026-12-23T01:56:46.091Z |
| Scope | Four paths, +7/-1; one product line; supplied patches unchanged; no amend |

| Check | Observed result | Exit / scope | Evidence |
|---|---|---|---|
| Targeted RED | 2 failed / 66 passed, 68 total; both D3_I03; no timeout | 1 expected | RED-results.json, RED-SUMMARY.json, runner/fix1-red.txt |
| Targeted GREEN | 68/68 in three files | 0 | GREEN-results.json, GREEN-SUMMARY.json, runner/fix1-green.txt |
| Typecheck | No errors or warnings | 0 | runner/fix1-typecheck.txt |
| Exact-head gates 1-7 | All seven exit 0; 154 architecture tests; 5289 unit tests in 226 files; build complete | 0 each | runner/fix1-gates.txt |
| Push and remote confirmation | Regular push to existing feature branch; remote equals head | 0 each | runner/fix1-push.txt, runner/fix1-remote-confirmed.txt |
| First download after push | 217793 B gzip; cap <250000 B; +20 B from D3 base | 0 | first-download.json, runner/fix1-size.txt, artifacts/production-index.html |
| Full smoke at new head | Not run on TUF, as expressly required | Cloud Tester and required CI | brief-fix1.md |
| Base D3 part 2 | 614/614 smoke; timing medians 31.8175 ms / 31.5931 ms; exhaustion +4.2667 points | At 05352b2b1365ad6ae1a0426a5416c96447a9879c; valid carry-forward per brief | d3-part-2/ |

## Patch review and changes

FIX1-AUDIT.md maps the P2 and released P3 findings. validate.ts is on the D3 allowlist; only its one common-NPC-outfit secondaryStat refusal is added. The tests add two D3_I03 mutations, strictly pin the four restyled rare item records, and clarify the separate-worker balance model with a comment. No assertion, expected value, rate, seed, timeout or limit is loosened. No catalog data, save key, ruleset, dependency or gameplay random draw changes. Differences from the supplied fix-1 patches: none. Fixture or evidence-script repairs in this fix: none.

TASK-29's P3 about showing the weekly cost beside missing pieces is explicitly deferred to D5. No UI work was added here. New-head cloud smoke/review remains with the Orchestrator; this report does not claim it has passed. No 500-seed guard runs on TUF and no new PR was opened.

## Evidence preservation and checksums

The complete D3 part-2 packet is copied byte-exact under d3-part-2/ and its original manifest was verified with Node. Its runtime evidence names the old head and is not presented as a new-head full smoke. Historical PowerShell scripts/logs in that packet are retained as evidence only; none was executed for fix-1. All fix-1 checksum checks use verify-checksums-fix1.cjs through the shared runner. No command using PowerShell execution-policy bypass was issued in this fix. Earlier recorded use is unchanged and requires no redo.

The root SHA256SUMS.txt includes every delivery file except itself, including the nested D3 manifest. Finalization logs are outside this delivery so their ongoing writes cannot invalidate hashes. Files are below 5000000 B; no trace.zip or email address is included. Text is UTF-8; git-sourced blobs retain their exact bytes.

Existing p7e-e4b worktree was reused and is clean at head. Primary D:/Thong_Tin/Build-Settlement and the unrelated feat-city-navigation-windows worktree were retained untouched. Old branches, delivery packets, logs and artifacts remain. No reset, stash, clean or deletion was used; storage reclaimed 0 B.
