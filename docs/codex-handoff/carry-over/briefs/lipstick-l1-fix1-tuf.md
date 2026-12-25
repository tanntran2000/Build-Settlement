# Lipstick PR L1, fix-1 after TASK-54 (PR #165), same Builder thread "Lipstick L1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release:** RED, GREEN, gates 1 to 7 and push in one run, on top of `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` (tree `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07`), branch `feat/lipstick-state`.
**Read first:** `reports/TASK-54.md` at `4e3eab05`, my answer `reviews/TASK-54.md`, and Decisions 3 and 4 of the plan at `576ca86d`.
**Authority:** the first fix round of a review inside the approved plan and files (Tân, verbatim: "Duyệt kế hoạch son môi"; "Duyệt file và test L1"). No rule, number, existing assertion or new file is decided here.

**Allowed files:** product `packages/core/src/lipstick/invariants.ts`, `packages/core/src/condition/invariants.ts`, `packages/persistence/src/session-records.ts`, `packages/persistence/src/upgrade-v20.ts`; tests `packages/core/src/lipstick/__tests__/invariants.test.ts`, `packages/persistence/src/__tests__/upgrade-v20.test.ts`, `packages/simulation/src/__tests__/guard-bot/properties.ts`, `packages/simulation/src/__tests__/catalog-golden.test.ts`. If a new test of this PR elsewhere starts from a state that is now invalid, you may correct that starting state; name it in the report. Anything else is a HOLD.

## What to change

1. **Upper limit of weeks (P2).** With open week W:
   - a print is valid for `W ≤ untilWeek ≤ W + printWeeks − 1`, where `printWeeks` is 2 for Peach and 1 for every other colour; the same for prints on an NPC and on the Lord;
   - worn lipstick is valid for `W ≤ untilWeek ≤ W + weeks − 1`, where `weeks` is 2 for Strawberry and 4 for every other colour.
   Read the numbers from `npc-lipstick.json` through the catalog, not as constants. This also fits the lovers' prints of L2: End Week raises the week of the city before it opens the report, so such a print starts at the open week.
2. **Detached rows (P3).** Before current rows are returned, check the Lord's prints with the week of the city, beside the scene check, with the same error `characters:player`.
3. **Golden test (P3).** `catalog-golden.test.ts` goes back to the text of `main` `49a29409`. `catalog-golden.json` stays as it is.
4. **Type (P3).** `isV20PlayerCharacter` narrows to `Omit<PlayerCharacter, 'prints' | 'scene'>` or returns `boolean`; no cast that hides it again.
5. **Guard bot oracle.** `properties.ts` gets the two upper limits, written on its own and not by calling the product's function.

## Tests, first

- For a print on the Lord, a print on an NPC and worn lipstick, each with the normal and the longer colour: the last valid week passes, the first invalid week is refused. Through the core guard, Import and the detached rows.
- An expired print of the Lord with `actions.week` one below the week of the city: `recordsToSession` refuses with `characters:player`, the source rows stay unchanged.
- Point 4 by the type check.

Commit `test: findings of TASK-54` (RED), then `fix: limit how long prints and lipstick last` (GREEN). Gates 1 to 7 at the exact head, push at once, check the remote head.

Delivery to `docs/codex-handoff/carry-over/lipstick-l1-local/delivery-fix-1/`: a short report, RED and GREEN output, gates, `SHA256SUMS.txt`. The other rules of the first release stay.
