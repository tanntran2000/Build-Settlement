# E4b TASK-19 fix-2 — expected RED

Reviewed HEAD: cf39bd46bfe8eb26fa11356bffcd24ade3039390. Only the supplied test script ran before the successful build and RED browser run; product CSS was unchanged.

Browser scope: tests/e2e/npc-ntr.spec.ts. **56 total, 2 intended failed, 54 passed, 0 unexpected findings**, 0 skipped/flaky/global errors. Only E4B_FIX2_COUNT failed, once at each desktop width. The child exited 1 as expected; the shared RED runner exited 0.

| Desktop width | Count scrollWidth | Count clientWidth | Count text right | Partner text left |
|---|---|---|---|---|
| 1280 | 99 | 64 | 846.734375 | 820.109375 |
| 1600 | 116 | 73 | 1035.25 | 1000.640625 |

Both failures are the exact count-fits-cell assertion. Each case stops at its desktop failure, so the 375/320 checks are reserved for GREEN. All 54 remaining NTR cases passed, including the unchanged fix-1 RESET/HEADER cases and strengthened E04.

Exact stdout/stderr: ../runner/e4b-fix2-red-e2e.txt. Raw browser JSON: red/browser.json. Exact errors and stacks: red/EXACT-FAILURES.txt. Classified cases, measurements, artifact sizes and SHA-256: RED-RESULTS.json. Test-only patch: RED.patch.

Both failure traces are below 5 MB and are retained in red/count-1280/trace.zip (809,022 B) and red/count-1600/trace.zip (839,115 B). No passing trace was copied. The supplied scripts were not edited.
