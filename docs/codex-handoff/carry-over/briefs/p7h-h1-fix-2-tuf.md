# P7-H PR H1, fix-2: same Builder thread "P7-H H1", same branch

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and a normal push to `feat/wander-rules` (PR #168).**

**Authority.** The subject "edited saves" failed review twice, so the owner was asked under AGENTS §4. Tân approved this fix on 2026-12-27, verbatim: "Ok làm đi". Binding: plan at `docs/p7-npc-design` `97983bdae51294f2e5d08f4abb90ff40c61f86d1`, point 23 as corrected. Reasons: `reports/TASK-61.md`, `reviews/TASK-61.md`.

**Start:** head `3ffe95ff7a89430a49a8ae37afc4b997b6af9800`, worktree `p6c-c1`, clean.

## Steps

1. **RED commit** `test: logs of another week (H1 fix-2)`:
   - log week one below and one above the city: refused by the core guard, Import and the detached rows with a known woman, with an open meeting, and with each of the entries `goOut`, `visit` and `persuade` alone;
   - the same two weeks with an empty `wander` and an empty log, and with one `talk` entry, still load, also from v21;
   - from such a save each of the five commands is refused with `STALE_COMMAND` and the session stays byte-identical; `GO_OUT` on seeds 0 (empty outing) and 9 (meeting). For the four others the availability functions may be asked directly on an in-memory state;
   - End Week and Next Week from such a save succeed, the log then has the city's week, and `GO_OUT` works;
   - both variants of finding 2 are refused at load.
2. **GREEN commit** `fix: wandering needs this week's log`:
   - `hasWanderLogProof`: with another week it returns true only for no known woman, no meeting and none of the three actions; the rest of the function then works on this week's log alone, so its two week checks go;
   - `planning()` in `npc-wander-command.ts`: another week is `STALE_COMMAND` with `ACQUISITION_MESSAGES.STALE_COMMAND`, before the check of a pending refusal and of points. `GO_OUT` and `ANSWER_MEETING` with a wrong revision answer as before.
   - `npc-wander-week.ts` needs no change.
3. Files: these two product files and new test files of this PR. A test of `main` that turns red is a HOLD; in the cloud none did.
4. Run `p7h-h1-fuzz-2.test.ts.txt` once as before, about a minute in up to 4 processes. Expected: `found` empty, or only `NPC_ACTION date` and `NPC_ACTION intimacy` with `EXECUTION_ERROR`, a case that `main` has too and that stays out of this PR. Do not commit it.
5. Gates 1 to 7 at the exact head, then push. Afterwards at the same head: 20 bot seeds × 104 weeks and the first download. No timing run: End Week does not change.

## Delivery

`docs/codex-handoff/carry-over/p7h-h1-local/fix-2/`: a short report and `SHA256SUMS.txt`. The rules of the RED and GREEN brief (`dc092e71`) stay in force, AGENTS §4 included.
