# TASK-53 · follow-up · PR #164 · is there a design that ends this class of findings?

- **Kind:** follow-up to `reports/TASK-52.md` (`4270b8eb`). A question about design, not a review and not a release. Nothing is merged, pushed to a product branch or changed on the PR.
- **Asked by:** the owner (Tân), verbatim: "hỏi Codex xem có hướng giải quyết ko?"
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/164, head `d92716669556efa19f679caec40ef5899620df2c` (tree `d579bbd75f7343046a8cadaa4b58f6d228c144be`), base `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Plan:** `docs/superpowers/plans/2026-12-25-end-week-speed.md` at `27c981834825f21483542e3e1896221f8dc6d6eb` on `docs/p7-npc-design`.
- **Thread:** the same thread as TASK-49 to TASK-52 (`6b2e4687-791c-83ee-bfe3-48251112208d`).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-53.md`, and the patch of your best trial as `docs/codex-handoff/reports/TASK-53.patch`.

## The problem

Four reviews failed on one subject: the command checks the caller's object, reads it again later, and an object that answers differently gets something else through. TASK-52 is reproduced. Each fix closed the case that was found, and the next review found another one. Without a design that ends the class, the Orchestrator recommends closing the PR.

## The question

Is there a small design that

1. makes the whole class impossible, by an argument and not by a list of cases, on `executeCharacterLifeCommand`, `executeWorldNpcCommand` and `executeWorldNpcCityCommand`;
2. never gives a hostile object more than `main` gives it;
3. gives plain data the same `next`, report, error code and unchanged input as `main`;
4. keeps End Week at least 15 % below `main` for 100 NPCs in all three timing cases of `carry-over/end-week-speed-local/delivery/fix-3-timing/end-week-timing.mjs`?

"No" is a full answer. Please do not stretch for a yes: the gain is 5 to 8 ms, and `main` already meets the limit of 50 ms on the owner's PC.

## What Claude measured, and one idea that is not measured

- One **more** `structuredClone` of the session after the first check in `executeCharacterLifeCommand` refuses every hostile case tried, because it throws on a `Proxy`. It costs the whole gain: 0 to 5 % slower than `main` in the cloud, while the head is 15 to 17 % faster. "End Week makes no extra copy" then counts 19 instead of 18.
- **Idea:** do not add a copy, **move** the ones that exist. `applyWorldNpcCityCommand` clones NPCs, bonds and outside after it has used them, `character-life-command.ts` clones player and profiles, `tile-trial-apply.ts` clones the city. If each of these were taken once at the entry, before anything reads the values, and everything after worked on that copy alone, the count could stay at 18. Open points: the order of refusals (S_F05), records that stand in two places (S_F03), code that compares the state before and after the week, direct callers of the three commands, and whether the checks must run on the copy instead of the input.
- Your own suggestion of TASK-52 (one dense snapshot of the roster from its own descriptors) closes the found case. Does it end the class, or only this case?

You are free to propose something else.

## What to deliver

1. A clear **YES** or **NO** to the question, with the argument for point 1: which read is the last one of the caller's object, and why nothing after it can depend on the caller.
2. For a YES: the files and rough size, each existing test that would change and why, the behaviour that differs from `main`, and the risk. A trial in your container is welcome: run the unit suite, your probes of TASK-49 to TASK-52 with the switch at each read on `main` and on the trial, and the timing script on `main`, the head and the trial in turn. Report failures as they are.
3. For a NO: what stands in the way.
4. Your recommendation: do it, or close the PR.

Any change of scope, tests or thresholds is the owner's decision; do not start it. End the report with one line, `ANSWER: YES` or `ANSWER: NO`.
