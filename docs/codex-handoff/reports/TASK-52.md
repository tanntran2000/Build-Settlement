# TASK-52 · Independent G4 re-review of PR #164, fix-3

| Field | Value |
| --- | --- |
| Detached head | `d92716669556efa19f679caec40ef5899620df2c` |
| Tree | `d579bbd75f7343046a8cadaa4b58f6d228c144be` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `e6bf0a2d7b7e2f0da21d2ffd816d6e2d754814ea` |
| Date and launch | 2026-12-25 UTC · GPT-6 Codex Cloud · T3 Claude on TUF · same PR thread |
| Basis | Protocol v1.6, plan at `27c981834825f21483542e3e1896221f8dc6d6eb`, Corrections 4 and 5, TASK-49 through TASK-51 reports and responses. Review only. |

| Check | Independent result |
| --- | --- |
| Scope | Three product and two test files, +205/−28. No copyData remains in packages. npc-life-week.ts and society-week.ts match base. File comparison and `git diff --check` exited 0. |
| Regression tests | Focused Vitest on `dc97737` with TASK-51 product code exited 1, four failed and 33 passed. S_F03 unexpectedly succeeded, S_F06 shared an input object or unexpectedly succeeded with the inner proxy, S_F07 succeeded at read 4. On fix-3 `npm test` exited 0 with 5,760 passed in 239 files. |
| Earlier cases | S_F01–05 and S_C04 pass. Independent S_F06 probes confirmed unchanged input on head with and without the inner proxy. The plain inner case on base mutated and shared the household. S_F07 switches 1–8 succeeded at 5 and 6 on base and never on head. Direct resolveTraining with proxied training throws DataCloneError on both. |
| NPC commands | After the initial key check and spread, all later reads including revision use the copy. Serialized results matched across 96 cases covering all three types, both move shapes, missing, extra, symbol, hidden, null, accessor, frozen and null-prototype variants. No getter ran. |
| Ordinary rosters | 18 matching serialized results for SET_WORKERS, stale revision and END_WEEK across 0, 1, 3, 20, sparse and over-cap rosters. Sparse and oversized inputs returned INVALID_STATE. Input JSON stayed unchanged. |
| Keys and tests | 390 matching answers across both modes, including repeated names, holes, ordering, integer-like keys, own __proto__, symbols, hidden keys and accessors. The clone-count test body and constant match base. Only a preceding comment was removed. Revised tests follow Correction 4. |

## P1 · Direct city commands can return two NPCs with the same ID from a validated one-NPC roster

`packages/simulation/src/world-npc-apply.ts:14,20-23`, reached from `packages/simulation/src/world-npc.ts:68-73`. The roster validator reads own descriptors in `packages/core/src/world/arrays.ts:4-11`.

Use the acquisition fixture and executeWorldNpcCityCommand. This proxy gives fixed answers from the first read onward. It never changes keys, replaces map or writes to its target.

```js
const s = town()
populate(s, ['estate-2'])
const { city, outside, bonds } = s
const npcs = new Proxy(s.npcs, {
  get(t, k) {
    if (k === 'length') return 2
    if (k === '1') return t[0]
    return Reflect.get(t, k)
  }
})
const w = { city, outside, npcs, bonds }
const r = executeWorldNpcCityCommand(w, {
  type: 'SET_WORKERS', tileId: 'field-1', workers: 1, expectedRevision: 0
})
```

On both revisions isNpcWorldSessionState(w) and isWorldNpcList(npcs, city) return true. The actual length descriptor says 1 and index 1 has no own property. Base returns EXECUTION_ERROR. Head returns success at revision 1 with IDs `[npc_w1_guild_0, npc_w1_guild_0]`. The returned state fails isNpcWorldSessionState. The underlying input stays unchanged. Character Life refused this fixture with INVALID_STATE on both revisions.

Base map skips absent indices and the subsequent post loop refuses the hole. The new loops trust ordinary length and index reads, including an entry absent from validation. The direct entry returns that result without a final roster check.

### Switch comparison requested by TASK-52

For each command and revision I varied the two reads independently. Return the real length for the first n length reads, then 2. Return the real index 1 for the first m reads of that index, then NPC 0. I swept n = 0–9 and m = 0–3, covering all reads and the no-switch controls. END_WEEK used expectedWeek 2 and expectedRevision 0.

| Command | Revision | One NPC | EXECUTION_ERROR | Duplicate ID |
| --- | --- | ---: | ---: | ---: |
| SET_WORKERS | Base | 28 | 12 | 0 |
| SET_WORKERS | Head | 20 | 15 | 5 |
| END_WEEK | Base | 28 | 12 | 0 |
| END_WEEK | Head | 20 | 15 | 5 |

Both commands duplicated at m = 0 and n = 0 through 4 on head. Base never duplicated at any switch position. The fixed case is n = m = 0. Correction 5 permits a shifted read position for an outcome already possible on base. This probe adds an invalid outcome.

**Suggested fix.** Take one dense roster snapshot from the own length and indexed data descriptors, following readDenseArray. Check the cap and reject missing entries. Use that same snapshot for occupied homes and for the per-NPC structured clones after city command success. Add the fixed case at the direct entry and assert that no successful result can duplicate the ID. This is a review recommendation only. Correction 5 point 3 leaves disposition with the orchestrator.

## Limits

Paired Node probes bundled the three product modules in memory from base Git objects or the detached head. Comparison runs exited 0. The finding requires an in-memory proxy and the direct API. I found no ordinary save or UI reproduction. I sampled inputs and did not repeat timing, lint, typecheck, build or CI. TASK-52 excluded full smoke and the guard bot. The verdict rests on the reproduced direct-command regression.

VERDICT: FAIL
