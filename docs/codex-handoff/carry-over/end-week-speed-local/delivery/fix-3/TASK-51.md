# TASK-51 · Independent G4 re-review of PR #164, fix-2

| Field | Value |
| --- | --- |
| Detached head | `5d60c358b847333ffe2fbc00851ba5b1e6974f41` |
| Tree | `bd36d552a4ab4ccf2e0977bda6fe51d5f605638c` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `0794e04c9663148a135ecbcc5418d3ba06c8f144` |
| UTC date and launch | 2026-12-25 · GPT-6 Codex Cloud · T3 Claude on TUF · same PR thread |
| Basis | Protocol v1.6, plan at `666f38070732c99c91f6fa3b4eb8c674846fe7a2` including Corrections 1–3, TASK-49/50 reports and responses, fix-2 release. Review only. |

| Check | Independent result |
| --- | --- |
| Scope | Three product files and two tests, +272/−36. Both world NPC entry files match base byte for byte. Entry diff and whole-PR whitespace check exited 0. |
| Regression tests | On `cbcc1b45` with TASK-50 product code, focused Vitest exited 1 with 8 failed and 19 passed. Clone counts were 9/9 instead of 12/29, S_F02 twice and S_F04 succeeded unexpectedly, and all four S_F05 cases returned EXECUTION_ERROR. On fix-2, `npm test` exited 0 with 5,759 passed across 239 files. S_F01, S_F03 and S_C05 retain their checks. S_F02 now requires refusal and unchanged input as directed. |
| Earlier hostile cases | 192 calls per revision across 16 city command types, including invalid payloads and phase refusals. Sampled city metadata, outside actors, hobbies, wage contract, bonds, player purse and a profile. All refused with matching codes and unchanged input JSON. The combined roster case below is additional. |
| Copy paths | City clone in tile-trial-apply.ts precedes runTileTrialWeek. mansion-projection.ts:14 and society-view.ts:126–127,171–172 also clone the projected city. resolveSocietyWeek copies society, then resolveTraining and resolveDebt copy successive internal results. The NPC path and public society API have exceptions below. |
| Keys and imports | 260 ordinary comparisons matched including both modes, holes, repeated names, order, own __proto__, symbols and accessors. Text imports parse JSON before validation. Character Life snapshots command fields. Direct NPC dispatch still rereads them. |
| Shared records | Shared debt/bound, class tiers, life.sexExp entries and repeated life history records all succeeded on head. Full results including next and report strictly matched JSON round-trip controls. Input JSON stayed unchanged. The debt case refused on base as expected under Correction 2. |

## P1 · End Week mutates the caller when the roster supplies its own map

`packages/simulation/src/npc-life-week.ts:18` via `packages/simulation/src/world-npc-apply.ts:19` and `packages/simulation/src/character-life-command.ts:151`

Use the acquisition fixture. Neither proxy changes its keys or modifies the input.

```js
const s = town()
populate(s, ['estate-2'])
const roster = s.npcs
const life = roster[0].life
life.hobbies = new Proxy(life.hobbies, {})
s.npcs = new Proxy(roster, {
  get(t, k) { return k === 'map' ? () => t : Reflect.get(t, k) }
})
const before = JSON.stringify(s)
const r = command(s, 'END_WEEK', { expectedWeek: s.city.world.week })
```

Both live validators accept the starting session. Base refuses with EXECUTION_ERROR and preserves the input. Head returns success, passes final validation and changes the original contract from 20 weeks left to 19. The returned household is identical by reference to `roster[0].household`, and `JSON.stringify(s) !== before`.

The entry invokes the supplied map, which returns the original array without running the per-NPC clone callback. The former life clone rejected the nested proxy. The new copy accepts it and the weekly step shallow-spreads the NPC, leaving the household shared for subsequent writes. This violates LAW-04 and Correction 2 point 1.

**Suggested fix.** Build a fresh roster with an explicit indexed loop over own data descriptors, cloning each NPC independently. Do not let an input method or species construct the result. Use the same safe roster traversal for occupied homes. Add this combined regression with both input and identity checks. The entry file change requires scope approval.

## P1 · A direct ASSIGN_NPC command can execute as an unassignment

`packages/core/src/domain/canonical-state.ts:39-50` with `packages/simulation/src/world-npc.ts:17-28,48-58`

Use a fresh populated town as above without the roster proxies. Pass the four world fields directly to executeWorldNpcCommand.

```js
const { city, outside, npcs, bonds } = s
npcs[0].postTileId = 'plain-1'
const w = { city, outside, npcs, bonds }
const raw = { type: 'ASSIGN_NPC', npcId: npcs[0].character.id,
  tileId: 'field-1', expectedRevision: 0 }
let reads = 0
const r = executeWorldNpcCommand(w, new Proxy(raw, {
  getOwnPropertyDescriptor(t, k) {
    const d = Reflect.getOwnPropertyDescriptor(t, k)
    return k === 'type' && ++reads >= 4 ? { ...d, enumerable: false } : d
  }
}))
```

The world validates. The plain command returns ALREADY_ASSIGNED on both revisions. With the proxy, base returns INVALID_COMMAND. Head succeeds with revision 1 and postTileId null. The own key list never changes. Removing the extra descriptor lookup moves the fourth read to the spread at line 27. It drops type after validation. The fallback at line 56 clears the post. This goes beyond the approved first key-list answer.

**Suggested fix.** Snapshot the direct command once from own enumerable data descriptors, then validate and dispatch only that snapshot, including expectedRevision. Require explicit UNASSIGN_NPC to clear a post. Add this regression at the direct entry. Changing world-npc.ts requires scope approval.

## P3 · Exported society helpers can receive external data directly

`packages/simulation/src/society-week.ts:120-121,132-133,180-183` and `packages/simulation/src/index.ts:10`

The package re-exports the society helpers. Use `const {city} = town()`, compute `const f = societyFacilities(city, new Set())`, then set `city.society.training = new Proxy(city.society.training, {})`. The society validates. Calling `resolveTraining(city.society, f, 0)` through @haven/simulation throws DataCloneError on base and returns trained 0 on head. This direct public call reaches copyData without any preceding clone. It is separate from the checked UI and command paths.

**Suggested fix.** Keep the fast implementations private to the weekly calculation and preserve structured cloning at public helper boundaries. Add a direct package regression. No in-game consumer of this direct proxy case was found.

## Limits

Paired Node probes used in-memory esbuild bundles with the three changed product modules read from base Git objects or the detached head. The comparison runs exited 0. These cases require programmatically supplied proxies. I found no way to create them through ordinary JSON import or clicks. The command matrix sampled payloads and depths. I did not rerun lint, typecheck, build, timing or CI. TASK-51 excluded full smoke and the guard bot. The owner-approved 19% TUF threshold is not a finding.

VERDICT: FAIL
