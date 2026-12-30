# P7-G PR G1, fix-3: bonds together, refusals first

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push of `feat/camp-rules` (PR #172).** TASK-75 was FAIL, a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: **"Cho sửa lượt 4 G1"**. Binding: plan point 11 on `docs/p7-npc-design`; report `reports/TASK-75.md`, answer `reviews/TASK-75.md`.

**Base:** `9b7267f297325fab4073f472a0743692857173a5`, worktree `p6c-c1`, clean.

## RED

`git apply --index p7g-g1-fix3-tests.patch` (beside this file) adds `packages/simulation/src/__tests__/camp-fix3.test.ts`. `npx vitest run camp-fix3`: **5 fail, 2 pass**. Commit `test(simulation): …`.

## GREEN

Commits `fix(core): …`, `fix(persistence): …`, `fix(simulation): …`. Exactly these four files:

1. **Bonds together.**
   - `core/src/camp/invariants.ts`: a new exported `hasCampBondProof(camp, bonds, npcs)`. The bonds of the city and the bonds of every held row, put together, must pass `isNpcBondList`. The people it knows are the residents, the captives and every id that a carried bond names, because a bond with somebody who left is allowed in a held row. Without carried bonds it is true at once.
   - `core/src/character/validate.ts`: both session validators call it right after `isCamp`.
   - `persistence/src/session-records.ts`: the store calls it for `modern` records, before the wander checks, and throws `StoreRecordError('world:bonds')`.
2. **Refusal first.** `simulation/src/camp-command.ts`: a command that costs an action point (guard, word, scout) returns `REFUSAL_OPEN`, "Answer the pending refusal first.", while a refusal is pending. It stands just before the check of the action points, so every other refusal keeps its place. Ransom and attack are not touched.

No other file. My trial changed about 15 lines; all 6,916 unit tests passed and the first download was 248,673 B. Another failing test is a HOLD with its output.

Gates 1 to 7 in order at the final head, push, **report head and tree at once**, then stop.

## Later, not now

The long runs of the fix-1 brief ("At the same final head on TUF"), the timing alone and the first download below 249,000 B start **only after the next review has passed**, when I release them. Nothing from an earlier head is reused.

The rules of the fix-1 brief apply.
