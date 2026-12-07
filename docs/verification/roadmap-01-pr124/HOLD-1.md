# ROADMAP-01 PR #124 — HOLD 1 (local smoke 471/473), 2026-12-07

Head `8e36b6dcedb519025c2816f64aed190ef1488c50` (tree `2e19dc80…`), base main `0917508`. Docs only: `docs/INTERNAL_PROGRESS_TRACKER.md`, `docs/MASTER_ROADMAP.md`. App code is identical to main.

## What failed
Claude Tester, gates 1–7: exit 0 each (154 architecture, 3,720 unit, build). Full `CI=1` smoke 02:10:54Z → 03:12:29Z: **471 passed, 2 failed, exit 1**. Both failures are timeouts, not wrong values:
1. `character-life-boundary.spec.ts:282` "same-session UI projection through assignment and full week": test timeout 240 s exceeded (4.1 min).
2. `character-life-navigation.spec.ts:225` "fulfillment states match strip and report": test timeout 60 s exceeded, waiting for `#life-nav-session`.

## Diagnosis
- Diagnostic re-run of only these two tests, same head, 03:13–03:19Z (`diag-rerun-2-tests-8e36b6d.txt`): test 1 **passed** (2.6 min); test 2 **failed again** on the 60 s timeout, at a later step (`helpers.ts:496`, closing a details panel).
- Test 2 runs close to its budget on this machine: 47.3–48.3 s in the last four local runs (#123 ×2, #122, #121), 20.8–28.0 s in CI (#121–#124). Test 1 took 1.8–3.0 min locally before.
- The machine is slower now than in those runs: test 1 took 4.1 / 2.6 min against 1.8–1.9 min. Two Kernel-Power 105 events (power source change) at 02:17:38Z and 02:41:56Z during the smoke. Other work ran on the machine at the same time (Astra review, a side session updating tools). At 03:20Z: Balanced power plan, CPU at 1,600 of 1,800 MHz, 43 % load. The logs show the slowdown and the two power events; they do not show which of these caused the timeouts.
- Required CI at the same head (run 47726623520): quality-gate **success, smoke 473/473** (test 2 took 27.8 s there).
- Conclusion: most likely a local machine-speed problem on a docs-only head, not a defect in the PR. Separately, test 2 has a thin margin locally (about 80 % of its 60 s budget even on a good run). That is a risk worth a register entry; raising the timeout needs the owner.

## Options for the owner
- **A. Re-run the full local smoke later** at the same head, plugged in, with nothing else running. About 45–60 min. It may fail again if the machine stays slow.
- **B. Record the local smoke as N/A under AGENTS.md §6** (docs-only PR, and the required CI at the same head ran the smoke: 473/473, run 47726623520). Keep the failed run and the diagnostic re-run in the evidence, fully disclosed.
Recommendation: B, plus a risk-register entry for test 2's thin local timing margin.

## Release
Owner (Tân), verbatim: "B: ghi N/A theo §6". The local full smoke is recorded as N/A under AGENTS.md §6 (`claude-tester/smoke-na-reason.txt`); the failed run and the diagnostic re-run stay in this folder. The risk-register entry for the thin local timing margin is added on branch `docs/playtest-risk-register`.

## Correction (round 2)
Astra round 1 P3 (`review/astra-round1.md`): the CI range of test 2 was given as 20.8–27.8 s; #123’s CI log has 28.0 s, so the range is 20.8–28.0 s. Fixed above, and the diagnosis now says what the logs do not show. Owner, verbatim: "Duyệt sửa cả 4" (`HOLD-2.md`).
