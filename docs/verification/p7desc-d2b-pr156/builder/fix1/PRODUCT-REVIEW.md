# Fix-1 review

The released product patch is adopted unchanged. It records only NPC ids whose non-null next-week plan is removed by the existing route check after the body step. Filtering removes only warning rows for those ids. Other NPC warnings and every resolved-event row keep their values and order. The resulting report is frozen by the existing code. No draw, outcome, state schema, threshold or timer changes.

The old route check also ran when no plan existed. In valid state a choice belongs to a plan; NTR resolution clears that pair. The new guard therefore preserves valid-state cleanup while identifying actual cancellations. D2_Y10 covers both keeping and removing warnings and the two-NPC isolation case; D2_Y08 still covers a surviving plan and warning.

Source verification used codebase-memory Tier 2, generation 2026-12-22T14:38:43Z, project haven-d2b-fix1: runInteractionWeek source and outbound depth-1 trace, clearNtrPlanOutsideRoute source. Product paths had no recorded coverage gap. The test subtree is excluded, so the test source was read directly, including complete fixture validation and the modified cases. Coverage is best effort; exact diff and executed tests provide final evidence.

No new review delegate: this is the released fix pass for TASK-27 after the prior branch review. Differences from the draft: none.
