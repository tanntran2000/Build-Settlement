# TASK-71 · PR #171 · P7-F F2 fix-1 · Independent G4 re-review

| Field | Value |
|---|---|
| Inspected detached | d6562643c518f66f010cb8d40de1f963626997d0 |
| Tree | 11c3cc554d03403a5ea4d8c942f5039b519ceef7 |
| Base | c1b2e54464e4045b6ee85da7afe7b9322218353f |
| Mailbox read and rechecked | eee8f9389eeb2b35d4c051734098240734b984df |
| Design and plan | f46b6510ed9137ac42e2e645bd1f23110f2f4119 · Fix-1 after TASK-70 and the TUF brief |
| Run | 2026-12-29 UTC · Codex Cloud, GPT-6 · T3 Claude on TUF · resumed TASK-70 · v1.6 |

## Results

| Check | Result |
|---|---|
| Scope | 16 commits from base. Two since 43dfb620, exactly the nine authorized files. git diff --check passed. The three test blob pairs match the supplied patch 407afdcecc115bb92ab1627666661196c65bce3b. The 16 expected sums and parts are unchanged. |
| End Week | 32/32 successful results deep-equal to the previous character-life-command.ts, including 16 silent scene closures and 16 unpaid wage reports. Same END_WEEK, planning, crisis and robbery guards. openWeek closes the scene, settles love and then pays wages. |
| Forecasts | Seed 42, one posted NPC, Watch House, Barracks, Smithy or Hospital × gold 0 or 10000000 × scene open or absent × potion expiring or absent. Crime matched the report, volunteers matched training, crafting matched staffed capacity plus the opening bonus, team and hypothetical free-post amounts matched. Session JSON remained unchanged. Both potion regression cases passed. |
| Conditions | Disabled takes precedence. Crafting uses byTile and the shared reason. The team shows its own Market total and the list uses the change in the best enabled discount. Confirmed an actually unpaid Market at +10% on both views and a 4500 first price. Other posts follow funded order or production paths. An output percentage multiplies actual production, which can still be zero for lack of staff, inputs or deposits. |
| Draft | PostTeam.svelte:20-21,46-49 uses one label in both places, with the current name and tile or the bare empty tile. Existing full rows keep their own label and refusal. At aa774605 the new browser assertion would encounter the full fallback and an empty repeated line. Source comparison only. |
| Regression checks | Direct detached runs of the two view test files through a Node assertion adapter gave 36 passing and 7 failing at aa774605, 43 passing and 0 failing at d6562643. All seven failures are new cases. The four new cases already green were the staffed Smithy, fully supplied and staffed Hospital, Drug Store and purported unpaid Market. |

## P2 · The unpaid Market regression test pays its upkeep

`packages/ui/src/__tests__/posts-view.test.ts:90-103` (new in aa774605, absent on main). This blocks check 4. The product fixes for all four TASK-70 findings held in the checks above.

Reproduce with the committed prices fixture. Inspect forecastWorkshopOperation(s.city,s) just before the view call. Removing the Farm and setting five Free residents gives 1200 milli in credited tax despite zero starting gold. The spec-1 row is operating. Both revisions show +10% for Negotiation 100 and the same discounted first offer. Reintroducing the old funding check therefore leaves this regression test green.

With one Free resident and the same cohort synchronization, tax is 240 and the operation reports “spec-1: Market idle; upkeep unfunded.” End Week succeeds and the first offer costs 4500 on both revisions. The old team shows 0%, the fixed team and assignment list show 10%. Keeping the starting Farm with five Free residents also reproduced unpaid upkeep.

Use the one-resident setup and assert the Market's upkeep refusal in byTile before checking both views and prices. Keep the existing expected values. Correct the RED record in the brief or follow-up evidence. The other difference from nine is the fully staffed Hospital with Herbs at lines 78–88, which already worked on the old operating set. That is a valid positive control. With the Market fixture corrected, expect eight failing cases on the old implementation unless another genuine regression case is added.

## Limits

The checkout had no installed project dependencies. Independent checks used Node 24 TypeScript transformation, in-memory import resolution and type elision, and Node assertions for synchronous cases. The prior command comparison loaded the old command source with unchanged simulation dependencies. The comparison and final assertion probes exited 0. The Vitest-only spy case was excluded. I did not rerun Vitest, browser tests, full smoke, build, size, timing or bot suites. The fix-1 packet was absent at the mailbox tip. Earlier measurements do not certify this head. The known mansion projection exception remains outside scope. No code edits or merge.

VERDICT: FAIL
