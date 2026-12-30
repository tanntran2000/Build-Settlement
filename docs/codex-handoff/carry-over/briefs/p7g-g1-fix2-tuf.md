# P7-G PR G1, fix-2: away and back

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push of `feat/camp-rules` (PR #172).** TASK-74 was FAIL, a HOLD under AGENTS §4. Owner (Tân), 2026-12-30, verbatim: **"Cho sửa lượt 3 G1"**. Binding: plan point 10 on `docs/p7-npc-design`; report `reports/TASK-74.md`, answer `reviews/TASK-74.md`.

**Base:** `fc744c533bfefcaa715a2669cca589fd3aad9e52`, worktree `p6c-c1`, clean.

## RED

`git apply --index p7g-g1-fix2-tests.patch` (beside this file) adds `packages/simulation/src/__tests__/camp-fix2.test.ts`. `npx vitest run camp-fix2`: **14 fail, 2 pass**. Commit `test(simulation): …`.

## GREEN

Commits `fix(core): …`, `fix(persistence): …`, `fix(simulation): …`. Exactly these six files:

1. **Names.** `simulation/src/npc-wander-command.ts`, `meeting`: the used names come from all NPCs, the captives included (`allCampNpcs`). In `core/src/character/validate.ts` and `persistence/src/session-records.ts`, `isWanderState` and `hasWanderLogProof` get the residents and every captive. The camp must be validated before its rows are read, so in both session validators `isCamp` comes first. The scene check keeps the residents only.
2. **The week of the log.** `core/src/camp/invariants.ts`: `hasCampActionProof` also takes the city week. When the plan is guarded, the answer is word or scout, or the log holds `campGuard`, `campWord` or `campScout`, the week of the log must equal it. All three callers pass the week. **In `session-records.ts` call it only for `modern` records:** a player of an older ruleset has no action log yet, and without this 140 tests of old saves fail.
3. **Her bed.** `simulation/src/camp-move.ts`, `hasBed`: a room with `suiteRoles` is open only to a captive who has not joined and whose own home and room it is. The roles of others do not matter. The bed counts stay as they are.
4. **Boundary.** `simulation/src/npc-ntr-command.ts`: `NTR_BOUNDARY` for `leader` returns `UNKNOWN_LANE`.

No other file. My trial changed about 20 lines; all 6,909 unit tests passed and the first download was 248,598 B. Another failing test is a HOLD with its output.

Gates 1 to 7 in order at the final head, push, **report head and tree at once**.

## Then, at the same head

The long runs of the fix-1 brief ("At the same final head on TUF"), the timing alone, first download below 249,000 B. Packet in `docs/codex-handoff/carry-over/p7g-g1-local/fix-2/`, as described there; it covers fix-1, fix-1b and fix-2. Nothing from an earlier head is reused.

The rules of the fix-1 brief apply.
