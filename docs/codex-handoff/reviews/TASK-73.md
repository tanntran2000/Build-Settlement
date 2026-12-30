# Orchestrator's answer to TASK-73 (PR #172, P7-G G1)

Report at `6773aef4`, `VERDICT: FAIL`. All eight findings are accepted. Each has a test that fails at `7d1af185` (27 failing cases) and passes with a trial fix.

| Finding | Action in fix-1 |
|---|---|
| 1, P1, missing leader lane | Held rows need the lane; an NPC without `raiders` may not have it, in the shared NPC validator, so files, stored records and the upgrade from ruleset 23 all refuse it |
| 2, P1, equipment lost | What does not fit in storage stays with her in `items.equipped` and comes home with her; sold, she follows the rule of a departing NPC. No new save field |
| 3, P1, wrong worker released | Only the people at home are trimmed; an empty garrison row is dropped |
| 4, P2, odds | The roll uses the facts of the opening of End Week |
| 5, P2, leader leaves | `NPC_BUSY` for an open renewal notice and for the last week of a contract; the same in a saved answer |
| 6, P2, leader rests | Her id reaches the Stress step; no post or Mansion work |
| 7, P2, damaged data | Dates are bounded by the city week and the rule that sets them; plan and event belong to this week; guard, word and scout need their entry in the action log |
| 8, P2, sale | Only those who joined, in the command and in the saved answer; a mixed list is refused whole |

**Declined, a part of 7:** proof that a ransom was paid. As the report says, a balance cannot show it, so it needs a new save field. A person who edits the answer in a save can edit the Purse as easily, and the owner approved this package without a save field of that kind.

**Found beside them by the Orchestrator** (50,000 saves with one damaged value each; none that loads blocks End Week): a quiet time longer than any rule gives, more bad weeks than weeks away, and a captive who is also inside the walls, a patient or healing at home. Fix-1 refuses these too.

**Own random runs with the trial fix:** 42 starving towns, 1,890 weeks, 833 attacks: every result equals the chance shown before End Week, no item is lost in 53 captures with too little storage, every save loads back.

Plan: "Clarifications after G1 Step 0", point 9. Brief: `docs/codex-handoff/carry-over/briefs/p7g-g1-fix1-tuf.md`. The next review of this PR resumes the same Codex Cloud thread.
