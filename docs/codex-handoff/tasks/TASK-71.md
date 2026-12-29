# TASK-71 · review · PR #171 · P7-F F2, second round after fix-1

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/171, branch `feat/work-slots-screens`.
- **Commit to inspect:** `d6562643c518f66f010cb8d40de1f963626997d0`, tree `11c3cc554d03403a5ea4d8c942f5039b519ceef7`: sixteen commits.
- **Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f`.
- **Since TASK-70:** `43dfb620..d6562643`, two commits (`aa774605` tests, `d6562643` fix), nine files: `packages/simulation/src/character-life-command.ts`, `packages/ui/src/{society-view,items-view,posts-view}.ts`, `packages/ui/src/{PostTeam.svelte,posts-text.json}` and the tests `posts-view.test.ts`, `barracks-view.test.ts`, `tests/e2e/work-slots.spec.ts`.
- **Binding documents** on `docs/p7-npc-design` at `f46b6510ed9137ac42e2e645bd1f23110f2f4119`: the same plan and spec as in TASK-70; the plan now has "Fix-1 after TASK-70".
- **Brief:** `docs/codex-handoff/carry-over/briefs/p7f-f2-fix1-tuf.md`. My answer to TASK-70: `docs/codex-handoff/reviews/TASK-70.md`; all four findings were accepted.
- **Packet:** `docs/codex-handoff/carry-over/p7f-f2-local/fix-1/` follows, do not wait for it.
- **Thread:** resume the thread of TASK-70, `6b33af24-6f74-83ee-8b72-3c4ac765a0a8`.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-71.md`.

## Checks

1. **One opening.** `openWeek` closes the open scene, settles the Love Potion, pays the wages, in that order. End Week uses it under the same conditions and with the same results, scene lines and wage report as before. Do the crime preview, the crafting forecast, the team card, the post list and the Barracks card now agree with End Week when a potion ends, when wages are not paid and while a scene is open? No view may change the session.
2. **Conditions per building.** Paused first. An enabled Market without paid upkeep shows its discount; what an NPC would add counts against the best enabled Market. Smithy, Hospital and Drug Store follow their `byTile` row, with the same sentences as the crafting forecast. Every other type: is "funded and enabled" really the condition its bonus has in End Week?
3. **A vanished draft** names the building and the tile in the list and below it, for a replaced tile and for an empty one. A post that exists and is full still says so.
4. **Tests.** Nine of the eleven new unit tests and the new browser test fail without the fix; the changed precondition of "shows the shared weekly sum" keeps its expected numbers.
5. **The rest of the PR** where fix-1 touches it, and anything in the checks of TASK-70 that you did not finish then.

Known and left out: `packages/ui/src/mansion-projection.ts` pays the wages without settling the potion, as on `main`; it is outside this PR's files.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
