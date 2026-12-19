# Orchestrator release r3: E2b.2 RED, one protected-control input (C16_DATA_DIVISOR accept), then RED again

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E2b.2 Step 0". This release applies on top of `e2b2-red-tuf.md` (`85e5d43b`) and `e2b2-red-tuf-r2.md` (`e6a541ff`). Every rule in those briefs still holds, except where this release changes it. `R`, W, `<T3>` and `M` keep their meanings.

Owner (Tân), 2026-12-19, verbatim: "Duyệt gửi RED r3 E2b.2".

## HOLD r2 (relay `1345c5ee`)

- r2 worked: typecheck exit 0 and lint exit 0.
- RED: 86 failed, 254 passed. The 84 intended cases fail at their target assertions.
- Two protected controls failed: `C16_DATA_DIVISOR accepts the valid boundary 1` and `... 100`, at `npc-ntr-data.test.ts:575`.
  - Cause: line 571 clones `EXPECTED`.
  - RED added the two new text keys to `EXPECTED`.
  - The base validator's closed `text` schema rejects those keys, so these controls test the wrong thing at base.

Your proposed fix is correct. Line 571 changes from `structuredClone(EXPECTED)` to `structuredClone(currentData())`. The values 1 and 100, the divisor mutation and the `toStrictEqual({ actual: raw, error: undefined })` assertion do not change. D001–D003 still pin the complete future catalog.

Orchestrator check in the cloud: r2 `RED.patch` plus this one line, at `000cf974`.
- Focused vitest on the 7 test files: **84 failed, 256 passed** (340). Both C16_DATA_DIVISOR controls pass.
- Every remaining failure is one of your 84 intended cases (E2B2_*, D001–D003, and the changed C14_F2 / E2A_WARNING / E2A_VENUE rows).
- `npm run typecheck` exit 0; eslint on the file exit 0.

The owner approved this release, and that approval is the only reason a test edit after RED is allowed here. This is a new issue (a protected-control input), so it is the first attempt on it. The r2 typecheck issue is closed.

## Steps

1. **Release.**
   - Move `<T3>/local-drafts/p7e-e2b2/delivery/runner/HOLD.txt` to `<T3>/local-drafts/p7e-e2b2/delivery/runner/released/HOLD-e2b2-red-controls-r2.txt`.
   - Move the r2 `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch`, `README.md`, `SHA256SUMS.txt` and `red-vitest-r2.json` from `<T3>/local-drafts/p7e-e2b2/delivery/` into `<T3>/local-drafts/p7e-e2b2/delivery/r2-hold/`.
   - W must be on `feat/p7e-e2b2-ntr-behaviour`, with HEAD = `000cf9744f44da28df01acddae0e29151889d37e`. Its changes must be the 8 RED paths only, with nothing staged. Any mismatch is a HOLD.
2. **Edit.**
   - Copy `M/p7e-e2b2-local/redfix-r3.cjs` (SHA-256 `bb088680a48063f583e5c96a8ecfdf9fea4e1324f472d463c9986202c09e567b`) to `<T3>/local-drafts/p7e-e2b2/`.
   - Run `R run:e2b2-redfix-r3 -- node <T3>/local-drafts/p7e-e2b2/redfix-r3.cjs W`.
   - The script changes one line and keeps line endings as found. On the LF-normalised text it checks pre-edit `0acc9b0f…` (the r2 result) and post-edit `b911cc59…`.
   - Any assertion failure is a HOLD.
3. **Compile and lint**: run `R run:e2b2-red-typecheck-r3 -- npm run typecheck` and `R run:e2b2-red-lint-r3 -- npm run lint`. Both must exit 0. A non-zero exit is a HOLD with the output.
4. **Run RED, size and HOLD**, as in RED steps 7–9, with label `red:e2b2-red-r3`. Write new delivery files.
   - Expected: the 84 intended cases fail at their target assertions, and every protected control passes, including both C16_DATA_DIVISOR acceptance values.
   - The report states the r1 and r2 HOLDs, this release, and the three edited lines across r2 and r3.
   - T3 Claude on TUF relays `p7e-e2b2/` to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`, as before.

Do not add checks that this release does not list. No commit, no push.
