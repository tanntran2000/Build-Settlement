MANSION R4 Astra 6.2: independent review round 3 of Mansion PR R4 (furniture, Training Yard, Furnish panel, room upkeep by level). This is the final review: both AGENTS.md §4 fix rounds are used up, so a FAIL goes to the owner as a HOLD.

Rules for this review:
- Review only: do not edit product files, commit, push, comment on GitHub or merge.
- Do not run the full smoke, paired perf or servers. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed when you need proof.

Target
- Branch `feat/mansion-furniture` (pushed, no PR yet), head `39539437c15fece178b8a20032e6c0cb56d0df97`, tree `f82129b478cffad56f2657a56937f4ca8ce68f07`. Parent `781cff895bc0b5aa82571a995e1e41963fc372bb` (round 2 head). Base main `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`.
- Fix diff `781cff8..3953943`: 11 files, +125/−22 (`effects.ts`, `furniture.ts`, `mansion-week.ts`, `items-view.ts`, `WorkshopPanel.svelte`, `InsideCity.svelte`, `PotionPanel.svelte`, `CharacterLifeCity.svelte`, three review test files).
- Worktree (read only): `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. Confirm HEAD and tree first.

Owner (Tân), verbatim, for this round: "Sửa cả 4" (correction 30, your four round 2 findings); "Cho sửa thêm" (correction 31, one Comfort test setup round from your control); perf "Chấp nhận, đi tiếp" (correction 32). Earlier R4 owner decisions are listed in `astra-brief-round1.md` and `astra-brief-round2.md`.

Binding documents. All drafts are in `C:/Users/Admin/.t3/local-drafts/mansion-r4/`.
- Plan with corrections 1–32: `binding-plan-fbeadc2.md` (SHA-256 `8d8ae69096392246e8201c7e5c23d29e0a0183f019ee62988643ecabd0e21023`) = `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `fbeadc2`. Correction 30 states what each fix must do; 31 the Comfort setup; 32 accepts the perf values.
- Spec `binding-spec-150131e.md` (SHA-256 `b9c9cdd8…`).
- Your reports: `astra-review/astra-round1.md`, `astra-review/astra-round2.md` (SHA-256 `ffa0d1a33be962990c82f1c835970d0343a52e46c7fe1b2648a432c2b836f77d`), `astra-review/astra-round2-comfort-control.md`.
- Fix brief `astra-r2-fix-brief.md` (SHA-256 `bba2ca5b…`), Comfort answer `fix-r2-comfort-answer.md`; Builder evidence `delivery/fix-r2/` (`HOLD.md`, `PERF-HOLD.md`, `final/README.md` finding → RED → fix → GREEN, `final/` gate logs, `SHA256SUMS.txt` 247 entries with nested `final/SHA256SUMS.txt` 154).
- `AGENTS.md`.

Check, at minimum
1. **Round 2 closure.** For each finding state closed / open with evidence at the new head:
   - R2-1 (P2): the workshop capacity quote passes the allocator the post-wage Gold End Week uses; your return-week table (opening Gold 1,999 / 2,000 / 2,001 / 1,000,000 milli) gives quote = End Week dispatch, exact values. Check that the edits in `InsideCity.svelte`, `PotionPanel.svelte` and `CharacterLifeCity.svelte` are needed for this fix only and change no other screen's numbers.
   - F8 (P3): with no placed furniture, no Player furniture deltas are prepared and no unchanged Player skills are written; training gain and reports byte-identical.
   - R2-2 (P3): the Comfort test crosses the real 9,999 / 10,000 / 10,001 milli boundary (unpaid 2 / 1 → paid 5 / 1 → paid 5 / 1) through the portable codec and fails under an always-paid mutation.
   - R2-3 (P3): the repeated recipient guard is gone; results identical.
2. **Round 1 closures still hold.** F1–F7, F9, F10 stay closed at the new head (spot-check your round 2 reproductions).
3. **No regression.** Corrections 19–31 behavior unchanged: recipients, cap and rounding, training rules, codec refusals, calibration (reproduce at least one cell), the 27 frozen pins and the approved existing-byte lists (46 + 1 + 2). No loosened assertion, removed case, partial matcher, new timeout or skip. Any UI quote uses the same inputs as End Week at every boundary.
4. **Invariants.** LAW-02, LAW-03, LAW-04, LAW-06 as before.
5. **Perf and bundle.** Accepted by the owner (corrections 25, 27, 29, 32); do not re-litigate. Check only that the evidence states the numbers truthfully (paired −0.1725 / +0.6165 ms, isolated 0.0577 / 0.0732 ms Normal / Easy; bundle 205,791 vs 198,432 gzip bytes) and that the fixes add no avoidable End Week work.
6. **Evidence.** Builder gates 1–7 exit 0 at `3953943` (3,698 unit in 176 files), `CI=1` smoke 469/469; logs name head and tree; both manifests match.

Output
- Write `C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round3.md` (UTF-8, no `?` in place of non-ASCII characters) with: head and tree checked; a closure table for R2-1, F8, R2-2, R2-3 and a spot-check row for F1–F7, F9, F10; any new findings P0–P3 with file:line and why; final line `VERDICT: PASS` or `VERDICT: FAIL` (PASS means no P0–P2).
- Reply in this thread with a short summary: the verdict, the finding counts and the file path.
