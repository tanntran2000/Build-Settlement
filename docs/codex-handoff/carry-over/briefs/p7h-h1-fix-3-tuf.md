# P7-H PR H1, fix-3: same Builder thread "P7-H H1", same branch

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and a normal push to `feat/wander-rules` (PR #168).**

**Authority.** Tân, 2026-12-27, verbatim: "Duyệt sửa H1 lượt 3". Binding: plan at `docs/p7-npc-design` `237b6ae0b84b0225d8ed9111b44bb537a5ae331c`, point 24. Reasons: `reports/TASK-62.md`, `reviews/TASK-62.md`.

**Start:** head `73982a60892eda286e60483e9c0fd25d1ce3b97e`, worktree `p6c-c1`, clean.

## Steps

M is `Number.MAX_SAFE_INTEGER`. City week and log week are equal in every case.

1. **RED commit** `test: deadlines at the end of the number range (H1 fix-3)`, in the test files of this PR:
   - End Week with an open card at M − 4 (`awayUntil` M, passes already), M − 3, M − 2 and M − 1: succeeds, `awayUntil` M; control without a card;
   - `ANSWER_HUSBAND` `backOff` at M − 3 (passes already), M − 2 and M − 1: `awayUntil` M;
   - `PERSUADE` refused at M − 1: `askFrom` M;
   - gift of a peach and a strawberry lipstick at M − 1, and a peach print from a visit at M − 1: `untilWeek` M;
   - each result passes the core guard and Import.
   Check the expected numbers against the catalog; where one differs from this list, the catalog and the rule of point 24 win, and the report says so.
2. **GREEN commit** `fix: cap wander deadlines at the last safe week`: `Math.min(Number.MAX_SAFE_INTEGER, …)` on the four expressions in `npc-wander-command.ts` (lines 117, 136, 174, 193) and the one in `npc-wander-week.ts` (line 13). Nothing else.
3. Files: these two product files and test files of this PR. A test of `main` that turns red is a HOLD.
4. Run `p7h-h1-fuzz-4.test.ts.txt` (as `packages/simulation/src/__tests__/zz-high.test.ts`, `C_FIRST=1 C_MS=30000 C_OUT=<file>`) once: `found` must be empty. Do not commit it.
5. Gates 1 to 7 at the exact head, then push. Afterwards the first download at the same head. No bot and no timing run: nothing changes in ordinary weeks.

## Delivery

`docs/codex-handoff`, `carry-over/p7h-h1-local/fix-3/`: a short report and `SHA256SUMS.txt`. The rules of the RED and GREEN brief (`dc092e71`) stay in force, AGENTS §4 included.
