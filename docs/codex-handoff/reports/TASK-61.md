# TASK-61 · PR #168 · P7-H H1 fix-1 · Independent G4 round 2

| Record | Value |
|---|---|
| Inspected head | `3ffe95ff7a89430a49a8ae37afc4b997b6af9800` |
| Tree | `3a1edcac3b526b8613ec2fd2389e05019bfa15f9` |
| Mailbox read and refreshed | `ff1b5a6059b1204991b67435b75c32c486657452` |
| Base / prior review | `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3` / `6db86a58f17e957ee232d9e853ecbe010f449081` |
| Binding plan | `879492f0df7311ec79004e39db32e6c4dbcd78a6`, points 19–23 |
| UTC / model / launch | 2026-12-27 · GPT-6 Codex · T3 Claude on TUF, same thread, protocol v1.6 |
| Result | FAIL. Clarification 23 preserves mismatched logs. Their use still depends on the outing roll and can block End Week. |

| Check | Independent result |
|---|---|
| TASK-60 1–4 | All five original edited-row cases rejected with matching weeks, including the variants with the required outing entries restored. All 44 valid/invalid boundary pairs agreed across live and full core guards, JSON Import and detached records. The clock variant of 4 remains open below. |
| 5 | Two women at 98 each received one Talk. Two cards opened. After Next Week, successive payments left only the second card, then neither, with 15,000 then 0 milli left. Correct per point 20. |
| 6 | Both readers use the validated catalog cap. Seed 1 missed on streets at bonus 60 and stayed at 60 across readers. Bonus 75 failed all readers. The tests pin values and the complete numeric path set. |
| 7 | v21 city keys in a talk npcId, a print from and a cohort id failed direct upgrade, Import and detached reconstruction. Opaque departed-person references passed. Source data stayed unchanged. All 72 v14–21 Character Life fixtures imported and the v21 city fixture upgraded. |
| Play and persistence | 20 seeds × 3 weeks, 300 point actions plus introductions and 60 End Week / Next Week pairs passed with synchronized logs. An open meeting beside three visits survived both save paths and allowed Introduce or expiry. |
| Roster | Seed 11, actual meeting and introduction, then prepared Affection 85. Same-week join, release and a simulated death record round-tripped at small roster and 99 → 100 → 99. At 100 with a spare bed got NPC_CAP. With one contract week left, r1 Live 20 retained her and 50 returned her through Next Week. |
| Scope and tests | Two commits, seven product files and nine PR-added test/support files. git diff --check against 6db86a58 exited 0. Sequence, salt, week and expected expiry changes follow the setups. The paired guard assertions now target the complete session, which includes the structural check. No weakened gameplay expectation found. The mismatch test at packages/core/src/wander/__tests__/invariants.test.ts:49–52 checks acceptance only. |

## Findings

Both findings concern imported or edited states. I found no normal-play route to a mismatched clock. Main accepts mismatched logs, confirmed with its v21 reader. Main has no wander commands or wander settlement. The failures below are H1-specific. The supplied fuzz initializes the log and city to the same week, so it does not cover this dimension.

### P2 · 1 · A mismatched log lets an empty outing spend a point and turns a meeting into EXECUTION_ERROR

`packages/simulation/src/npc-wander-command.ts:25–32,141–149,229–239`, `packages/core/src/wander/invariants.ts:27,41`

Use acquisition-fixture.ts town(seed) in week 1, set player.actions.week to 2, leave entries empty and issue GO_OUT streets with the current revision. Reproduced from v22 and after both JSON and detached v21 upgrades using the old player shape.

| Seed | Outing draw | Observed |
|---|---|---|
| 0 | 0.3990 | Success. The returned session has a goOut entry at seq 0 and bonus 15. |
| 9 | 0.2239 | EXECUTION_ERROR. The meeting needs a current-week outing and the proof sees no current entries. |

The caller's input stayed intact in both cases. The successful result still charges the point, contrary to point 23. Availability never checks the weeks. The same omission affects other point spenders. In town(9), set city week 2, leave log week 1 empty, and put one wander-fixture.ts woman() at Affection 90 in known. After reload, VISIT talk and PERSUADE to estate-2 independently returned EXECUTION_ERROR. Both succeeded with log week 2. The handlers write week 2 into a row also checked against log week 1.

**Fix.** Preserve legacy load acceptance. Check week agreement in shared availability before rolling or writing. Use an existing invalid-state refusal consistent with the brief. Cover both outing seeds and the two stale-log actions, asserting the refusal code and byte-identical state.

### P2 · 2 · End Week consumes a log that the new proof treats as absent

`packages/core/src/wander/invariants.ts:48–50,77–79`, `packages/simulation/src/npc-wander-week.ts:4,12–13,19–23,27–32`

Start town(9), city week 2, one known woman() from week 1. Both variants passed the core guards, Import and detached records. END_WEEK with expectedWeek 2 returned EXECUTION_ERROR.

* **Future empty log.** Set actions.week to 3, card true and suspicion 100. Ignoring the card calculates awayUntil 7 from the log. The new city week is 3, whose upper limit is 6. With log week 2, End Week succeeds with awayUntil 6. With log week 1 it succeeds but gives only through week 5.
* **Stale visit.** Leave log week 1, set awayUntil 4, suspicion 100 and card false. Add a done visit for her at seq 0. This also fails with goOut at 0 and the visit at 1. The proof counts zero current visits, while settlement sees a visit, skips the quiet decrease and opens a card during the restriction. I reproduced the failure on the original, the serialized/reloaded state and the detached rebuild for the first variant of this stale visit.

**Fix.** Use the actual closing city week for wander settlement, available as the new week minus one. Count visit and persuasion entries only when the log belongs to that closing week, consistently with the proof. Test stale and future logs with and without entries through End Week, Next Week and reload. This preserves point 23 without rejecting older saves.

## Upgrade cost

On a 100-resident v21 town populated with the base helper, 464,972 serialized characters, median of 11 timed calls after four warmups in Node 24.22.3, the isolated hasCityReference scan took 5.3 ms. Full v21 Import measured 72.9 ms here versus 21.2 ms on main, which reads v21 natively. The scan is a small part of a one-time migration. No legitimate generated legacy save was rejected in the sample. A custom identity exactly matching a reserved key is deliberately excluded by point 22.

## Limits

Independent checks used Node 24.22.3 with in-memory TypeScript transformation, workspace import resolution and unused type import elision. Completed probe scripts exited 0, including those printing the reproduced failures. Timing is local and indicative. Roster extremes, death records, contract expiry and edited saves used prepared states. I did not rerun Vitest, full smoke, CI, the 500-seed bot or TUF measurements. Review only, no product edits or merge.

VERDICT: FAIL
