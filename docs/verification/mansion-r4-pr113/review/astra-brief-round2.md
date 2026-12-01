MANSION R4 Astra 6.2: independent review round 2 of Mansion PR R4 (furniture, Training Yard, Furnish panel, room upkeep by level). This is the last review round before an AGENTS.md §4 HOLD.

Rules for this review:
- Review only: do not edit product files, commit, push, comment on GitHub or merge.
- Do not run the full smoke, paired perf or servers. Claude Tester is running gates 1–7 and the full smoke in this worktree now, so ports 4173/4174 are busy: no Playwright runs. Single vitest files are allowed when you need proof.

Target
- Branch `feat/mansion-furniture` (pushed, no PR yet), head `781cff895bc0b5aa82571a995e1e41963fc372bb`, tree `ec67509af2477b8109bfdc4621877559249e2e76`. Parent `9112b09d17d9edc95e788fd7d14ed7afefa0a3b6` (round 1 head). The fix commit was reworded from `8f0e27e` with the same tree (correction 29 item 2).
- Fix diff `9112b09..781cff8`: 15 files, +247/−40. Base main `3c956f790bfd2e16ddfb5e8cf8cfba616b5cdaa9`.
- Worktree (read only): `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`. Confirm HEAD and tree first.

Owner (Tân), verbatim, for this round: "Sửa cả 10" (correction 28, all ten round 1 findings); perf at the fix head "Chấp nhận, đi tiếp" (correction 29). Earlier R4 owner decisions are listed in `astra-brief-round1.md`.

Binding documents. All drafts are in `C:/Users/Admin/.t3/local-drafts/mansion-r4/`.
- Plan with corrections 1–29: `binding-plan-41b9267.md` (SHA-256 `9651fdcbf1b2b7fe97b3ce6d1ae08f7f26d5152e3cbb43309db38dbfe9a28819`) = `docs/superpowers/plans/2026-11-28-mansion-rooms.md` at `41b9267`. Correction 28 states what each fix must do; correction 29 accepts the perf values.
- Spec `binding-spec-150131e.md` (SHA-256 `b9c9cdd8…`).
- Your round 1 report: `astra-review/astra-round1.md` (SHA-256 `82375e754592bf066d41f7dd5f04ad699f02e0efe56d78d3733abaaff2604c96`).
- Fix brief `astra-r1-fix-brief.md`; Builder fix evidence `delivery/fix-r1/` (`README.md` finding → RED → fix → GREEN, `HOLD.md` perf, `reword-identity.json`, `final/` gate logs, `SHA256SUMS.txt` 259 files).
- `AGENTS.md`.

Check, at minimum
1. **F1–F10 closure.** Re-run your round 1 reproductions (or equivalents) at the new head and state closed / open for each, with evidence: F1 only Pen and Quill reaches a remote Accountant; F2 household Comfort quote equals End Week on the same imported state, boundaries included; F3 workshop forecast includes `life.working`, first week back included; F4 health line survives an unavailable projection; F5 the three browser cases at 1280/1600 with real keys (read the spec; do not run it); F6 destination validated before `BED_IN_USE`; F7 Sell reason for an unrepresentable credit, Move still available; F8 empty furniture skips work with identical results; F9 one count per view, same eligibility as the command; F10 drafts never leak between pieces.
2. **No regression.** The fixes did not change correction 19–27 behavior: recipients, cap and rounding, training rules, codec refusals, calibration (reproduce at least one cell), the 27 frozen pins and the approved existing-byte lists (46 + 1 + 2). No loosened assertion, removed case, partial matcher, new timeout or skip. Any new UI quote uses the same inputs as End Week at every boundary.
3. **Invariants.** LAW-02, LAW-03, LAW-04, LAW-06 as in round 1.
4. **Perf and bundle.** Accepted by the owner (corrections 25, 27, 29); do not re-litigate. Check only that the evidence states the numbers truthfully (paired +1.1536 / +0.4425 ms, isolated 0.0617 / 0.0655 ms, bundle 205,659 vs 198,432 gzip bytes) and that the fixes add no avoidable End Week work.
5. **Evidence.** Builder gates 1–7 exit 0 at `781cff8` (3,688 unit in 174 files), `CI=1` smoke 469/469; logs name head and tree; `delivery/fix-r1/SHA256SUMS.txt` matches.

Output
- Write `C:/Users/Admin/.t3/local-drafts/mansion-r4/astra-review/astra-round2.md` (UTF-8, no `?` in place of non-ASCII characters) with: head and tree checked; a finding-by-finding closure table for F1–F10; any new findings P0–P3 with file:line and why; final line `VERDICT: PASS` or `VERDICT: FAIL` (PASS means no P0–P2).
- Reply in this thread with a short summary: the verdict, the finding counts and the file path.
