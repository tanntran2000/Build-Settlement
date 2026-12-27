# P7-H PR H1, fix-1: same Builder thread "P7-H H1", same branch

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Release: RED, GREEN, gates 1 to 7 and a normal push to `feat/wander-rules` (PR #168).**

**Authority.** An in-scope fix after a review FAIL, under Tân's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". Binding: plan at `docs/p7-npc-design` `879492f0df7311ec79004e39db32e6c4dbcd78a6`, section "Clarifications after TASK-60" (19 to 23); reasons in `reviews/TASK-60.md` and `reports/TASK-60.md`.

**Start:** head `6db86a58f17e957ee232d9e853ecbe010f449081`, worktree `p6c-c1`, clean.

## Steps

1. **RED commit** `test: edited saves of wandering women (H1 fix-1)`, seen failing at the start head:
   - each limit of 19, last valid and first invalid, in the core guard, Import and the detached rows, added to `limitCases`. The report's reproductions of findings 1 to 4 are among them;
   - `bonusCap`: an empty outing at the cap stays at 60, and the approved numbers of `npc-wander.json` are pinned one by one;
   - v21 with a city key in a log entry's `npcId`, a print's `from` and another `id` is refused, source unchanged; an old departed id that is no city key still loads.
   - Green from the start and noted so: two women at 98, one Talk each, two cards after End Week; both are answered on their own.
2. **Starting states.** In the new test files of this PR many states have `npc_w1_city_0` in week 1 with an empty log; 19 makes them invalid. Give them a valid start (a `goOut` entry in the log, or week 2). Counts, salts and `seq` may follow from that; no assertion becomes weaker and none is removed.
3. **GREEN commit** `fix: wandering women agree with the week's log`. One readable function for the limits of 19, in `core/src/wander/invariants.ts`, called by the session guard and by the detached rows. No new command refusal, no new text. `npc-wander-week.ts` needs no change.
4. Files: only product files and new tests that this PR already changes. An existing test of `main` that turns red is a HOLD with its output; in a trial of 19 in the cloud none did.
5. Beside this brief: `p7h-h1-fuzz.test.ts.txt` (edited saves against every command) and `p7h-h1-court.test.ts.txt` (a bot that courts). Run each once in the worktree's simulation tests under a `.test.ts` name, settings in their first lines, about a minute in 4 processes; expected: `found` and `bad` empty. Do not commit them.
6. Gates 1 to 7 at the exact head, then push. Afterwards at the same head: 40 bot seeds × 104 weeks, End Week with 100 NPCs and three known women against `main`, first download. No new 500-seed run.

## Delivery

`docs/codex-handoff/carry-over/p7h-h1-local/fix-1/`: a short report and `SHA256SUMS.txt`. The rules of the RED and GREEN brief (`dc092e71`) stay in force. AGENTS §4: a second failed round on one subject is a HOLD.
