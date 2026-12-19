# E2b.2 RED release r3 — HOLD before test edit

**HOLD: the approved editor did not run.** Builder: **gpt-6.1-sol / xhigh**. Recorded 2026-12-19T06:53:49.620Z.

## 1. Owner / Orchestrator next action

1. Issue a release for the script-copy/runner setup error if continuation is wanted. Recommended: use a byte-preserving Git blob copy that avoids inline Windows native argument quoting; verify SHA-256, then run the approved editor only after a successful copy. Preserve both existing controls and all assertions. The runner's current HOLD has not been removed or bypassed.

This is an execution error in Step 2, not a new product/test failure. No second attempt, test edit, typecheck, lint, RED, timing, build, commit, push or PR followed it. The r3 acceptance result is **not evaluated**. The cloud reference 84 failed / 256 passed is a reference only; it is not a local r3 result.

## Authority and pinned environment

Release: 2ce502341a3015301e9d181dce039f8238956e34, docs/codex-handoff/carry-over/briefs/e2b2-red-tuf-r3.md. Owner: “Duyệt gửi RED r3 E2b.2”; relay approval: “Duyệt gửi RED r3”. Original RED 85e5d43b and r2 e6a541ff remain binding.

W: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e2b2. Branch feat/p7e-e2b2-ntr-behaviour. HEAD/base 000cf9744f44da28df01acddae0e29151889d37e; tree 3874891e8cffe9586fbbb1c42a69490280edc64f. Eight RED test/support paths only, nothing staged. No worktree was created or removed. The existing worktree and dependencies are retained for the approved follow-up; no storage cleanup, 0 bytes reclaimed.

The fetch observed origin/main at 6183641ebbb7b2d5ee1e166b462cf6eda01eba44; W stayed at the explicit r3 base 000cf974. No branch update or rebase was attempted. The only current HOLD reason is the recorded editor invocation error.

## r1, r2 and this release

r1 (relay 9861eb2d): baseline 268/268 in six files; typecheck exit 2 at npc-ntr-data.test.ts:598; lint/RED did not run. r2 closed the typing issue with its two authorized lines. r1 evidence remains in r1-hold/.

r2 (relay 1345c5ee): typecheck exit 0, lint exit 0; focused RED 86 failed / 254 passed. All 84 intended cases reached target assertions, but the protected C16 divisor 1 and 100 controls failed at line 575. Those results remain historical in r2-hold/. The r2 report, results, patch, README, manifest and raw Vitest JSON were moved there without rewriting them. Its runner HOLD was moved to runner/released/HOLD-e2b2-red-controls-r2.txt.

r3 authorizes the single input-line repair. It has **not** been applied. The current working patch is still the r2 patch.

## Three authorized lines across r2 / r3

| Release | File and line | Before → after | Applied |
|---|---|---|---|
| r2 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:596 | empty-confrontation tuple gains its fifth argument, false | yes |
| r2 | packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts:323 | const expectedContext = → const expectedContext: core.ItemWeekContext = | yes |
| r3 | packages/core/src/ntr/__tests__/npc-ntr-data.test.ts:571 | structuredClone(EXPECTED) → structuredClone(currentData()) | **no** |

The r3 line leaves divisor values 1 and 100, the mutation and the exact assertion at line 575 unchanged. D001–D003 still pin the future full catalog. Current normalized hashes remain the r2 results:

| File | Current LF-normalized SHA-256 |
|---|---|
| packages/core/src/ntr/__tests__/npc-ntr-data.test.ts | 0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4 |
| packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts | 204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a |

r3 expected pre-edit 0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4; expected post-edit b911cc596852b234555fe1905801c50d61e40a843d8479bd5d1b94205c29f911. The latter was not achieved. The script's required SHA-256 is bb088680a48063f583e5c96a8ecfdf9fea4e1324f472d463c9986202c09e567b; no local script was created or hash-verified.

## Error, commands, exits and times

Location: script copy in Step 2. The inline node -e command lost its JavaScript string quotes through PowerShell/native argument handling and exited 1 with “SyntaxError: missing ) after argument list”. It did not create redfix-r3.cjs. The builder incorrectly invoked the dependent runner anyway. The script body never executed, so no pre-edit/post-edit assertion or test write occurred.

| Command / stage | Actual exit | UTC / result |
|---|---|---|
| Script copy via inline node -e | 1 | Before runner; syntax failure, no script written |
| R run:e2b2-redfix-r3 -- node <draft>/redfix-r3.cjs W | child 1; runner 1 | 2026-12-19T06:51:50.942Z–06:51:50.998Z; MODULE_NOT_FOUND |
| R run:e2b2-red-typecheck-r3 -- npm run typecheck | not run | stopped at HOLD |
| R run:e2b2-red-lint-r3 -- npm run lint | not run | stopped at HOLD |
| R red:e2b2-red-r3 -- focused seven-file Vitest | not run | stopped at HOLD |

Exact runner output is in [e2b2-redfix-r3.txt](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/e2b2-redfix-r3.txt); the generated [HOLD.txt](C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\delivery/runner/HOLD.txt) is preserved. No current red-vitest-r3.json exists. The r2 raw results are archived, clearly labeled, and not claimed as a new run.

## Expected versus actual, every case

All 340 cases are **not run in r3**, so no r3 failing assertion exists. Expected disposition and the historical r2 failing assertion line are carried forward below. Full expected assertion sources, actual r2 messages/stacks and control groups remain in r2-hold/RED-RESULTS.json. The new RED-RESULTS.json has all 340 expected dispositions with explicit r3 not-run status and separate historical r2 fields.

| # | Test | Expected r3 | Actual r3 | Failing assertion r3 | Historical r2 result / line |
|---|---|---|---|---|---|
| 1 | S01 detects an invalid successful next session as P1 at step 1 | pass | not run | — | passed; — |
| 2 | S02 reports an escaping frozen-input write as P2 at step 1 | pass | not run | — | passed; — |
| 3 | S03 detects an empty refusal code as P3 at step 1 | pass | not run | — | passed; — |
| 4 | S03 detects an empty refusal message as P3 at step 1 | pass | not run | — | passed; — |
| 5 | S04 reports an executor Error as P6 at step 1 | pass | not run | — | passed; — |
| 6 | S04 reports an observation Error as P6 at step 1 | pass | not run | — | passed; — |
| 7 | S05 catches a process-local counter changing step 3 as P4 | pass | not run | — | passed; — |
| 8 | S06 catches alias-dependent continuation after reload at step 2 as P5 | pass | not run | — | passed; — |
| 9 | S07 draws at least one non-NEXT_WEEK command in 256 Report draws | pass | not run | — | passed; — |
| 10 | S07 checks each executed step through four weeks including Report refusals | pass | not run | — | passed; — |
| 11 | S08 probes CITY_FALLEN once and stops without changing the fallen state | pass | not run | — | passed; — |
| 12 | S09 preserves an open crisis card across a real Planning reload | pass | not run | — | passed; — |
| 13 | S10 replays recorded commands without consulting the current generator | pass | not run | — | passed; — |
| 14 | S11 refuses odd JSON commands without throwing or changing state | pass | not run | — | passed; — |
| 15 | S12 reports a refusal that changed its unfrozen input as P2 | pass | not run | — | passed; — |
| 16 | S12 control treats the real executor stale-revision refusal as an ordinary refusal | pass | not run | — | passed; — |
| 17 | real executor seed 1 normal survives four weeks and replays exactly | pass | not run | — | passed; — |
| 18 | E2B2_GUARD_INVARIANT independently rejects negative Live | target assertion failure | not run | — | failed; 516 |
| 19 | E2B2_GUARD_INVARIANT independently rejects Live below Core | target assertion failure | not run | — | failed; 516 |
| 20 | E2B2_GUARD_INVARIANT independently rejects Sharing above range | target assertion failure | not run | — | failed; 516 |
| 21 | E2B2_GUARD_INVARIANT independently rejects regular without lane | target assertion failure | not run | — | failed; 516 |
| 22 | E2B2_GUARD_INVARIANT independently rejects lane without regular | target assertion failure | not run | — | failed; 516 |
| 23 | E2B2_GUARD_INVARIANT independently rejects duplicate discovery | target assertion failure | not run | — | failed; 516 |
| 24 | E2B2_GUARD_INVARIANT independently rejects choice without event | target assertion failure | not run | — | failed; 516 |
| 25 | E2B2_GUARD_INVARIANT independently rejects caught cap | target assertion failure | not run | — | failed; 516 |
| 26 | E2B2_GUARD_INVARIANT independently rejects unknown view | target assertion failure | not run | — | failed; 516 |
| 27 | E2B2_GUARD_INVARIANT independently rejects future event week | target assertion failure | not run | — | failed; 516 |
| 28 | E2B2_GUARD_INVARIANT independently rejects six cards | target assertion failure | not run | — | failed; 516 |
| 29 | E2B2_GUARD_INVARIANT independently rejects duplicate card id | target assertion failure | not run | — | failed; 516 |
| 30 | E2B2_GUARD_INVARIANT independently rejects unknown card lane | target assertion failure | not run | — | failed; 516 |
| 31 | E2B2_GUARD_INVARIANT independently rejects letGo card | target assertion failure | not run | — | failed; 516 |
| 32 | E2B2_GUARD_BODY rejects a broken sum independently and accepts an unidentified historical card | target assertion failure | not run | — | failed; 516 |
| 33 | E2B2_GUARD_WIRING catches a valid-shaped body partner with no NTR lane through checkStep | target assertion failure | not run | — | failed; 563 |
| 34 | E2B2_GUARD_TIERS counts unique threshold crossings through week 40 without mutating or counting week 41 | target assertion failure | not run | — | failed; 571 |
| 35 | seed 1 normal completes without a guard failure and reloads in Planning | pass | not run | — | passed; — |
| 36 | seed 1 easy completes without a guard failure and reloads in Planning | pass | not run | — | passed; — |
| 37 | seed 2 normal completes without a guard failure and reloads in Planning | pass | not run | — | passed; — |
| 38 | seed 2 easy completes without a guard failure and reloads in Planning | pass | not run | — | passed; — |
| 39 | seed 1 normal has the same commands and step hashes in a second generated run | pass | not run | — | passed; — |
| 40 | tries all 48 command types across the four fixed baselines | pass | not run | — | passed; — |
| 41 | replays every committed regression and accepts an empty replay folder | pass | not run | — | passed; — |
| 42 | E2B2_GUARD_REPORT carries partial week-40 tier diagnostics without changing fixed baselines or command selection | target assertion failure | not run | — | failed; 253 |
| 43 | Talk spends one point and changes exactly familiarity3 trust2 | pass | not run | — | passed; — |
| 44 | Gift consumes exactly the selected single storage item at each shipped rarity | pass | not run | — | passed; — |
| 45 | Praise meets recognition and applies respect3 mind-2 | pass | not run | — | passed; — |
| 46 | Discipline changes fear5 resentment4 obedience3 mind2 | pass | not run | — | passed; — |
| 47 | clamps every affected stat at both legal endpoints | pass | not run | — | passed; — |
| 48 | scales greedy Talk and Gift at strength0 50 100 | pass | not run | — | passed; — |
| 49 | scales tenderness and proud with one final truncation | pass | not run | — | passed; — |
| 50 | Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week | pass | not run | — | passed; — |
| 51 | a sixth action fails without changing any serialized byte | pass | not run | — | passed; — |
| 52 | Player Training Yard join spends one point and leaving refunds none | pass | not run | — | passed; — |
| 53 | a valid imported full log cannot refill through clear rejoin or reload | pass | not run | — | passed; — |
| 54 | reports exact NPC actions and omits interactions on an empty or training-only week | pass | not run | — | passed; — |
| 55 | records one safe history increment and one recent line per completed action | pass | not run | — | passed; — |
| 56 | refuses stale revision and invalid payload atomically | pass | not run | — | passed; — |
| 57 | preserves deterministic complete End Week for 100 NPCs across60 weeks | pass | not run | — | passed; — |
| 58 | ANSWER_NOTICE on an imported request follows C2 choice rules atomically | pass | not run | — | passed; — |
| 59 | AstraP1: Order rest recovers an exhausted posted NPC exactly once | pass | not run | — | passed; — |
| 60 | AstraP2: Talk truncates imported fractional familiarity to an integer | pass | not run | — | passed; — |
| 61 | control: an empty week already omits the interactions property entirely | pass | not run | — | passed; — |
| 62 | E2B2_LOSS applies each tier and stops at the integer-mean bond gate without affecting closed/Pure/letGo controls | target assertion failure | not run | — | failed; 102 |
| 63 | E2B2_STYLE Mind 54 preference privacy flaw impatient caught 0 gives score 39/public false | target assertion failure | not run | — | failed; 74 |
| 64 | E2B2_STYLE Mind 55 preference privacy flaw impatient caught 0 gives score 40/public false | target assertion failure | not run | — | failed; 74 |
| 65 | E2B2_STYLE Mind 64 preference privacy flaw impatient caught 0 gives score 49/public false | target assertion failure | not run | — | failed; 74 |
| 66 | E2B2_STYLE Mind 65 preference privacy flaw impatient caught 0 gives score 50/public true | target assertion failure | not run | — | failed; 74 |
| 67 | E2B2_STYLE Mind 39 preference novelty flaw proud caught 0 gives score 44/public false | target assertion failure | not run | — | failed; 74 |
| 68 | E2B2_STYLE Mind 45 preference roleplay flaw proud caught 0 gives score 45/public false | target assertion failure | not run | — | failed; 74 |
| 69 | E2B2_STYLE Mind 50 preference tenderness flaw greedy caught 0 gives score 45/public false | target assertion failure | not run | — | failed; 74 |
| 70 | E2B2_STYLE Mind 50 preference privacy flaw jealous caught 0 gives score 30/public false | target assertion failure | not run | — | failed; 74 |
| 71 | E2B2_STYLE Mind 50 preference privacy flaw lazy caught 0 gives score 30/public false | target assertion failure | not run | — | failed; 74 |
| 72 | E2B2_STYLE Mind 49 preference privacy flaw impatient caught 3 gives score 34/public false | target assertion failure | not run | — | failed; 74 |
| 73 | E2B2_STYLE Mind 50 preference privacy flaw impatient caught 3 gives score 65/public true | target assertion failure | not run | — | failed; 74 |
| 74 | E2B2_STYLE Mind 100 preference novelty flaw greedy caught 3 gives score 150/public true | target assertion failure | not run | — | failed; 74 |
| 75 | E2B2_COVER Light caught 0 roll 0.199999 covered true at the exact threshold | target assertion failure | not run | — | failed; 126 |
| 76 | E2B2_COVER Light caught 0 roll 0.2 covered false at the exact threshold | target assertion failure | not run | — | failed; 123 |
| 77 | E2B2_COVER Light caught 3 roll 0.499999 covered true at the exact threshold | target assertion failure | not run | — | failed; 126 |
| 78 | E2B2_COVER Light caught 3 roll 0.5 covered false at the exact threshold | target assertion failure | not run | — | failed; 123 |
| 79 | E2B2_VIEW post clear 0.499999 part 0 yields both identified true arousal 15 | target assertion failure | not run | — | failed; 79 |
| 80 | E2B2_VIEW post clear 0.5 part 0 yields shadow identified false arousal 5 | target assertion failure | not run | — | failed; 79 |
| 81 | E2B2_VIEW tavern clear 0.5 part 0 yields blur identified false arousal 10 | target assertion failure | not run | — | failed; 79 |
| 82 | E2B2_VIEW brothel clear 0.5 part 0 yields blur identified false arousal 10 | target assertion failure | not run | — | failed; 79 |
| 83 | E2B2_VIEW slum clear 0.5 part 0 yields shadow identified false arousal 5 | target assertion failure | not run | — | failed; 79 |
| 84 | E2B2_VIEW slum clear 0 part 0.3333333333333333 yields him identified true arousal 10 | target assertion failure | not run | — | failed; 79 |
| 85 | E2B2_VIEW slum clear 0 part 0.6666666666666666 yields her identified false arousal 15 | target assertion failure | not run | — | failed; 79 |
| 86 | E2B2_CAUGHT old 0 draw 0.149999 becomes 1 and does not change this events cover input | target assertion failure | not run | — | failed; 151 |
| 87 | E2B2_CAUGHT old 0 draw 0.15 becomes 0 and does not change this events cover input | target assertion failure | not run | — | failed; 151 |
| 88 | E2B2_CAUGHT old 3 draw 0 becomes 3 and does not change this events cover input | target assertion failure | not run | — | failed; 151 |
| 89 | E2B2_PUBLIC forces a clear Peek, keeps its draw-2 position, shows off and clamps Player arousal | target assertion failure | not run | — | failed; 79 |
| 90 | E2B2_HIDDEN Leave uses excuse 0 with no view, identity or card | target assertion failure | not run | — | failed; 169 |
| 91 | E2B2_HIDDEN Leave uses excuse 1 with no view, identity or card | target assertion failure | not run | — | failed; 169 |
| 92 | E2B2_HIDDEN Leave uses excuse 2 with no view, identity or card | target assertion failure | not run | — | failed; 169 |
| 93 | E2B2_APPROVED leave is open and never caught or confronted | target assertion failure | not run | — | failed; 180 |
| 94 | E2B2_APPROVED peek is open and never caught or confronted | target assertion failure | not run | — | failed; 180 |
| 95 | E2B2_LET_GO is open, keeps lane growth instead of Sharing, and has no relationship loss or card | target assertion failure | not run | — | failed; 191 |
| 96 | E2B2_GOSSIP closeness 59 draw 0 discovers false once per event | target assertion failure | not run | — | failed; 203 |
| 97 | E2B2_GOSSIP closeness 60 draw 0.249999 discovers true once per event | target assertion failure | not run | — | failed; 203 |
| 98 | E2B2_GOSSIP closeness 60 draw 0.25 discovers false once per event | target assertion failure | not run | — | failed; 203 |
| 99 | E2B2_GOSSIP reads the closing bond threshold after drift, with legacy rivalry and Mind pulls retained | target assertion failure | not run | — | failed; 216 |
| 100 | E2B2_CARDS caps at five, drops the oldest and deduplicates Peek plus gossip | target assertion failure | not run | — | failed; 230 |
| 101 | E2B2_REGULAR discovery uses the new effective lane while retaining face/class/name draw positions | target assertion failure | not run | — | failed; 244 |
| 102 | E2B2_INTERVENE success suppresses visibility while failure still resolves an unseen event | target assertion failure | not run | — | failed; 255 |
| 103 | E2B2_TIER_UP reports only increases, persists the observed tier and preserves closed historical lastTier | target assertion failure | not run | — | failed; 266 |
| 104 | E2B2_JEALOUSY halves final Willing gains and leaves ordinary decay and bond drift unchanged | target assertion failure | not run | — | failed; 282 |
| 105 | E2B2_POST excludes due/event-free absence and floors equipped skills once, retaining working traits | target assertion failure | not run | — | failed; 307 |
| 106 | E2B2_WORKSHOP raw and prepared contexts match the hand-authored absent/distracted outputs without double scaling | target assertion failure | not run | — | failed; 326 |
| 107 | E2B2_ROUTE Mansion moves suppress only the moved NPCs new report rows | target assertion failure | not run | — | failed; 340 |
| 108 | E2B2_OWNERSHIP active discovery and body writes isolate aliased NPC records through the real dispatcher | target assertion failure | not run | — | failed; 351 |
| 109 | E2B2_RELOAD persists identified and unidentified cards through both v18 ingress paths and repeats complete results with reversed storage | target assertion failure | not run | — | failed; 361 |
| 110 | E2B2_CHECKPOINT exercises 100 eligible NPCs with bounded cards/Peek/letGo and unique valid posts | target assertion failure | not run | — | failed; 377 |
| 111 | C14_F1 decline closes the route gate before final validation and preserves the input | pass | not run | — | passed; — |
| 112 | C15_F1 successful force closes the Hall servant route before validation without changing the input | pass | not run | — | passed; — |
| 113 | C14_F2 all outcomes precede planning with reversed storage false | target assertion failure | not run | — | failed; 112 |
| 114 | C14_F2 all outcomes precede planning with reversed storage true | target assertion failure | not run | — | failed; 112 |
| 115 | C14_F3 letGo false skip draw 0.249999 yields true at the exact catalog boundary | pass | not run | — | passed; — |
| 116 | C14_F3 letGo false skip draw 0.25 yields false at the exact catalog boundary | pass | not run | — | passed; — |
| 117 | C14_F3 letGo true skip draw 0.349999 yields true at the exact catalog boundary | pass | not run | — | passed; — |
| 118 | C14_F3 letGo true skip draw 0.35 yields false at the exact catalog boundary | pass | not run | — | passed; — |
| 119 | C14_F3 harassment mirrors the scheduled skip for letGo false | pass | not run | — | passed; — |
| 120 | C14_F3 harassment mirrors the scheduled skip for letGo true | pass | not run | — | passed; — |
| 121 | C14_F3 event-free skip stays pure and never fabricates a plan after a failed plan roll | pass | not run | — | passed; — |
| 122 | C14_F3 Pure and closed-gate NPCs do not instantiate a skip stream | pass | not run | — | passed; — |
| 123 | C14_F4 invariant rejects a known body part incompatible with the planned event kind | pass | not run | — | passed; — |
| 124 | C14_F4 load recovers an otherwise valid accepted v18 plan then END_WEEK advances without a body act | pass | not run | — | passed; — |
| 125 | C14_F4_CONTROL recovery still rejects extra plan key | pass | not run | — | passed; — |
| 126 | C14_F4_CONTROL recovery still rejects wrong week | pass | not run | — | passed; — |
| 127 | C14_F4_CONTROL recovery still rejects unknown kind | pass | not run | — | passed; — |
| 128 | C14_F4_CONTROL recovery still rejects unknown part | pass | not run | — | passed; — |
| 129 | C14_F4_CONTROL recovery still rejects unknown lane | pass | not run | — | passed; — |
| 130 | C14_F4_CONTROL recovery still rejects unknown venue | pass | not run | — | passed; — |
| 131 | C14_F4_CONTROL recovery still rejects invalid absent | pass | not run | — | passed; — |
| 132 | C14_F4_CONTROL recovery still rejects invalid choice | pass | not run | — | passed; — |
| 133 | C14_F4_CONTROL recovery still rejects letGo with choice | pass | not run | — | passed; — |
| 134 | C14_F4_CONTROL recovery still rejects invalid meter | pass | not run | — | passed; — |
| 135 | C14_F4_CONTROL recovery still rejects missing NTR key | pass | not run | — | passed; — |
| 136 | C14_F4_CONTROL recovery still rejects closed route gate | pass | not run | — | passed; — |
| 137 | C14_F4_CONTROL compatible plans round-trip without recovery | pass | not run | — | passed; — |
| 138 | C14_F5 pins main legacy draws through a real active-event dispatcher and detects a local stream mutation | pass | not run | — | passed; — |
| 139 | E2A_BASELINE zero gives complete main result bytes | pass | not run | — | passed; — |
| 140 | E2A_BASELINE mansion gives complete main result bytes | pass | not run | — | passed; — |
| 141 | E2A_BASELINE hall-39 gives complete main result bytes | pass | not run | — | passed; — |
| 142 | E2A_BASELINE mixed gives complete main result bytes | pass | not run | — | passed; — |
| 143 | E2A_TIER Live 0 is pure | pass | not run | — | passed; — |
| 144 | E2A_TIER Live 24 is pure | pass | not run | — | passed; — |
| 145 | E2A_TIER Live 25 is curious | pass | not run | — | passed; — |
| 146 | E2A_TIER Live 49 is curious | pass | not run | — | passed; — |
| 147 | E2A_TIER Live 50 is willing | pass | not run | — | passed; — |
| 148 | E2A_TIER Live 74 is willing | pass | not run | — | passed; — |
| 149 | E2A_TIER Live 75 is corrupted | pass | not run | — | passed; — |
| 150 | E2A_TIER Live 100 is corrupted | pass | not run | — | passed; — |
| 151 | E2A_LEVEL uses the highest lane and ordinal lane order for ties | pass | not run | — | passed; — |
| 152 | E2A_GATE Hall bond 39/39 gives false | pass | not run | — | passed; — |
| 153 | E2A_GATE Hall bond 39/40 gives false | pass | not run | — | passed; — |
| 154 | E2A_GATE Hall bond 40/40 gives true | pass | not run | — | passed; — |
| 155 | E2A_GATE Hall bond 40/41 gives true | pass | not run | — | passed; — |
| 156 | E2A_GATE Mansion closes even at bond 100 | pass | not run | — | passed; — |
| 157 | E2A_CHANCE tier Live 0 uses exact arithmetic and cap | pass | not run | — | passed; — |
| 158 | E2A_CHANCE tier Live 25 uses exact arithmetic and cap | pass | not run | — | passed; — |
| 159 | E2A_CHANCE tier Live 75 uses exact arithmetic and cap | pass | not run | — | passed; — |
| 160 | E2A_CLOSED gate settles only Live and leaves full legacy body and report bytes | pass | not run | — | passed; — |
| 161 | E2A_CLOSED expired bond cancels the pending plan and choice without a gain | pass | not run | — | passed; — |
| 162 | E2A_SETTLE no event settles every lane by two without lowering Core | pass | not run | — | passed; — |
| 163 | E2A_PLAN chance edge 0.099999 plans true | pass | not run | — | passed; — |
| 164 | E2A_PLAN chance edge 0.1 plans false | pass | not run | — | passed; — |
| 165 | E2A_PLAN Pure reserves five draws and picks harassment part at 0 | pass | not run | — | passed; — |
| 166 | E2A_PLAN Pure reserves five draws and picks harassment part at 0.25 | pass | not run | — | passed; — |
| 167 | E2A_PLAN Pure reserves five draws and picks harassment part at 0.5 | pass | not run | — | passed; — |
| 168 | E2A_PLAN Pure reserves five draws and picks harassment part at 0.75 | pass | not run | — | passed; — |
| 169 | E2A_PLAN Live 25 kind edge 0.499999 is encounter | pass | not run | — | passed; — |
| 170 | E2A_PLAN Live 25 kind edge 0.5 is harassment | pass | not run | — | passed; — |
| 171 | E2A_PLAN Live 50 kind edge 0.699999 is encounter | pass | not run | — | passed; — |
| 172 | E2A_PLAN Live 50 kind edge 0.7 is harassment | pass | not run | — | passed; — |
| 173 | E2A_PLAN Live 75 kind edge 0.849999 is encounter | pass | not run | — | passed; — |
| 174 | E2A_PLAN Live 75 kind edge 0.85 is harassment | pass | not run | — | passed; — |
| 175 | E2A_PLAN Live plus ten lane weighting at 0 selects strangers | pass | not run | — | passed; — |
| 176 | E2A_PLAN Live plus ten lane weighting at 0.08333333333333333 selects r1 | pass | not run | — | passed; — |
| 177 | E2A_PLAN Live plus ten lane weighting at 0.4166666666666667 selects r2 | pass | not run | — | passed; — |
| 178 | E2A_PLAN Live plus ten lane weighting at 0.999999 selects r2 | pass | not run | — | passed; — |
| 179 | E2A_PLAN preserves a future event and choice without early resolution or duplicate warning | pass | not run | — | passed; — |
| 180 | E2A_WARNING uses the actual post name, never a selected regular name | target assertion failure | not run | — | failed; 152 |
| 181 | E2B1_REGULAR unposted Live 0 uses the paired 0.099999/0.1 edge with exact history | pass | not run | — | passed; — |
| 182 | E2A_REGULAR caps named men at three without replacing their records or history | pass | not run | — | passed; — |
| 183 | E2A_HARASS mouth writes kissing once with the cheating sum | pass | not run | — | passed; — |
| 184 | E2A_HARASS breast writes groped once with the cheating sum | pass | not run | — | passed; — |
| 185 | E2A_HARASS vagina writes groped once with the cheating sum | pass | not run | — | passed; — |
| 186 | E2A_HARASS ass writes groped once with the cheating sum | pass | not run | — | passed; — |
| 187 | E2A_HARASS bond 80 neglected 3 gains Live 4 | pass | not run | — | passed; — |
| 188 | E2A_HARASS bond 80 neglected 4 gains Live 6 | pass | not run | — | passed; — |
| 189 | E2A_HARASS bond 60 neglected 5 gains Live 4 | pass | not run | — | passed; — |
| 190 | E2A_HARASS bond 60 neglected 6 gains Live 6 | pass | not run | — | passed; — |
| 191 | E2A_HARASS bond 40 neglected 9 gains Live 4 | pass | not run | — | passed; — |
| 192 | E2A_HARASS bond 40 neglected 10 gains Live 6 | pass | not run | — | passed; — |
| 193 | E2A_HARASS clamps stats and lane values and does not add Pure stress at Curious | pass | not run | — | passed; — |
| 194 | E2A_ENCOUNTER hand writes handjob and exact Leave outcomes | pass | not run | — | passed; — |
| 195 | E2A_ENCOUNTER mouth writes oral and exact Leave outcomes | pass | not run | — | passed; — |
| 196 | E2A_ENCOUNTER breast writes breastPlay and exact Leave outcomes | pass | not run | — | passed; — |
| 197 | E2A_ENCOUNTER vagina writes sex and exact Leave outcomes | pass | not run | — | passed; — |
| 198 | E2A_ENCOUNTER ass writes anal and exact Leave outcomes | pass | not run | — | passed; — |
| 199 | E2A_EXTRA mouth oral swallow edge 0.299999 creates true | pass | not run | — | passed; — |
| 200 | E2A_EXTRA mouth oral swallow edge 0.3 creates false | pass | not run | — | passed; — |
| 201 | E2A_EXTRA vagina sex creampie edge 0.299999 creates true | pass | not run | — | passed; — |
| 202 | E2A_EXTRA vagina sex creampie edge 0.3 creates false | pass | not run | — | passed; — |
| 203 | E2A_DARK four encounters cap city corruption gain at three per week | pass | not run | — | passed; — |
| 204 | E2A_SHARED approved harassment raises Sharing and the shared body bucket | pass | not run | — | passed; — |
| 205 | E2A_SHARED approved encounter raises Sharing and the shared body bucket | pass | not run | — | passed; — |
| 206 | E2A_DETERMINISM reload and reversed roster storage preserve complete state and ordinal warnings | pass | not run | — | passed; — |
| 207 | E2A_STREAMS NTR cannot move existing seeded random cursors | pass | not run | — | passed; — |
| 208 | E2A_PUBLIC End Week resolves a due plan and preserves the input with independently owned nested records | pass | not run | — | passed; — |
| 209 | E2A_REGULAR unposted Hall fallback uses Slum weights multiplied by city class population | pass | not run | — | passed; — |
| 210 | E2A_REGULAR with 1 existing men adds a successor without reusing a name | pass | not run | — | passed; — |
| 211 | E2A_REGULAR with 2 existing men adds a successor without reusing a name | pass | not run | — | passed; — |
| 212 | E2A_PLAN produces one next-week plan per NPC and ordinal warnings without reordering storage | pass | not run | — | passed; — |
| 213 | E2A_VENUE Brothel built false draw 0 selects tavern | target assertion failure | not run | — | failed; 281 |
| 214 | E2A_VENUE Brothel built false draw 0.499999 selects tavern | target assertion failure | not run | — | failed; 281 |
| 215 | E2A_VENUE Brothel built false draw 0.5 selects slum | target assertion failure | not run | — | failed; 281 |
| 216 | E2A_VENUE Brothel built true draw 0 selects tavern | target assertion failure | not run | — | failed; 281 |
| 217 | E2A_VENUE Brothel built true draw 0.3333333333333333 selects brothel | target assertion failure | not run | — | failed; 281 |
| 218 | E2A_VENUE Brothel built true draw 0.6666666666666666 selects slum | target assertion failure | not run | — | failed; 281 |
| 219 | E2A_RELOAD a real seeded next-week plan repeats after a codec reload | pass | not run | — | passed; — |
| 220 | C16_CONTACT own post zero reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 221 | C16_CONTACT unposted Live 4 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 222 | C16_CONTACT unposted Live 40 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 223 | C16_CONTACT unposted Live 100 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 224 | C16_CONTACT own post Live 4 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 225 | C16_CONTACT own post Live 40 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 226 | C16_CONTACT own post Live 100 reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 227 | C16_CONTACT quarter-percent stays unrounded reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 228 | C16_CONTACT a real post gives no Tavern bonus reads Live before gain with paired exact edges | pass | not run | — | passed; — |
| 229 | C16_POST_CLASSES uses basic, Makers, Merchants, Luminaries and Drug Store histograms | pass | not run | — | passed; — |
| 230 | C16_REGULAR_STREAM keeps face/class/name draws 1/2/3 when the new face threshold rejects | pass | not run | — | passed; — |
| 231 | D001 exports the complete approved catalog including all five Peek views | target assertion failure | not run | — | failed; 473 |
| 232 | D002 validates the real JSON data to the complete approved value | target assertion failure | not run | — | failed; 482 |
| 233 | D003 freezes the exported catalog and nested Peek data | target assertion failure | not run | — | failed; 486 |
| 234 | D004 rejects tiers not ascending with the exact CatalogError | pass | not run | — | passed; — |
| 235 | D004 rejects reversed clamp with the exact CatalogError | pass | not run | — | passed; — |
| 236 | D004 rejects unknown venue with the exact CatalogError | pass | not run | — | passed; — |
| 237 | D004 rejects unknown class with the exact CatalogError | pass | not run | — | passed; — |
| 238 | D004 rejects too few names with the exact CatalogError | pass | not run | — | passed; — |
| 239 | D004 rejects duplicate name with the exact CatalogError | pass | not run | — | passed; — |
| 240 | D004 rejects unknown body part with the exact CatalogError | pass | not run | — | passed; — |
| 241 | D004 rejects missing act label with the exact CatalogError | pass | not run | — | passed; — |
| 242 | D004 rejects wrong intimacy act with the exact CatalogError | pass | not run | — | passed; — |
| 243 | D004 rejects empty pleas with the exact CatalogError | pass | not run | — | passed; — |
| 244 | D004 rejects pleas not descending with the exact CatalogError | pass | not run | — | passed; — |
| 245 | D004 rejects warning without name with the exact CatalogError | pass | not run | — | passed; — |
| 246 | D004 rejects peeked without spot with the exact CatalogError | pass | not run | — | passed; — |
| 247 | D004 rejects caught without name with the exact CatalogError | pass | not run | — | passed; — |
| 248 | D004 rejects legacy root arousal with the exact CatalogError | pass | not run | — | passed; — |
| 249 | D004 rejects unknown spot cover with the exact CatalogError | pass | not run | — | passed; — |
| 250 | D004 rejects view label missing with the exact CatalogError | pass | not run | — | passed; — |
| 251 | D004 rejects view shadow without spot with the exact CatalogError | pass | not run | — | passed; — |
| 252 | D004 rejects view both without name with the exact CatalogError | pass | not run | — | passed; — |
| 253 | D004 rejects view both without man with the exact CatalogError | pass | not run | — | passed; — |
| 254 | D005 rejects percent coreSharePercent = -1 | pass | not run | — | passed; — |
| 255 | D005 rejects percent coreSharePercent = 101 | pass | not run | — | passed; — |
| 256 | D005 rejects percent coreSharePercent = 0.5 | pass | not run | — | passed; — |
| 257 | D005 rejects percent plan.tierPercent.pure = -1 | pass | not run | — | passed; — |
| 258 | D005 rejects percent plan.tierPercent.pure = 101 | pass | not run | — | passed; — |
| 259 | D005 rejects percent plan.tierPercent.pure = 0.5 | pass | not run | — | passed; — |
| 260 | D005 rejects percent plan.capPercent = -1 | pass | not run | — | passed; — |
| 261 | D005 rejects percent plan.capPercent = 101 | pass | not run | — | passed; — |
| 262 | D005 rejects percent plan.capPercent = 0.5 | pass | not run | — | passed; — |
| 263 | D005 rejects percent plan.encounterPercent.corrupted = -1 | pass | not run | — | passed; — |
| 264 | D005 rejects percent plan.encounterPercent.corrupted = 101 | pass | not run | — | passed; — |
| 265 | D005 rejects percent plan.encounterPercent.corrupted = 0.5 | pass | not run | — | passed; — |
| 266 | D005 rejects percent intervene.basePercent = -1 | pass | not run | — | passed; — |
| 267 | D005 rejects percent intervene.basePercent = 101 | pass | not run | — | passed; — |
| 268 | D005 rejects percent intervene.basePercent = 0.5 | pass | not run | — | passed; — |
| 269 | D005 rejects percent tierBehaviour.corrupted.refusePercent = -1 | pass | not run | — | passed; — |
| 270 | D005 rejects percent tierBehaviour.corrupted.refusePercent = 101 | pass | not run | — | passed; — |
| 271 | D005 rejects percent tierBehaviour.corrupted.refusePercent = 0.5 | pass | not run | — | passed; — |
| 272 | D005 rejects percent tierBehaviour.corrupted.skipPercent = -1 | pass | not run | — | passed; — |
| 273 | D005 rejects percent tierBehaviour.corrupted.skipPercent = 101 | pass | not run | — | passed; — |
| 274 | D005 rejects percent tierBehaviour.corrupted.skipPercent = 0.5 | pass | not run | — | passed; — |
| 275 | D005 rejects percent letGo.skipPercent = -1 | pass | not run | — | passed; — |
| 276 | D005 rejects percent letGo.skipPercent = 101 | pass | not run | — | passed; — |
| 277 | D005 rejects percent letGo.skipPercent = 0.5 | pass | not run | — | passed; — |
| 278 | D005 rejects percent letGo.distractedBonusPercent = -1 | pass | not run | — | passed; — |
| 279 | D005 rejects percent letGo.distractedBonusPercent = 101 | pass | not run | — | passed; — |
| 280 | D005 rejects percent letGo.distractedBonusPercent = 0.5 | pass | not run | — | passed; — |
| 281 | D005 rejects percent style.coverPercent = -1 | pass | not run | — | passed; — |
| 282 | D005 rejects percent style.coverPercent = 101 | pass | not run | — | passed; — |
| 283 | D005 rejects percent style.coverPercent = 0.5 | pass | not run | — | passed; — |
| 284 | D005 rejects percent gossip.percent = -1 | pass | not run | — | passed; — |
| 285 | D005 rejects percent gossip.percent = 101 | pass | not run | — | passed; — |
| 286 | D005 rejects percent gossip.percent = 0.5 | pass | not run | — | passed; — |
| 287 | D005 rejects percent peek.caughtPercent = -1 | pass | not run | — | passed; — |
| 288 | D005 rejects percent peek.caughtPercent = 101 | pass | not run | — | passed; — |
| 289 | D005 rejects percent peek.caughtPercent = 0.5 | pass | not run | — | passed; — |
| 290 | D005 rejects percent peek.clearPercent = -1 | pass | not run | — | passed; — |
| 291 | D005 rejects percent peek.clearPercent = 101 | pass | not run | — | passed; — |
| 292 | D005 rejects percent peek.clearPercent = 0.5 | pass | not run | — | passed; — |
| 293 | D005 rejects percent peek.coverPerCatchPercent = -1 | pass | not run | — | passed; — |
| 294 | D005 rejects percent peek.coverPerCatchPercent = 101 | pass | not run | — | passed; — |
| 295 | D005 rejects percent peek.coverPerCatchPercent = 0.5 | pass | not run | — | passed; — |
| 296 | D006 requires the post Peek spot | pass | not run | — | passed; — |
| 297 | D006 requires the tavern Peek spot | pass | not run | — | passed; — |
| 298 | D006 requires the brothel Peek spot | pass | not run | — | passed; — |
| 299 | D006 requires the slum Peek spot | pass | not run | — | passed; — |
| 300 | D007 rejects a clear spotCover at post | pass | not run | — | passed; — |
| 301 | D007 rejects a clear spotCover at tavern | pass | not run | — | passed; — |
| 302 | D007 rejects a clear spotCover at brothel | pass | not run | — | passed; — |
| 303 | D007 rejects a clear spotCover at slum | pass | not run | — | passed; — |
| 304 | D008 requires at least one clear view | pass | not run | — | passed; — |
| 305 | D009 validates the complete shadow view fields | pass | not run | — | passed; — |
| 306 | D009 validates the complete blur view fields | pass | not run | — | passed; — |
| 307 | D009 validates the complete both view fields | pass | not run | — | passed; — |
| 308 | D009 validates the complete him view fields | pass | not run | — | passed; — |
| 309 | D009 validates the complete her view fields | pass | not run | — | passed; — |
| 310 | C9F4 rejects inherited toString as the post Peek cover with the exact error | pass | not run | — | passed; — |
| 311 | C9F4 rejects inherited toString as the tavern Peek cover with the exact error | pass | not run | — | passed; — |
| 312 | C9F4 rejects inherited toString as the brothel Peek cover with the exact error | pass | not run | — | passed; — |
| 313 | C9F4 rejects inherited toString as the slum Peek cover with the exact error | pass | not run | — | passed; — |
| 314 | C16_DATA_PERCENT rejects familiarFace.basePercent = -1 at its exact path | pass | not run | — | passed; — |
| 315 | C16_DATA_PERCENT rejects familiarFace.basePercent = 101 at its exact path | pass | not run | — | passed; — |
| 316 | C16_DATA_PERCENT rejects familiarFace.basePercent = 0.5 at its exact path | pass | not run | — | passed; — |
| 317 | C16_DATA_PERCENT rejects familiarFace.postBonusPercent = -1 at its exact path | pass | not run | — | passed; — |
| 318 | C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 101 at its exact path | pass | not run | — | passed; — |
| 319 | C16_DATA_PERCENT rejects familiarFace.postBonusPercent = 0.5 at its exact path | pass | not run | — | passed; — |
| 320 | C16_DATA_PERCENT rejects familiarFace.capPercent = -1 at its exact path | pass | not run | — | passed; — |
| 321 | C16_DATA_PERCENT rejects familiarFace.capPercent = 101 at its exact path | pass | not run | — | passed; — |
| 322 | C16_DATA_PERCENT rejects familiarFace.capPercent = 0.5 at its exact path | pass | not run | — | passed; — |
| 323 | C16_DATA_DIVISOR rejects 0 with the exact 1-100 rule | pass | not run | — | passed; — |
| 324 | C16_DATA_DIVISOR rejects -1 with the exact 1-100 rule | pass | not run | — | passed; — |
| 325 | C16_DATA_DIVISOR rejects 101 with the exact 1-100 rule | pass | not run | — | passed; — |
| 326 | C16_DATA_DIVISOR rejects 0.5 with the exact 1-100 rule | pass | not run | — | passed; — |
| 327 | C16_DATA_DIVISOR accepts the valid boundary 1 | pass | not run | — | failed; 575 |
| 328 | C16_DATA_DIVISOR accepts the valid boundary 100 | pass | not run | — | failed; 575 |
| 329 | C16_DATA_POST rejects missing post with its exact CatalogError | pass | not run | — | passed; — |
| 330 | C16_DATA_POST rejects extra post with its exact CatalogError | pass | not run | — | passed; — |
| 331 | C16_DATA_POST rejects unknown class with its exact CatalogError | pass | not run | — | passed; — |
| 332 | C16_DATA_POST rejects negative weight with its exact CatalogError | pass | not run | — | passed; — |
| 333 | C16_DATA_POST rejects fractional weight with its exact CatalogError | pass | not run | — | passed; — |
| 334 | C16_DATA_POST rejects zero-sum row with its exact CatalogError | pass | not run | — | passed; — |
| 335 | C16_DATA_POST rejects obsolete flat field with its exact CatalogError | pass | not run | — | passed; — |
| 336 | E2B2_DATA_TEXT rejects missing unidentified text with its exact path and rule | target assertion failure | not run | — | failed; 469 |
| 337 | E2B2_DATA_TEXT rejects empty unidentified text with its exact path and rule | target assertion failure | not run | — | failed; 470 |
| 338 | E2B2_DATA_TEXT rejects missing confrontation text with its exact path and rule | target assertion failure | not run | — | failed; 469 |
| 339 | E2B2_DATA_TEXT rejects empty confrontation text with its exact path and rule | target assertion failure | not run | — | failed; 470 |
| 340 | E2B2_DATA_TEXT rejects confrontation without name with its exact path and rule | target assertion failure | not run | — | failed; 470 |

No protected control is claimed to pass in r3. Historically, r2 passed 254/256 controls: frozen no-route 4/4; E2A_STREAMS 1/1; C14_F5 1/1; C14_F3 skip 8/8; C16_/E2B1_ 32/34; extra-act 30% edges 4/4; across-60 replay 1/1. The remaining two are exactly the authorized C16 acceptance input issue. r3 has no local count to compare with the cloud reference.

## Diff size and product estimate

Tracked git diff --stat:

```text
 .../core/src/ntr/__tests__/npc-ntr-data.test.ts    | 13 ++++
 .../src/__tests__/fixtures/p7e-e2-path-diff.ts     | 65 ++++++++++++++++----
 .../src/__tests__/guard-bot-self.test.ts           | 70 ++++++++++++++++++++++
 .../simulation/src/__tests__/guard-bot.test.ts     | 11 ++++
 .../src/__tests__/npc-interaction-simple.test.ts   |  2 +-
 .../simulation/src/__tests__/npc-ntr-c14.test.ts   |  6 +-
 .../simulation/src/__tests__/npc-ntr-week.test.ts  | 10 +++-
 7 files changed, 162 insertions(+), 15 deletions(-)
```

The untracked behaviour test adds 378 lines. Total current RED diff: 540 insertions + 15 deletions = **555 changed lines**: tests 490; fixture support 65; product 0. Remaining product estimate 305; indicative combined total 860. Below about 1,500; no split proposed. The diff size is unchanged from r2. RED.patch is the unchanged complete eight-path r2 patch, retained as the current patch; no r3 edit is implied.

Git status:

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

Staged diff is empty. The frozen oracle was not touched or recaptured; its historical committed blob is ae891b43371614e912e3f4bac7454bff5266feb3. No new oracle gate, archive whitespace gate, baseline run, install, quiet or timing was added.

## Handback

Current HOLD is preserved. T3 Claude on TUF relays the complete p7e-e2b2/ folder under docs/codex-handoff/carry-over/p7e-e2b2-local/. Active SHA256SUMS manifests cover current and archived bytes recursively; archived manifests retain their original historical meaning.

Next action (under two minutes): Orchestrator reviews this execution-error HOLD and sends a release with the safe byte-copy command if continuing.
