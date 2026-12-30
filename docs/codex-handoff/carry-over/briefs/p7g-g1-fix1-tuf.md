# P7-G PR G1, fix-1 after TASK-73: RED and GREEN in one run

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, **same thread "P7-G G1"**.

**Released: RED, GREEN, gates 1 to 7 and a normal push of `feat/camp-rules` (PR #172).**

**Authority.** First review FAIL, fixes inside the approved scope: Tân's standing approval, and "Duyệt file và test G1" (2026-12-30). The decisions are in the plan, "Clarifications after G1 Step 0", **point 9**, on `docs/p7-npc-design`. No number, text or approved expectation changes.

**Base:** `7d1af185dae0abf4dacca9b4dda2dedc6065fbd2`, worktree `p6c-c1`, clean.

## RED

Apply `p7g-g1-fix1-tests.patch` (beside this file) with `git apply --index`. It adds `packages/simulation/src/__tests__/camp-fix1.test.ts` and `packages/persistence/src/__tests__/camp-fix1.test.ts`, and gives the captive of the fixture in `camp-state.test.ts` the lane every captive has. Run `npx vitest run camp-fix1 camp-state`: **27 fail, 24 pass**. Commit `test(core): …`.

## GREEN

Commits `fix(core): …`, `fix(simulation): …`, `fix(persistence): …`. One root fix for each point:

1. **Lane.** `core/src/world/npc.ts`: an NPC with `raiders` null has no lane `leader`. `core/src/camp/invariants.ts`: a held row needs it.
2. **Her things.** `simulation/src/camp-move.ts`: on capture `returnEquippedToStorage`; when it returns nothing, leave `items.equipped[npcId]` as it is. On a sale `settleDepartingEquipment`. A captive is then a valid owner in the live validator (`core/src/character/validate.ts`), in both ownership checks of `item-command.ts` and in the item rows of `persistence/src/session-records.ts`. The commands EQUIP and UNEQUIP still know only the Player and the NPCs at home (`ITEM_UNKNOWN`). In `session-records.ts` read the captives' ids defensively: a missing or damaged camp record must keep the first fault it names today.
3. **Release.** `releaseSocietyWorkers`: the people left over are garrison minus (workers after the release minus the guards who are out). Drop a garrison row that becomes empty.
4. **Odds.** `character-life-command.ts` takes `rescueFacts` from the opening session and its answer and hands it to `runCampWeek` and `resolveCampAnswer`. Direct calls without it keep working.
5. **Contract.** One helper in core, used by the command and by the validator of a saved attack answer: notice `renewal`, or a servant with `weeksLeft` 1 or less.
6. **Stress.** `runNpcLifeWeek` gets the id of the leader; her Stress is that of a working week, once, also when she has a post.
7. **Saves.** In the NPC validator: `homeWeek` ≤ city week, `wornOutUntil` ≤ city week + `events.men.wornOutWeeks`. In `isCamp`: `plan.week` and `event.week` equal the city week; `nextPlanWeek` ≤ city week + 1 + `kidnap.waitWeeks` (a release in Planning sets exactly that); `quietUntil` ≤ city week + `leader.execute.quietWeeks`; a held row is not inside, no patient, healed 0, `mistreated` ≤ city week − its week; an answer needs Planning and someone held, word and ransom someone who has not joined, scout a camp not fully scouted. `camp.call` stays as it is. A guarded plan needs its `campGuard` entry with her id in `player.actions.entries`, word and scout theirs; one function in core, called by the live, the saved and the stored-record validator.
8. **Sale.** Only those with `joined`, in the command (`INVALID_COMMAND`) and in the validator.

Changed product files, and no others: `core/src/camp/invariants.ts`, `core/src/character/validate.ts`, `core/src/world/npc.ts`, `persistence/src/session-records.ts`, and in `simulation/src/` `camp-command.ts`, `camp-move.ts`, `camp-rescue.ts`, `camp-week.ts`, `character-life-command.ts`, `item-command.ts`, `npc-life-week.ts`, `society-facilities.ts`. My trial needed about 45 changed lines. No existing test changes besides the fixture above; another failing test is a HOLD with its output.

Gates 1 to 7 in order at the exact final head, then push.

## At the same final head on TUF

Start these after the push, independent runs at the same time, the timing alone:
- guard bot, 104 weeks, 0 violations: 500 seeds × 2 difficulties ordinary, and the same with `GUARD_BOT_CAMP=1`, with the counts of kidnaps, answers, attacks won and lost, ransoms, joined and sold;
- the switched-off sameness against `main` (3 towns × 40 seeds × 30 weeks);
- End Week against `main`, median below 50 ms; the 100-NPC save ≤ 1,048,576 B;
- first download below 249,000 B (my trial: 248,339 B).

The browser specs run in the cloud. **Report the pushed head and tree at once, before these runs,** so that the cloud can start.

## Delivery

`docs/codex-handoff/carry-over/p7g-g1-local/fix-1/`: a short `packet.md` (head, tree, commits, RED and GREEN counts, gate exits, changed files, bot, sameness, timing, download), short logs and `SHA256SUMS.txt`. No email address, local path, secret or file over 5 MB.

## Rules

As in the first G1 brief: adult women only, nothing sexual happens to a captive; never amend, reset, stash, clean, force-push or merge; one correction of your own tooling without a HOLD; AGENTS §4 applies.
