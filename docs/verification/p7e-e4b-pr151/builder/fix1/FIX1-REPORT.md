# E4b TASK-18 fix-1

Status: PASS. Local gates, full smoke, first-download measurement and fast-forward push all passed. The remote ref equals the tested commit. This is the first fix round for these findings.

Release: 214c24408e2a48abdb5319bd2073e5104f7792af. Model: gpt-6.1-sol; effort: xhigh. Reviewed parent: fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee. Main base: a098d4d962e27c52c590fdae30a208ff6441e96b.

Commit: cf39bd46bfe8eb26fa11356bffcd24ade3039390.
Tree: 9ec781f99f85c5a2285fad27e0edabee6a35af90.
Message: fix(ui): reset action selections on revision, exact empty bars, Count header (E4b TASK-18).
Branch: feat/p7e-e4b-ntr-body-history. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/151.

## Resulting behavior

NpcActionsPanel now resets part to hand and itemId to the current first storage item, or the empty string, whenever its existing NPC/revision reset runs. The dateVenue and mode resets remain. Both forms close after Talk; reopening them shows the defaults. No gameplay state is mutated by selecting a presentation value.

NpcBodyHistory keeps table-layout: fixed and gives Count a width of calc(5ch + 16px) with white-space: nowrap. Count stays on one line without horizontal overflow at either desktop width. The existing 320/375 reflow cases passed.

The only test edit is in npc-ntr.spec.ts: the named E04 assertion is strengthened and four new cases are added. Existing text, partner, act-row and final export assertions remain. No assertion, timeout, threshold or skip is weakened. No other existing assertion changes.

## Regression-first evidence

The regression tests ran against the unchanged reviewed product after a successful build. RED: **142 total, 4 intended failed, 138 passed, 0 unexpected findings**, 0 skipped/flaky/global errors. Child exit 1 was expected; the RED runner exited 0. See RED-REPORT.md, RED-RESULTS.json, red/browser.json, red/EXACT-FAILURES.txt and ../runner/e4b-fix1-red-e2e.txt.

| Case | RED | GREEN |
|---|---|---|
| E4B_FIX1_RESET at 1280 | Retained mouth and item 2 | hand and first item 1 |
| E4B_FIX1_RESET at 1600 | Retained mouth and item 2 | hand and first item 1 |
| E4B_FIX1_HEADER at 1280 | Count text 41.390625px > Act 19px | Count 19px = Act 19px; scrollWidth 64 = clientWidth 64 |
| E4B_FIX1_HEADER at 1600 | Count text 75.1875px > Act 22px | Count 22px = Act 22px; scrollWidth 73 = clientWidth 73 |
| Strengthened E4B_E04 at both widths | Already passed | Passed |

RESET uses two new soft assertions so both exact default checks and final state parity run in one visible sheet; either wrong default still fails the test. Six target assertions failed across four cases in RED. There is no navigation/export between the revision checks; export comes last. HEADER uses text Range height so equal table-row cell heights cannot hide wrapping. E04 requires exactly three meters named Together, Cheating and Shared, each aria-valuenow 0 and finite computed width exactly 0.

## Verification

| Check | Actual result | Evidence |
|---|---|---|
| Focused typecheck | Exit 0, 0 errors/warnings | ../runner/e4b-fix1-typecheck.txt |
| Focused lint | Exit 0 | ../runner/e4b-fix1-lint.txt |
| Focused unit | 56/56 | green/unit.json; ../runner/e4b-fix1-unit.txt |
| Focused browser | 142/142, 0 failed/skipped/flaky; 5.5 minutes | GREEN-RESULTS.json; green/browser.json; ../runner/e4b-fix1-e2e.txt |
| Gates at committed head/tree | 7/7, full unit 4,843/4,843 in 213 files; architecture 154/154; lint/typecheck/build/diff check exit 0; clean before/after | GATES-SUMMARY.json; ../runner/e4b-fix1-gates.txt |
| Full CI smoke | 608/608, 0 failed/skipped/flaky; 26.3 minutes; exit 0; clean before/after | SMOKE-SUMMARY.json; ../runner/e4b-fix1-smoke.txt |
| First download | 11/11, 209,871 B gzip, strictly below 250,000 B; exit 0 | FIRST-DOWNLOAD-SUMMARY.json; first-download.json; ../runner/e4b-fix1-size.txt |
| Fast-forward push and remote ref | Push and ls-remote exit 0; refs/heads/feat/p7e-e4b-ntr-body-history = cf39bd46bfe8eb26fa11356bffcd24ade3039390 | REMOTE-REF.json; ../runner/e4b-fix1-push.txt |

The first-download annotation counts assets/index-DoJjWli4.css and assets/index-cwEh2-QQ.js. All 142 focused browser cases, including the four new regressions and both E04 cases, passed again within the final full smoke. No test retry was used. The push advanced fd2034bb to cf39bd46.

The RED test content was not changed after RED. The two one-time helpers parsed before running and preserved original BOM/EOL. Edit hashes are in EDIT.json. The exact commit message was supplied through commit-message-fix1.txt, UTF-8 LF, no BOM. The commit changed exactly the three approved paths and left a clean worktree. No timing run was added.

## Diff and screenshots

Fix commit: **3 files, +69/−3**, 72 changed lines. Full PR from a098d4d9: **16 files, +641/−26**, 667 changed lines. The new Body component remains 99 lines. See DIFF-STAT.txt and FINAL.patch here for the fix; their parent-directory counterparts contain the complete PR diff. All paths remain in the 16-path allowlist.

Both new 1280 screenshots are preserved here and at the delivery root, refreshed from the full smoke at committed head cf39bd46. SCREENSHOTS.json records source, head, bytes and SHA-256. Their bytes match the inspected focused GREEN captures:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/fix1/npc-ntr-body-history-1280.png
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/fix1/npc-ntr-body-details-1280.png

The details image was visually inspected: Count is on one line. The previous accepted GREEN r1 report, patch, summaries and original screenshots are preserved in ../green-r1-accepted/.

## Trace and storage rules

No trace from a passing run is retained. Header RED failure traces are below 5 MB and remain in red/header-1280/ and red/header-1600/. Two larger reset failure traces are outside p7e-e4b; full paths, bytes and SHA-256 are in RED-RESULTS.json and RED-REPORT.md:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/fix1/red/reset-1280/trace.zip — 6,162,434 B.
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/fix1/red/reset-1600/trace.zip — 5,718,841 B.

The two earlier oversized accepted-RED traces remain outside the folder as recorded in ../ACCEPTED-RED.json. Every final file inside p7e-e4b is below 5,000,000 B; ../FILE-BUDGET.json records the final inventory. Current SHA256SUMS manifests cover the reports and retained artifacts. No repository file was deleted; no stash, reset or clean; no force and no PR opened. E4a remains for the owner's separate cleanup decision, and E4b remains for review. The main/docs clone and unrelated city-navigation environment were left alone. Storage reclaimed: 0 B.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery. Next action under two minutes: relay p7e-e4b/ add/overwrite only.
