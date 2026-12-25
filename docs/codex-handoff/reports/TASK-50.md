# TASK-50 · Independent G4 re-review of PR #164, fix-1

| Field | Value |
| --- | --- |
| Detached head | `2c8cf904d7e96c606678fc0d3246a022aa095c6c` |
| Tree | `95ac4f560e2a37d337634b771a05c4c0869620a2` |
| Base | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Mailbox read | `d1770a09100015fd2035c365a0e71fe1cd721d65` |
| Date and launch | 2026-12-25 UTC · GPT-6 Codex Cloud · T3 Claude on TUF · TASK-49 thread |
| Basis | Protocol v1.6, plan Correction 1 at `272e57923888062e7329473862ed4f7bb715fd1e`, TASK-49 report and response, fix-1 release. Review only. |

| Check | Evidence |
| --- | --- |
| Scope | Seven permitted files overall. Two fix commits, five files, +110/−11 since TASK-49. `git diff --check` exit 0. |
| Unit suite | `npm test` exit 0, 5,754 passed in 239 files, 59.66 s. |
| Direct city commands | S_F01 passes. Compared 16 command types including malformed and phase-ineligible requests on base and head. Proxies in city metadata, actors, NPC hobbies and bonds yielded refusals, with unchanged input JSON. NPC error precedence differs below. Sampled accessors in each area returned INVALID_STATE without invoking the getter. |
| Character Life | S_C05 and S_F02 pass. The descriptor loops avoid calling input methods and indexed getters. With the TASK-49 hobbies proxy, SET_WORKERS, END_WEEK, SET_ENABLED, SET_TRAINING and BUILD all succeeded with zero input objects in next and unchanged input JSON. A different proxy still produces an inconsistent transaction below. |
| Shared records | The approved debt/bound case passes S_F03. With two NPCs I separately shared debt/bound, life, contract and hobbies. All four End Week results including next and report strictly matched their JSON round-trip controls. |
| Keys | 260 base/head comparisons matched across both modes, including sparse lists, repeated names, wrong names, ordering, integer keys, null prototypes, own __proto__, symbols, accessors and hidden fields. |
| Throws | Injected descriptor failures inside copyData at the five requested call sites during End Week. applyWorldNpcCityCommand, runNpcLifeWeek, resolveSocietyWeek, resolveTraining and resolveDebt each led to EXECUTION_ERROR, no uncaught exception and unchanged input JSON. |

## P1 · End Week pays one wage and carries forward a different contract

`packages/simulation/src/world-npc-apply.ts:19`, `packages/core/src/domain/canonical-state.ts:72-74`, `packages/simulation/src/character-life-command.ts:94-97`, `packages/simulation/src/household-week.ts:24-29`

Use the simulation acquisition fixture. The proxy has stable keys and a stable answer to each ordinary read.

```ts
const s = town()
populate(s, ['estate-2'])
const h = s.npcs[0].household
h.contract = new Proxy(h.contract!, {
  get(t, k) { return k === 'wageMilli' ? 1 : Reflect.get(t, k) }
})
const result = command(s, 'END_WEEK', { expectedWeek: s.city.world.week })
```

The live validator accepts the input. Base refuses with EXECUTION_ERROR. Head succeeds and its next state also passes the live validator. The term drops from 20 weeks to 19 with zero unpaid weeks.

| Input on head | Reported wages paid | Closing gold | Returned wage |
| --- | ---: | ---: | ---: |
| Original plain fixture | 2,000 | 1,011,755 | 2,000 |
| Proxy above | 1 | 1,013,754 | 2,000 |
| JSON round trip of proxy fixture | 1 | 1,013,754 | 1 |

Wage settlement uses ordinary reads before the new copy. The descriptor copy later restores the 2,000 wage. The combined result matches neither consistent input and leaves 1,999 extra milli-gold relative to the retained contract. Correction 1 allows accepting a proxied NPC, but TASK-50 excludes wrong results. Final shape validation cannot detect this accounting mismatch.

**Suggested fix.** Take one detached NPC snapshot before opening calculations, validate that snapshot and use it throughout settlement, context construction and the city step. Reuse it to avoid another full copy. Add a regression comparing wages, gold and retained terms together. Changing the Character Life entry file would require scope approval.

## P2 · Eager NPC cloning masks command-specific refusals

`packages/simulation/src/world-npc.ts:71` and `packages/simulation/src/world-npc-apply.ts:11-19`

Start with the same fresh populated town, without the contract proxy. Wrap only `life.hobbies` of NPC 0 in `new Proxy(life.hobbies, {})`. Pass just city, outside, npcs and bonds to executeWorldNpcCityCommand. Current revision is 0 and week is 2.

| Command | Base | Head |
| --- | --- | --- |
| SET_WORKERS, field-1, 1 worker, expectedRevision 1 | STALE_COMMAND | EXECUTION_ERROR |
| END_WEEK, expectedRevision 0, expectedWeek 1 | WEEK_MISMATCH | EXECUTION_ERROR |
| NEXT_WEEK, expectedRevision 0 | FORBIDDEN | EXECUTION_ERROR |
| LOAD_TRIAL | INVALID_COMMAND | EXECUTION_ERROR |

The input remains unchanged. The new clone throws before command checks that used to return specific errors. This difference falls outside Correction 1 point 5. The direct entry should still refuse proxied NPCs on otherwise successful commands.

**Suggested fix.** Select the NPC copier per entry point and invoke it at the existing post-success copy site. Use structuredClone for the direct entry and the detached data path for Character Life. Test stale and valid commands against the same proxied NPC.

## Limits

Paired Node probes bundled the five changed product modules from base Git objects or the detached head in memory. The successful comparison and fault-injection runs exited 0. Fault injection used a process-local descriptor hook. I sampled proxy depths and command payloads and did not exhaust all combinations. I did not repeat lint, typecheck, build, timing or CI. Full smoke and the 500-seed guard bot were excluded by TASK-50. The verdict rests on the two reproduced differences.

VERDICT: FAIL
