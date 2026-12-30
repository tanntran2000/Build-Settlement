# P7-G PR G1, fix-4: three edited saves

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push of `feat/camp-rules` (PR #172).** TASK-76 was FAIL, a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: **"Sửa lượt 5 và đặt mốc"**. Binding: plan point 12 on `docs/p7-npc-design`; report `reports/TASK-76.md`, answer `reviews/TASK-76.md`.

**Base:** `741ece32a33613302c2be2ae1fc986f88bbe946e`, worktree `p6c-c1`, clean.

## RED

`git apply --index p7g-g1-fix4-tests.patch` (beside this file) adds `packages/simulation/src/__tests__/camp-fix4.test.ts`. `npx vitest run camp-fix4`: **6 fail, 1 pass**. Commit `test(simulation): …`.

## GREEN

Commits `fix(core): …`, `fix(simulation): …`. Exactly these three files:

1. `core/src/camp/invariants.ts`, `isCamp`:
   - a held row needs `ntr.doorstep` null, beside the checks of `planned` and `confrontations`;
   - a plan is valid only while no captive who has not joined is held and fewer than `joinedMax` have joined. These are the conditions of `planKidnap`.
2. `simulation/src/camp-week.ts`, `runCampWeek`: an unguarded plan takes her only while fewer than `heldMax` who have not joined are held; else she is safe, with the text that is there. Check this **before** the draw of `camp-take`.
3. `simulation/src/camp-command.ts`: a command that costs an action point returns `STALE_COMMAND`, with the message this file already uses, when the week of the action log is not the city week. It stands just before the `REFUSAL_OPEN` check.

No other file. My trial changed about 5 lines; all 6,923 unit tests passed and the first download was 248,728 B. Another failing test is a HOLD with its output.

Gates 1 to 7 in order at the final head, push, **report head and tree at once**, then stop.

## Later, not now

The long runs of the fix-1 brief, the timing alone and the first download below 249,000 B start **only after the next review has passed**, when I release them.

The rules of the fix-1 brief apply.
