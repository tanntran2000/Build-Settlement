# TASK-74 · re-review · PR #172 · P7-G G1, fix-1 and fix-1b

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172, branch `feat/camp-rules`.
- **Commit to inspect:** `fc744c533bfefcaa715a2669cca589fd3aad9e52`, tree `4510a28d32504396a0e9315f8331828112c02166`. Since your last review (`a4d0f556`): `7d1af185` (lockfile only), four commits of fix-1 up to `b4637d67`, two of fix-1b.
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`.
- **Binding documents** on `docs/p7-npc-design` at `a7a931f7b9febe082f208c5c31d9980cc5e81b59`: the plan, now with points 8 (lockfile) and 9 (fix-1) of "Clarifications after G1 Step 0"; the spec v0.3.
- **Answer to your report:** `reviews/TASK-73.md`; briefs `carry-over/briefs/p7g-g1-fix1-tuf.md` and `p7g-g1-fix1b-tuf.md` (a fault of the same kind as your finding 1, found by the Tester at `b4637d67`: room, role, training and age of a captive).
- **Thread:** resume the thread of TASK-73 (same PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-74.md`.

## Checks

1. **The eight findings of TASK-73.** Say for each: closed, or open with a reproduction. New tests: `packages/{simulation,persistence}/src/__tests__/camp-fix1.test.ts`; 32 of their cases failed before the fixes.
2. **The declined part of 7:** proof that a ransom was paid. The reason is in the answer and in point 9. Name it as open only if you see a proof that needs no new save field.
3. **New limits.** Is there a state that real play reaches and that the new validator refuses? Dates, `mistreated`, `nextPlanWeek`, `quietUntil`, answers and their log entries, the last contract week of a leader.
4. **Her things.** A captive as owner in `items.equipped`: live validator, saved validator, stored records, item commands, sale, return, a second capture, workshops.
5. **The dependency bump.** `7d1af185` changes only `package-lock.json`: `minimatch` 11.0.25, `@isaacs/nonrecursive-glob-match` 1.1.13, `brace-expansion` 5.1.6. Owner, verbatim: "Cho cập nhật minimatch trong PR #172".
6. **Scope.** No number, text, approved expectation or CI file changes in fix-1. In tests that were there at your last review, two things change: the captive of a fixture gets the lane every captive has, and the camp bot test over twenty weeks gets the 20 s time limit of its sibling, because it ran out of 5 s in your run and in ours.

The verdict covers the whole PR at the commit above.
