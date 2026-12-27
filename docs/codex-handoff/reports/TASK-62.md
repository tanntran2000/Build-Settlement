# TASK-62 · PR #168 · P7-H H1 fix-2 · Independent G4 round 3

| Record | Value |
|---|---|
| Inspected head | `73982a60892eda286e60483e9c0fd25d1ce3b97e` |
| Tree | `23e6a1f28282d691c0b1e08c12449aa8de81b343` |
| Mailbox read and refreshed | `8b5cfcd15aa708ec6db0843d7398d9e762da9df6`, descendant of `3d7e0903d79cd1df73e44929925857b9529b4d3d` |
| Base | `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` |
| Plan and spec | `97983bdae51294f2e5d08f4abb90ff40c61f86d1`, corrected point 23 |
| UTC / model / launch | 2026-12-27 · GPT-6 Codex · T3 Claude on TUF, same thread as TASK-60 and TASK-61, protocol v1.6 |
| Decision | Both TASK-61 findings closed. FAIL on one separate P3 under check 3, limited to edited saves near the safe-integer limit. |

| Check | Independent results at this tree |
|---|---|
| TASK-61 finding 1 | Seeds 0 and 9, city/log weeks 1/2, 3/2 and 3/4, empty or Talk log, v21 and v22. All 24 inputs loaded identically through Import and detached rows and passed both core guards. All 240 command calls returned STALE_COMMAND with the specified message and unchanged bytes. Staleness also preceded a pending refusal or exhausted points. |
| TASK-61 finding 2 | City week 2 with log 1 or 3. All 16 combinations of offset and known, meeting, goOut, visit, persuade, open card, away with visit, or away with outing and visit failed live and full core guards, Import and detached rebuild. Source bytes unchanged. All 24 permitted cases above resynchronized on End Week, passed Next Week and allowed GO_OUT. |
| Legacy and synchronized controls | All 72 historical Character Life fixtures from v14–21 imported with empty wander and no wander actions. All 44 paired boundary cases from limits.ts agreed across both guards, Import and records. |
| Normal play and report phase | 12 seeds × 3 weeks, 180 point actions plus introductions. All 36 report states had matching weeks, rebuilt identically from detached rows and advanced through Next Week to reloadable Planning. No normal mismatch found. |
| Scope | Compared with `3ffe95ff`. Two commits, two product files and additions in two PR test files. No assertion removed. git diff --check exited 0 against both previous head and base. |

## P3 · An accepted high week overflows wander deadlines before the city clock runs out

`packages/simulation/src/npc-wander-week.ts:13`, `packages/simulation/src/npc-wander-command.ts:174,193`, `packages/core/src/wander/invariants.ts:13,75–81`

**Reachability and impact.** Edited saves only in practice. The two clocks agree. The game accepts a safe week but writes an unsafe future deadline and fails final validation with EXECUTION_ERROR. I reproduced this after JSON export and reload, with identical detached reconstruction. The failed commands preserved the original session. This is in H1's deadline arithmetic, outside the two fix-2 edits but covered by TASK-62 check 3.

**Reproduction.** Let M = Number.MAX_SAFE_INTEGER (9007199254740991). Use town(9) from acquisition-fixture.ts, set city.world.week and player.actions.week to W, keep the log empty and put one woman(W) from wander-fixture.ts in known. Set card true and suspicion 100. Use the current revision and expectedWeek W.

| W | Action | Observed |
|---|---|---|
| M − 4 | END_WEEK, unanswered | Success, awayUntil M |
| M − 3 | END_WEEK, unanswered | EXECUTION_ERROR because W + 4 exceeds M even though W + 1 is safe |
| M − 1 | ANSWER_HUSBAND backOff | EXECUTION_ERROR on the four-week restriction |
| M − 1 | PERSUADE to estate-2, fresh town(0), woman(W) with Affection 90 and no card | Draw 0.4417 takes the refusal branch. W + 2 exceeds M and the command returns EXECUTION_ERROR instead of recording the result. |

**Comparison.** At M − 3, M − 2 and M − 1, main imported the equivalent v21 town and completed End Week. This head also completed it with empty wander or just the card cleared. At M itself main already fails to advance the clock. That last case is inherited and excluded from the finding. Main has neither husband nor persuasion deadlines.

**Suggested fix.** Bound future deadlines to the representable clock horizon with safe arithmetic before adding offsets. For inclusive restrictions use the offset of weeks minus one directly. For an unrepresentable retry date, preserve the wait through the last playable week or preflight the action with an explicit refusal. Check the analogous lipstick and print calculations at npc-wander-command.ts:117,136. Pin the last safe and first overflowing cases, including the no-card control. Keep ordinary durations and legacy load acceptance unchanged.

## Clock and persistence review

New games use the city's start week at `packages/core/src/character/session.ts:126,134`. The v15 conversion creates the log from the saved week at `packages/persistence/src/upgrade-v15.ts:56`. Later migrations preserve the log, and upgrade-v21.ts:10–13,48–50 excludes new actions and supplies empty wander. No legitimate pre-v22 source for those actions or acquaintances was found.

The city advances into report at `packages/simulation/src/tile-trial-week.ts:119`. Character Life passes that advanced week to interactions at character-life-command.ts:179,187. npc-interaction-week.ts:108 replaces the closed log before publishing the report. Next Week retains the synchronized log. Portable report export failed on both main and head as designed. The UI serializes before storing at `packages/ui/src/character-life-session.ts:69–77`. Direct detached report rows are a distinct case. Main rebuilt its own v21 report rows and head rebuilt its own v22 report rows. A raw v21 report passed directly to the new detached reader failed the planning-only migration. I found no ordinary UI path that stores such a checkpoint.

**Point 19 interaction.** The explicit early return in the fix-2 brief and corrected point 23 takes precedence here. With a current-week city resident or departure, deleting the outing log fails all readers when the weeks match. Changing the empty log to another week then passes all readers if no known woman or meeting remains. I verified both variants from seed 11 after a prepared join and release. End Week succeeded in each. This relaxes the point 19 outing proof for these edited inputs. I counted it as the specified exception, not a separate failure.

## Limits

Independent Node 24.22.3 probes ran against the detached tree with in-memory TypeScript transformation, workspace resolution and unused type import elision. Completed probes exited 0, including scripts that printed the command failure codes above. I did not rerun Vitest, the supplied fuzz campaigns, CI, full smoke or the 500-seed guard bot. The boundary finding does not imply a normal-play failure. No code changes or merge.

VERDICT: FAIL
