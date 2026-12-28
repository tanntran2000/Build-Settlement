# P7-F PR F1: release after HOLD 2, same Builder thread "P7-F F1"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Owner's release (Tân, verbatim, 2026-12-28): "Cho sửa thêm test F1".** Recorded in the plan (paragraph "More existing tests in F1"). Stopping was right, and the type check in one round was good work.

**What it allows:** `law-week.test.ts`, `fixtures/p7e-e2-path-diff.ts`, `guard-bot.test.ts` (:229, :231, 67 to 68), and every other existing test, browser tests included, that fails **only** because of `postLead`, `garrison`, the ruleset number or `SET_POST_LEAD`. It may add, set or take away exactly these fields. No number, digest, message or result changes. A test that fails for another reason is a HOLD; read the difference before you decide which it is.

I read the 22 failures. My reading, to check, not to trust:

| Test | Cause | Change |
|---|---|---|
| `craft-week-replay` (3) | `garrison` in the city digest; `items` and `reports` already equal | leave `garrison` out before both digests (`city`, `priorCity`); the digests stay |
| `law-week` | `garrison` only | take it out beside `rulesetId` and `laws` |
| `npc-ntr-week` baseline (4) | `v18Projection` keeps the new fields | `withoutV23(state)` there |
| `npc-ntr-behaviour` checkpoint | four posted NPCs without a lead | `postLead` true for the four in `behaviourCheckpoint`; the assertion of 4 different posts stays |
| `mansion-training`, `npc-care-command` (3) | the test reads `members` of a building without a team | assert that `posts` has no such entry, then read the old value where a team exists; a missing team means bonus 0, as before |
| `npc-interaction-imports`, `v18-load` | the forged save still says 22, so it is refused as old | encode 23; the expected `INVALID_SAVE_STATE` stays |
| `session-records` v12, `upgrade-v21` (4) | an old save built from a current one keeps the new fields | `withoutV23` in the builder |
| `upgrade-v19` | the city-only save keeps `garrison` | take it out for a save without a life session too |
| `guard-bot-self` | the bot part is not written | F1.3 |

**Order:** these first, then the whole unit suite again, so that a second layer shows at once. Fix all of one kind together; the limit of two rounds counts for one kind, not for each file. Then go on with the brief at `334907bd` from step 3 (GREEN commits, guard bot, gates 1 to 7, push, long runs).

In the delivery: a list of all existing tests changed outside §2 of the Step 0 packet, with one line each on what and why.
