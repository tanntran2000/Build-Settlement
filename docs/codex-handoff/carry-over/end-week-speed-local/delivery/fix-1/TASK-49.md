# TASK-49 · Independent G4 review of PR #164

| Field | Value |
| --- | --- |
| Inspected detached head | `9bdf30d2d7facc684d7d331793ac87e53e635bd9` |
| Tree | `a02bd4b8c48edbc163d4d28e0dd2c0f358639885` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `9ded91df36d98154a0503469bad254a8b9937185` |
| Date and launch | 2026-12-25 UTC · GPT-6 Codex Cloud · T3 Claude on TUF · protocol v1.6 |
| Authority | Review only. Plan at `47946f8edb51cc29dba0f7caaefae5e60c0323a5` and mailbox release `carry-over/briefs/end-week-speed-tuf.md` |

| Check | Independent result |
| --- | --- |
| Scope | Two commits, six allowed files, +144/−40. Only the three allowed existing tests changed. No dependency, CI, timeout or threshold changes. |
| Unit suite | Node 24.22.3, locked npm install, `npm test` exit 0. All 5,743 tests in 239 files passed in 56.98 s. |
| Key checks | 160 base/head comparisons matched across both modes, including wrong names, repeated expectations, holes, integer order, null prototype, own __proto__, symbols, hidden fields and an accessor with zero getter calls. |
| Commands and imports | Reviewed key-check uses in command and persistence paths. No ordinary-data partial change identified from the single key read. Tile commands recheck the spread command and text imports parse into owned data. Direct world-city output can escape invalid through the new copy path below. |
| Copies | A loaded one-NPC town gave matching JSON for SET_WORKERS and END_WEEK. With a null prototype explicitly set on a loaded outside tile, End Week next-state JSON SHA-256 matched on both revisions (`ecb245525904cc180661f640e03e919802f8107b04b7b3d48356b7378a0c7f5c`). Shared references and array proxies failed separate probes. |
| Atomic failure | A throwing hobbies array map during copying and a recovery counter overflow during End Week each returned EXECUTION_ERROR with unchanged input JSON. For overflow, set working false, stress 0 and history.counters.recovered to Number.MAX_SAFE_INTEGER on one populated NPC. |
| New assertions | S_C01 catches changed values and key order, S_C02 shallow or frozen copies, S_C03 lost −0, undefined or prototype handling, S_C04 retained input objects, S_K01 count-only checks and S_K02 changed hole semantics. The fixtures miss the cases below. |

## Findings

### P1 · A city command can return an invalid outside world

`packages/core/src/domain/canonical-state.ts:50`, `packages/simulation/src/world-npc-apply.ts:21` and `packages/simulation/src/world-npc.ts:70-71`

Take the four fields city, outside, npcs and bonds from `town()` in the simulation acquisition fixture. Wrap the actor array as follows.

```js
outside.actors = new Proxy(outside.actors, {
  get(t, k) { return k === '0' ? 'wrong' : t[k] }
})
```

Run `executeWorldNpcCityCommand({city, outside, npcs, bonds}, {type:'SET_WORKERS', tileId:'field-1', workers:1, expectedRevision:city.revision})`. The input passes because readDenseArray reads descriptors. Base refuses with EXECUTION_ERROR. Head maps indexed values and returns success, yet `isWorldSessionState({city:r.next.city, outside:r.next.outside})` is false. The proxy never changes its keys. The invalid returned state exceeds the approved proxy exception.

Copy dense entries from their own data descriptors into a fresh array. Check the detached outside snapshot against the world invariant before returning it, using the existing planning-city technique for report phase. Add the direct command regression.

### P1 · Returned NPC data can still belong to the caller

`packages/core/src/domain/canonical-state.ts:50`, `packages/simulation/src/world-npc-apply.ts:19` and `packages/simulation/src/npc-life-week.ts:18`

Use `const s = town()`, then `populate(s, ['estate-2'])`. Set `const life = s.npcs[0].life` and wrap its hobbies.

```js
life.hobbies = new Proxy(life.hobbies, {
  get(t, k, receiver) { return k === 'map' ? () => receiver : t[k] }
})
```

The live session validates. Run END_WEEK with current week and revision or SET_WORKERS as above through executeCharacterLifeCommand. Base refuses. Head succeeds in both cases with `r.next.npcs[0].life.hobbies === life.hobbies`. Writing an element through next changes the original session. Even the second life copy calls the supplied map.

Allocate a plain array explicitly and recursively copy each dense data entry. Avoid invoking input methods or array species. Extend S_C04 to assert disjointness for this case on both commands.

### P2 · Splitting ordinary shared records changes End Week acceptance

`packages/core/src/domain/canonical-state.ts:51-57` and `packages/simulation/src/society-week.ts:183`

Use a fresh `town()` (default seed 42). Set `const soc = s.city.society` and `soc.debtPressure = soc.classes.bound`. Both records start with the same four zero values. No proxy or accessor is involved. Both live validators accept. Run END_WEEK at the current revision and week. Base returns EXECUTION_ERROR because the debt update also changes bound counts and fails population conservation. Head succeeds with debt pressures 12/0/20/20 and bound counts still zero. The new recursion independently allocates each occurrence of the same record. This changes the outcome outside the approved exception.

Preserve reference identity within each original clone boundary using a per-copy object map. Keep separate copy contexts per NPC as on base so different NPCs remain independent. Add a regression for this command result and remeasure performance.

## Limits

The paired Node probes ran in memory with esbuild, reading the four changed product modules from the base Git objects for the comparison. They exited 0. The suite ran on the detached head. I assessed assertion strength by inspection and did not mutate repository code or exhaustively enumerate hostile inputs. I did not repeat the Tester timing pairs, random campaigns, smoke, guard bot, CI or other gates. This review checks correctness independently of the supplied performance results.

VERDICT: FAIL
