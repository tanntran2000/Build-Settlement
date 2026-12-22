# E4b TASK-18 fix-1 — expected RED

Base HEAD fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee, tree 715546e709b897d7c9be598cd03ceda5ccdf680b. Only tests/e2e/npc-ntr.spec.ts changed before the RED build and run. Product files remained at the reviewed commit.

Browser: 142 tests, 4 intended failures, 138 passed, 0 unexpected findings, 0 skipped/flaky/global errors. The child exited 1 as expected; the shared RED runner exited 0. Raw output: ../runner/e4b-fix1-red-e2e.txt. Raw JSON: red/browser.json. Exact errors and stacks: red/EXACT-FAILURES.txt; classified records, bytes and SHA-256: RED-RESULTS.json. The exact test-only diff is RED.patch.

| Case | 1280 | 1600 |
|---|---|---|
| E4B_FIX1_RESET, Intimacy after Talk/revision | Failed: expected hand, retained mouth | Failed: expected hand, retained mouth |
| E4B_FIX1_RESET, Gift after Talk/revision | Failed: expected first item 1, retained item 2 | Failed: expected first item 1, retained item 2 |
| E4B_FIX1_HEADER | Failed: Count text height 41.390625 > Act 19 | Failed: Count text height 75.1875 > Act 22 |
| Strengthened E4B_E04 | Passed | Passed |

RESET is one test at each desktop width. Its two new soft assertions retain exact expected values and still fail the test; they let both stale selections and the final state parity check run in the same visible sheet. There is no navigation/export between the two revision checks; export comes last. Both forms already closed after Talk. Six target assertions failed across four test cases, with no unrelated failure.

HEADER measures text using a Range so equal table-row cell heights cannot hide wrapped text. E04 now requires exactly three named meters, each with aria-valuenow 0 and finite computed width exactly 0; existing text, act-row and export assertions remain.

Only failure traces were preserved. Header traces are below 5 MB in red/header-1280/ and red/header-1600/. The two larger reset failure traces are outside p7e-e4b:

- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/fix1/red/reset-1280/trace.zip — 6,162,434 B; SHA-256 0B7CE1BDF0443F7C63532E7666D9BF8C5F571F8D33EF3C1FFD1A4BBEC7C44335.
- C:/Users/ADMIN/.t3/local-drafts/p7e-e4b-large-traces/fix1/red/reset-1600/trace.zip — 5,718,841 B; SHA-256 7B917C5269DC37D2470258CE993C3B4918CBBC628395BA1E76CBCC6B357799C5.
