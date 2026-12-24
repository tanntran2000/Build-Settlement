# TASK-39 · PR #160 · Independent G4 follow-up for P6-C C1

| Review | Evidence |
|---|---|
| Inspected detached head | `6250e5155c6e822dec4c1ad733cd4b60fa58f44b` |
| Tree | `c9975d0874be9349ab0720d5241069e3dddad7e5` |
| Main baseline | `e83a1512ce24fe08d85aaab5c0a4754d6d46a748` |
| Mailbox read | `3f72f665068d99c212a8eebcb05bbd29b2e4e320` |
| Reviewer | GPT-6 Codex Cloud · 2026-12-24 UTC · T3 Claude on TUF · resumed TASK-37/38 thread under v1.6 |

| Independent check | Main | PR head |
|---|---|---|
| Standalone END_WEEK then NEXT_WEEK, no expiring values | Both succeed | Both succeed |
| Perfume, mark, or both expiring at week 2 | All 3 return an invalid roster, then INVALID_STATE | Same 3 failures |
| All combinations including the three C1 values | New fields unavailable | All 31 nonempty combinations fail on the standalone path |
| Character Life using the same file-round-tripped states | 4/4 valid rosters and successful transitions | 32/32 valid rosters and successful transitions |
| Tracked source references to executeWorldNpcCityCommand outside its definition | Nine test files | Same nine test files |
| In-memory Vite production builds | Rollup removed the standalone export | Rollup removed the standalone export |

## Decision for the whole PR

PR #160 passes independent G4 review at the head above. This supersedes the blocking assessment in TASK-38. I previously treated acceptance by the NPC-world load helper as enough evidence of a gameplay route. The base comparison and the application bundles show why that conclusion was too broad. The P2 remains reproducible through a direct simulation API call and belongs in a separate repair.

On both revisions, TileManagement.svelte:93,139 sends End Week to executeCharacterLifeCommand. character-life-command.ts:110,164 uses applyWorldNpcCityCommand and then runs the interaction step. npc-interaction-week.ts:89 invokes runBodyStep. The UI load helpers prepare snapshots. They do not dispatch the standalone week command. I also checked indirect access through the simulation barrel. In both builds, Rollup listed executeWorldNpcCityCommand in removedExports for world-npc.ts, retained executeWorldNpcCommand, and emitted no reference to the standalone week command across ten JS chunks.

C1 adds three more triggers for direct callers, including loveGain with a current love dose. I found no new player-facing failure. The Character Life expiry fix covers all tested combinations. TASK-38's checks of the TASK-37 legacy, shelf, gear, Hospital and record findings still apply to this unchanged tree. The hand-edited item sale remains nonblocking for the reasons recorded there. No outstanding C1 blocker remains.

## P2 · Separate follow-up for the standalone simulation API

`packages/simulation/src/world-npc.ts:66–71` and `packages/simulation/src/world-npc-apply.ts:14–20` advance the city and copy the roster without expiring its values. Main already creates perfume and marks through npc-care-command.ts:78 and npc-body-week.ts:14–17,66,75.

Reproduce with town(42), one estate-2 resident via populate, week 2, aligned action week and the corresponding shelf on v20. Set rose perfume or an armpit scratch with untilWeek 2. Serialize and deserialize the Character Life state, take city, outside, npcs and bonds, and verify isNpcWorldSessionState. Call executeWorldNpcCityCommand with END_WEEK, expectedWeek 2 and the current revision. It succeeds, but isWorldNpcList fails at week 3 and NEXT_WEEK with the returned revision fails. The same inputs advance via Character Life.

Either retire standalone week advancement or settle all expired values in the standalone wrapper and check the result before returning success. Preserve Character Life's settlement order. Cover both legacy and C1 values with a two-command regression.

## Limits

The two-revision Node assertions and in-memory Vite builds exited 0. Builds used the same installed dependencies and revision-specific source aliases. I did not exercise external consumers, run browser smoke or repeat the full suite. TASK-38 ran 512 focused tests at this exact head. This review authorizes no merge.

VERDICT: PASS
