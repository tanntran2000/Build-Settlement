# E2b.2 RED r2 — HOLD: two protected C16 controls
**Typecheck and lint now pass. RED acceptance is HOLD.** Local counts exactly match the cloud: **86 failed /254 passed**,340 cases;6 files failed/1 passed. Of those failures,84 are intended feature assertions and **2 are protected C16 divisor acceptance controls**.

Builder: **gpt-6.1-sol /xhigh**, TUF Windows. HEAD/base `000cf9744f44da28df01acddae0e29151889d37e`, tree `3874891e8cffe9586fbbb1c42a69490280edc64f`. Branch `feat/p7e-e2b2-ntr-behaviour`. No product edit, commit, push or PR.

## One collected owner decision
1. **Release a fixture-only adjustment for the two C16 acceptance controls.** Both values1 and100 fail at `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:575`. They clone EXPECTED at571; that object now includes the two approved future report-text keys. Base's closed text schema rejects the future catalog instead of returning it. Proposed **not applied**:
~~~ts
// Only inside C16_DATA_DIVISOR accepts the valid boundary, line 571
const raw = structuredClone(EXPECTED);
// proposed after
const raw = structuredClone(currentData());
~~~
Keep the1/100 values, divisor mutation and exact `expect({ actual, error }).toStrictEqual({ actual: raw, error: undefined })` unchanged. currentData() supplies the valid catalog for whichever implementation is under test; independent D001–D003 still pin the complete future catalog. This input change needs release because these controls are protected. No other change is proposed or made.

Expected at575: actual===raw and error===undefined. Observed: both assertions fail with actual undefined and a populated error. The raw JSON reporter abbreviates nested objects in its message; its exact messages/stacks are preserved, not reconstructed. The rejection cause above follows from the unchanged closed text schema and EXPECTED's new keys.

The original RED brief step7 requires **every protected control to pass** and says any unexpected failure is a HOLD. The `red:` runner correctly accepted the process's nonzero exit, but that does not satisfy the control gate. `runner/HOLD.txt` records this acceptance HOLD; no fix or rerun followed.

## r1 history, release and the two authorized edits
r1 baseline passed268/268 in6 files. Its typecheck stopped with TS2345 at598; lint and RED did not run. Its five delivery files are preserved in r1-hold/, and its runner HOLD moved to runner/released/HOLD-e2b2-red-typecheck-r1.txt without overwrite.

Release: `origin/docs/codex-handoff:docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r2.md`, at/after `e6a541ffa7aaaebcdabbe9b45854d5a365bcebb8`. Owner transport approval, verbatim: **"Duyệt gửi r2 và TASK-10"**. Owner release quote, verbatim: **"Duyệt gửi RED r2 E2b.2"**. This task performed the r2 steps only.

| File/line | Before → after | LF-normalized SHA-256 |
|---|---|---|
| npc-ntr-data.test.ts:596 | Append fifth element false to the empty-confrontation row | b29c54e23795f4b61482bae4cd83fb2b938a6554d11aaccb3325a5332fd63650 →0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4 |
| npc-ntr-behaviour.test.ts:323 | `const expectedContext =` → `const expectedContext: core.ItemWeekContext =` | c889ae45072245cc9e663c143d6d0dc343e8a3490b9c7ddbbf824686c3f62c56 →204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a |

The copied Orchestrator redfix-r2.cjs ran once through `R run:e2b2-redfix-r2`. Its pre/post hash assertions and written-byte checks all passed; both files remain CRLF. No assertion or expected value changed in r2. This was the authorized second typecheck attempt; no third fix was attempted.

## Executed commands and times
| Phase | Command exit /runner exit | UTC | Evidence |
|---|---|---|---|
| Authorized editor | 0/0 | 06:23:04.219–06:23:04.286 | runner/e2b2-redfix-r2.txt |
| npm run typecheck | **0/0**; core/simulation/persistence/content/UI complete; Svelte0 errors/0 warnings | 06:23:04.633–06:23:24.738 | runner/e2b2-red-typecheck-r2.txt |
| npm run lint | **0/0** | 06:23:33.929–06:23:43.447 | runner/e2b2-red-lint-r2.txt |
| Focused7-file RED | **1/0**; expected nonzero process, followed by control HOLD | 06:23:57.756–06:25:14.852 | runner/e2b2-red-r2.txt, red-vitest-r2.json |

RED used the exact six baseline files plus npc-ntr-behaviour.test.ts, via `red:e2b2-red-r2`. JSON reporter/output arguments capture the per-case results without another test run. Command duration77.096s. Baseline was not repeated. No quiet, timing, build, gates or smoke ran in this release.

## Acceptance classification and cloud comparison
| Classification | Local result |
|---|---:|
| Intended new/changed cases failing at target assertion | 84/84 |
| Unexpected passes | 0 |
| Setup, TypeError, syntax or is-not-a-function failures | 0 |
| Protected controls passing | 254/256 |
| Protected controls failing | **2**, divisor1 and100 |
| Failures outside the19-path allowlist | 0 |

Every failing target was reviewed against its assertion source. Missing exports fail the explicit unknown-read/typeof target assertion before invocation. All84 reached intended assertions, not fixture validation. Per-case status, expected assertion source, actual message, failing line and stack are in RED-RESULTS.json. The raw reporter sometimes abbreviates object values; no missing runtime values are invented.

Cloud reference:86 failed/254 passed,6 failed files/1 passed. **Local deltas are0 failed and0 passed; there is no numerical difference to explain.** The reference counts are information, as the release states; they do not override the protected-control gate.

| Test file | Passed | Failed |
|---|---:|---:|
| `packages/simulation/src/__tests__/guard-bot-self.test.ts` | 17 | 17 |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | 7 | 1 |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | 19 | 0 |
| `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` | 0 | 49 |
| `packages/simulation/src/__tests__/npc-ntr-c14.test.ts` | 26 | 2 |
| `packages/simulation/src/__tests__/npc-ntr-week.test.ts` | 85 | 7 |
| `packages/core/src/ntr/__tests__/npc-ntr-data.test.ts` | 100 | 10 |

## Protected controls actually observed
| Group | Passed/total | Failed |
|---|---:|---:|
| Frozen no-route oracle | 4/4 | 0 |
| E2a ordinary stream pin | 1/1 | 0 |
| Legacy dispatcher RNG pin | 1/1 | 0 |
| Skip/absence controls | 8/8 | 0 |
| E2b.1 long-contact/data | 32/34 | 2 |
| Separate 30% extra-act edges | 4/4 | 0 |
| across60 full replay | 1/1 | 0 |

The frozen no-route comparisons, E2a regular/planning/legacy traces, C16_CONTACT/C16_POST_CLASSES/C16_REGULAR_STREAM and E2B1 regular cases, skip controls and independent30% extra-act edges all passed. The two C16_DATA_DIVISOR acceptance controls are the sole exceptions. Complete pass lists are in RED-RESULTS.json/red.tests; no expectation was loosened.

## Per-failure expected versus actual and assertion line
For each row below, the intended expectation is a failure at the missing-feature assertion, except the two **Must pass** controls. Exact expected assertion expressions and parameter literals are in RED-RESULTS.json; actual text below is the reporter's unchanged first line. Full messages/stacks are retained there and in red-vitest-r2.json.

| Test | Expected disposition | Actual message | Assertion line |
|---|---|---|---|
| E2B2_GUARD_INVARIANT independently rejects negative Live | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects Live below Core | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects Sharing above range | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects regular without lane | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects lane without regular | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects duplicate discovery | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects choice without event | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects caught cap | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects unknown view | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects future event week | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects six cards | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects duplicate card id | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects unknown card lane | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_INVARIANT independently rejects letGo card | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_BODY rejects a broken sum independently and accepts an unidentified historical card | Target assertion failure | AssertionError: E2B2 target: independent checkNtrInvariants: expected 'undefined' to be 'function' // Object.is equality | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| E2B2_GUARD_WIRING catches a valid-shaped body partner with no NTR lane through checkStep | Target assertion failure | AssertionError: expected null to strictly equal { property: 'P1', step: +0, …(1) } | [563](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:563) |
| E2B2_GUARD_TIERS counts unique threshold crossings through week 40 without mutating or counting week 41 | Target assertion failure | AssertionError: E2B2 target: createNtrTierTracker: expected 'undefined' to be 'function' // Object.is equality | [571](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:571) |
| E2B2_GUARD_REPORT carries partial week-40 tier diagnostics without changing fixed baselines or command selection | Target assertion failure | AssertionError: expected undefined to strictly equal { targetWeek: 40, …(2) } | [253](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot.test.ts:253) |
| E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls | Target assertion failure | AssertionError: expected [ [ 80, 60 ], [ 80, 60 ], …(7) ] to strictly equal [ [ 80, 60 ], [ 79, 60 ], …(7) ] | [102](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:102) |
| E2B2_STYLE Mind 54 preference privacy flaw impatient caught 0 gives score 39/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 55 preference privacy flaw impatient caught 0 gives score 40/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 64 preference privacy flaw impatient caught 0 gives score 49/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 65 preference privacy flaw impatient caught 0 gives score 50/public true | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 39 preference novelty flaw proud caught 0 gives score 44/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 45 preference roleplay flaw proud caught 0 gives score 45/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 50 preference tenderness flaw greedy caught 0 gives score 45/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 50 preference privacy flaw jealous caught 0 gives score 30/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 50 preference privacy flaw lazy caught 0 gives score 30/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 49 preference privacy flaw impatient caught 3 gives score 34/public false | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 50 preference privacy flaw impatient caught 3 gives score 65/public true | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_STYLE Mind 100 preference novelty flaw greedy caught 3 gives score 150/public true | Target assertion failure | AssertionError: E2B2 target export: styleScore: expected 'undefined' to be 'function' // Object.is equality | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| E2B2_COVER Light caught 0 roll 0.199999 covered true at the exact threshold | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [126](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:126) |
| E2B2_COVER Light caught 0 roll 0.2 covered false at the exact threshold | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(2) } to strictly equal { view: 'both', …(3) } | [123](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:123) |
| E2B2_COVER Light caught 3 roll 0.499999 covered true at the exact threshold | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [126](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:126) |
| E2B2_COVER Light caught 3 roll 0.5 covered false at the exact threshold | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(2) } to strictly equal { view: 'both', …(3) } | [123](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:123) |
| E2B2_VIEW post clear 0.499999 part 0 yields both identified true arousal 15 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'both', …(5) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW post clear 0.5 part 0 yields shadow identified false arousal 5 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { Object (view, discovered, ...) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW tavern clear 0.5 part 0 yields blur identified false arousal 10 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'blur', discovered: [], …(4) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW brothel clear 0.5 part 0 yields blur identified false arousal 10 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'blur', discovered: [], …(4) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW slum clear 0.5 part 0 yields shadow identified false arousal 5 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { Object (view, discovered, ...) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW slum clear 0 part 0.3333333333333333 yields him identified true arousal 10 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'him', …(5) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_VIEW slum clear 0 part 0.6666666666666666 yields her identified false arousal 15 | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'her', discovered: [], …(4) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_CAUGHT old 0 draw 0.149999 becomes 1 and does not change this events cover input | Target assertion failure | AssertionError: expected { caught: +0, view: null } to strictly equal { caught: 1, view: 'both' } | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| E2B2_CAUGHT old 0 draw 0.15 becomes 0 and does not change this events cover input | Target assertion failure | AssertionError: expected { caught: +0, view: null } to strictly equal { caught: +0, view: 'both' } | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| E2B2_CAUGHT old 3 draw 0 becomes 3 and does not change this events cover input | Target assertion failure | AssertionError: expected { caught: 3, view: null } to strictly equal { caught: 3, view: 'both' } | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal | Target assertion failure | AssertionError: expected { view: null, discovered: [], …(4) } to strictly equal { view: 'him', …(5) } | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| E2B2_HIDDEN Leave uses excuse 0 with no view, identity or card | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| E2B2_HIDDEN Leave uses excuse 1 with no view, identity or card | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| E2B2_HIDDEN Leave uses excuse 2 with no view, identity or card | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| E2B2_APPROVED leave is open and never caught or confronted | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [180](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:180) |
| E2B2_APPROVED peek is open and never caught or confronted | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [180](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:180) |
| E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [191](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:191) |
| E2B2_GOSSIP closeness 59 draw 0 discovers false once per event | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| E2B2_GOSSIP closeness 60 draw 0.249999 discovers true once per event | Target assertion failure | AssertionError: expected [] to strictly equal [ …(2) ] | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| E2B2_GOSSIP closeness 60 draw 0.25 discovers false once per event | Target assertion failure | AssertionError: expected [] to strictly equal [ { npcId: 'npc_w1_guild_0', …(2) } ] | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained | Target assertion failure | AssertionError: expected { cards: [], discovered: [], …(1) } to strictly equal { …(3) } | [216](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:216) |
| E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip | Target assertion failure | AssertionError: expected [ { id: 'old-0', …(3) }, …(4) ] to strictly equal [ { id: 'old-1', …(3) }, …(4) ] | [230](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:230) |
| E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions | Target assertion failure | AssertionError: expected [ [ { id: 'r1', …(2) } ], [], [] ] to strictly equal [ [ { id: 'r1', …(2) } ], …(2) ] | [244](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:244) |
| E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event | Target assertion failure | AssertionError: expected [ { lines: [], …(2) }, …(1) ] to strictly equal [ { lines: [], …(2) }, …(1) ] | [255](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:255) |
| E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier | Target assertion failure | AssertionError: expected [] to strictly equal [ …(2) ] | [266](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:266) |
| E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged | Target assertion failure | AssertionError: expected [ [ 24, 59 ], [ 22, 58 ], …(4) ] to strictly equal [ [ 22, 59 ], [ 21, 58 ], …(4) ] | [282](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:282) |
| E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits | Target assertion failure | AssertionError: expected [ { skills: { …(1) }, …(1) }, …(8) ] to strictly equal [ { skills: {}, traits: {} }, …(8) ] | [307](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:307) |
| E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling | Target assertion failure | AssertionError: expected { byTile: { …(72) }, …(23) } to strictly equal { byTile: { …(72) }, …(23) } | [326](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:326) |
| E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows | Target assertion failure | AssertionError: expected [] to strictly equal [ 'npc_w2_guild_0' ] | [340](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:340) |
| E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher | Target assertion failure | AssertionError: expected [ [], [] ] to strictly equal [ [ 'strangers' ], [ 'strangers' ] ] | [351](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:351) |
| E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage | Target assertion failure | AssertionError: expected [ { view: null, …(2) }, …(1) ] to strictly equal [ { view: 'both', …(2) }, …(1) ] | [361](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:361) |
| E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts | Target assertion failure | AssertionError: expected { Object (peeked, cards, ...) } to strictly equal { Object (peeked, cards, ...) } | [377](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:377) |
| C14_F2 all outcomes precede planning with reversed storage false | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(3) ] | [112](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-c14.test.ts:112) |
| C14_F2 all outcomes precede planning with reversed storage true | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(3) ] | [112](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-c14.test.ts:112) |
| E2A_WARNING uses the actual post name, never a selected regular name | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [152](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:152) |
| E2A_VENUE Brothel built false draw 0 selects tavern | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| E2A_VENUE Brothel built false draw 0.499999 selects tavern | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| E2A_VENUE Brothel built false draw 0.5 selects slum | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| E2A_VENUE Brothel built true draw 0 selects tavern | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | Target assertion failure | AssertionError: expected [ { npcId: 'npc_w1_guild_0', …(2) } ] to strictly equal [ …(2) ] | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| D001 exports the complete approved catalog including all five Peek views | Target assertion failure | AssertionError: expected { marker: 'TRIAL', …(19) } to strictly equal { marker: 'TRIAL', …(19) } | [473](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:473) |
| D002 validates the real JSON data to the complete approved value | Target assertion failure | AssertionError: expected { marker: 'TRIAL', …(19) } to strictly equal { marker: 'TRIAL', …(19) } | [482](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:482) |
| D003 freezes the exported catalog and nested Peek data | Target assertion failure | AssertionError: expected { marker: 'TRIAL', …(19) } to strictly equal { marker: 'TRIAL', …(19) } | [486](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:486) |
| C16_DATA_DIVISOR accepts the valid boundary 1 | **Must pass** | AssertionError: expected { actual: undefined, …(1) } to strictly equal { …(2) } | [575](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:575) |
| C16_DATA_DIVISOR accepts the valid boundary 100 | **Must pass** | AssertionError: expected { actual: undefined, …(1) } to strictly equal { …(2) } | [575](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:575) |
| E2B2_DATA_TEXT rejects missing unidentified text with its exact path and rule | Target assertion failure | AssertionError: expected undefined to be an instance of CatalogError | [469](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:469) |
| E2B2_DATA_TEXT rejects empty unidentified text with its exact path and rule | Target assertion failure | AssertionError: expected 'npc-ntr.json#text.unidentifiedMan: un…' to be 'npc-ntr.json#text.unidentifiedMan: ex…' // Object.is equality | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |
| E2B2_DATA_TEXT rejects missing confrontation text with its exact path and rule | Target assertion failure | AssertionError: expected undefined to be an instance of CatalogError | [469](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:469) |
| E2B2_DATA_TEXT rejects empty confrontation text with its exact path and rule | Target assertion failure | AssertionError: expected 'npc-ntr.json#text.confrontation: unex…' to be 'npc-ntr.json#text.confrontation: expe…' // Object.is equality | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |
| E2B2_DATA_TEXT rejects confrontation without name with its exact path and rule | Target assertion failure | AssertionError: expected 'npc-ntr.json#text.confrontation: unex…' to be 'npc-ntr.json#text.confrontation: expe…' // Object.is equality | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |

## Diff size, product estimate and current status
Tracked `git diff --stat`:
~~~text
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    | 13 ++++
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 65 ++++++++++++++++----
 .../src/__tests__/guard-bot-self.test.ts           | 70 ++++++++++++++++++++++
 .../simulation/src/__tests__/guard-bot.test.ts     | 11 ++++
 .../src/__tests__/npc-interaction-simple.test.ts   |  2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |  6 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 10 +++-
 7 files changed, 162 insertions(+), 15 deletions(-)
~~~
Git stat omits the untracked behaviour test: **378 new lines**, included in RED.patch. Total remains **540 insertions +15 deletions =555 changed lines**, across8 test/support paths (tests490, fixture/measurement support65). Product implementation estimate remains305; indicative combined range is860 before any further released changes. It is below the approximately1500-line signal; no split selected.

Current status:
~~~text
 M packages/core/src/ntr/__tests__/npc-ntr-data.test.ts
 M packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts
 M packages/simulation/src/__tests__/guard-bot-self.test.ts
 M packages/simulation/src/__tests__/guard-bot.test.ts
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-ntr-c14.test.ts
 M packages/simulation/src/__tests__/npc-ntr-week.test.ts
?? packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts
~~~
Nothing staged. HEAD/tree unchanged. Worktree `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2` and dependencies are retained for the next authorized step; the assigned original checkout and unrelated city checkout are unchanged. No storage cleanup;0 bytes reclaimed.

Oracle remains excluded: committed blob ae891b43371614e912e3f4bac7454bff5266feb3 and raw working LF SHA-256 `010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834`; no recapture or edit in r2. No product, state schema, dependency, CI, UI, timeout or threshold change. No extra quality/archive check was added.

The new SHA256SUMS.txt covers this delivery including its archived r1 evidence. The archived r1 manifest remains a historical manifest relative to its original delivery root; its bytes were preserved. The root manifest is refreshed to cover the complete relayed folder. T3 Claude on TUF relays p7e-e2b2/ to carry-over/p7e-e2b2-local/; no evidence branch is required.

Next action (under two minutes): review the single proposed fixture change at571 and issue a follow-up release before any edit/rerun.
