MANSION R4 Astra 6.2: independent review round 4 of Mansion PR R4, limited to your round 3 finding R3-1 and the fix diff. This is the final review: a FAIL goes to the owner as a HOLD.

Rules for this review:
- Review only: do not edit product files, commit, push, comment on GitHub or merge.
- Do not run the full smoke, paired perf or servers. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed when you need proof.

Target
- Branch `feat/mansion-furniture` (pushed, no PR yet), head `0163ec5840a641beeeb32b4529195204845ef83f`, tree `d3e9f1227903a0c7cae97446b29e41203930aebc`. Round 3 head `39539437c15fece178b8a20032e6c0cb56d0df97`. Base main `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`.
- Fix diff `3953943..0163ec5`, two commits: `e0271d9` "fix(mansion): keep the Workshop panel usable when its forecast is unavailable" (`items-view.ts`, `WorkshopPanel.svelte`, new `mansion-review-r3.test.ts`) and `0163ec5` "test(mansion): narrow the workshop parity forecast" (one guard line in `crafting-view.test.ts`). 4 files, +87/−19.
- Worktree (read only): `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. Confirm HEAD and tree first.

Owner (Tân), verbatim, for this round: "Sửa thêm 1 vòng" (correction 33, one extra fix round for R3-1); "Duyệt sửa test" (correction 34, three harness lines in the new test); "Duyệt 1 dòng" (correction 35, the expected Character Life error message); "Duyệt guard" (correction 36, one guard line in the existing parity test). Earlier R4 decisions are in `astra-brief-round1.md` to `astra-brief-round3.md`.

Binding documents. All drafts are in `C:/Users/Admin/.t3/local-drafts/mansion-r4/`.
- Plan with corrections 1–36: `binding-plan-884027e.md` (SHA-256 `da8b693c08d0eb95adc608af84a2bcb65606dfccd424ec32d20f8be9a0592e3c`) = `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `884027e`. Corrections 33–36 state what this round must do.
- Your round 3 report: `astra-review/astra-round3.md` (SHA-256 `f8a25e63ccd8766cbd31219b35c08d9c8c2c26171cf317d17e28b628a34cc8f5`).
- Builder evidence `delivery/fix-r3/`: `README.md` (SHA-256 `ed549e86…`, corrections 33–36 verbatim, RED → fix → GREEN → gates), the three HOLD files and proposals, `final/` (the failed gate 3 log), `final-c36/` (exact-head gates and smoke, `gate-summary.json`), `SHA256SUMS.txt` (241 entries with nested `final-c36/SHA256SUMS.txt`, 150).
- `AGENTS.md`.

Check, at minimum
1. **R3-1 closure.** Re-run your round 3 three-row probe (or the new test) at `0163ec5`: rows 1 and 3 render the same capacity line and reason as at `3953943`; row 2 renders "Capacity unavailable this week." with the order list, queue count and controls usable, and no throw; End Week on row 2 still returns the atomic `EXECUTION_ERROR` and keeps the imported state. The unavailable line is distinct from a genuine 0-capacity week.
2. **Scope.** The diff touches only the four files above; no `core` or `simulation` change; the only existing-test change is the one approved guard line, which makes the parity test stricter. `workshopForecast` and `workshopCapacity` now may return `undefined`: confirm every caller handles it (product callers and tests), and that no other screen changes.
3. **Test quality.** The new test goes through the real portable codec and renders the actual `WorkshopPanel`; exact assertions only (full `toStrictEqual` on the command result); the re-throw mutation probe fails it. No loosened assertion, removed case, partial matcher, new timeout or skip.
4. **No regression.** Your round 3 closures (R2-1, F8, R2-2, R2-3, F1–F7, F9, F10) still hold; spot-check R2-1's return-week table, since it shares `workshopForecast`. The 27 frozen pins keep their bytes.
5. **Invariants.** LAW-02 (UI dispatches commands only), LAW-04, LAW-06 as before.
6. **Perf and bundle.** No End Week code changed, so no perf re-run (correction 33 item 3); check the bundle numbers are stated truthfully (205,805 vs 198,432 gzip bytes; overshoot accepted for R4 in correction 25).
7. **Evidence.** Builder gates 1–7 exit 0 at `0163ec5` (3,701 unit in 177 files), `CI=1` smoke 469/469; logs name head and tree; both manifests match.

Output
- Write `C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round4.md` (UTF-8, no `?` in place of non-ASCII characters) with: head and tree checked; R3-1 closure with evidence; a spot-check row for the earlier closures; any new findings P0–P3 with file:line and why; final line `VERDICT: PASS` or `VERDICT: FAIL` (PASS means no P0–P2).
- Reply in this thread with a short summary: the verdict, the finding counts and the file path.
