# E4b GREEN r1 — passed and pushed

Release: 1129fe6061e3178d5f8486d7470a327bc66df6eb. Correction 20 at 6c8a5be5 records the owner's approval, “Duyệt thêm file”. Model: gpt-6.1-sol; effort: xhigh.

The History selector now matches only the exact History tab beside Body history. Both Household keyboard cases passed in the complete smoke. The second commit changes one line in one approved test path; the assertion and expected focus remain unchanged. No additional product edit was made in r1.

## Commits and remote

| Commit | Tree | Change |
|---|---|---|
| 842508078ba206e87de5aec9be54e92ac123bb75 | c606efe23869160dcf1daeeda490708337382f0e | E4b Body history, report lines and Brothel date |
| fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee | 715546e709b897d7c9be598cd03ceda5ccdf680b | Exact Household History selector, Correction 20 |

Base: a098d4d962e27c52c590fdae30a208ff6441e96b. Branch: feat/p7e-e4b-ntr-body-history. Final worktree is clean with nothing staged.

Regular push and ls-remote both exited 0. Remote refs/heads/feat/p7e-e4b-ntr-body-history equals fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee. No force and no PR. Evidence: runner/e4b-push.txt, REMOTE-REF.json and GIT-METADATA.json.

## Verification at the final commit

| Check | Result | Evidence |
|---|---|---|
| Gates | 7/7 commands exit 0; clean before and after | runner/e4b-gates-r1.txt; GATES-SUMMARY.json |
| Lint and typecheck | Both exit 0; typecheck 0 errors, 0 warnings | runner/e4b-gates-r1.txt |
| Architecture | Check PASS; tests 154/154, no failures/skips | runner/e4b-gates-r1.txt |
| Full unit suite | 4,843/4,843 in 213 files; 103.83 seconds | runner/e4b-gates-r1.txt |
| Build and diff check | Both exit 0 | runner/e4b-gates-r1.txt |
| Full CI smoke, from the start | 604/604; 0 failed, skipped or flaky; 26.8 minutes; exit 0 | runner/e4b-smoke-r1.txt; SMOKE-SUMMARY.json; SMOKE-COMPLETED-CASES.json |
| Household selector regression | 2/2, at 1280 and 1600; rows 180 and 181 | runner/e4b-smoke-r1.txt; SMOKE-SUMMARY.json |
| First-download checks | 11/11; 0 unexpected, skipped or flaky; exit 0 | runner/e4b-size.txt; first-download.json; FIRST-DOWNLOAD-SUMMARY.json |

The accepted focused unit 56/56 and browser 138/138 evidence remains in green/unit-final.json and green/browser-final.json at the first E4b commit. The full gates reverified the unit suite at the final commit, and the final full smoke contains all 138 passing rows from the four focused browser files. No redundant focused rerun or separate timing run was added. Retries remain 0.

First download: **209,860 B gzip**, strictly below 250,000 B. The raw test annotation names assets/index-BN5FMEjP.js and assets/index-DoJjWli4.css. This value comes from the required first-download run.

## Scope and exact script

The supplied e4b-household-r1.cjs was copied byte-exact with cmd. SHA-256: B7C74ADEEED815FA634C857F252D28607FE89BC567C9FFD2FC41FBC9CE7732E6. It parsed, then ran once through run:e4b-household-r1. It preserved CRLF and changed the LF-normalised household.spec.ts hash from f4e5c813a02cdc1755661476af9c80e087d3ada0673aaad25d3a35c8dfdeabd1 to 326bdb61d2720aa74b36d26ceb129c6fe9ec97e028ab2266ede414ebdf3802fe. The allowlist and runner config contain 16 paths. The exact commit message was written as UTF-8, LF, no BOM, with no trailing blank line, and passed as a file path to commit:e4b-household-commit. Evidence: GREEN-R1-RELEASE.json and the household runner logs.

Total diff from base: **16 files, +575/−26, 601 changed lines**. NpcBodyHistory.svelte is the sole new product file, 99 lines. The second commit is exactly household.spec.ts, +1/−1. The eight accepted RED test files stayed unchanged during GREEN/r1. FINAL.patch and GREEN.patch include both commits; DIFF-STAT.txt and SIZE.json record the scope. No core, simulation, persistence, dependency, save, threshold, timeout or assertion change.

## Delivery and preserved evidence

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery. Both required final 1280 screenshots are retained:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/npc-ntr-body-history-1280.png
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/npc-ntr-body-details-1280.png

The previous HOLD marker is preserved at runner/released/HOLD-e4b-household-pin.txt. Its report, results, summaries and original patch are in green-hold-1/. The original two failure diagnostics remain in smoke-hold/. They are historical; the r1 smoke completed all 604 cases successfully. No active runner HOLD remains.

Every file in p7e-e4b is below 5,000,000 B. No trace from a passing run is retained in the draft. FILE-BUDGET.json records the final inventory. All current manifests are refreshed after packaging. The two oversized accepted-RED failure traces remain outside p7e-e4b, with bytes and SHA-256 in ACCEPTED-RED.json:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/delivery/r1/browser-artifacts/npc-bonds-NPC-bonds-at-128-5ff8e-keyboard-contrast-at-1280px-chromium/trace.zip — 6,257,403 B.
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/delivery/r1/browser-artifacts/npc-bonds-NPC-bonds-at-160-a165f-keyboard-contrast-at-1600px-chromium/trace.zip — 6,058,520 B.

No repository files were deleted. No stash, reset or clean. Bytes reclaimed: 0. E4a remains for the owner's separate cleanup decision; E4b remains for review. The main/docs clone and unrelated city-navigation environment were left alone.

Next action under two minutes: relay p7e-e4b/ add/overwrite only.
