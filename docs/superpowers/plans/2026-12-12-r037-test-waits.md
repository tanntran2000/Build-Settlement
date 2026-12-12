# R-037: tests wait for the lazy week report (test-only WP)

- **WP id:** R037-TEST-WAITS
- **Status:** G1 approved 2026-12-12 by Tân, verbatim: "Duyệt WP R-037 (Recommended)" (draft `2a09af7`)
- **Base:** `main` `3de5dac125679599514bb741231efd5e9a8f2763` (HEADROOM-01 #129 merged; main CI 48938726686 green)
- **Source:** playtest risk R-037 (`docs/verification/PLAYTEST-RISK-REGISTER.md` on `docs/playtest-risk-register`, `aea357a`); Astra PR #129 round 1 (`mcp:76f82b4a`) and round 2 (`mcp:04ebfd41`) notes; evidence `docs/verification/headroom-01-pr129/` (`037ea47`).
- **Owner (Tân), verbatim:** "WP test nhỏ cho R-037".

## 1. Goal

Since HEADROOM-01, the week report body (`SoloWeekReport`) loads the first time the Report destination opens. Three test sites can still read the report before it mounts, so on a slow machine they may cover less than intended. Two load-timing cases have no test. This WP makes those checks wait for the mounted report and adds the two cases. The player sees no change.

## 2. Out of scope (do not do)

- No product code change: nothing under `packages/`, `apps/`, `.github/`, `package.json` or lockfiles.
- No change to the first-download cap, `lazy-panel.ts`, `LazyPanel.svelte` or `TileManagement.svelte`.
- No assertion removed or weakened; no timeout, retry, `test.slow`, skip or `waitForTimeout` added.
- No performance fix (owner rule: performance work waits for the single later pass).
- If a new case fails at base because the product behaves differently from §4, stop with HOLD. A product fix is a separate decision for Tân.

## 3. Path list (exactly 3 files)

| Path | Base blob (`3de5dac`) | Lines | CR bytes |
|---|---|---:|---:|
| `tests/e2e/character-life-navigation-accessibility.spec.ts` | `afdae1a041904297570784436ab94a7945c841de` | 420 | 0 |
| `tests/e2e/ledger.spec.ts` | `2dbbe8d6ffdc8f208e468a878d16bd0fdacf8242` | 166 | 0 |
| `tests/e2e/first-download.spec.ts` | `53cc2e0fb8cf8daa2980e5926e7e6dbe425e0dee` | 257 | 0 |

Keep LF endings and no BOM in all three files.

## 4. Changes

The mounted-only signals come from `SoloWeekReport.svelte`: region `aria-label="Weekly city report"` (line 19), resolved heading `/^Week .* report$/` (line 28), empty text "No resolved week yet" (line 166). `LazyPanel` pending and error branches render none of them.

**A. Accessibility spec** (P2):
1. Line 21, Goods stock case: after `await keyActivate(page, page.getByTestId('life-end-week'));` and before the `summary` loop on line 22, add
   `await expect(reportRegion(page).getByRole('heading', { name: /^Week .* report$/ })).toBeVisible();`
2. Line 318, life-shell baseline: split the line so the same wait comes after the End Week activation and before `await capture();`. The capture then measures the mounted report, and the `summary` loop on line 319 opens every letter.

**B. Ledger spec** (P3), urgent-letter test: before `await fit(page);` on line 133, add
   `await expect(reportRegion(page)).toBeVisible();`
   The fixture may have no resolved week, so the WP waits on the region, not the week heading.

**C. First-download spec** (P3), two new 1280 px cases next to the held-load loop at lines 195–256. Reuse `startGame`, `keyActivate`, `go`, `failed` and the same route hold:
1. **Held load, then a modal.** Hold `**/assets/SoloWeekReport-*.js`. Open `#life-nav-report` with the keyboard and poll the request count to 1. Open the Information window from the life nav. Expect the Information dialog visible and focus inside it. Release the load. Expect:
   - the report region visible;
   - the request count still 1;
   - focus still inside the dialog;
   - `#life-reports-heading` not focused.
2. **Held load, then End Week.** Hold the route. Open the report with the keyboard and poll the count to 1. `go(page, 'city')`, then activate `life-end-week` with the keyboard. Release the load. Compare with `executeCharacterLifeCommand(END_WEEK)` on the exported start state. Expect:
   - the resolved heading `/^Week .* report$/` visible;
   - `data-revision` equal to the oracle revision;
   - the request count still 1;
   - "Plan next week" `aria-disabled="false"`;
   - `#life-reports-heading` focused (End Week focuses the heading once the load ends; focus had not moved).

Smoke count: 504 → **506**.

## 5. Order of work (Builder)

1. Step 0: check the base blob ids, line numbers and CR counts in §3 at `3de5dac`; report any mismatch as HOLD.
2. Make A and B, then run the accessibility and ledger specs. They should pass, as before.
3. Write C. Run `first-download.spec.ts` at the edited head. There is no RED step: the cases cover existing behaviour. If a C case fails, stop with HOLD and give the actual vs expected value.
4. One commit: `test(e2e): wait for the lazy week report in audits; cover held loads`.
5. Quiet, then gates 1–7, then `CI=1` full smoke (expect 506), then push and open the PR.

## 6. Acceptance

- `git diff --name-only 3de5dac...HEAD` equals the 3 paths in §3.
- Removing the added lines restores the base blobs of A and B byte for byte (only additions, except the line split in A.2).
- Gates 1–7 exit 0; `CI=1` smoke 506/506; required CI green at the exact head.
- Claude Tester re-runs at the exact head; independent Astra review PASS; §6 evidence in `docs/verification/r037-test-waits-pr<N>/`; G5 by dot or Tân.

## 7. Risks

- **Builder:** Codex gpt-6.1-sol xhigh, thread `mcp:98133222`, shared runner `_shared/haven-run.cjs` with a new config whose path list is §3. **Estimate:** 1–2 hours of Builder time, plus about 1 hour for Tester, CI and Astra.
- **C.2 focus.** C.2's focus oracle follows the HEADROOM-01 focus rule. If the product focuses something else, it is a finding for Tân, not a test edit.
- **Save and content.** No save or content risk: test files only.

## Correction 1 (2026-12-12): line pins

Builder Step 0 HOLD: the ledger pin in §4 B was wrong. Claude then re-checked every pin and found one more. The insertion points and scope do not change.

1. §4 B: `await fit(page);` in the urgent-letter test is on ledger line **135**, not 133. Lines 133–134 are the option-class and End Week-disabled checks just before it. Insert the wait directly before line 135.
2. §4 C: the held-load loop in `first-download.spec.ts` spans lines **195–257**, not 195–256.

Owner (Tân), verbatim: "Sửa 133→135, làm tiếp (Recommended)"; "Gộp cả 2 vào Correction 1 (Recommended)".
