# TASK-24 · Independent G4 review of PR #154 · P7-DESC D1c

| Review record | Value |
|---|---|
| Inspected detached | `3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c` |
| Tree | `962f514d7053b42a1df6272576f696ac79c6447b` |
| Parent / base | `3bd5b84cf37014a1f41f80f71c6d64d154655430` |
| Mailbox read | `dd4b9a66fb4981c4f187dd10e62331abaf8723c0` · v1.6 |
| UTC / model / launch | 2026-12-22 · GPT-6 Codex Cloud · T3 Claude on TUF |
| Authority | Global Constraints and Correction 2 at `b5529139`, release brief at `6751e346` |

| Check | Independent evidence |
|---|---|
| Scope | One commit, exactly the six released files, +272 / −57. No persistence, ruleset, UI, dependency, CI, timeout or threshold changes. No size reader. |
| Data | All six BMI ×10 and waist rows, height endpoints, both sets of offsets and shares match the tables. The weight formula gives the listed extrema. |
| Generator | 42,000 pairs. Zero differences after removing only the three permitted fields. All head profiles valid, all heights, rounded weight bounds, waists and offsets in range. All 54 build and size combinations present, including 428 slim with large bust and wide hips. |
| Shares | Bust 30.47 / 44.54 / 24.99%, hips 30.08 / 45.06 / 24.86%. Joint counts below. |
| Streams | After build, one draw each for height, BMI, outfit, waist in the old height, weight, outfit, measurements positions. Separate successive category and offset draws for each size on the new stream. Only one production use of `:figure`. |
| Validator | **FAIL**. Both object and range validation accept inputs forbidden by check 5. One accepted catalog produced an invalid NPC. |
| Consumers | No remaining catalog consumer of the removed lists. All 20 D1b saves loaded unchanged. The 42,000 head profiles showed “Unknown” for Measurements. Height and weight remain visible as before. |
| Pins | Reproduced Idrel's exact sentence change at seed 3, week 1, guild 0. The 500-draw case now requires disclosure on every row. Both catalog hashes matched, the historical reconstruction retains its digest, and the malformed row still checks an exact range error. All three D1C04 digests matched independent base output. |

## Findings

### P2 · A hidden build bypasses weight validation and produces 0 kg

`packages/core/src/data/validate.ts:516–520,1254–1267` and `packages/core/src/world/npc-generator.ts:73–74`

On a fresh mutable copy of the shipped JSON, run the following before catalog initialization.

```js
data.figure.builds.slim.bmi10 = [1, 1]
Object.defineProperty(data.figure.builds, 'slim', { enumerable: false })
validateNpcGenerator(data)
```

Validation returned normally. I repeated this in memory on the imported JSON before loading core. With that catalog, `generateNpc(0, 7, 'guild', 0)` produced slim, 0 kg and `isCharacterProfile(profile, npc.character) === false`. The structural check finds the own property, but Object.entries skips it in the weight loop. Direct build lookup still uses it. The waist aggregation has the same omission. The shipped JSON itself passed.

Require enumerable own data properties for every expected key before computing totals. Iterate the validated build IDs for both checks. Add a regression for the hidden slim row and a hidden out-of-bounds waist combination.

### P2 · Figure validation invokes getters and accepts extra or inherited range data

`packages/core/src/data/validate.ts:513–527,1128–1132,1179–1182,1250–1255`

I cloned the catalog per mutation and tested the first required key of every figure object and index 0 of every range. A getter returning the original value ran and passed at all 16 objects and 19 ranges. A getter on the root's figure property ran three times. Extra symbols and hidden extras passed at all 35 nodes. Objects rejected ordinary extras, missing and inherited fields. Ranges rejected missing indices but accepted ordinary extras and inherited indices in all 19 cases.

For example, replace heightCm[0] with a getter returning 155, or delete index 0 and set the array prototype to an object inheriting Array.prototype with own 0 equal to 155. Either passes. A getter can throw before a catalog diagnostic or change values between checks.

Check the root figure descriptor before reading it. For each new object inspect Reflect.ownKeys and descriptors before reading values. Reject symbols, unexpected keys, accessors and nonstandard prototypes. Require ordinary dense two-element arrays with own data indices and only the standard length property. Add mutation tests requiring CatalogError and zero getter calls. D1C06 exercises ordinary data errors and misses these cases.

## Independent checks

Node 24.22.3 in-memory probes exited 0, including assertions on generation and saves. For i = 0…2999 I used seed 5678+i, week 1+i%83 and name salt i%5 across all 14 source/slot pairs. I deep-compared the full returned objects after the three omissions. Of the base profiles, 14,102 lacked measurements and still validated at head. Joint counts by bust row and hip column were as follows.

| Bust | Narrow | Medium | Wide |
|---|---:|---:|---:|
| Small | 3855 | 5709 | 3233 |
| Medium | 5618 | 8513 | 4577 |
| Large | 3160 | 4704 | 2631 |

I separately hashed base rows in slot then seed order for week 7, seeds 0…199. The full SHA-256 values matched D1C04 (guild 900afb3f…, auction-house 9c779f3e…, slave-market 66bb9549…). D1C03 checks marginal shares and coverage. The independent joint counts and separate draws support independence. For saves I serialized D1b Character Life sessions with NPC_TEST_KEYS at seeds 0…19 and deep-compared each head decode with the original state. Offers still call generateNpc in trial/acquisition.ts:58.

## Limits

The checkout had no installed project dependencies. I used Node's TypeScript transform with in-memory import resolution and type-only import removal. I did not run Vitest, build, lint or typecheck. Quality Gate CI run 51021236704 was in progress at last check. Full smoke was excluded by TASK-24. I did not measure performance or download budgets. The malformed descriptors require in-memory inputs to the public validator. Plain JSON cannot encode them.

VERDICT: FAIL
