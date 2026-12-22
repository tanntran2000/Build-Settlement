# E4b TASK-19 fix-2

Status: PASS. Local gates, full smoke, first-download measurement and fast-forward push all passed. The remote ref equals the tested commit.

Release: b588243fc4b851811430a4c5c4938fcced3694d8. Model: gpt-6.1-sol; effort: xhigh. The worktree started clean at the reviewed parent cf39bd46bfe8eb26fa11356bffcd24ade3039390 on feat/p7e-e4b-ntr-body-history.

Commit: 0121cd446496a01f951627108728a29890161e1d.
Tree: 7c3e2345fe551ff73133d1595e79b4342507a4c8.
Message: fix(ui): keep long body counts inside their cell (E4b TASK-19).
Main base: a098d4d962e27c52c590fdae30a208ff6441e96b. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/151.

## Resulting behavior and exact scripts

Long numeric counts wrap inside their Count cells and end before the Partners text starts. The column width stays calc(5ch + 16px), while nowrap is limited to the Count header. The header remains on one line. No number is truncated or changed.

Both supplied scripts were copied byte-exact with cmd, checked with Get-FileHash, parsed before execution, and run once through the shared runner. Neither script was edited:

- e4b-fix2-test.cjs: C0A8B375784FCCF751AC5565DEEA4150473E6531152208C09E43EA098818BDD6.
- e4b-fix2-css.cjs: 59477A4F688C4BE0B4F890DDFA9700C3504D449E005531EF860F9F48A8F085BB.

The test script added only E4B_FIX2_COUNT at both desktop widths; no existing assertion or expected value changed. Its LF-normalised post-hash is 22a751f337d66d771770fcd31477b50635173a00532f59443a8fd9b95e63dd70. The CSS post-hash is d5bcf943cbbb79977a7be566f5ce11ac134db635187a78470119d73ed5315ccb. Original line endings remain CRLF for the test and LF for the component. RELEASE.json, EDIT.json and the script runner logs record the checks.

## Regression-first evidence

RED ran only tests/e2e/npc-ntr.spec.ts against the unchanged product after a successful build: **56 total, 2 intended failed, 54 passed, 0 unexpected findings**, 0 skipped/flaky/global errors. Only E4B_FIX2_COUNT failed, at 1280 and 1600. Child exit 1 was expected; the RED runner exited 0. Both failures are the exact count-fits-cell assertion.

| Desktop width | RED scrollWidth / clientWidth | GREEN scrollWidth / clientWidth |
|---|---|---|
| 1280 | 99 / 64 | 64 / 64 |
| 1600 | 116 / 73 | 73 / 73 |

The RED count text reached right 846.734375 while partner text began at 820.109375 at 1280, and right 1035.25 versus partner left 1000.640625 at 1600. RED stops at each desktop failure, so it does not reach the mobile iterations. See RED-REPORT.md, RED-RESULTS.json, red/browser.json, red/EXACT-FAILURES.txt and ../runner/e4b-fix2-red-e2e.txt.

GREEN passed both new cases through all six viewport iterations. At 375 and 320, both originating desktop cases measured scrollWidth 64 = clientWidth 64. Count text ended before partner text in every iteration. The complete measurements are in GREEN-RESULTS.json and green/browser.json. The unchanged fix-1 RESET/HEADER cases and strengthened E04 also passed.

## Verification

| Check | Actual result | Evidence |
|---|---|---|
| Focused typecheck | Exit 0; 0 errors/warnings | ../runner/e4b-fix2-typecheck.txt |
| Focused lint | Exit 0 | ../runner/e4b-fix2-lint.txt |
| Focused unit | 56/56 | green/unit.json; ../runner/e4b-fix2-unit.txt |
| Focused build | Exit 0 | ../runner/e4b-fix2-build.txt |
| Four focused browser specs | 144/144; 0 failed/skipped/flaky; 5.5 minutes | GREEN-RESULTS.json; green/browser.json; ../runner/e4b-fix2-e2e.txt |
| Gates at committed head/tree | 7/7; full unit 4,843/4,843 in 213 files; architecture 154/154; lint/typecheck/build/diff check exit 0; clean before/after | GATES-SUMMARY.json; ../runner/e4b-fix2-gates.txt |
| Full CI smoke | 610/610; 0 failed/skipped/flaky; 27.4 minutes; exit 0; clean before/after | SMOKE-SUMMARY.json; ../runner/e4b-fix2-smoke.txt |
| First download | 11/11; 209,862 B gzip, strictly below 250,000 B; exit 0 | FIRST-DOWNLOAD-SUMMARY.json; first-download.json; ../runner/e4b-fix2-size.txt |
| Fast-forward push and remote ref | Push and ls-remote exit 0; refs/heads/feat/p7e-e4b-ntr-body-history = 0121cd446496a01f951627108728a29890161e1d | REMOTE-REF.json; ../runner/e4b-fix2-push.txt |

The first-download annotation counts assets/index-D8934qi8.js and assets/index-DoJjWli4.css. All 144 focused browser cases, including both long-count cases, passed again within the committed full smoke. The push advanced cf39bd46 to 0121cd44.

No separate timing run or test retry was added. There is no scope, threshold, timeout, skip, dependency, core, simulation, persistence or gameplay-state change.

## Diff and screenshots

The commit changes exactly the two approved paths: packages/ui/src/NpcBodyHistory.svelte and tests/e2e/npc-ntr.spec.ts. Fix diff: **2 files, +23/−1**, 24 changed lines. Complete PR diff from a098d4d9: **16 files, +663/−26**, 689 changed lines. NpcBodyHistory.svelte is now 100 lines. DIFF-STAT.txt and FINAL.patch here contain the fix; their parent-directory counterparts contain the complete PR.

Both new 1280 screenshots are preserved here and at delivery root, refreshed from the full smoke at committed head 0121cd44. SCREENSHOTS.json records source, head, phase, bytes and SHA-256:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/fix2/npc-ntr-body-details-1280.png
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/fix2/npc-ntr-body-history-1280.png

The previous fix-1 report, summaries, patch and screenshots are preserved in ../fix1-accepted/; full fix-1 evidence remains in ../fix1/.

## Delivery rules and retained environments

Both fix-2 RED failure traces are below 5 MB and remain in red/count-1280/trace.zip (809,022 B) and red/count-1600/trace.zip (839,115 B). No passing-run trace is retained. Earlier oversized failure traces remain outside p7e-e4b as recorded in ../fix1/RED-RESULTS.json and ../ACCEPTED-RED.json. Every final draft file is below 5,000,000 B; ../FILE-BUDGET.json records the final inventory. Current SHA256SUMS manifests cover the reports and retained artifacts.

No repository files were deleted; no stash, reset, clean, force or new PR. E4a remains for the owner's separate cleanup decision; E4b remains for review. The main/docs clone and unrelated city-navigation environment were left alone. Storage reclaimed: 0 B.

This is the second fix round touching the Count column. Any further Count-column finding on re-review is a HOLD to the owner. T3 Claude owns the mailbox relay; the Builder stops after push and report.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery. Next action under two minutes: open this report for the mailbox relay.
