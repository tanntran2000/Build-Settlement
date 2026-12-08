# P7-C C1 RED-only handoff — HOLD for Claude baseline review

**Test20 fixture fix, 2026-12-07:** Owner (Tân), verbatim: **“Sửa fixture rồi GREEN (Recommended)”**. This brief authorized the fixture fix only; GREEN remains for a later brief after Claude checks this run. Added exactly one setup line in test20 before Smithy BUILD: `Object.assign(stock(template), { gold: 1000000, wood: 1000000, iron: 1000000 });`. No assertion, other test or other test file changed. The sole follow-up `red:red-simple-2` run collected18 tests: **1 control passed, 17 failed**. Test20 passed every pre-loop setup command and now fails at the expected v16 import assertion, at test:312/helper:78. Full evidence: [red-simple-2.txt](runner/red-simple-2.txt), [red-status-2.txt](runner/red-status-2.txt). **HOLD for Claude; GREEN has not started.**

**HOLD 1 and release:** The first RED-only attempt stopped after a suppressed missing-file read, with two new files written and no RED run. Owner (Tân), verbatim, 2026-12-07: **“Cho làm tiếp (Recommended)”**. Claude released HOLD1 and authorized continuation from step2. This report replaces the incomplete report. Uncertain paths were checked before reading; no read used `-ErrorAction SilentlyContinue` during the resumed turn.

Builder: **gpt-6.1-sol**, reasoning effort **xhigh**. Date: 2026-12-07.

## Result

The initial three requested individual RED commands and final status command ran once, in order, through the shared runner. The authorized fixture follow-up then ran `red:red-simple-2` and `run:red-status-2` once each with new labels. Across the latest run of each file, Vitest collected **32 tests**: **28 failed**, **4 passed controls**. Every failure is an explicit assertion; there was no missing-module import, compilation or collection failure.

**The initial test20 mismatch was a fixture defect and is now resolved at its first-failure boundary.** The first run stopped at Smithy BUILD with INSUFFICIENT_RESOURCES. Claude independently reproduced that result. Shipped Smithy costs are Gold10000/Wood6000/Iron6000 milli (`core/src/data/buildings.json:431–434`). The approved one-line resource provision allows BUILD, both SET_WORKERS commands, ASSIGN_NPC and all three PLACE_CRAFT_ORDER commands to succeed. The per-case Gold values1999/2000/2001/1000000 remain unchanged. Test20 now stops at the predicted v16 import boundary, not at setup.

All **28 feature tests** now fail at the predicted missing-feature boundary in their latest runs. All **4 passing tests are controls** for existing behavior and are identified individually below. Matching here means the **first failure** matches §16; it does not claim later assertions in the same test have executed or been validated.

**HOLD now.** No product edit, GREEN implementation, commit, push, PR or merge was performed. Claude completed the initial independent base dry-run; review of this single fixture-fix run remains outstanding.

## Basis and scope

- Checkout: `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01`.
- Branch: `feat/p7c-c1-action-points`.
- All initial and follow-up RED/status logs name HEAD `4f31c51572b889b0630cf0df0eef57ce7ff08d65`, tree `be983c000db1429967ddd187a25c2629ff3b284b`.
- Binding plan: `binding-plan-98d268a.md`, SHA-256 `808cf8775a936c316b09e19784e334238e6217def166454da97a2de2c6edb1a2`; Correction1 read fully in the initial turn.
- Spec copy unchanged: SHA-256 `385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014`.
- Correction1 owner decision, verbatim: **“Duyệt cả 8 (Recommended)”**. Needs100, request fail-closed, history copy, training omitted from interactions, preserved digests and determinism-only test27 remain the contract.
- Shared runner identity checked before preparation: SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`.
- Config identity checked before preparation: SHA-256 `41c4e4b738990176eec8161b6dfdbb53283fdd4f007a42d87fa45d0dafa64801`.
- The initial two test files are **unchanged** from HOLD1; their hashes below equal the hashes recorded in the incomplete report. The simple-action test file has only the authorized one-line test20 setup fix relative to its first RED run. No assertion, existing product expectation, fixture file, digest, product file, runner, script or config was edited.
- Test27 has **no timing assertion and no new timeout**. It compares two complete100-NPC replay results; later timing evidence remains separate under Correction1.7.

## Runner phases and exit codes

Runner prefix for every phase:

```text
node C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/runner/p7c-c1-run.json
```

Preparation was completed before HOLD1 and was not repeated after its release. The RED-kind runner succeeds only when the child test command exits nonzero; therefore the RED child exit1 and runner exit0 are intentional and distinct.

| Phase | Command after `--` | Child exit | Runner exit | UTC completion / full log |
|---|---|---:|---:|---|
| `run:fetch` | `git fetch origin` | 0 | 0 | 2026-12-07T07:14:44.272Z — [fetch.txt](runner/fetch.txt) |
| `run:status` | `git status --porcelain` | 0; stdout empty | 0 | 2026-12-07T07:14:51.700Z — [status.txt](runner/status.txt) |
| `run:switch` | `git switch -c feat/p7c-c1-action-points 4f31c51572b889b0630cf0df0eef57ce7ff08d65` | 0 | 0 | 2026-12-07T07:14:58.478Z — [switch.txt](runner/switch.txt) |
| `run:ci` | `npm ci` | 0 | 0 | 2026-12-07T07:15:36.486Z — [ci.txt](runner/ci.txt) |
| `red:red-data` | `npx vitest run packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` | 1 | 0 | 2026-12-07T07:46:09.026Z — [red-data.txt](runner/red-data.txt) |
| `red:red-upgrade` | `npx vitest run packages/persistence/src/__tests__/upgrade-v15.test.ts` | 1 | 0 | 2026-12-07T07:46:24.420Z — [red-upgrade.txt](runner/red-upgrade.txt) |
| `red:red-simple` | `npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | 1 | 0 | 2026-12-07T07:46:50.832Z — [red-simple.txt](runner/red-simple.txt) |
| `run:red-status` | `git status --porcelain` | 0 | 0 | 2026-12-07T07:46:58.786Z — [red-status.txt](runner/red-status.txt) |
| `red:red-simple-2` | `npx vitest run packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | 1 | 0 | 2026-12-07T07:56:12.701Z — [red-simple-2.txt](runner/red-simple-2.txt) |
| `run:red-status-2` | `git status --porcelain` | 0 | 0 | 2026-12-07T07:56:22.772Z — [red-status-2.txt](runner/red-status-2.txt) |

`npm ci` added181 packages, audited187, reported0 vulnerabilities and exited0. Its allow-scripts warning about esbuild was left unchanged; no dependency/config retry or approval action was taken.

Latest final status (`red-status-2`) stdout, verbatim; identical to the initial status:

```text
?? packages/core/src/interaction/
?? packages/persistence/src/__tests__/upgrade-v15.test.ts
?? packages/simulation/src/__tests__/npc-interaction-simple.test.ts
```

Git's default porcelain display groups the new core directory rather than expanding its test-file path. The written file there is `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts`. No tracked modification is listed. All results are still uncommitted on the approved base.

## File hashes and observed counts

| File | SHA-256 | Tests | Passed controls | Failed | Vitest duration |
|---|---|---:|---:|---:|---|
| `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts` | `42dbb3a81261722b9c0091a0bcb3aaf3df000457f68c982b045e423e23ed5118` | 7 | 1 | 6 | 5.21s; test bodies209ms |
| `packages/persistence/src/__tests__/upgrade-v15.test.ts` | `b7dfc3e46f8ca06f43eb71575263aaad16e3bec8610ef890c20379c6cf5d6d83` | 7 | 2 | 5 | 3.42s; test bodies137ms |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | `8e348c8a93b3840e6f94b1e290da64852e4b793deee6a8eaf609c846f6f14f74` | 18 | 1 | 17 | latest2.62s; test bodies364ms; [red-simple-2.txt](runner/red-simple-2.txt) |
| **Total** | — | **32** | **4** | **28** | No whole-suite run requested or performed |

The two HOLD1 files have no change to list. The simple file's refusal helper compares full portable-codec results plus raw JSON bytes; Report-phase refusal fixtures cannot be exported as playable Planning saves, so it does not demand a successful export in Report phase. This helper is unchanged. The only follow-up source change is this exact insertion:

```diff
--- a/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
+++ b/packages/simulation/src/__tests__/npc-interaction-simple.test.ts
@@
 it('ordered rest forecasts use the same paid-wage opening as End Week', () => {
   let template = fixture(); const npcId = template.npcs[0].character.id;
+  Object.assign(stock(template), { gold: 1000000, wood: 1000000, iron: 1000000 });
   template = ok(template, 'BUILD', { tileId: 'spec-2', typeId: 'smithy' }).next;
```

Read-only byte verification: removing exactly that added line and its LF from the current test text yields SHA-256 `cd82ea900752ed944c653cdbd5b0ba2320b4eb4fe5f91605587293b2d68f08c5`, exactly the first-run file hash. This confirms the assertions and every other test byte stayed unchanged.

## Per-test predicted and observed first failure

File column mapping:

- **D** — `packages/core/src/interaction/__tests__/npc-interaction-data.test.ts`, full evidence [red-data.txt](runner/red-data.txt).
- **U** — `packages/persistence/src/__tests__/upgrade-v15.test.ts`, full evidence [red-upgrade.txt](runner/red-upgrade.txt).
- **S** — `packages/simulation/src/__tests__/npc-interaction-simple.test.ts`, latest full evidence [red-simple-2.txt](runner/red-simple-2.txt); initial [red-simple.txt](runner/red-simple.txt) retained for the fixture-defect history.

Failure lines below quote the first assertion diagnostic from those logs. The existing `// Object.is equality` suffix is omitted where it adds no information. Controls have no failure line and are compared against their predicted passing behavior.

| File | Test name | §16 prediction / control reason | Observed first failure line or control result | Match |
|---|---|---|---|---|
| D | `pins every shipped NPC_INTERACTION value and freezes nested data` | Missing NPC_INTERACTION; explicit presence assertion | `AssertionError: Missing core export NPC_INTERACTION: expected undefined to be defined` — test:78, helper:46 | Yes |
| D | `reports exact diagnostics for malformed interaction catalog fields` | Missing validateNpcInteraction; explicit function assertion | `AssertionError: Missing core export validateNpcInteraction: expected 'undefined' to be 'function'` — test:91, helper:41 | Yes |
| D | `mutation probe catches a wrong diagnostic path and a changed shipped numeric value` | Missing validator/catalog before probe | `AssertionError: Missing core export validateNpcInteraction: expected 'undefined' to be 'function'` — test:144, helper:41 | Yes |
| D | `new game appends a week-one Player log and generated NPC interaction last` | Current Player key list lacks actions | `AssertionError: expected [ 'character', 'profile', …(2) ] to strictly equal [ 'character', 'profile', …(3) ]` — test:162; diff removes expected `actions` | Yes |
| D | `validates contiguous five-entry logs and matching pending refusal` | Missing isPlayerActionLog/isNpcInteraction | `AssertionError: Missing core export isPlayerActionLog: expected 'undefined' to be 'function'` — test:175, helper:41 | Yes |
| D | `allows request for every current status but rejects slave renewal through real imports` | Current slave request check returns false instead of true | `AssertionError: Current slave request notice is valid: expected false to be true` — test:207 | Yes |
| D | `control: the real codec already rejects a slave renewal without changing stored bytes` | **Control:** existing codec already rejects slave renewal with exact INVALID_SAVE_STATE and preserves original bytes | **Passed.** The sole nonfailed test in the7-test file; complete invalid-save object and preserved bytes asserted | Yes — control |
| U | `upgrades each v15 fixture to v16 with only version and appended interaction fields` | Current decoder returns15 instead of16 | `AssertionError: life-5-weeks.json: expected 'tile-society-15' to be 'tile-society-16'` — test:76 | Yes |
| U | `preserves a trained Player and reserves exactly one point when upgrading v15` | Missing upgradeV15Session | `AssertionError: Missing persistence export upgradeV15Session: expected 'undefined' to be 'function'` — test:100, helper:27 | Yes |
| U | `chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves` | Current v14 upgrade returns15 instead of16 | `AssertionError: life-5-weeks.json: expected 'tile-society-15' to be 'tile-society-16'` — test:119 | Yes |
| U | `refuses forged v15 fields and invalid current logs without repairing or refilling` | Ruleset16 is unsupported, so old codec emits INCOMPATIBLE_SAVE rather than current INVALID_SAVE_STATE | `AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } }` — test:160; full diff received INCOMPATIBLE_SAVE/old-version message, expected INVALID_SAVE_STATE/complete-session message | Yes |
| U | `round-trips 100 NPCs with full histories and interaction state within one MiB` | Generated interaction absent | `AssertionError: Generated full-history NPC has interaction: expected undefined to strictly equal { weeksNeglected: +0, …(4) }` — test:192 | Yes |
| U | `control: reading a supported v15 source never rewrites its fixture file` | **Control:** existing supported-v15 read succeeds and leaves the source fixture unchanged; does not pin current output version | **Passed.** Existing read behavior and source bytes verified | Yes — control |
| U | `control: pre-v14 portable saves remain refused with the complete old-version diagnostic` | **Control:** existing pre-v14 refusal remains exact INCOMPATIBLE_SAVE/old-version message | **Passed.** Full failure object and unchanged fixture bytes verified | Yes — control |
| S | `Talk spends one point and changes exactly familiarity3 trust2` | First NPC_ACTION unsupported | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:123, helper:57 | Yes |
| S | `Gift consumes exactly the selected single storage item at each shipped rarity` | NPC_ACTION gift unsupported, no consumption | `AssertionError: NPC_ACTION gift must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:145, helper:57 | Yes |
| S | `Praise meets recognition and applies respect3 mind-2` | NPC_ACTION praise unsupported | `AssertionError: NPC_ACTION praise must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:163, helper:57 | Yes |
| S | `Discipline changes fear5 resentment4 obedience3 mind2` | NPC_ACTION discipline unsupported | `AssertionError: NPC_ACTION discipline must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:172, helper:57 | Yes |
| S | `clamps every affected stat at both legal endpoints` | First simple action unsupported | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:185, helper:57 | Yes |
| S | `scales greedy Talk and Gift at strength0 50 100` | First simple action unsupported | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:216, helper:57 | Yes |
| S | `scales tenderness and proud with one final truncation` | First simple action unsupported | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:233, helper:57 | Yes |
| S | `Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week` | NPC_ACTION orderRest unsupported | `AssertionError: NPC_ACTION orderRest must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:262, helper:57 | Yes |
| S | `ordered rest forecasts use the same paid-wage opening as End Week` | §16 test20: missing interaction state/import/helper support; expected to reach the v16 input boundary | **`AssertionError: Valid v16 hand-authored fixture must import through the real codec: expected false to be true // Object.is equality`** — test:312, helper:78; all pre-loop setup commands succeeded | **Yes — after authorized fixture fix** |
| S | `a sixth action fails without changing any serialized byte` | First Talk unsupported before budget sequence can run | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:333, helper:57 | Yes |
| S | `Player Training Yard join spends one point and leaving refunds none` | Existing Player join writes no training log | `AssertionError: expected undefined to strictly equal { Object (week, entries, ...) }` — test:341; full diff expects week2/seq0 training/null/done, receives undefined | Yes |
| S | `a valid imported full log cannot refill through clear rejoin or reload` | Existing codec refuses16 | `AssertionError: Valid v16 hand-authored fixture must import through the real codec: expected false to be true` — test:366, helper:78 | Yes |
| S | `reports exact NPC actions and omits interactions on an empty or training-only week` | NPC_ACTION/report feature absent; empty omission alone is baseline behavior | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:380, helper:57 | Yes |
| S | `records one safe history increment and one recent line per completed action` | First NPC_ACTION unsupported | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:400, helper:57 | Yes |
| S | `refuses stale revision and invalid payload atomically` | First NPC_ACTION unsupported before taxonomy cases | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — test:415, helper:57 | Yes |
| S | `preserves deterministic complete End Week for 100 NPCs across60 weeks` | Action sequence cannot start on base; determinism only, per Correction1.7 | `AssertionError: NPC_ACTION talk must succeed: UNSUPPORTED_ACTION: expected false to be true` — replay:447, test:487, helper:57 | Yes |
| S | `ANSWER_NOTICE on an imported request fails WRONG_NOTICE with bytes unchanged` | Current request shape/codec/handler lacks fail-closed contract; base cannot import16 | `AssertionError: Valid v16 hand-authored fixture must import through the real codec: expected false to be true` — test:502, helper:78 | Yes — blocked at expected import boundary |
| S | `control: an empty week already omits the interactions property entirely` | **Control:** existing empty-week report has no own interactions property and leaves input bytes unchanged | **Passed.** The sole nonfailed test in the18-test file | Yes — control |

## Limits and next review

- Data and upgrade files were left untouched after HOLD1. Exactly one owner-authorized test20 setup line was added after the first simple-action RED run, followed by exactly one new RED run and status phase. No assertions or other tests changed, and no second fixture-fix iteration occurred.
- The initial Smithy setup mismatch is preserved in the old log and resolved by the latest run. Test20's observed import assertion now matches the intended missing-feature boundary; its forecast comparisons remain unexecuted until v16 support exists.
- The diagnostic mutation probe is present, but base execution stops at missing validateNpcInteraction. Its deliberate wrong-path/value branches have **not executed**; no mutation-killed claim is made.
- Full remaining test bodies, later loop rows, report freezing, full100-NPC round trip, the60-week action replay, and request dispatch after a successful v16 import cannot yet be observed on base because their first feature assertions stop execution. Claude should review those bodies as well as verifying each first failure.
- Only the three requested individual files and the specifically authorized simple-file follow-up ran. No lint, typecheck, architecture gate, whole suite, build, smoke, timing evidence script or golden/fixture generation was run in these RED-only turns.
- Local runner logs and this report are handoff artifacts, not committed G5 evidence. AGENTS §6 evidence requirements still apply later.
- Keep the branch and all three untracked tests. This fixture-only task ends at **HOLD** pending Claude's check of `red-simple-2`; GREEN requires the later brief. Do not treat a queued message as a release.
