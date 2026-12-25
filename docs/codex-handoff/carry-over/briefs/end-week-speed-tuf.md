# Orchestrator release: faster End Week, new Builder thread "End Week speed"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release:** RED, GREEN, gates, timing and push in one turn. You write the code; there is no draft patch.

**Binding document:** plan `docs/superpowers/plans/2026-12-25-end-week-speed.md` on `docs/p7-npc-design` at `47946f8edb51cc29dba0f7caaefae5e60c0323a5`. Read all of it. It holds the files, the interfaces, the tests and the reasons.

**Authority (Tân, 2026-12-25), verbatim:** "Duyệt tăng tốc End Week", given to variant A of that plan.

**Base:** `main` at `49a294090c3bef92bfc2778b3f812ea4ab4c9601`, tree `1d913236875ef593be7821d8c810b280a533e94a`. Branch `feat/end-week-speed`.

**Allowed files, nothing else:**

- product: `packages/core/src/domain/canonical-state.ts`, `packages/simulation/src/world-npc-apply.ts`, `packages/simulation/src/npc-life-week.ts`, `packages/simulation/src/society-week.ts`;
- tests: `packages/core/src/domain/__tests__/canonical-state.test.ts`, `packages/simulation/src/__tests__/end-week-checks.test.ts`.

**Existing tests that may change, nothing else:** C3_F02, the first half of C3_F09, and "End Week makes no extra copy". Any other existing test that fails is a HOLD, with the list of all of them in one packet.

## Steps

1. List the worktrees. Reuse the one of C4 when it is clean and its commits are in `main`: new branch from the base, `npm ci`. If it is not clean, say so and stop. Delivery folder `<T3>/local-drafts/end-week-speed/`.
2. **Baseline first, before any edit:** run `end-week-timing.mjs` (as in `carry-over/p6c-c3-local/`) twice on the base. Keep the result hashes of the three cases.
3. **RED:** tests of Tasks 1 and 2. A missing `copyData` may make the whole file fail; then record C3_F02, C3_F09 and the clone count separately, so that each is seen failing for its own reason. Commit `test: one read of the keys and a plain copy`.
4. **GREEN:** product code. Run the two test files, then all `core` and `simulation` tests, then gates 1–7. Commit `perf: read the keys once and copy game data directly`. **Push at once** after the gates. Never force, never amend a pushed commit.
5. Timing at the pushed head twice, with nothing else running. Report the medians beside the baseline. The three hashes must equal the baseline; a difference is a HOLD.

In the cloud trial the clone count was 7 for three NPCs, and 5,732 of 5,735 tests passed with only the three named tests failing. Those are trial numbers; report what you measure.

## Points to watch

- `hasWeeklyKeys` must refuse a record with the right number of keys and one wrong name, in both modes. Keep the answer for a key list with a hole.
- `copyData` gives new objects at every depth, makes a record without a prototype an ordinary one, and keeps an own `__proto__` key as an own key.
- The validation before and after a command stays complete. No cache, no skipped check.
- `character-life-command.ts` and `tile-trial-apply.ts` keep `structuredClone`.

## Rules

- No browser run and no full smoke on TUF. Do not open the PR; the Orchestrator does it after the Tester pass.
- Report and delivery files into `docs/codex-handoff/carry-over/end-week-speed-local/delivery/`, without email addresses or secrets.
- Decide by Git trees and commits, never by raw file hashes.
- A mistake in your own helper scripts, paths, typing or a test's starting state may be corrected once without a HOLD; note it. A push that stops on the network may be repeated; then check the remote head. Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). When you ask Tân something, ask in Vietnamese.
