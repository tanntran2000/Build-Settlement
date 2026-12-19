# E2b.2 RED under release r4 — accepted, HOLD for GREEN

**RED acceptance met: 84 intended target failures and all 256 protected controls pass.** Builder **gpt-6.1-sol / xhigh**. Typecheck and lint exit 0. Focused RED child exit 1, runner exit 0. No product change, commit, push or PR.

## Owner / Orchestrator next action

1. Review this RED handback and send the GREEN release when ready. No new scope or split decision is proposed.

The runner is placed in HOLD at the required RED boundary; no further test edits or runs follow this result. Recorded 2026-12-19T07:06:20.642Z.

## Authority and release history

r4: 35096e57b6326ac52ca398080a000dc945e56bc5, docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r4.md. Owner “Duyệt gửi RED r4 E2b.2”; relay approval “Duyệt gửi RED r4”. Original RED 85e5d43b, r2 e6a541ff and r3 2ce50234 remain binding.

r1 HOLD (relay 9861eb2d): baseline 268/268 in six files, then TS2345 at data test line 598; lint/RED not run. r2 applied two typing-only lines, closing that issue. r1 files remain in r1-hold/.

r2 HOLD (relay 1345c5ee): typecheck/lint exit 0; 86 failed / 254 passed. The 84 intended feature cases failed at target assertions, but divisor acceptance values 1 and 100 failed because their fixture cloned future EXPECTED. r2 files and raw JSON remain in r2-hold/.

r3 HOLD (relay 61cd99fe): the inline copy command lost quotes and failed with SyntaxError, followed incorrectly by a runner MODULE_NOT_FOUND. No test edit/typecheck/lint/RED occurred. The r3 report, README and manifest were moved to r3-hold/; its results and original runner log were also preserved there. The old HOLD is runner/released/HOLD-e2b2-red-copy-r3.txt.

r4 copied the exact Git blob using the supplied cmd /c command. It exited 0. Get-FileHash returned BB088680A48063F583E5C96A8ECFDF9FEA4E1324F472D463C9986202C09E567B before any runner call. The initial runner preflight found the old r3 log name and exited 1 without executing the editor or creating HOLD. The original log was moved to r3-hold/e2b2-redfix-r3-before-r4.txt; the explicitly authorized r3 label then ran successfully. No old log was overwritten.

## Pinned environment and three authorized lines

W: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2. Branch feat/p7e-e2b2-ntr-behaviour. HEAD/base 000cf9744f44da28df01acddae0e29151889d37e; tree 3874891e8cffe9586fbbb1c42a69490280edc64f. Eight RED test/support paths changed; nothing staged. The worktree and installed dependencies are retained for GREEN. No cleanup; 0 bytes reclaimed.

| Release | File and line | Before → after | Result |
|---|---|---|---|
| r2 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:596 | empty-confrontation tuple adds fifth argument false | applied |
| r2 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:323 | expectedContext gains core.ItemWeekContext annotation | applied |
| r3 under r4 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:571 | structuredClone(EXPECTED) → structuredClone(currentData()) | applied |

The editor's pre-edit LF-normalized SHA-256 was 0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4; post-edit b911cc596852b234555fe1905801c50d61e40a843d8479bd5d1b94205c29f911. It kept CRLF and wrote 20,277 bytes. Divisor values 1 and 100, their mutation and exact assertion at line 575 did not change. D001–D003 still pin the complete future catalog. No other test line changed in r4.

## Commands, exits and UTC times

R = node C:/Users/ADMIN/.t3/local-drafts/_shared/haven-run.cjs C:/Users/ADMIN/.t3/local-drafts/p7e-e2b2/p7e-e2b2-run.json. Full commands/stdout/stderr are in the corresponding runner logs.

| Label | Child / runner exit | UTC start → end |
|---|---|---|
| e2b2-redfix-r3 | 0 / 0 | 2026-12-19T07:02:49.352Z → 2026-12-19T07:02:49.420Z |
| e2b2-red-typecheck-r3 | 0 / 0 | 2026-12-19T07:02:53.079Z → 2026-12-19T07:03:12.612Z |
| e2b2-red-lint-r3 | 0 / 0 | 2026-12-19T07:03:16.009Z → 2026-12-19T07:03:24.047Z |
| e2b2-red-r3 | 1 / 0 | 2026-12-19T07:03:32.290Z → 2026-12-19T07:04:47.891Z |

The focused command ran the six baseline test files plus npc-ntr-behaviour.test.ts with the JSON reporter, writing red-vitest-r3.json. Typecheck covered all workspaces; svelte-check reported 0 errors and 0 warnings. Lint used eslint . --max-warnings=0. No baseline, install, build, quiet, timing or new timeout was added.

## RED acceptance and cloud comparison

Local total 340: **84 failed / 256 passed**, 6 failed files / 1 passed. All 84 expected failing cases hit their same pinned assertion locations from r2. Every protected control passes, including C16_DATA_DIVISOR 1 and 100. Unexpected passes 0; setup/TypeError/SyntaxError/is-not-function failures 0; outside-allowlist failures 0; protected failures 0.

The cloud reference is 84 failed / 256 passed; count differences are 0 failed and 0 passed. The two r2 protected failures now pass; the other 338 case dispositions are unchanged. The failing assertions represent absent E2b.2 product behaviour at the pinned base.

| Test file | Failed | Passed |
|---|---|---|
| packages/simulation/src/__tests__/guard-bot-self.test.ts | 17 | 17 |
| packages/simulation/src/__tests__/guard-bot.test.ts | 1 | 7 |
| packages/simulation/src/__tests__/npc-interaction-simple.test.ts | 0 | 19 |
| packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts | 49 | 0 |
| packages/simulation/src/__tests__/npc-ntr-c14.test.ts | 2 | 26 |
| packages/simulation/src/__tests__/npc-ntr-week.test.ts | 7 | 85 |
| packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | 8 | 102 |

| Protected group | Passed | Failed |
|---|---|---|
| Frozen no-route oracle | 4/4 | 0 |
| E2a ordinary stream pin | 1/1 | 0 |
| Legacy dispatcher RNG pin | 1/1 | 0 |
| Skip/absence controls | 8/8 | 0 |
| E2b.1 long-contact/data | 34/34 | 0 |
| Separate 30% extra-act edges | 4/4 | 0 |
| across60 full replay | 1/1 | 0 |

The no-route oracle comparisons pass in the focused run. Frozen oracle provenance remains blob ae891b43371614e912e3f4bac7454bff5266feb3, SHA-256 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834. It was not edited or recaptured.

## Every test: expected versus actual and failing assertion

The table covers all 340 executed cases. RED-RESULTS.json retains each expected template/parameters/assertion source, actual first failure message, exact assertion expression, line/column and full failure stacks. No test was edited after this RED result.

| # | Test | Expected | Actual | Failing assertion line |
|---|---|---|---|---|
| 1 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S01 detects an invalid successful next session as P1 at step 1 | pass | passed; PROTECTED_PASS | — |
| 2 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S02 reports an escaping frozen-input write as P2 at step 1 | pass | passed; PROTECTED_PASS | — |
| 3 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S03 detects an empty refusal code as P3 at step 1 | pass | passed; PROTECTED_PASS | — |
| 4 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S03 detects an empty refusal message as P3 at step 1 | pass | passed; PROTECTED_PASS | — |
| 5 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S04 reports an executor Error as P6 at step 1 | pass | passed; PROTECTED_PASS | — |
| 6 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S04 reports an observation Error as P6 at step 1 | pass | passed; PROTECTED_PASS | — |
| 7 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S05 catches a process-local counter changing step 3 as P4 | pass | passed; PROTECTED_PASS | — |
| 8 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S06 catches alias-dependent continuation after reload at step 2 as P5 | pass | passed; PROTECTED_PASS | — |
| 9 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S07 draws at least one non-NEXT_WEEK command in 256 Report draws | pass | passed; PROTECTED_PASS | — |
| 10 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S07 checks each executed step through four weeks including Report refusals | pass | passed; PROTECTED_PASS | — |
| 11 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S08 probes CITY_FALLEN once and stops without changing the fallen state | pass | passed; PROTECTED_PASS | — |
| 12 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S09 preserves an open crisis card across a real Planning reload | pass | passed; PROTECTED_PASS | — |
| 13 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S10 replays recorded commands without consulting the current generator | pass | passed; PROTECTED_PASS | — |
| 14 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S11 refuses odd JSON commands without throwing or changing state | pass | passed; PROTECTED_PASS | — |
| 15 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S12 reports a refusal that changed its unfrozen input as P2 | pass | passed; PROTECTED_PASS | — |
| 16 | packages/simulation/src/__tests__/guard-bot-self.test.ts: S12 control treats the real executor stale-revision refusal as an ordinary refusal | pass | passed; PROTECTED_PASS | — |
| 17 | packages/simulation/src/__tests__/guard-bot-self.test.ts: real executor seed 1 normal survives four weeks and replays exactly | pass | passed; PROTECTED_PASS | — |
| 18 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects negative Live | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 19 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects Live below Core | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 20 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects Sharing above range | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 21 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects regular without lane | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 22 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects lane without regular | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 23 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects duplicate discovery | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 24 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects choice without event | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 25 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects caught cap | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 26 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects unknown view | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 27 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects future event week | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 28 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects six cards | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 29 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects duplicate card id | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 30 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects unknown card lane | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 31 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_INVARIANT independently rejects letGo card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 32 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_BODY rejects a broken sum independently and accepts an unidentified historical card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [516](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:516) |
| 33 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_WIRING catches a valid-shaped body partner with no NTR lane through checkStep | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [563](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:563) |
| 34 | packages/simulation/src/__tests__/guard-bot-self.test.ts: E2B2_GUARD_TIERS counts unique threshold crossings through week 40 without mutating or counting week 41 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [571](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot-self.test.ts:571) |
| 35 | packages/simulation/src/__tests__/guard-bot.test.ts: seed 1 normal completes without a guard failure and reloads in Planning | pass | passed; PROTECTED_PASS | — |
| 36 | packages/simulation/src/__tests__/guard-bot.test.ts: seed 1 easy completes without a guard failure and reloads in Planning | pass | passed; PROTECTED_PASS | — |
| 37 | packages/simulation/src/__tests__/guard-bot.test.ts: seed 2 normal completes without a guard failure and reloads in Planning | pass | passed; PROTECTED_PASS | — |
| 38 | packages/simulation/src/__tests__/guard-bot.test.ts: seed 2 easy completes without a guard failure and reloads in Planning | pass | passed; PROTECTED_PASS | — |
| 39 | packages/simulation/src/__tests__/guard-bot.test.ts: seed 1 normal has the same commands and step hashes in a second generated run | pass | passed; PROTECTED_PASS | — |
| 40 | packages/simulation/src/__tests__/guard-bot.test.ts: tries all 48 command types across the four fixed baselines | pass | passed; PROTECTED_PASS | — |
| 41 | packages/simulation/src/__tests__/guard-bot.test.ts: replays every committed regression and accepts an empty replay folder | pass | passed; PROTECTED_PASS | — |
| 42 | packages/simulation/src/__tests__/guard-bot.test.ts: E2B2_GUARD_REPORT carries partial week-40 tier diagnostics without changing fixed baselines or command selection | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [253](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/guard-bot.test.ts:253) |
| 43 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Talk spends one point and changes exactly familiarity3 trust2 | pass | passed; PROTECTED_PASS | — |
| 44 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Gift consumes exactly the selected single storage item at each shipped rarity | pass | passed; PROTECTED_PASS | — |
| 45 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Praise meets recognition and applies respect3 mind-2 | pass | passed; PROTECTED_PASS | — |
| 46 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Discipline changes fear5 resentment4 obedience3 mind2 | pass | passed; PROTECTED_PASS | — |
| 47 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: clamps every affected stat at both legal endpoints | pass | passed; PROTECTED_PASS | — |
| 48 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: scales greedy Talk and Gift at strength0 50 100 | pass | passed; PROTECTED_PASS | — |
| 49 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: scales tenderness and proud with one final truncation | pass | passed; PROTECTED_PASS | — |
| 50 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week | pass | passed; PROTECTED_PASS | — |
| 51 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: a sixth action fails without changing any serialized byte | pass | passed; PROTECTED_PASS | — |
| 52 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: Player Training Yard join spends one point and leaving refunds none | pass | passed; PROTECTED_PASS | — |
| 53 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: a valid imported full log cannot refill through clear rejoin or reload | pass | passed; PROTECTED_PASS | — |
| 54 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: reports exact NPC actions and omits interactions on an empty or training-only week | pass | passed; PROTECTED_PASS | — |
| 55 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: records one safe history increment and one recent line per completed action | pass | passed; PROTECTED_PASS | — |
| 56 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: refuses stale revision and invalid payload atomically | pass | passed; PROTECTED_PASS | — |
| 57 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: preserves deterministic complete End Week for 100 NPCs across60 weeks | pass | passed; PROTECTED_PASS | — |
| 58 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: ANSWER_NOTICE on an imported request follows C2 choice rules atomically | pass | passed; PROTECTED_PASS | — |
| 59 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: AstraP1: Order rest recovers an exhausted posted NPC exactly once | pass | passed; PROTECTED_PASS | — |
| 60 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: AstraP2: Talk truncates imported fractional familiarity to an integer | pass | passed; PROTECTED_PASS | — |
| 61 | packages/simulation/src/__tests__/npc-interaction-simple.test.ts: control: an empty week already omits the interactions property entirely | pass | passed; PROTECTED_PASS | — |
| 62 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [102](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:102) |
| 63 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 54 preference privacy flaw impatient caught 0 gives score 39/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 64 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 55 preference privacy flaw impatient caught 0 gives score 40/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 65 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 64 preference privacy flaw impatient caught 0 gives score 49/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 66 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 65 preference privacy flaw impatient caught 0 gives score 50/public true | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 67 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 39 preference novelty flaw proud caught 0 gives score 44/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 68 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 45 preference roleplay flaw proud caught 0 gives score 45/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 69 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 50 preference tenderness flaw greedy caught 0 gives score 45/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 70 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 50 preference privacy flaw jealous caught 0 gives score 30/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 71 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 50 preference privacy flaw lazy caught 0 gives score 30/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 72 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 49 preference privacy flaw impatient caught 3 gives score 34/public false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 73 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 50 preference privacy flaw impatient caught 3 gives score 65/public true | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 74 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_STYLE Mind 100 preference novelty flaw greedy caught 3 gives score 150/public true | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [74](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:74) |
| 75 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_COVER Light caught 0 roll 0.199999 covered true at the exact threshold | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [126](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:126) |
| 76 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_COVER Light caught 0 roll 0.2 covered false at the exact threshold | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [123](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:123) |
| 77 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_COVER Light caught 3 roll 0.499999 covered true at the exact threshold | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [126](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:126) |
| 78 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_COVER Light caught 3 roll 0.5 covered false at the exact threshold | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [123](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:123) |
| 79 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW post clear 0.499999 part 0 yields both identified true arousal 15 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 80 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW post clear 0.5 part 0 yields shadow identified false arousal 5 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 81 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW tavern clear 0.5 part 0 yields blur identified false arousal 10 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 82 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW brothel clear 0.5 part 0 yields blur identified false arousal 10 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 83 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW slum clear 0.5 part 0 yields shadow identified false arousal 5 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 84 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW slum clear 0 part 0.3333333333333333 yields him identified true arousal 10 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 85 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_VIEW slum clear 0 part 0.6666666666666666 yields her identified false arousal 15 | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 86 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_CAUGHT old 0 draw 0.149999 becomes 1 and does not change this events cover input | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| 87 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_CAUGHT old 0 draw 0.15 becomes 0 and does not change this events cover input | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| 88 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_CAUGHT old 3 draw 0 becomes 3 and does not change this events cover input | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [151](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:151) |
| 89 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [79](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:79) |
| 90 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_HIDDEN Leave uses excuse 0 with no view, identity or card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| 91 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_HIDDEN Leave uses excuse 1 with no view, identity or card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| 92 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_HIDDEN Leave uses excuse 2 with no view, identity or card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [169](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:169) |
| 93 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_APPROVED leave is open and never caught or confronted | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [180](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:180) |
| 94 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_APPROVED peek is open and never caught or confronted | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [180](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:180) |
| 95 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [191](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:191) |
| 96 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_GOSSIP closeness 59 draw 0 discovers false once per event | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| 97 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_GOSSIP closeness 60 draw 0.249999 discovers true once per event | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| 98 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_GOSSIP closeness 60 draw 0.25 discovers false once per event | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [203](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:203) |
| 99 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [216](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:216) |
| 100 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [230](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:230) |
| 101 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [244](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:244) |
| 102 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [255](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:255) |
| 103 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [266](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:266) |
| 104 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [282](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:282) |
| 105 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [307](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:307) |
| 106 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [326](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:326) |
| 107 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [340](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:340) |
| 108 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [351](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:351) |
| 109 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [361](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:361) |
| 110 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts: E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [377](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:377) |
| 111 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F1 decline closes the route gate before final validation and preserves the input | pass | passed; PROTECTED_PASS | — |
| 112 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C15_F1 successful force closes the Hall servant route before validation without changing the input | pass | passed; PROTECTED_PASS | — |
| 113 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F2 all outcomes precede planning with reversed storage false | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [112](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-c14.test.ts:112) |
| 114 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F2 all outcomes precede planning with reversed storage true | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [112](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-c14.test.ts:112) |
| 115 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 letGo false skip draw 0.249999 yields true at the exact catalog boundary | pass | passed; PROTECTED_PASS | — |
| 116 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 letGo false skip draw 0.25 yields false at the exact catalog boundary | pass | passed; PROTECTED_PASS | — |
| 117 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 letGo true skip draw 0.349999 yields true at the exact catalog boundary | pass | passed; PROTECTED_PASS | — |
| 118 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 letGo true skip draw 0.35 yields false at the exact catalog boundary | pass | passed; PROTECTED_PASS | — |
| 119 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 harassment mirrors the scheduled skip for letGo false | pass | passed; PROTECTED_PASS | — |
| 120 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 harassment mirrors the scheduled skip for letGo true | pass | passed; PROTECTED_PASS | — |
| 121 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll | pass | passed; PROTECTED_PASS | — |
| 122 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream | pass | passed; PROTECTED_PASS | — |
| 123 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4 invariant rejects a known body part incompatible with the planned event kind | pass | passed; PROTECTED_PASS | — |
| 124 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4 load recovers an otherwise valid accepted v18 plan then END_WEEK advances without a body act | pass | passed; PROTECTED_PASS | — |
| 125 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects extra plan key | pass | passed; PROTECTED_PASS | — |
| 126 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects wrong week | pass | passed; PROTECTED_PASS | — |
| 127 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects unknown kind | pass | passed; PROTECTED_PASS | — |
| 128 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects unknown part | pass | passed; PROTECTED_PASS | — |
| 129 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects unknown lane | pass | passed; PROTECTED_PASS | — |
| 130 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects unknown venue | pass | passed; PROTECTED_PASS | — |
| 131 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects invalid absent | pass | passed; PROTECTED_PASS | — |
| 132 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects invalid choice | pass | passed; PROTECTED_PASS | — |
| 133 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects letGo with choice | pass | passed; PROTECTED_PASS | — |
| 134 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects invalid meter | pass | passed; PROTECTED_PASS | — |
| 135 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects missing NTR key | pass | passed; PROTECTED_PASS | — |
| 136 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL recovery still rejects closed route gate | pass | passed; PROTECTED_PASS | — |
| 137 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F4_CONTROL compatible plans round-trip without recovery | pass | passed; PROTECTED_PASS | — |
| 138 | packages/simulation/src/__tests__/npc-ntr-c14.test.ts: C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation | pass | passed; PROTECTED_PASS | — |
| 139 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_BASELINE zero gives complete main result bytes | pass | passed; PROTECTED_PASS | — |
| 140 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_BASELINE mansion gives complete main result bytes | pass | passed; PROTECTED_PASS | — |
| 141 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_BASELINE hall-39 gives complete main result bytes | pass | passed; PROTECTED_PASS | — |
| 142 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_BASELINE mixed gives complete main result bytes | pass | passed; PROTECTED_PASS | — |
| 143 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 0 is pure | pass | passed; PROTECTED_PASS | — |
| 144 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 24 is pure | pass | passed; PROTECTED_PASS | — |
| 145 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 25 is curious | pass | passed; PROTECTED_PASS | — |
| 146 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 49 is curious | pass | passed; PROTECTED_PASS | — |
| 147 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 50 is willing | pass | passed; PROTECTED_PASS | — |
| 148 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 74 is willing | pass | passed; PROTECTED_PASS | — |
| 149 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 75 is corrupted | pass | passed; PROTECTED_PASS | — |
| 150 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_TIER Live 100 is corrupted | pass | passed; PROTECTED_PASS | — |
| 151 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_LEVEL uses the highest lane and ordinal lane order for ties | pass | passed; PROTECTED_PASS | — |
| 152 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_GATE Hall bond 39/39 gives false | pass | passed; PROTECTED_PASS | — |
| 153 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_GATE Hall bond 39/40 gives false | pass | passed; PROTECTED_PASS | — |
| 154 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_GATE Hall bond 40/40 gives true | pass | passed; PROTECTED_PASS | — |
| 155 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_GATE Hall bond 40/41 gives true | pass | passed; PROTECTED_PASS | — |
| 156 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_GATE Mansion closes even at bond 100 | pass | passed; PROTECTED_PASS | — |
| 157 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_CHANCE tier Live 0 uses exact arithmetic and cap | pass | passed; PROTECTED_PASS | — |
| 158 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_CHANCE tier Live 25 uses exact arithmetic and cap | pass | passed; PROTECTED_PASS | — |
| 159 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_CHANCE tier Live 75 uses exact arithmetic and cap | pass | passed; PROTECTED_PASS | — |
| 160 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes | pass | passed; PROTECTED_PASS | — |
| 161 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_CLOSED expired bond cancels the pending plan and choice without a gain | pass | passed; PROTECTED_PASS | — |
| 162 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_SETTLE no event settles every lane by two without lowering Core | pass | passed; PROTECTED_PASS | — |
| 163 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN chance edge 0.099999 plans true | pass | passed; PROTECTED_PASS | — |
| 164 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN chance edge 0.1 plans false | pass | passed; PROTECTED_PASS | — |
| 165 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Pure reserves five draws and picks harassment part at 0 | pass | passed; PROTECTED_PASS | — |
| 166 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Pure reserves five draws and picks harassment part at 0.25 | pass | passed; PROTECTED_PASS | — |
| 167 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Pure reserves five draws and picks harassment part at 0.5 | pass | passed; PROTECTED_PASS | — |
| 168 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Pure reserves five draws and picks harassment part at 0.75 | pass | passed; PROTECTED_PASS | — |
| 169 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 25 kind edge 0.499999 is encounter | pass | passed; PROTECTED_PASS | — |
| 170 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 25 kind edge 0.5 is harassment | pass | passed; PROTECTED_PASS | — |
| 171 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 50 kind edge 0.699999 is encounter | pass | passed; PROTECTED_PASS | — |
| 172 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 50 kind edge 0.7 is harassment | pass | passed; PROTECTED_PASS | — |
| 173 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 75 kind edge 0.849999 is encounter | pass | passed; PROTECTED_PASS | — |
| 174 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live 75 kind edge 0.85 is harassment | pass | passed; PROTECTED_PASS | — |
| 175 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live plus ten lane weighting at 0 selects strangers | pass | passed; PROTECTED_PASS | — |
| 176 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live plus ten lane weighting at 0.08333333333333333 selects r1 | pass | passed; PROTECTED_PASS | — |
| 177 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live plus ten lane weighting at 0.4166666666666667 selects r2 | pass | passed; PROTECTED_PASS | — |
| 178 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN Live plus ten lane weighting at 0.999999 selects r2 | pass | passed; PROTECTED_PASS | — |
| 179 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN preserves a future event and choice without early resolution or duplicate warning | pass | passed; PROTECTED_PASS | — |
| 180 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_WARNING uses the actual post name, never a selected regular name | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [152](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:152) |
| 181 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2B1_REGULAR unposted Live 0 uses the paired 0.099999/0.1 edge with exact history | pass | passed; PROTECTED_PASS | — |
| 182 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_REGULAR caps named men at three without replacing their records or history | pass | passed; PROTECTED_PASS | — |
| 183 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS mouth writes kissing once with the cheating sum | pass | passed; PROTECTED_PASS | — |
| 184 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS breast writes groped once with the cheating sum | pass | passed; PROTECTED_PASS | — |
| 185 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS vagina writes groped once with the cheating sum | pass | passed; PROTECTED_PASS | — |
| 186 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS ass writes groped once with the cheating sum | pass | passed; PROTECTED_PASS | — |
| 187 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 80 neglected 3 gains Live 4 | pass | passed; PROTECTED_PASS | — |
| 188 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 80 neglected 4 gains Live 6 | pass | passed; PROTECTED_PASS | — |
| 189 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 60 neglected 5 gains Live 4 | pass | passed; PROTECTED_PASS | — |
| 190 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 60 neglected 6 gains Live 6 | pass | passed; PROTECTED_PASS | — |
| 191 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 40 neglected 9 gains Live 4 | pass | passed; PROTECTED_PASS | — |
| 192 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS bond 40 neglected 10 gains Live 6 | pass | passed; PROTECTED_PASS | — |
| 193 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious | pass | passed; PROTECTED_PASS | — |
| 194 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_ENCOUNTER hand writes handjob and exact Leave outcomes | pass | passed; PROTECTED_PASS | — |
| 195 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_ENCOUNTER mouth writes oral and exact Leave outcomes | pass | passed; PROTECTED_PASS | — |
| 196 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_ENCOUNTER breast writes breastPlay and exact Leave outcomes | pass | passed; PROTECTED_PASS | — |
| 197 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_ENCOUNTER vagina writes sex and exact Leave outcomes | pass | passed; PROTECTED_PASS | — |
| 198 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_ENCOUNTER ass writes anal and exact Leave outcomes | pass | passed; PROTECTED_PASS | — |
| 199 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_EXTRA mouth oral swallow edge 0.299999 creates true | pass | passed; PROTECTED_PASS | — |
| 200 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_EXTRA mouth oral swallow edge 0.3 creates false | pass | passed; PROTECTED_PASS | — |
| 201 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_EXTRA vagina sex creampie edge 0.299999 creates true | pass | passed; PROTECTED_PASS | — |
| 202 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_EXTRA vagina sex creampie edge 0.3 creates false | pass | passed; PROTECTED_PASS | — |
| 203 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_DARK four encounters cap city corruption gain at three per week | pass | passed; PROTECTED_PASS | — |
| 204 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_SHARED approved harassment raises Sharing and the shared body bucket | pass | passed; PROTECTED_PASS | — |
| 205 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_SHARED approved encounter raises Sharing and the shared body bucket | pass | passed; PROTECTED_PASS | — |
| 206 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings | pass | passed; PROTECTED_PASS | — |
| 207 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_STREAMS NTR cannot move existing seeded random cursors | pass | passed; PROTECTED_PASS | — |
| 208 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records | pass | passed; PROTECTED_PASS | — |
| 209 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_REGULAR unposted Hall fallback uses Slum weights multiplied by city class population | pass | passed; PROTECTED_PASS | — |
| 210 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_REGULAR with 1 existing men adds a successor without reusing a name | pass | passed; PROTECTED_PASS | — |
| 211 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_REGULAR with 2 existing men adds a successor without reusing a name | pass | passed; PROTECTED_PASS | — |
| 212 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage | pass | passed; PROTECTED_PASS | — |
| 213 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built false draw 0 selects tavern | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 214 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built false draw 0.499999 selects tavern | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 215 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built false draw 0.5 selects slum | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 216 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built true draw 0 selects tavern | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 217 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 218 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [281](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/simulation/src/__tests__/npc-ntr-week.test.ts:281) |
| 219 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: E2A_RELOAD a real seeded next-week plan repeats after a codec reload | pass | passed; PROTECTED_PASS | — |
| 220 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT own post zero reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 221 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT unposted Live 4 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 222 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT unposted Live 40 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 223 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT unposted Live 100 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 224 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT own post Live 4 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 225 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT own post Live 40 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 226 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT own post Live 100 reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 227 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT quarter-percent stays unrounded reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 228 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_CONTACT a real post gives no Tavern bonus reads Live before gain with paired exact edges | pass | passed; PROTECTED_PASS | — |
| 229 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_POST_CLASSES uses basic, Makers, Merchants, Luminaries and Drug Store histograms | pass | passed; PROTECTED_PASS | — |
| 230 | packages/simulation/src/__tests__/npc-ntr-week.test.ts: C16_REGULAR_STREAM keeps face/class/name draws 1/2/3 when the new face threshold rejects | pass | passed; PROTECTED_PASS | — |
| 231 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D001 exports the complete approved catalog including all five Peek views | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [473](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:473) |
| 232 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D002 validates the real JSON data to the complete approved value | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [482](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:482) |
| 233 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D003 freezes the exported catalog and nested Peek data | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [486](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:486) |
| 234 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects tiers not ascending with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 235 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects reversed clamp with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 236 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects unknown venue with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 237 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects unknown class with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 238 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects too few names with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 239 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects duplicate name with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 240 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects unknown body part with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 241 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects missing act label with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 242 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects wrong intimacy act with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 243 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects empty pleas with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 244 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects pleas not descending with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 245 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects warning without name with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 246 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects peeked without spot with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 247 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects caught without name with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 248 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects legacy root arousal with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 249 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects unknown spot cover with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 250 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects view label missing with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 251 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects view shadow without spot with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 252 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects view both without name with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 253 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D004 rejects view both without man with the exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 254 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent coreSharePercent = -1 | pass | passed; PROTECTED_PASS | — |
| 255 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent coreSharePercent = 101 | pass | passed; PROTECTED_PASS | — |
| 256 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent coreSharePercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 257 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.tierPercent.pure = -1 | pass | passed; PROTECTED_PASS | — |
| 258 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.tierPercent.pure = 101 | pass | passed; PROTECTED_PASS | — |
| 259 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.tierPercent.pure = 0.5 | pass | passed; PROTECTED_PASS | — |
| 260 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.capPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 261 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.capPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 262 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.capPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 263 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.encounterPercent.corrupted = -1 | pass | passed; PROTECTED_PASS | — |
| 264 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.encounterPercent.corrupted = 101 | pass | passed; PROTECTED_PASS | — |
| 265 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent plan.encounterPercent.corrupted = 0.5 | pass | passed; PROTECTED_PASS | — |
| 266 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent intervene.basePercent = -1 | pass | passed; PROTECTED_PASS | — |
| 267 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent intervene.basePercent = 101 | pass | passed; PROTECTED_PASS | — |
| 268 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent intervene.basePercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 269 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.refusePercent = -1 | pass | passed; PROTECTED_PASS | — |
| 270 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.refusePercent = 101 | pass | passed; PROTECTED_PASS | — |
| 271 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.refusePercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 272 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.skipPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 273 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.skipPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 274 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent tierBehaviour.corrupted.skipPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 275 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.skipPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 276 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.skipPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 277 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.skipPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 278 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.distractedBonusPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 279 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.distractedBonusPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 280 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent letGo.distractedBonusPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 281 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent style.coverPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 282 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent style.coverPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 283 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent style.coverPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 284 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent gossip.percent = -1 | pass | passed; PROTECTED_PASS | — |
| 285 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent gossip.percent = 101 | pass | passed; PROTECTED_PASS | — |
| 286 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent gossip.percent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 287 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.caughtPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 288 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.caughtPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 289 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.caughtPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 290 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.clearPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 291 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.clearPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 292 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.clearPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 293 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.coverPerCatchPercent = -1 | pass | passed; PROTECTED_PASS | — |
| 294 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.coverPerCatchPercent = 101 | pass | passed; PROTECTED_PASS | — |
| 295 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D005 rejects percent peek.coverPerCatchPercent = 0.5 | pass | passed; PROTECTED_PASS | — |
| 296 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D006 requires the post Peek spot | pass | passed; PROTECTED_PASS | — |
| 297 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D006 requires the tavern Peek spot | pass | passed; PROTECTED_PASS | — |
| 298 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D006 requires the brothel Peek spot | pass | passed; PROTECTED_PASS | — |
| 299 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D006 requires the slum Peek spot | pass | passed; PROTECTED_PASS | — |
| 300 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D007 rejects a clear spotCover at post | pass | passed; PROTECTED_PASS | — |
| 301 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D007 rejects a clear spotCover at tavern | pass | passed; PROTECTED_PASS | — |
| 302 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D007 rejects a clear spotCover at brothel | pass | passed; PROTECTED_PASS | — |
| 303 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D007 rejects a clear spotCover at slum | pass | passed; PROTECTED_PASS | — |
| 304 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D008 requires at least one clear view | pass | passed; PROTECTED_PASS | — |
| 305 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D009 validates the complete shadow view fields | pass | passed; PROTECTED_PASS | — |
| 306 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D009 validates the complete blur view fields | pass | passed; PROTECTED_PASS | — |
| 307 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D009 validates the complete both view fields | pass | passed; PROTECTED_PASS | — |
| 308 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D009 validates the complete him view fields | pass | passed; PROTECTED_PASS | — |
| 309 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: D009 validates the complete her view fields | pass | passed; PROTECTED_PASS | — |
| 310 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C9F4 rejects inherited toString as the post Peek cover with the exact error | pass | passed; PROTECTED_PASS | — |
| 311 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C9F4 rejects inherited toString as the tavern Peek cover with the exact error | pass | passed; PROTECTED_PASS | — |
| 312 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C9F4 rejects inherited toString as the brothel Peek cover with the exact error | pass | passed; PROTECTED_PASS | — |
| 313 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C9F4 rejects inherited toString as the slum Peek cover with the exact error | pass | passed; PROTECTED_PASS | — |
| 314 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.basePercent = -1 at its exact path | pass | passed; PROTECTED_PASS | — |
| 315 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.basePercent = 101 at its exact path | pass | passed; PROTECTED_PASS | — |
| 316 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.basePercent = 0.5 at its exact path | pass | passed; PROTECTED_PASS | — |
| 317 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.postBonusPercent = -1 at its exact path | pass | passed; PROTECTED_PASS | — |
| 318 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 101 at its exact path | pass | passed; PROTECTED_PASS | — |
| 319 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 0.5 at its exact path | pass | passed; PROTECTED_PASS | — |
| 320 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.capPercent = -1 at its exact path | pass | passed; PROTECTED_PASS | — |
| 321 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.capPercent = 101 at its exact path | pass | passed; PROTECTED_PASS | — |
| 322 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_PERCENT rejects familiarFace.capPercent = 0.5 at its exact path | pass | passed; PROTECTED_PASS | — |
| 323 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR rejects 0 with the exact 1-100 rule | pass | passed; PROTECTED_PASS | — |
| 324 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR rejects -1 with the exact 1-100 rule | pass | passed; PROTECTED_PASS | — |
| 325 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR rejects 101 with the exact 1-100 rule | pass | passed; PROTECTED_PASS | — |
| 326 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR rejects 0.5 with the exact 1-100 rule | pass | passed; PROTECTED_PASS | — |
| 327 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR accepts the valid boundary 1 | pass | passed; PROTECTED_PASS | — |
| 328 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_DIVISOR accepts the valid boundary 100 | pass | passed; PROTECTED_PASS | — |
| 329 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects missing post with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 330 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects extra post with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 331 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects unknown class with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 332 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects negative weight with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 333 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects fractional weight with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 334 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects zero-sum row with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 335 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: C16_DATA_POST rejects obsolete flat field with its exact CatalogError | pass | passed; PROTECTED_PASS | — |
| 336 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: E2B2_DATA_TEXT rejects missing unidentified text with its exact path and rule | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [469](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:469) |
| 337 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: E2B2_DATA_TEXT rejects empty unidentified text with its exact path and rule | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |
| 338 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: E2B2_DATA_TEXT rejects missing confrontation text with its exact path and rule | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [469](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:469) |
| 339 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: E2B2_DATA_TEXT rejects empty confrontation text with its exact path and rule | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |
| 340 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts: E2B2_DATA_TEXT rejects confrontation without name with its exact path and rule | fail at target assertion | failed; TARGET_ASSERTION_FAILURE | [470](C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2/packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:470) |

## Size and current Git state

```text
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    | 15 ++++-
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 65 ++++++++++++++++----
 .../src/__tests__/guard-bot-self.test.ts           | 70 ++++++++++++++++++++++
 .../simulation/src/__tests__/guard-bot.test.ts     | 11 ++++
 .../src/__tests__/npc-interaction-simple.test.ts   |  2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |  6 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 10 +++-
 7 files changed, 163 insertions(+), 16 deletions(-)
```

The untracked behaviour test adds 378 lines. Including it: **541 insertions + 16 deletions = 557 changed lines**; tests 492, fixture support 65, product 0. Product estimate remains 305; indicative combined total 862. Below about 1,500; no split proposed. The r3 replacement adds one insertion and one deletion to the r2 diff.

```text
 M packages/core/src/ntr/__tests__/npc-ntr-data.test.ts
 M packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts
 M packages/simulation/src/__tests__/guard-bot-self.test.ts
 M packages/simulation/src/__tests__/guard-bot.test.ts
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-ntr-c14.test.ts
 M packages/simulation/src/__tests__/npc-ntr-week.test.ts
?? packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts
```

Staged diff is empty. RED.patch includes all eight current paths, including the new behaviour test and the authorized currentData() input change. No branch/HEAD change, product edit, commit, push or PR.

## Delivery and HOLD

Current runner/HOLD.txt marks the completed RED boundary. Active SHA256SUMS.txt manifests cover current and archived files recursively except themselves. Historical archive manifests are preserved as bytes; no additional archive gate was run.

T3 Claude on TUF relays the complete p7e-e2b2/ folder under docs/codex-handoff/carry-over/p7e-e2b2-local/. Preserve Orchestrator redfix-r2.cjs and redfix-r3.cjs; a missing local file must not trigger deletion in the mailbox. Both editor scripts are currently present locally.

Next action (under two minutes): Orchestrator opens this report and sends the GREEN release if accepted.
