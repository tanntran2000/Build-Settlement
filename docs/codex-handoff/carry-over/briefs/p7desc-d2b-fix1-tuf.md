# Orchestrator release fix-1: P7-DESC D2b, PR #156, TASK-27, to push in one turn, same Builder thread

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, thread "P7-DESC D2b". The earlier D2b briefs stay in force where this file is silent (r2a included: no local 500-seed guard bot).

**Why.** Codex Cloud, TASK-27: FAIL. When the Player's attention ends `strayed`, the final route check cancels the event planned for next week, but the report keeps its warning. The Player reads a warning for an event that does not exist. Confirmed. The second finding (speed) needs no change; see `reviews/TASK-27.md`.

## Files in this commit, under `carry-over/p7desc-d2b-local/`, both made against `0c57d0d6`

- `d2b-fix1-tests.patch`: `npc-horny-week.test.ts` only. D2_Y10 also checks the warning in both directions, and one new case shows that only the cancelled NPC's warning goes, while the row of her resolved event and the other NPC's warning stay.
- `d2b-fix1-product.patch`: `npc-interaction-week.ts` only, one hunk.

Together: tree `d416b77031a0d9967ad5642798bb8e6cf267e396`. Cloud: typecheck and lint exit 0, unit 5,149 of 5,149.

## Steps

1. HEAD must be `0c57d0d6`, content clean. New delivery folder `<T3>/local-drafts/p7desc-d2b/delivery-fix1/`.
2. **RED:** apply the tests patch, run `npc-horny-week.test.ts`: exactly 2 failed, 32 passed (34).
3. **GREEN:** read the product patch critically, apply it, 34 of 34, and typecheck.
4. Commit `fix(simulation): drop the warning of a cancelled outsider event`. The tree must be `d416b770…`. Do not amend.
5. At the new head, one after the other with nothing beside them: gates 1–7 (unit 5,149), full `CI=1` smoke (613), first-download size, `end-week-timing.mjs`.
6. Push. Never force. Report and delivery files as before.

Any other failure is a HOLD.
