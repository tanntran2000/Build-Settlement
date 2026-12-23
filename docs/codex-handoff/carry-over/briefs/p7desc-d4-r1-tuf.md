# Orchestrator release r1: P7-DESC D4, the RED count corrected, your extra tests accepted

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, SAME thread "P7-DESC D4". Answers the HOLD packet `carry-over/p7desc-d4-local/hold-1/` (`b3ac8cd8`).

**The HOLD was right, and the error was mine.** I computed "5,293 passed" as 5,353 minus 60. But three test files make one case for each catalog row, and the RED tree has no ointment recipes or care items yet. I compared your `RED-results.json` with the list of the GREEN tests, by name: exactly 14 names are missing at RED, and none is extra.

| File | Cases that exist only with the product patch |
|---|---|
| `craft-command.test.ts` | 3 (one for each new recipe) |
| `craft-week.test.ts` | 3 (one for each new recipe) |
| `crafting-view.test.ts` | 3 (recipes) and 5 (one for each care item) |

So **60 failed, 5,279 passed, 5,339 total is the correct RED** for `d4-tests.patch`. It is accepted. This is a count in the brief, not a failed attempt on the code: it does not count for the two-attempt rule.

**Your additions are accepted as drafted** in `scripts/add-tests.cjs`: D4_S06 (two cases), D4_S07, and the longer D4_A03 and D4_A05. They prove rules that are already approved. I ran them in the cloud with the product patch: 31 of 31 in `npc-care-command.test.ts`, lint and typecheck exit 0.

## Steps

1. State now: branch `feat/p7desc-d4` at `238da0e7` with only `d4-tests.patch` applied, tree `47cee906…`. If `origin/main` moved or the worktree differs, HOLD. Keep `hold-1` as it is. The stop file `HOLD.txt` of the runner is answered by this release: rename it to `HOLD-1-count-answered.txt` in the runner folder, delete nothing.
2. Run `add-tests.cjs` once. Tests tree: `b6c066b57cb6ae7cfc6a73c76f3d7679cc1e270b`. `npc-care-command.test.ts` has SHA-256 `7fea3232c85cb740d1bb46c7f496cc9a14188a7ecc7935ef0060902a2fd7b89d` (LF).
3. RED for the additions: `npc-care-command.test.ts` only. D4_S06 (both) and D4_S07 must fail because the command is unknown. No second full RED is needed. If you run one anyway, it gives 63 failed, 5,279 passed, 5,342 total.
4. GREEN: apply `d4-product.patch`. Tree `52c03765c37b0dbc04021e54dbbbe5e39135a663`. Typecheck, then the full unit run: **5,356 of 5,356** in 228 files.
5. Continue with steps 4 to 7 of the first brief, unchanged: one commit `feat: ointments, perfume, surgery and condition in the sale value`, gates 1–7 at that head, **push at once**, part 1; then full smoke (615), first-download size and End Week timing, part 2.

Every other rule of `briefs/p7desc-d4-tuf.md` stays.
