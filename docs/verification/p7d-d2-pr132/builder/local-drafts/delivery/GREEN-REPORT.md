# P7-D D2 GREEN — pushed after Correction 19

Builder: gpt-6.1-sol, xhigh reasoning effort. Date: 2026-12-13.

Final result: pushed `71937da7fb932fc69acb00afd790616ff6e4612a`, tree `c5cec1acf8d3d5de79b183351f2d82899d8692a0`. Exact-head gates1–7 pass; unit3986/3986, architecture154/154, smoke506/506. Final details are in §§10–14. Sections1–9 retain the original HOLD1 investigation and earlier phase results as history; their stop-state descriptions are superseded by the final sections.

## 0. HOLD 1 released — Correction 19

The first full-unit run stopped at `run:green-unit` with three failures in `packages/simulation/src/__tests__/mansion-week.test.ts:113`, then outside the24-path allowlist. Its Stress10 fixture reached unfunded1/funded0, so the relative assertion expected−1. No unapproved retry or test change followed that failure.

Owner (Tân), verbatim: “Thêm file, Stress 10→20 (Recommended)”. Correction19 added this one file (25 paths) and approved only initial Stress10→20 in the funded Bedroom parameterized block. Every assertion, name, timeout and other fixture value stayed unchanged. The file passed28/28; the full unit rerun passed3986/3986. The prior runner HOLD is preserved as `runner/HOLD-1-green-unit-released.txt`.

Current binding plan: `binding-plan-e6aac8c.md`, SHA-256 `e1dccb8ae0de54e601b4d8604847cf978df7314ab01ef5a3554dbc8588d45693`; Correction19 read fully. Current25-path config SHA-256 `f568aa0eb4d04561b9e45a6dc10e50af013b8e4e89747e8756fb1696dc61cf21`; runner SHA remains unchanged. Both config and plan hashes matched before the released edit. No owner decision remains open in this packet.

## 1. Authority and base — original HOLD 1 record

Owner decisions, verbatim:

- “Giao Step 0 D2 đi”
- “Duyệt cả 9 theo A (Recommended)”
- “Sửa dòng mock, chạy lại B (Recommended)”

Binding plan: `binding-plan-68b9afd.md`, SHA-256 `c5dff4b99e0ea85bcd7a92d1344cbe6da6018ba8a2b719353f38d40f703f3997`; Corrections17 and18 read fully. Step0 and its byte inventory remain the contract. The spec is unchanged. The executing-plans/TDD skills were read; the user's mandatory runner, scope, commit order and HOLD rules take precedence over generic skill scripts/review setup.

Runner SHA-256: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
Config SHA-256: `41892eccac1a1362204fca85c2ee1aaab9e8fac3e1f8c77eee771d13c5d0df66`.
All three hashes matched before editing.

Worktree: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
Base: `e74dc8f7f7536ffe18bacd183664d4e6b359028c`; tree `eb22728923ca732157586b8293f89ea8c009100a`.
Branch: `feat/p7d-d2-intents-bonds`.

## 2. Completed D2.1 and current D2.2 state

D2.1 committed through the shared runner:

- Commit: `8a1074cee2ea44a4bb895fb011f87c44edcb28e1`.
- Tree: `9f672fb630c95ccfb707d3fa59e30e07b3f6c2a0`.
- Message: `feat(simulation): npc weekly drives and intents`.
- Own checks:22/22 intent tests and6/6 interaction-data tests pass.
- Commit includes the accepted RED contract and E01–E21 expected-value changes; bond evolution and departure implementation follow in D2.2. The runner stages all changed allowlisted files,21 paths in this commit,487 insertions/46 deletions. D2.2's bond tests were not represented as green at this commit.

D2.2 product implementation is present but **uncommitted**. Its six edited paths are npc-bonds-week.ts, npc-interaction-week.ts, npc-life-week.ts, npc-acquisition.ts, character-life-command.ts and simulation/index.ts. All are in the allowlist. No source edit followed the full-unit failure.

The implementation covers canonical pair shuffling and caps, existing-bond drift, lovers start/end, start-value Mind aggregation, stored home-bond Stress, stored rival jealousy, cleanup on sell/release/household/Wife departures, optional frozen bond reports and post-Mansion recovery. Both new files and all ten edited existing owning files pass:296/296 targeted tests. Typecheck passes, including Svelte zero errors/zero warnings.

D2.2 commit, quiet, gates, architecture run, smoke and push were **not attempted** because `green-unit` failed. No remote head is claimed. No PR was opened or edited. No stash, reset, rebase, amend, force-push, assertion weakening or timeout change was used.

## 3. Correction18 RED proof

Only line10 in `packages/simulation/src/__tests__/npc-bonds-week.test.ts` changed:

```diff
-vi.mock('@haven/core',async load=>{const actual=await load<typeof import('@haven/core')>();return {...actual,npcLifeRandom:vi.fn(actual.npcLifeRandom)};});
+vi.mock('@haven/core',async load=>{const actual=await load<typeof import('@haven/core')>();return {...actual,bondBand:Reflect.get(actual,'bondBand'),npcLifeRandom:vi.fn(actual.npcLifeRandom)};});
```

The actual module value is undefined at base, so the mock proxy now permits the explicit assertion. `red:red-bonds-2`:32 failed/2 passed; child1,runner0. B001 first failure:

```text
AssertionError: Missing core export bondBand: expected 'undefined' to be 'function' // Object.is equality
```

Location: npc-bonds-week.test.ts:18:153, caller37:14. The run matches Correction18. No other line, assertion, fixture value or timeout in this file changed.

## 4. Verification phases

All commands used the shared runner and the unchanged config above. Log paths are `delivery/runner/<label>.txt`. The runner records HEAD/tree, command, full stdout/stderr, exits and UTC times. Labels were never reused.

| Phase | Passed | Failed | Child exit | Runner exit | Duration / result |
| --- | ---: | ---: | ---: | ---: | --- |
| red:red-bonds-2 |2|32|1|0|2.80s; corrected expected RED |
| run:green-intents |22|0|0|0|3.37s; D2.1 |
| run:green-data |6|0|0|0|1.73s; D2.1 |
| commit:d2-1 | | |0,0|0|git add and git commit; clean afterwards |
| run:green-intents-2 |22|0|0|0|3.82s |
| run:green-bonds |34|0|0|0|4.21s |
| run:green-ex-data |6|0|0|0|2.20s |
| run:green-ex-week |33|0|0|0|5.59s |
| run:green-ex-simple |19|0|0|0|47.84s; tests45.30s |
| run:green-ex-consent |46|0|0|0|9.20s |
| run:green-ex-training |19|0|0|0|2.66s |
| run:green-ex-life |43|0|0|0|2.92s; tests890ms |
| run:green-ex-end-week |15|0|0|0|2.01s; original clone15 pin passes |
| run:green-ex-imports |3|0|0|0|2.39s |
| run:green-ex-clc |36|0|0|0|5.34s |
| run:green-ex-stock |20|0|0|0|2.11s |
| run:green-typecheck | | |0|0|Zero errors; Svelte zero errors/warnings |
| run:green-unit |3983|3|1|1|133.14s;195 files,194 pass/1 fail; **HOLD** |
| commit:d2-2 | | |N/A|N/A|Not attempted |
| quiet:d2 | | |N/A|N/A|Not attempted |
| gates:d2 | | |N/A|N/A|Not attempted; no architecture total claimed |
| smoke:d2 | | |N/A|N/A|Not attempted; no smoke total claimed |
| push:d2 d2 d2 | | |N/A|N/A|Not attempted |

The twelve D2.2 targeted owning-file runs total296 passed/0 failed; the earlier D2.1 runs are separate, not double-counted. Full-unit UTC:2026-12-13T09:42:01.775Z to09:44:16.936Z. Vitest wall duration133.14s; summed parallel test time463.08s. The runner then wrote `delivery/runner/HOLD.txt` and exited1. No retry was made.

Other successful runner phases, each child0/runner0:

- `run:green-source-locate`: read-only source locations.
- `run:green-edit-json`, `run:green-edit-validator`, `run:green-edit-type`: remove only the two request thresholds.
- `run:green-edit-core-barrel`, `run:green-edit-sim-barrel`, `run:green-edit-decline`: exports and decline effects.
- `run:green-commit-context`: read-only prior commit context.
- `run:green-edit-life-input`, `run:green-edit-life-home`: optional stored bonds and one-final-rounding work Stress.
- `run:green-edit-acquisition-bonds`, `run:green-edit-dispatch-bonds`, `run:green-edit-dispatch-recovery`, `run:green-edit-bond-barrel`: cleanup, inputs, narrow recovery union and exports.

New LF files and the LF interaction module used the file-edit tool. Existing CRLF files used exact raw-byte replacements in short inline runner operations, with no saved script, wrapper or config change. No own-tool failure/retry occurred in this GREEN turn.

## 5. Full-unit failure evidence

All three failures occur at the same unchanged assertion in the out-of-scope `packages/simulation/src/__tests__/mansion-week.test.ts:113`:

1. `applies only funded Bedroom level 2 terms for affection starting at 50`
2. `applies only funded Bedroom level 3 terms for affection starting at 50`
3. `applies only funded Bedroom level 3 terms for affection starting at 100`

```text
AssertionError: expected +0 to be -1 // Object.is equality
- Expected
+ Received
- -1
+ 0
```

Current unchanged block: line107 starts Stress10; line109 obtains funded End Week; line111 removes Gold; line112 obtains unfunded End Week; line113 asserts `expect(funded.life.stress).toBe(unfunded.life.stress - 2);`. The following affection assertion was not changed. The test locally mocks the Bedroom Stress term as−2 at line20. Reading this source after the HOLD required no test run or source edit.

Diagnosis from the observed values and source: P7-A unposted rest−5 plus D2 Hobby relief−4 can leave Stress1 before Bedroom relief. Funded Bedroom relief then clamps to0, while the old relative assertion subtracts2 from1 and expects−1. The observed expected−1 proves unfunded Stress1; received0 is funded Stress0. This is consistent with a stale floor-crossing test oracle, but no new probe or rerun was authorized/performed. §0 gives narrow owner options. The failing file remains byte-identical to base.

## 6. Approved existing expectation changes

E01–E21 are unchanged from the accepted RED files. Their exact unified diffs, raw after-hashes and first base failures remain in [RED-REPORT.md](RED-REPORT.md), §§5,7,8,10. The only subsequent test-file edit is the separately approved Correction18 mock line in §3 above. No additional existing test expectation was edited during GREEN.

| ID | Existing test | Before → after, as accepted in RED |
| --- | --- | --- |
| E01 | npc-interaction-data | requests drops arousalMin80/affectionMin40; D001 exact diagnostics/mutation probes added |
| E02 | npc-interaction-week W001 | Old79/80,39/40 threshold tuples → all four Seek Player candidates true; approved name |
| E03 | same W002 | Three selected requests only → same requests plus exact unasked ids3,0,5; approved score-order name |
| E04 | same W005 | Decline null lastRefusedWeek/sadness10 → current week/sadness20 in complete oracle |
| E05 | same W021 | [99,11,75,true] → [99,11,67,true] |
| E06 | same W022 | [80,true,false,1] → [72,true,false,1]; isolated [85,false,[]] → [77,true,[id]] |
| E07 | same W023 | [30,false,null,5] → [26,false,null,5] |
| E08 | same W024 | [73,true,51,1,false] → [65,true,51,1,false] |
| E09 | same W026 | Approved intent-order name; null notice → request; report requests[id]/expired[id]; second affection41 →38 |
| E10 | npc-interaction-simple | Rest [[0,30],[50,27],[100,23]] → [[0,26],[50,23],[100,19]]; following Stress34 →26 |
| E11 | same | Decline complete oracle adds current lastRefusedWeek and sadness20 |
| E12 | same AstraP1 | [[100,80],[85,65]] → [[100,72],[85,57]] |
| E13 | npc-interaction-consent C035 | [84,false,field-1] → [76,true,field-1] |
| E14 | mansion-training | Stress45/49 →41/41 |
| E15 | npc-life-week | Authority70/100 rises4/2 →0/0; disabled-post Stress100 →92 |
| E16 | same | [[90,false],[85,false],[80,true]] → [[82,false],[69,true],[56,true]]; recovered only at69, exact presence check |
| E17 | end-week-checks | Shared-life [45,45] → [41,41]; clone15 unchanged |
| E18 | npc-bonds-imports I002 | END_WEEK expected closeness gains2+shared-hobby indicator; whole edge equality retained |
| E19 | character-life-command | Detached legacy oracle delegates new layer to existing runInteractionWeek; full equality retained |
| E20 | society-stock-integrity | Detached explicit old-layer oracle delegates new interaction layer; full NPC equality and BOM retained |
| E21 | npc-interaction-simple | Existing100×60 replay additionally checks valid bonds,total≤250,new incident edges≤1 |

## 7. Product scope and byte record at HOLD

All implementation paths are the approved P01–P12. Core rules and the weekly module are new LF/no-BOM files. No UI, fixture, golden, ruleset, generator, stored-record count, exact key list, structuredClone pin or timeout was changed.

| Path under packages/ | Change / recorded checkout CR count |
| --- | --- |
| core/src/bonds/rules.ts | New factors, integer scores/top reasons and bands; LF |
| core/src/data/npc-interaction.json | Remove two thresholds only;0→0 CR |
| core/src/data/validate.ts | Matching request schema only;1458→1458 CR |
| core/src/interaction/types.ts | Matching catalog type only;0→0 CR |
| core/src/index.ts | Public rules export;64→65 CR |
| simulation/src/npc-bonds-week.ts | New drives/intents then D2.2 bonds/drop helper; LF |
| simulation/src/npc-interaction-week.ts | Literal weekly order, expiry sadness, requests/unasked, rival jealousy, bond reports; LF retained |
| simulation/src/npc-life-week.ts | Optional stored bonds; Authority→lazy→friend→rival→one truncation;43→58 CR |
| simulation/src/household-week.ts | Request-decline stamp/sadness only;176→178 CR; public household array API retained |
| simulation/src/npc-acquisition.ts | Cleanup in detached sell/release success path;183→185 CR |
| simulation/src/character-life-command.ts | Wife/leftIds cleanup, stored bonds input, post-Mansion recovery union;181→196 CR |
| simulation/src/index.ts | Public weekly helper exports;10→11 CR |

Measured CR counts above come from the successful per-file edit logs. Existing tracked test byte counts/BOM checks are in the accepted RED report; Correction18 keeps its file LF/no BOM. The existing society-stock-integrity UTF-8 BOM was preserved. No source patch normalised an existing CRLF file. Final EOF blank lines were not introduced by the edits; a fresh whole-branch byte audit and per-file diff-stat collection were not run after the immediate runner HOLD and are still outstanding for the resumed final packet. They are not reported as passed here.

## 8. Determinism and timing limits

New random streams are only `intent:<week>:<npcId>`, `bond-meet:<week>` and `lovers:<week>:<a>:<b>`. Pair generation is canonical, its Fisher–Yates shuffle is keyed separately, and existing rows do not receive first-meeting drift. Lovers eligibility is checked before drawing. Mind pull uses a snapshot of start-of-step values, aggregated before one write. Tests N022,B005,B014,B018,B033 and the existing long replay passed in their targeted files. No generator draw/hash or historical fixture was changed.

The targeted simple suite's100-NPC×60-week two-replay block passed inside the47.84s run (45.30s total test time). The life suite, containing its existing100-NPC×60-step determinism control, passed in2.92s (890ms total test time). These are owning-file durations, not isolated per-test or per-tick measurements. The full-unit default reporter gives only the failed Mansion test durations and total133.14s; it does not print individual100-NPC control durations or per-tick timing. No per-tick number is invented and no <50ms claim is made. Exact individual timing evidence remains uncollected at this HOLD.

## 9. Handoff

The only completed new commit is D2.1 `8a1074cee2ea44a4bb895fb011f87c44edcb28e1`. D2.2 is implemented locally and passes all targeted files/typecheck, but the complete suite is red at the three unchanged Bedroom cases. `runner/HOLD.txt` remains in place. The Builder stopped source work, retries, commits and later gates. No pushed remote head, architecture result, smoke result or PR is claimed.

This is a HOLD packet, not a final green delivery. Release requires an owner decision on the out-of-scope test and a new runner label; the Builder has not applied the proposed correction.

## 10. Final delivery after the owner released HOLD 1

This section supersedes the historical stop state in §§1–9. All source and evidence writes were stopped throughout the smoke run. Report updates resumed only after the smoke process exited, and after the regular push completed.

| Identity | Value |
| --- | --- |
| Base | e74dc8f7f7536ffe18bacd183664d4e6b359028c |
| Branch | feat/p7d-d2-intents-bonds |
| D2.1 commit | 8a1074cee2ea44a4bb895fb011f87c44edcb28e1 |
| D2.1 tree | 9f672fb630c95ccfb707d3fa59e30e07b3f6c2a0 |
| D2.2 commit / tested HEAD | 71937da7fb932fc69acb00afd790616ff6e4612a |
| Tested tree | c5cec1acf8d3d5de79b183351f2d82899d8692a0 |
| Pushed remote head | 71937da7fb932fc69acb00afd790616ff6e4612a |
| Final status | Empty porcelain; no source change after tests/gates/smoke |

The runner wrote tested-head.json at commit:d2-2. Both commits contain the applicable owner quotes; D2.2 contains all four, verbatim:

- “Giao Step 0 D2 đi”
- “Duyệt cả 9 theo A (Recommended)”
- “Sửa dòng mock, chạy lại B (Recommended)”
- “Thêm file, Stress 10→20 (Recommended)”

| Released/final phase | Child exit(s) | Runner exit | Result / duration |
| --- | --- | ---: | --- |
| run:green-c19-fixture |0|0|One exact fixture value changed; byte counts preserved |
| run:green-ex-mansion-week |0|0|28/28; Vitest2.57s |
| run:green-unit-2 |0|0|3986/3986,195 files; Vitest132.87s |
| run:green-precommit-diff |0|0|git diff --check from base; empty stdout |
| run:green-byte-audit |0|0|25 files; UTF-8, CR/BOM and EOF checks pass |
| commit:d2-2 |0,0|0|7 paths,138 insertions/14 deletions; clean; tested-head written |
| quiet:d2-quiet |0|0|9.285s; first round; mean2.6%,peak7%,ports free |
| gates:d2-gates |0,0,0,0,0,0,0|0|All seven gates pass;258.455s |
| smoke:d2-smoke |0|0|506/506; Playwright48.1m; runner phase48m19.501s |
| push:d2-push d2-gates d2-smoke |0,0|0|Regular push and ls-remote verification;6.226s |
| run:green-final-diffstat |0|0|25-path numstat against base |
| run:green-preserved-paths |0|0|Protected production/fixture/UI paths: empty diff-stat |
| run:green-final-status |0|0|Empty porcelain |
| run:green-final-log |0|0|Exactly the two D2 commits |
| run:green-report-expectations |0|0|Accepted exact E01–E21 diff appended after push |

Distinct labels were necessary because this runner stores every phase kind in the same `<label>.txt` namespace. Literal reuse of `d2` for all four kinds would collide; the descriptive labels above preserve the brief's phase order and never-reuse rule. Push explicitly consumes d2-gates and d2-smoke, both at the tested head.

Exact-head gates, in required order:

| Gate | Command | Exit | Evidence |
| --- | --- | ---: | --- |
|1|git diff --check origin/main...HEAD|0|No whitespace errors |
|2|npm run lint|0|ESLint max-warnings0 |
|3|npm run typecheck|0|All packages; Svelte0 errors/0 warnings |
|4|npm run check:architecture|0|PASS; no violations/cycles/errors |
|5|npm run test:architecture|0|154/154; duration38712.6282ms |
|6|npm test|0|3986/3986,195 files;123.54s |
|7|npm run build|0|Core/simulation/UI build; Vite7.26s |

Smoke UTC:2026-12-13T09:59:14.807Z to10:47:33.308Z for the child command. The runner then checked the tested HEAD and clean status before completing at10:47:34.121Z. It ran `npm run test:smoke` with CI=1 and collected506 tests with one worker. No retries, skips, new timeouts or test changes were used. Build output retains the existing large-chunk warning and NO_COLOR/FORCE_COLOR warnings; all exits are0. No performance scope was added to address those warnings.

## 11. Correction 19 exact diff and before/after bytes

Owning block: `applies only funded Bedroom level %i terms for affection starting at %i`; current line107. The sole source change in this newly allowed file is:

```diff
--- a/packages/simulation/src/__tests__/mansion-week.test.ts
+++ b/packages/simulation/src/__tests__/mansion-week.test.ts
@@
-  s.npcs[0].life.stress = 10;
+  s.npcs[0].life.stress = 20;
```

All three parameter rows [2,50],[3,50],[3,100] and every existing assertion stay byte-identical. Before raw SHA-256 `d56a0355b538801bfd1d0cfe8246618dcdb3dae95b2584da40239e0096c25117`; after `ca133e3d44e39c1d895929e1f73b36e6f0d378f7341b8bd349de3a8638bbd1a1`. CR284→284, no BOM; exactly one normal final newline remains. Both the owning file and full suite passed after this authorized change.

E01–E21 remain exactly as listed in §6 and the accepted RED diff. Correction18's mock line and Correction19's one fixture value are the only later test edits. No existing assertion, name, threshold, timeout, skip or retry was changed.

## 12. Final per-file diff and byte inventory

Source: `runner/green-final-diffstat.txt` (`git diff --numstat <base> HEAD`) and `runner/green-byte-audit.txt` (raw checkout bytes). All25 paths are on the current allowlist. Combined base→HEAD diff:620 insertions/55 deletions. Every file has valid UTF-8 and exactly one normal final newline; no EOF blank line or mixed newline convention was found. Only the stock test has a BOM, preserving its original EF BB BF bytes. Git's autocrlf staging warnings did not rewrite checkout bytes.

| Path under packages/ | Added | Removed | CR before→after | BOM |
| --- | ---: | ---: | --- | --- |
| core/src/bonds/rules.ts |53|0|new→0|none |
| core/src/data/npc-interaction.json |1|1|0→0|none |
| core/src/data/validate.ts |1|1|1458→1458|none |
| core/src/index.ts |1|0|64→65|none |
| core/src/interaction/__tests__/npc-interaction-data.test.ts |20|1|0→0|none |
| core/src/interaction/types.ts |1|1|0→0|none |
| simulation/src/__tests__/character-life-command.test.ts |3|2|400→401|none |
| simulation/src/__tests__/end-week-checks.test.ts |1|1|183→183|none |
| simulation/src/__tests__/mansion-training.test.ts |2|2|142→142|none |
| simulation/src/__tests__/mansion-week.test.ts |1|1|284→284|none |
| simulation/src/__tests__/npc-bonds-imports.test.ts |1|0|0→0|none |
| simulation/src/__tests__/npc-bonds-week.test.ts |155|0|new→0|none |
| simulation/src/__tests__/npc-intents.test.ts |142|0|new→0|none |
| simulation/src/__tests__/npc-interaction-consent.test.ts |1|1|0→0|none |
| simulation/src/__tests__/npc-interaction-simple.test.ts |8|3|0→0|none |
| simulation/src/__tests__/npc-interaction-week.test.ts |11|11|0→0|none |
| simulation/src/__tests__/npc-life-week.test.ts |5|4|251→252|none |
| simulation/src/__tests__/society-stock-integrity.test.ts |6|6|0→0|preserved |
| simulation/src/character-life-command.ts |17|2|181→196|none |
| simulation/src/household-week.ts |3|1|176→178|none |
| simulation/src/index.ts |1|0|10→11|none |
| simulation/src/npc-acquisition.ts |2|0|183→185|none |
| simulation/src/npc-bonds-week.ts |141|0|new→0|none |
| simulation/src/npc-interaction-week.ts |23|12|0→0|none |
| simulation/src/npc-life-week.ts |20|5|43→58|none |

The raw audit log records SHA-256 and byte length for every path. In particular Correction18's final B file hash is `d00ea12df21982ad73dd383ec8089fd69aea767808b78f19f99bd21881b57311`,0 CR/no BOM; the new N file remains `b2c6aeb852c596bab2b4fcc1a7360046a951b9087380458170d5787c132a3ec5`. All other RED test hashes remain as accepted, except the newly authorized Mansion file recorded in §11.

`green-preserved-paths` prints no diff-stat for UI, persistence, core world/trial/Mansion, npc-bonds.json, tuning.json or simulation fixtures. Thus the ruleset, saved keys/order, generator implementation/baseline/digests, historical and current fixtures, golden/tools, stored-record counts and UI code remain byte-identical. The original structuredClone15 pin and600000/60000ms timeout values are unchanged and passed in the full suite. No dependency was added.

## 13. Final determinism and timing evidence

Only the three approved new salts are used: `intent:<week>:<npcId>`, `bond-meet:<week>` and `lovers:<week>:<a>:<b>`. They instantiate independent keyed streams and do not consume any existing generator/action/crime/acquisition stream. The passed tests cover tie/reload equivalence, input roster reordering, canonical-pair shuffle, eligibility before lovers draws, whole command replay and start-value Mind aggregation. Full unit runs also retain the frozen generator baseline and generator hash pins.

The100-NPC×60-week controls passed in targeted runs, in green-unit-2, and again at the tested head in gate6. The default unit reporter does not emit their individual durations or per-tick timings; no script, timeout or assertion was added to obtain them. Available raw durations:

| Run | Measured duration | Scope/limit |
| --- | --- | --- |
| green-ex-simple |47.84s wall,45.30s aggregate tests |19-test file containing100NPC×60weeks×2 replays; not isolated test time |
| green-ex-life |2.92s wall,890ms aggregate tests |43-test file containing100NPC×60direct steps; not isolated test time |
| green-unit-2 |132.87s wall,479.31s aggregate parallel tests |3986 tests/195 files; individual replay timings not emitted |
| exact-head gate6 |123.54s wall,420.42s aggregate parallel tests |3986 tests/195 files; individual replay timings not emitted |

Per-tick time is not reported by these tests. This delivery therefore proves deterministic completion and the existing size/cap/timeout checks, but does not assert a newly measured <50ms tick result. That measurement limitation is explicit for Claude's performance evidence; no number or PASS was invented.

## 14. Final handoff

The regular push verified `origin/feat/p7d-d2-intents-bonds` equals tested HEAD `71937da7fb932fc69acb00afd790616ff6e4612a`; its tree is `c5cec1acf8d3d5de79b183351f2d82899d8692a0`. All seven gates and full CI=1 smoke passed at exactly that head, and final porcelain is empty. No file was edited during smoke. No retry, force-push, stash, merge, PR creation or PR edit was performed.

Builder delivery is complete for Claude's independent test/review. Local evidence is prepared here; Claude owns the subsequent PR and git evidence publication workflow before G5. Only dot or the owner merges.

## 15. Exact accepted E01-E21 existing-test diff

Copied byte-for-byte as text from the accepted RED packet section10. Correction18 and Correction19 additional diffs are in sections3 and11 above.

```diff
diff --git a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
index 8c5e2db1..ff9a02c2 100644
--- a/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
+++ b/packages/core/src/interaction/__tests__/npc-interaction-data.test.ts
@@ -21,7 +21,7 @@ const EXPECTED = {
   },
   consent: { base: 0, clamp: [5, 95], status: { slave: 0, servant: 5, lifelong: 10 }, action: { date: 0, intimacy: -15 }, bands: { likely: 70, uncertain: 40 }, acceptRefusalTrust: 2 },
   force: { base: 10, clamp: [5, 90], success: { fear: 5, resentment: 8, trust: -5, mind: 5, servantAffection: -5 }, failure: { resentment: 12, trust: -8, obedience: -5 }, renewalRefusedAt: 2 },
-  requests: { arousalMin: 80, affectionMin: 40, perWeek: 3, refuseAffection: -3, expireAffection: -3 },
+  requests: { perWeek: 3, refuseAffection: -3, expireAffection: -3 },
   jealousy: { affectionMin: 60, perAction: 2, weeklyCap: 10, decay: 5 },
   traits: {
     privacy: { mansionIntimacy: 10, hallIntimacy: -10, tavernDate: -10 }, tenderness: { kindMultiplier: 1.5, resentmentMultiplier: 2 },
@@ -191,3 +191,22 @@ it('validates contiguous five-entry logs and matching pending refusal', () => {
     for (const value of [-1, 0.5, NaN]) expect(interaction({ ...EMPTY_INTERACTION, lastActionWeek: { [action]: value } })).toBe(false);
   }
 });
+
+it('rejects removed request thresholds with exact diagnostic paths', () => { // D001
+  const validate = required<Validate>('validateNpcInteraction');
+  for (const [key, value] of [['arousalMin', 80], ['affectionMin', 40]] as const) {
+    const input = structuredClone(shipped());
+    Reflect.set(input.requests, key, value);
+    const message = `npc-interaction.json#requests: unexpected key ${key}`;
+    exactError(() => validate(input), message);
+    let caught: unknown;
+    try { validate(input); } catch (error) { caught = error; }
+    expect(caught).toBeInstanceOf(CatalogError);
+    const diagnostic = { name: (caught as Error).name, message: (caught as Error).message };
+    expect(diagnostic).toStrictEqual({ name: 'CatalogError', message });
+    expect(() => expect({ ...diagnostic, message: 'npc-interaction.json#actions: unexpected key ' + key })
+      .toStrictEqual({ name: 'CatalogError', message })).toThrowError();
+    const removedAccepted = { ...EXPECTED.requests, [key]: value };
+    expect(() => expect(removedAccepted).toStrictEqual(EXPECTED.requests)).toThrowError();
+  }
+});
diff --git a/packages/simulation/src/__tests__/character-life-command.test.ts b/packages/simulation/src/__tests__/character-life-command.test.ts
index d6e958ad..8e644183 100644
--- a/packages/simulation/src/__tests__/character-life-command.test.ts
+++ b/packages/simulation/src/__tests__/character-life-command.test.ts
@@ -8,6 +8,7 @@ import { afterEach,describe,expect,it,vi } from 'vitest';
 import { executeCharacterLifeCommand,type CharacterLifeActionType,type CharacterLifeCommandResult } from '../character-life-command.js';
 import * as delegates from '../world-npc.js';
 import * as applies from '../world-npc-apply.js';
+import { runInteractionWeek } from '../npc-interaction-week.js';
 
 function life(seed = 0): CharacterLifeSessionState {
   const r = createCharacterLifeSession(seed, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' });
@@ -48,9 +49,9 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha
       expect(npc.household.notice).toBeNull();
       expect(npc.household.contract!.weeksLeft).toBeGreaterThan(1);
       npc.household.contract!.weeksLeft--;
-      npc.interaction.weeksNeglected++;
     }
   }
+  const interactionReport = raw.type === 'END_WEEK' ? runInteractionWeek(next, { week: next.city.world.week, seed: next.city.world.worldMetadata.worldSeed }).report : undefined;
   if (r.report) {
     // These cases start with Guild recruits and no enabled market next week.
     const recruited = s.city.society!.acquisition.week === r.report.week;
@@ -58,7 +59,7 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha
     const household = { ...emptyHouseholdReport(), bought: recruited ? s.npcs.map(npc => npc.character.name) : [], wagesPaidMilli };
     const stress = { before: s.player.character.emotions.stress, after: s.player.character.emotions.stress - 1 };
     next.player.character.emotions.stress = stress.after;
-    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 } } };
+    return { ...r, next, report: { ...r.report, before: { ...r.report.before, gold: beforeGold }, household, mansion: { comfortSupply: 0, comfortNeed: 0, upkeepMilli: 2000, upkeepPaid: true, authority: 0, stress: stress, arousal: { before: 0, after: 0 }, lust: 0, lustRequirement: 1, lustPoints: 0, graceActive: true, training: [] }, purse: { levyPercent: 0, levyDueMilli: 0, levyPaidMilli: 0, donationsMilli: 0, donationGoldMilli: 0, moneyAfterMilli: 0 }, ...(interactionReport ? { interactions: interactionReport } : {}) } };
   }
   return { ...r, next };
 }
diff --git a/packages/simulation/src/__tests__/end-week-checks.test.ts b/packages/simulation/src/__tests__/end-week-checks.test.ts
index 920799fa..caafa6e7 100644
--- a/packages/simulation/src/__tests__/end-week-checks.test.ts
+++ b/packages/simulation/src/__tests__/end-week-checks.test.ts
@@ -155,7 +155,7 @@ it('two NPCs sharing one life record each get one weekly update', () => {
   state.npcs[1].life = state.npcs[0].life;
   const result = executeCharacterLifeCommand(state, { type: 'END_WEEK', expectedRevision: state.city.revision, expectedWeek: state.city.world.week });
   if (!result.success) throw Error(JSON.stringify(result.error));
-  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([45, 45]);
+  expect([result.next.npcs[0].life.stress, result.next.npcs[1].life.stress]).toEqual([41, 41]);
   expect(state.npcs[0].life.stress).toBe(50);
 });
 
diff --git a/packages/simulation/src/__tests__/mansion-training.test.ts b/packages/simulation/src/__tests__/mansion-training.test.ts
index 55902c02..74e5ab72 100644
--- a/packages/simulation/src/__tests__/mansion-training.test.ts
+++ b/packages/simulation/src/__tests__/mansion-training.test.ts
@@ -54,12 +54,12 @@ it('suppresses a Hall post context for one closing week then resumes the saved p
   const r=end(s);
   expect(r.next.npcs[0].postTileId).toBe('field-1');expect(r.next.npcs[0].household.training).toBeNull();
   expect(r.next.npcs[0].character.skills.management).toBe(81);
-  expect(r.next.npcs[0].life.stress).toBe(45);
+  expect(r.next.npcs[0].life.stress).toBe(41);
   expect(r.report!.mansion!.training).toStrictEqual([{id,skill:'management',gain:1}]);
   expect(buildItemWeekContext(r.next).postSkills['field-1'].management).toBe(81);
   const next=end(succeeded(r.next,'NEXT_WEEK').next);
   expect(next.next.npcs[0].character.skills.management).toBe(81);
-  expect(next.next.npcs[0].life.stress).toBe(49);
+  expect(next.next.npcs[0].life.stress).toBe(41);
 });
 it('keeps Mansion/Player training but grants no gain while Mansion upkeep is unpaid',()=>{
   let s=setup(1);const id=s.npcs[0].character.id;
diff --git a/packages/simulation/src/__tests__/npc-bonds-imports.test.ts b/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
index 8f6e6dd3..cd886dc5 100644
--- a/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
+++ b/packages/simulation/src/__tests__/npc-bonds-imports.test.ts
@@ -63,6 +63,7 @@ it('preserves bonds through existing city and NPC commands', () => { // I002
     ['NPC_ACTION', { npcId, action: 'talk' }], ['ASSIGN_NPC', { npcId, tileId: 'field-1' }], ['UNASSIGN_NPC', { npcId }],
     ['END_WEEK', { expectedWeek: state.city.world.week }], ['NEXT_WEEK', {}],
   ] as [string, Record<string, unknown>][]) {
+    if (type === 'END_WEEK') bonds = bonds.map((bond: Bond) => ({ ...bond, closeness: bond.closeness + 2 + Number(state.npcs[0].life.hobbies.some(h => state.npcs[1].life.hobbies.includes(h))) }));
     state = act(state, type, fields).next;
     expect(Reflect.get(state, 'bonds')).toStrictEqual(bonds);
     expect(Reflect.get(state.player, 'road')).toStrictEqual({ light: 0, dark: 0, trait: null });
diff --git a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
index 9232cbe6..d432f762 100644
--- a/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-consent.test.ts
@@ -253,7 +253,7 @@ it('force costs precede the lifelong notice check',()=>{ // C034
   const f=fixture(1,seedFor(2,0,'force',52,true));npc(f).character.relationshipToPlayer.affection=70;npc(f).household.obedience=50;Object.assign(npc(f).life,{lust:0,arousal:0});const forced=ok(pending(f),'ANSWER_REFUSAL',{choice:'force'}).next;expect(npc(forced).character.relationshipToPlayer.affection).toBe(70);expect(npc(end(forced).next).household.notice).toBe(null);
 });
 it('Date preserves the existing posted recovery rule',()=>{ // C035
-  const s=winDate();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:90,working:false});s.city.society!.order.authority=0;const a=act(imported(s),'date');expect([npc(a).life.stress,npc(a).life.working]).toStrictEqual([80,false]);const r=end(a);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).postTileId]).toStrictEqual([84,false,'field-1']);
+  const s=winDate();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:90,working:false});s.city.society!.order.authority=0;const a=act(imported(s),'date');expect([npc(a).life.stress,npc(a).life.working]).toStrictEqual([80,false]);const r=end(a);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).postTileId]).toStrictEqual([76,true,'field-1']);
 });
 it('Intimacy Player Arousal is Mansion opening input',()=>{ // C036
   const s=fixture(1,seedFor(2,0,'consent',95,true));s.player.needs.graceEndsWeek=1;const a=act(imported(s),'intimacy',{part:'hand'});expect(a.player.needs.arousal).toBe(45);expect(end(a).report!.mansion!.arousal).toStrictEqual({before:45,after:80});
diff --git a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
index 71bff529..1545d931 100644
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@ -249,7 +249,7 @@ it('scales tenderness and proud with one final truncation', () => {
 });
 
 it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week', () => {
-  for (const [strength, stress] of [[0, 30], [50, 27], [100, 23]]) {
+  for (const [strength, stress] of [[0, 26], [50, 23], [100, 19]]) {
     let state = fixture(); const npcId = state.npcs[0].character.id;
     state.npcs[0].household.will.flaw = { id: 'lazy', strength };
     state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
@@ -265,7 +265,7 @@ it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End
     expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [], pending: null });
     expect(points(closed.next)).toBe(5);
     expect(core.buildItemWeekContext(closed.next).postSkills['field-1']).toStrictEqual(closed.next.npcs[0].character.skills);
-    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(34);
+    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(26);
   }
   const unposted = fixture(); refuse(unposted, 'NPC_ACTION', { npcId: unposted.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
   const mansion = ok(unposted, 'MOVE_NPC_HOME', { npcId: unposted.npcs[0].character.id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
@@ -441,6 +441,9 @@ it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () =
       state = act(state, 'orderRest', { npcId: posted });
       expect(points(state)).toBe(0);
       const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
+      expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
+      expect(closed.next.bonds.length <= 250).toBe(true);
+      for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
       expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
       reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
     }
@@ -469,6 +472,8 @@ it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', ()
     const declined = ok(state, 'ANSWER_NOTICE', { npcId, choice: 'decline' }).next;
     const expected = structuredClone(state);
     expected.npcs[0].character.relationshipToPlayer.affection = 47;
+    expected.npcs[0].interaction.lastRefusedWeek = state.city.world.week;
+    expected.npcs[0].character.emotions.sadness = 20;
     expected.npcs[0].household.notice = null;
     expected.city.revision += 1;
     expect(declined).toStrictEqual(expected);
@@ -478,7 +483,7 @@ it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', ()
 });
 
 it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
-  for (const [stress, expectedStress] of [[100, 80], [85, 65]]) {
+  for (const [stress, expectedStress] of [[100, 72], [85, 57]]) {
     let state = fixture();
     const npcId = state.npcs[0].character.id;
     state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
diff --git a/packages/simulation/src/__tests__/npc-interaction-week.test.ts b/packages/simulation/src/__tests__/npc-interaction-week.test.ts
index 51298a78..f0dc1847 100644
--- a/packages/simulation/src/__tests__/npc-interaction-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-week.test.ts
@@ -31,11 +31,11 @@ const act=(s:S,action:string,fields:Record<string,unknown>={})=>ok(s,'NPC_ACTION
 function yard(s=fixture()){return ok(s,'BUILD_ROOM',{typeId:'training-yard'}).next;}
 function staffedTavern(s:S){return ok(ok(s,'BUILD',{tileId:'service-1',typeId:'tavern'}).next,'SET_WORKERS',{tileId:'service-1',workers:2}).next;}
 const notes=(actions:core.InteractionReport['actions']=[],requests:string[]=[],expired:string[]=[])=>({actions,requests,expired});
-it('requests use exact Arousal and affection edges for all statuses',()=>{ // W001
-  for(const status of ['servant','slave','lifelong'] as const)for(const [arousal,affection,yes] of [[79,39,false],[79,40,false],[80,39,false],[80,40,true]] as const){const s=fixture(1,status);npc(s).life.arousal=arousal;npc(s).character.relationshipToPlayer.affection=affection;const r=step(s);expect(npc(r.session).household.notice).toBe(yes?'request':null);expect(r.report?.requests??[]).toStrictEqual(yes?[npc(s).character.id]:[]);}
+it('Seek Player can ask below the old Arousal and affection edges',()=>{ // W001
+  for(const status of ['servant','slave','lifelong'] as const)for(const [arousal,affection,yes] of [[79,39,true],[79,40,true],[80,39,true],[80,40,true]] as const){const s=fixture(1,status);npc(s).life.arousal=arousal;npc(s).character.relationshipToPlayer.affection=affection;const r=step(s);expect(npc(r.session).household.notice).toBe(yes?'request':null);expect(r.report?.requests??[]).toStrictEqual(yes?[npc(s).character.id]:[]);}
 });
-it('request cap uses descending Arousal then ordinal id',()=>{ // W002
-  const s=fixture(6),ids=s.npcs.map(n=>n.character.id);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual(notes([],[ids[1],ids[4],ids[2]]));expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
+it('request cap uses descending Seek Player score then ordinal id',()=>{ // W002
+  const s=fixture(6),ids=s.npcs.map(n=>n.character.id);[80,100,90,90,99,79].forEach((arousal,i)=>npc(s,i).life.arousal=arousal);s.npcs.reverse();s.profiles.reverse();const order=s.npcs.map(n=>n.character.id),r=step(s);expect(r.report).toStrictEqual({...notes([],[ids[1],ids[4],ids[2]]),unasked:[ids[3],ids[0],ids[5]]});expect(r.session.npcs.map(n=>n.character.id)).toStrictEqual(order);expect(r.session.npcs.filter(n=>n.household.notice==='request').map(n=>n.character.id).sort()).toStrictEqual([ids[1],ids[2],ids[4]].sort());
 });
 it('another notice prevents a new request',()=>{ // W003
   for(const notice of ['renewal','lifelong'] as const){const s=fixture();npc(s).household.notice=notice;npc(s).life.arousal=100;npc(s).character.relationshipToPlayer.affection=100;const r=step(s);expect(npc(r.session).household.notice).toBe(notice);expect(r.report).toBeUndefined();}
@@ -45,7 +45,7 @@ it('request acceptance is no-roll Intimacy with one point',()=>{ // W004
     deny(input,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept'},'BAD_PART');const locked=structuredClone(s);npc(locked).interaction.consentLocked=true;deny(imported(locked),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'NPC_LOCKED');const full=structuredClone(s);for(let i=0;i<5;i++)entry(full,0);deny(imported(full),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'NO_ACTION_POINTS');const p=pending(structuredClone(s));deny(p,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'accept',part:'ass'},'REFUSAL_OPEN');for(const choice of ['renew','release'])deny(input,'ANSWER_NOTICE',{npcId:npc(s).character.id,choice},'WRONG_NOTICE');}
 });
 it('decline and expiry scale impatient toward zero',()=>{ // W005
-  for(const [strength,affection] of [[0,47],[50,46],[100,44]]){const s=fixture();npc(s).household.notice='request';npc(s).household.will.flaw={id:'impatient',strength};const e=structuredClone(s);e.city.revision++;npc(e).household.notice=null;npc(e).character.relationshipToPlayer.affection=affection;expect(ok(imported(s),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'decline'}).next).toStrictEqual(e);const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(affection);expect(r.report).toStrictEqual(notes([],[],[npc(s).character.id]));expect(npc(r.session).household.notice).toBe(null);}
+  for(const [strength,affection] of [[0,47],[50,46],[100,44]]){const s=fixture();npc(s).household.notice='request';npc(s).household.will.flaw={id:'impatient',strength};const e=structuredClone(s);e.city.revision++;npc(e).household.notice=null;npc(e).character.relationshipToPlayer.affection=affection;npc(e).interaction.lastRefusedWeek=s.city.world.week;npc(e).character.emotions.sadness=20;expect(ok(imported(s),'ANSWER_NOTICE',{npcId:npc(s).character.id,choice:'decline'}).next).toStrictEqual(e);const r=step(s);expect(npc(r.session).character.relationshipToPlayer.affection).toBe(affection);expect(r.report).toStrictEqual(notes([],[],[npc(s).character.id]));expect(npc(r.session).household.notice).toBe(null);}
 });
 it('term end replaces request without an expiry penalty',()=>{ // W006
   const s=fixture();npc(s).household.notice='request';npc(s).household.contract!.weeksLeft=1;const r=end(s);expect([npc(r.next).household.notice,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).household.contract!.weeksLeft]).toStrictEqual(['renewal',50,0]);expect(r.report!.household!.notices).toStrictEqual([npc(s).character.name]);expect(r.report!.household!.left).toStrictEqual([]);expect(Object.hasOwn(r.report!,'interactions')).toBe(false);
@@ -103,22 +103,22 @@ it('departure filtering precedes request and neglect processing',()=>{ // W020
   const s=fixture(2);for(const n of s.npcs)n.character.relationshipToPlayer.affection=60;npc(s).life.arousal=100;npc(s).household.contract!.weeksLeft=1;npc(s).interaction.forcedThisTerm=2;npc(s,1).life.arousal=80;npc(s,1).character.emotions.jealousy=20;entry(s,0);const r=end(s);expect(r.next.npcs.map(n=>n.character.id)).toStrictEqual([npc(s,1).character.id]);expect(r.report!.interactions).toStrictEqual(notes([{npcId:npc(s).character.id,action:'talk',outcome:'done'}],[npc(s,1).character.id]));expect([npc(r.next).character.emotions.jealousy,npc(r.next).interaction.weeksNeglected]).toStrictEqual([22,1]);
 });
 it('rest recovery does not replay household updates',()=>{ // W021
-  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});npc(s).household.obedience=10;let p=act(imported(s),'orderRest');p=ok(p,'MOVE_NPC_HOME',{npcId:npc(p).character.id,homeTileId:'estate-1',roomId:'room-3'}).next;const r=end(p);expect([npc(r.next).household.contract!.weeksLeft,npc(r.next).household.obedience,npc(r.next).life.stress,npc(r.next).life.working]).toStrictEqual([99,11,75,true]);
+  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});npc(s).household.obedience=10;let p=act(imported(s),'orderRest');p=ok(p,'MOVE_NPC_HOME',{npcId:npc(p).character.id,homeTileId:'estate-1',roomId:'room-3'}).next;const r=end(p);expect([npc(r.next).household.contract!.weeksLeft,npc(r.next).household.obedience,npc(r.next).life.stress,npc(r.next).life.working]).toStrictEqual([99,11,67,true]);
 });
 it('ordered rest recovers once and merges report ids',()=>{ // W022
-  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:100,working:false});const p=act(imported(s),'orderRest'),r=end(p);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).interaction.orderedRest,npc(r.next).life.history.counters.recovered]).toStrictEqual([80,true,false,1]);expect(npc(r.next).life.history.recent.filter(e=>e.kind==='recovered')).toStrictEqual([{week:s.city.world.week+1,kind:'recovered'}]);expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[npc(s).character.id],birthdays:[]});const t=fixture();npc(t).postTileId='field-1';Object.assign(npc(t).life,{stress:100,working:false});npc(t).interaction.orderedRest=true;const isolated=step(t);expect([npc(isolated.session).life.stress,npc(isolated.session).life.working,isolated.recovered]).toStrictEqual([85,false,[]]);
+  const s=fixture();npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:100,working:false});const p=act(imported(s),'orderRest'),r=end(p);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).interaction.orderedRest,npc(r.next).life.history.counters.recovered]).toStrictEqual([72,true,false,1]);expect(npc(r.next).life.history.recent.filter(e=>e.kind==='recovered')).toStrictEqual([{week:s.city.world.week+1,kind:'recovered'}]);expect(r.report!.npcLife).toStrictEqual({exhausted:[],recovered:[npc(s).character.id],birthdays:[]});const t=fixture();npc(t).postTileId='field-1';Object.assign(npc(t).life,{stress:100,working:false});npc(t).interaction.orderedRest=true;const isolated=step(t);expect([npc(isolated.session).life.stress,npc(isolated.session).life.working,isolated.recovered]).toStrictEqual([77,true,[npc(t).character.id]]);
 });
 it('Order rest then unassign retains relief and clears the flag',()=>{ // W023
-  const s=fixture();npc(s).postTileId='field-1';const p=act(imported(s),'orderRest');expect(core.actionPointsLeft(p)).toBe(4);const moved=ok(p,'UNASSIGN_NPC',{npcId:npc(p).character.id}).next;const r=end(moved);expect([npc(r.next).life.stress,npc(r.next).interaction.orderedRest,npc(r.next).postTileId,core.actionPointsLeft(r.next)]).toStrictEqual([30,false,null,5]);expect(npc(r.next).life.history).toStrictEqual({counters:{'player.orderRest':1,'post-cleared':1},recent:[{week:s.city.world.week,kind:'You ordered her to rest.'},{week:s.city.world.week,kind:'post-cleared'}]});
+  const s=fixture();npc(s).postTileId='field-1';const p=act(imported(s),'orderRest');expect(core.actionPointsLeft(p)).toBe(4);const moved=ok(p,'UNASSIGN_NPC',{npcId:npc(p).character.id}).next;const r=end(moved);expect([npc(r.next).life.stress,npc(r.next).interaction.orderedRest,npc(r.next).postTileId,core.actionPointsLeft(r.next)]).toStrictEqual([26,false,null,5]);expect(npc(r.next).life.history).toStrictEqual({counters:{'player.orderRest':1,'post-cleared':1},recent:[{week:s.city.world.week,kind:'You ordered her to rest.'},{week:s.city.world.week,kind:'post-cleared'}]});
 });
 it('rest recovery feeds the later Bedroom Stress effect',()=>{ // W024
-  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});s=act(imported(s),'orderRest');s=ok(s,'MOVE_NPC_HOME',{npcId:npc(s).character.id,homeTileId:'estate-1',roomId:room.id}).next;const r=end(s);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).life.history.counters.recovered,npc(r.next).interaction.orderedRest]).toStrictEqual([73,true,51,1,false]);expect(r.report!.npcLife!.recovered).toStrictEqual([npc(s).character.id]);
+  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;npc(s).postTileId='field-1';Object.assign(npc(s).life,{stress:95,working:false});s=act(imported(s),'orderRest');s=ok(s,'MOVE_NPC_HOME',{npcId:npc(s).character.id,homeTileId:'estate-1',roomId:room.id}).next;const r=end(s);expect([npc(r.next).life.stress,npc(r.next).life.working,npc(r.next).character.relationshipToPlayer.affection,npc(r.next).life.history.counters.recovered,npc(r.next).interaction.orderedRest]).toStrictEqual([65,true,51,1,false]);expect(r.report!.npcLife!.recovered).toStrictEqual([npc(s).character.id]);
 });
 it('request expiry precedes Mansion light-role eighty check',()=>{ // W025
   const s=staffedTavern(mansion(fixture()));npc(s).household.role='concubine';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=80;npc(s).household.notice='request';const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(77);expect(r.report!.mansion).toStrictEqual({comfortSupply:0,comfortNeed:1,upkeepMilli:9000,upkeepPaid:true,authority:1,stress:{before:20,after:11},arousal:{before:0,after:0},lust:0,lustRequirement:1,lustPoints:2,graceActive:true,training:[]});expect(r.report!.interactions!.expired).toStrictEqual([npc(s).character.id]);
 });
-it('expiry eligibility is checked before Bedroom affection gain',()=>{ // W026
-  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;mansion(s);npc(s).household.room=room.id;npc(s).household.notice='request';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=42;npc(s).life.arousal=90;const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(40);expect(npc(r.next).household.notice).toBe(null);expect(r.report!.interactions).toStrictEqual(notes([],[],[npc(s).character.id]));const next=end(ok(r.next,'NEXT_WEEK').next);expect(npc(next.next).household.notice).toBe('request');expect(npc(next.next).character.relationshipToPlayer.affection).toBe(41);
+it('intent selection precedes Bedroom affection gain',()=>{ // W026
+  let s=ok(fixture(),'BUILD_ROOM',{typeId:'bedroom'}).next;const room=s.city.society!.mansion.rooms.at(-1)!;room.level=3;mansion(s);npc(s).household.room=room.id;npc(s).household.notice='request';npc(s).household.obedience=0;npc(s).character.relationshipToPlayer.affection=42;npc(s).life.arousal=90;const r=end(s);expect(npc(r.next).character.relationshipToPlayer.affection).toBe(40);expect(npc(r.next).household.notice).toBe('request');expect(r.report!.interactions).toStrictEqual(notes([],[npc(s).character.id],[npc(s).character.id]));const next=end(ok(r.next,'NEXT_WEEK').next);expect(npc(next.next).household.notice).toBe('request');expect(npc(next.next).character.relationshipToPlayer.affection).toBe(38);
 });
 it('neglect overflow refuses the whole week atomically',()=>{ // W027
   const s=fixture();npc(s).interaction.weeksNeglected=Number.MAX_SAFE_INTEGER;deny(imported(s),'END_WEEK',{expectedWeek:s.city.world.week},'EXECUTION_ERROR');
diff --git a/packages/simulation/src/__tests__/npc-life-week.test.ts b/packages/simulation/src/__tests__/npc-life-week.test.ts
index cafca2b3..4dfdc75b 100644
--- a/packages/simulation/src/__tests__/npc-life-week.test.ts
+++ b/packages/simulation/src/__tests__/npc-life-week.test.ts
@@ -167,7 +167,7 @@ describe('item context and Character Life integration', () => {
     expect(s.npcs[0].life.history.recent[0].kind).toBe('post-cleared');
     expect(s.npcs[0].life.history.recent.at(-1)?.kind).toBe('post-assigned');
   });
-  it.each([[70, 4], [100, 2]])('uses post-tile Authority after starting at %i', (authority, want) => {
+  it.each([[70, 0], [100, 0]])('uses post-tile Authority after starting at %i', (authority, want) => {
     const s = session(); s.city.society!.order.authority = authority; s.npcs[0].postTileId = 'field-1';
     s.npcs[0].character.relationshipToPlayer.affection = 70;
     const r = end(s);
@@ -178,7 +178,7 @@ describe('item context and Character Life integration', () => {
     let s = session(); s.npcs[0].postTileId = 'field-1'; s.npcs[0].life.stress = 96;
     s = action(s, 'SET_ENABLED', { tileId: 'field-1', enabled: false }).next;
     const health = s.npcs.map(n => n.character.health), r = end(s);
-    expect(r.next.npcs[0].life).toMatchObject({ stress: 100, working: false }); expect(r.next.npcs[0].postTileId).toBe('field-1');
+    expect(r.next.npcs[0].life).toMatchObject({ stress: 92, working: false }); expect(r.next.npcs[0].postTileId).toBe('field-1');
     expect(r.next.npcs.map(n => n.character.health)).toEqual(health);
     expect(r.report).toMatchObject({ npcLife: { exhausted: ['npc_w1_guild_0'], recovered: [], birthdays: [] } });
   });
@@ -189,9 +189,10 @@ describe('item context and Character Life integration', () => {
     expect(loaded.state.npcs[0].life).toMatchObject({ stress: 95, working: false });
     expect(buildItemWeekContext(loaded.state).postSkills).toEqual({});
     s = action(loaded.state, 'UNASSIGN_NPC', { npcId: 'npc_w1_guild_0' }).next;
-    for (const [stress, working] of [[90, false], [85, false], [80, true]] as const) {
+    for (const [stress, working] of [[82, false], [69, true], [56, true]] as const) {
       const r = end(s); expect(r.next.npcs[0].life).toMatchObject({ stress, working });
-      expect(r.report).toMatchObject(working ? { npcLife: { exhausted: [], recovered: ['npc_w1_guild_0'], birthdays: [] } } : {});
+      expect(r.report).toMatchObject(stress === 69 ? { npcLife: { exhausted: [], recovered: ['npc_w1_guild_0'], birthdays: [] } } : {});
+      expect(Object.hasOwn(r.report!, 'npcLife')).toBe(stress === 69);
       s = action(r.next, 'NEXT_WEEK').next;
     }
     s = action(s, 'ASSIGN_NPC', { npcId: 'npc_w1_guild_0', tileId: 'field-1' }).next;
diff --git a/packages/simulation/src/__tests__/society-stock-integrity.test.ts b/packages/simulation/src/__tests__/society-stock-integrity.test.ts
index 0e9d992a..b3c97ea8 100644
--- a/packages/simulation/src/__tests__/society-stock-integrity.test.ts
+++ b/packages/simulation/src/__tests__/society-stock-integrity.test.ts
@@ -4,6 +4,7 @@ import { createCharacterLifeSession, createSocietyState, DEFAULT_PLAYER_DRAFT, G
 import { executeTileTrialCommand } from '../tile-trial.js';
 import { executeCharacterLifeCommand } from '../character-life-command.js';
 import { observeCharacterLife } from '../character-life-observation.js';
+import { runInteractionWeek } from '../npc-interaction-week.js';
 import { resolveTrialImmigration, type ImmigrationFacts } from '../tile-trial-immigration.js';
 
 // Keep the original balance inputs for exact-budget stock arithmetic, Gold revenue floors, and the immigration liquidity branch.
@@ -131,12 +132,11 @@ describe('retained society Goods stock flow', () => {
     expect(observation.settlement.goodsStock).toEqual({ rulesetId: GOODS_STOCK_RULESET, amountMilli: 8550 });
     expect(observation.lastReport!.goodsStock).not.toBe(next.report!.goodsStock);
     expect(s.npcs.map(npc => npc.life.arousal)).toEqual([0, 0, 0]);
-    expect(next.next.npcs).toEqual(s.npcs.map(npc => ({
-      ...npc,
-      life: { ...npc.life, arousal: Math.floor(npc.life.lust / P7A_TRIAL.arousalDivisor) },
-      household: { ...npc.household, contract: { ...npc.household.contract!, weeksLeft: 19 } },
-      interaction: { ...npc.interaction, weeksNeglected: npc.interaction.weeksNeglected + 1 },
-    })));
+    const expected = structuredClone(s);
+    expected.city.world.week++; expected.city.phase = 'report';
+    for (const npc of expected.npcs) { npc.life.arousal = Math.floor(npc.life.lust / P7A_TRIAL.arousalDivisor); npc.household.contract!.weeksLeft = 19; }
+    runInteractionWeek(expected, { week: expected.city.world.week, seed: s.city.world.worldMetadata.worldSeed });
+    expect(next.next.npcs).toEqual(expected.npcs);
   });
 });
 
```
