# Latest status — Correction 32: RED complete; HOLD for Claude base dry-run

2026-12-14, **gpt-6.1-sol / xhigh**. Owner release, verbatim: “Đổi npcId null → 'a', làm tiếp (Recommended)”. Correction 32 read in `binding-plan-d271bde.md`, verified SHA-256 `3ba6b34caf36ba2fa9d6de99b8f7e8d700903351c3e9d5ab763a6e59e15cf0c9`. Runner/config hashes verified again before phases, unchanged.

The authorized two training-report substitutions are the only source changes in this release. **Round 4 unit: 34 expected failures / 2 controls; new browser: 42 expected failures / 4 controls; existing npc-actions: 2 expected E11 failures / 22 controls.** Every first failure matches its approved prediction. Typecheck passes with **0 errors / 0 warnings**; fresh build passes. Final status contains only the two new test files and modified npc-actions.spec.ts. Final netstat has no port 4173/4174 entry. No preview server remains from these runs.

**Planned HOLD for Claude's independent base dry-run; no GREEN.** No new mismatch or runner HOLD occurred. The previous runner HOLD is preserved as `runner/HOLD-1-red-typecheck-released.txt` by the Orchestrator. No product edit, commit, push, PR or merge occurred. Base/HEAD remains `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`, branch `feat/p7d-d4-ui`. Base first download remains **197,880 B gzip / 2,120 B headroom**, from the original 11/11 base measurement and JSON annotation.

All earlier results below are retained as history. The appended Correction 32 section contains the exact two-line diff, all 36 round-4 unit rows, all 46 new-browser results, all 24 existing-browser results, hashes and phase exits. Its results supersede earlier pending-browser and typecheck-HOLD statuses.

---

# Correction 31 / red-typecheck: HOLD (third-run history)

2026-12-14, **gpt-6.1-sol / xhigh**. Owner release, verbatim: “Nô lệ mua thật từ Chợ nô lệ (Recommended)”. Binding plan `binding-plan-dfe2914.md`, SHA-256 `83b799013747a3809122f35004add5f981e249a51387af629a2521df023deed6`; Correction 31 read. Runner/config hashes were checked again and remain unchanged.

Third unit run: **34 failed / 2 passed**, all at their predicted feature assertions or control results. V007 now passes its real slave-market purchase and codec setup and reaches `npcBondsView export is required`. V034 and V035 pass. The subsequent required `run:red-typecheck` failed with **2 type errors / 0 warnings**, at `npc-bonds-view.test.ts:252:143` (V030) and `:292:143` (V034): `Type 'null' is not assignable to type 'string'.` Both report fixtures contain `{ npcId: null, action: 'training', outcome: 'done' }`; these existing RED lines were not changed by Correction 31.

**New HOLD at run:red-typecheck (child 1 / runner 1).** Runner `HOLD.txt` records UTC `2026-12-14T12:15:44.107Z` and “No further attempt.” No retry, further runner command, build, browser run, type fix, product edit, GREEN, commit, push, PR or merge followed. The appended Correction 31 section gives all 36 current unit rows, the exact round-2 → round-3 diff, current hashes and stopped phases. Earlier rows below are historical results, not current results. Base first download remains **197,880 B gzip**, headroom **2,120 B**, measured by the already completed 11/11 base run.

---

# Correction 30 / red-view-2: HOLD (second-run history)

2026-12-14, gpt-6.1-sol / xhigh. Owner release: “Sửa setup 3 test, làm tiếp (Recommended)”. Binding plan `binding-plan-a12d154.md`, SHA-256 `295fd46664ffbbfba66d95de8ba5b0c5b2962c5fc64cf8fc3d4ce51e35ade4bf`; Correction30 read. Runner/config hashes are unchanged and were verified again.

Second run: **34 failed / 2 passed**. V034 and V035 pass; V016 now reaches the expected missing npcBondsView assertion. **V007 still fails fixture validation**, so the test pipeline is held again without a second setup edit or another attempt. Typecheck/build/browser phases remain unrun. The new unit file is the only test file changed during this release; no product code was edited.

The full first-run record below is preserved as history (original report SHA-256 `d0825b4fe4e6d2fe8f54fd60cfc26b3d12ce53a29a37901af2c82773061a52ce`). The appended Correction30 section contains all36 second-run rows, the exact setup diff between runs, current hashes and phases. Earlier unrun browser rows still apply; they are not passing results.

---

# P7-D D4 — RED HOLD after red-view (first-run history)

Builder: **gpt-6.1-sol / xhigh**, 2026-12-14. Base/HEAD `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`, branch `feat/p7d-d4-ui`.

**HOLD: three first-failure mismatches.** The first unit run returned **35 failed / 1 passed**, against **34 failed / 2 controls** predicted by Step 0. V007 fails fixture validation; V016 and expected control V035 fail real End Week setup. No assertion, fixture or mock was changed after this run. No second attempt, product implementation, commit, push, PR or merge occurred.

The remaining pipeline (typecheck, RED build, new browser tests and existing npc-actions tests) was stopped under STEP0-HOLD.md §13.4: a fixture/setup failure is a HOLD, not a missing-feature RED. The runner's red mode itself exited0 because the child exited1; it did not create HOLD.txt. This is the Builder's contract HOLD. Subsequent runner phases were read-only status, diff, hashes/byte checks and port verification for this evidence packet, not further test attempts.

## Binding and completed base measurement

- Plan `binding-plan-cf06984.md`, SHA-256 `8c6086b9137fb62240328b0cca136b587678f75baa920664670ca6d76dff471c`; Correction 29 read fully.
- STEP0-HOLD.md SHA-256 `db6a9e2278c2c428504cddeb61b8bfcb1e88a39db579b434ab0ae73bcf001e23`; JSON inventory `898af97ab677a50ea0339684c456f4b298e71c6e4d58e0ab0210a84911a37224`.
- Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`. Both verified before phases; neither edited.
- Owner, verbatim: “Duyệt cả 5 theo A (Recommended)”. Orchestrator clarified that `--reporter=list,json` is permitted for base-size and every later first-download run; it resolves the brief's list/annotation contradiction, not a scope change. The extra read-only base-ports phase was accepted.

Fresh base build passed. First-download spec passed **11/11**, with CI=1 inherited through the runner and PLAYWRIGHT_JSON_OUTPUT_FILE pointing to [base-size.json](base-size.json). No source/test write preceded this run. Exact annotation in that reporter artifact:

```json
{"type":"first-download","description":"197880 B gzip: assets/index--tESHmqj.js, assets/index-DoJjWli4.css"}
```

First download: **197,880 B gzip**; strict cap 200,000 B; headroom **2,120 B**. The spec's BUDGET/title/PANELS/EAGER and production files remain unchanged. Playwright reported 44.3s for the 11 tests. Ports4173/4174 were absent in the pre-build and final runner netstat logs; no preview server remains from this turn.

Reporter artifact SHA-256: `a7ce3c6e773141fd28c8b17732133642de4f1bdb16421ae4ad5d1e9348b82dde` (run:red-base-json-hash). The JSON is the reporter's original output, not a hand-copied reconstruction.

## Executed and stopped phases

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fetch | 0 | 0 | origin fetched |
| run:status | 0 | 0 | empty porcelain before branch creation |
| run:switch | 0 | 0 | created feat/p7d-d4-ui at base |
| run:ci | 0 | 0 | npm ci;181 packages added;0 vulnerabilities |
| run:base-ports | 0 | 0 | no4173/4174 listener |
| run:base-build | 0 | 0 | core/simulation/UI build passed |
| run:base-size | 0 | 0 | 11 passed;197880B;JSON annotation retained |
| red:red-view | 1 | 0 | 35 failed,1 passed;three unexpected setup/control boundaries → HOLD |
| run:red-typecheck | — | — | NOT RUN after HOLD |
| run:red-build | — | — | NOT RUN after HOLD |
| red:red-e2e | — | — | NOT RUN after HOLD |
| red:red-e11 | — | — | NOT RUN after HOLD |
| run:red-status | 0 | 0 | exactly the three authorized test paths |
| run:red-e01-diff | 0 | 0 | only E11's three arrays changed, two lines |
| run:red-file-metadata | 0 | 0 | read-only SHA256/CR/BOM/EOF checks |
| run:red-final-ports | 0 | 0 | no4173/4174 listener |
| run:red-base-json-hash | 0 | 0 | SHA256 of the original reporter artifact |
| run:red-report-check | 0 | 0 | report UTF-8 decoding, CR0/no BOM/final LF, owner quote intact |

Full logs are in `delivery/runner/<label>.txt`. The metadata command ran an in-memory, encoded read-only PowerShell expression (ReadAllBytes/GetFileHash); no script, wrapper, runner or config file was created or edited. No own tool error or patch retry occurred in this RED turn.

The report check found no replacement characters, no blank EOF line and no unfinished row placeholders. All36 unit blocks,46 new browser cases and24 existing browser cases are individually recorded below, including every unrun case.

## Unit blocks — one row per approved block

File for every row: `packages/ui/src/__tests__/npc-bonds-view.test.ts`. Vitest duration5.13s; test bodies1732ms. There are32 predicted feature failures, two unexpected setup failures among expected RED blocks, one failed expected control, and one passing control. “yes” compares the observed first boundary with the approved prediction, not with a GREEN requirement.

| ID | Exact test name | Predicted first failure / control | Observed first failure / result | Match |
|---|---|---|---|---|
| V001 | projects a fresh household without inventing an intent | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V002 | names all six stored intents and preserves three reasons | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V003 | names the stored hobby without inventing a venue visit | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V004 | copies stored factor labels without rescoring them | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V005 | writes every next gate and singular plural and ready time | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V006 | switches the current template without resetting the stage | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V007 | distinguishes Devoted from Broken on the Bound arc | Explicit missing npcBondsView export assertion | `AssertionError: expected false to be true // Object.is equality` | **NO** |
| V008 | completes each five-stage arc without another gate | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V009 | uses shipped bond band boundaries and precedence | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V010 | shows five bonds in other-id order from either endpoint | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V011 | returns null for an unknown NPC id | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V012 | hides absent and unrevealed secrets completely | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V013 | exposes all twelve answer effects in data order | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V014 | uses spendable Money at the exact debtor boundary | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V015 | reserves robbery Money when displaying debtor Accept | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V016 | matches phase and target refusal precedence for secret choices | Explicit missing npcBondsView export assertion | `AssertionError: END_WEEK setup succeeds: expected false to be true // Object.is equality` | **NO** |
| V017 | does not charge points or reuse the consent lock for secrets | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V018 | replaces all answered cards with one exact sentence | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V019 | reads frozen NPC records without drawing or mutating | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V020 | shows no lord trait and exact zero road counts | Explicit missing lordTraitView export assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V021 | describes the Light trait at tiers one and three | Explicit missing lordTraitView export assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V022 | describes the Dark trait at tiers one and three | Explicit missing lordTraitView export assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V023 | honors the stored trait road and preserves both counters | Explicit missing lordTraitView export assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V024 | names arc events from their stage and current status | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V025 | writes every bond event for both named endpoints | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ …(2) ]` | yes |
| V026 | reports all secret reveals without exposing hidden records | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V027 | says Wanted you did not ask without inventing a request | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V028 | keeps a changed lord trait global and omits absent events | Explicit missing interactionTraitLine export assertion | `AssertionError: interactionTraitLine export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V029 | reports only the closing week intent including intent-only weeks | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V030 | appends new report rows without disturbing old categories | Whole group array lacks the new bond/arc/reveal/unasked rows | `AssertionError: expected [ …(3) ] to strictly equal [ …(3) ]` | yes |
| V031 | formats every stored report intent without leaking a hidden secret | Whole group array is [] instead of the specified new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V032 | renders codec-valid imported late-stage and answered states | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V033 | does not offer secret commands in a display-only sheet | Explicit missing NpcSecretCard module assertion | `AssertionError: NpcSecretCard module is required: expected 'undefined' to be 'string' // Object.is equality` | yes |
| V034 | preserves all existing action request and expiry report rows | CONTROL — old action/request/expiry grouping and training omission already work | PASS — existing grouping control | yes |
| V035 | round trips every proposed imported fixture before rendering | CONTROL — Planning fixture codec checks and real End Week setup pass | `AssertionError: END_WEEK setup succeeds: expected false to be true // Object.is equality` | **NO** |
| V036 | proves the exact debtor oracle catches an enabled-choice mutation | Explicit missing npcBondsView export assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |

## New browser cases — written, not executed

File: `tests/e2e/npc-bonds.spec.ts`. All46 cases are unrun. No pass/fail or screenshot result is claimed. “NR” below means stopped before red-e2e because of the unit setup HOLD; match is not assessed. Controls are explicitly identified as predictions only.

| ID / viewport | Exact test name | Predicted first failure / control reason | Observed | Match |
|---|---|---|---|---|
| E01 / 1280 | shows the stored intent and next arc gate without changing the sheet tabs at 1280px | Bonds for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E02 / 1280 | shows all five bond bands with exact numbers and id order at 1280px | data-npc-bond count0 vs5 | NR — unit setup HOLD | not assessed |
| E03 / 1280 | keeps an unrevealed secret absent from sheet and Homes at 1280px | CONTROL — base has no secret UI; hidden data stays absent | NR — unit setup HOLD | not assessed |
| E04 spy/accept / 1280 | answers spy with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 spy/punish / 1280 | answers spy with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 spy/use / 1280 | answers spy with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/accept / 1280 | answers debtor with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/punish / 1280 | answers debtor with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/use / 1280 | answers debtor with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/accept / 1280 | answers noble with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/punish / 1280 | answers noble with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/use / 1280 | answers noble with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/accept / 1280 | answers thief with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/punish / 1280 | answers thief with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/use / 1280 | answers thief with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E05 / 1280 | keeps debtor Accept discoverable while Money cannot pay at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E06 / 1280 | marks only a revealed unanswered secret in Homes and refreshes after answering at 1280px | Secret unanswered marker count0 vs1 | NR — unit setup HOLD | not assessed |
| E07 / 1280 | shows the stored lord trait tier benefits downsides and road counts at 1280px | Lord road region count0 vs1 | NR — unit setup HOLD | not assessed |
| E08a / 1280 | groups new arc band and secret events with the closing intents at 1280px | household group count0 vs8 after exact event setup checks | NR — unit setup HOLD | not assessed |
| E08b / 1280 | distinguishes requests from the NPC who wanted you but did not ask at 1280px | household group count3 vs4 after exact request setup checks | NR — unit setup HOLD | not assessed |
| E09 / 1280 | keeps every secret choice visible with measured keyboard contrast at 1280px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E11 / 1280 | keeps focus where the player moved it while the NPC sheet loads at 1280px | CONTROL — existing lazy sheet has no D4 focus continuation | NR — unit setup HOLD | not assessed |
| E01 / 1600 | shows the stored intent and next arc gate without changing the sheet tabs at 1600px | Bonds for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E02 / 1600 | shows all five bond bands with exact numbers and id order at 1600px | data-npc-bond count0 vs5 | NR — unit setup HOLD | not assessed |
| E03 / 1600 | keeps an unrevealed secret absent from sheet and Homes at 1600px | CONTROL — base has no secret UI; hidden data stays absent | NR — unit setup HOLD | not assessed |
| E04 spy/accept / 1600 | answers spy with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 spy/punish / 1600 | answers spy with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 spy/use / 1600 | answers spy with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/accept / 1600 | answers debtor with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/punish / 1600 | answers debtor with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 debtor/use / 1600 | answers debtor with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/accept / 1600 | answers noble with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/punish / 1600 | answers noble with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 noble/use / 1600 | answers noble with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/accept / 1600 | answers thief with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/punish / 1600 | answers thief with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E04 thief/use / 1600 | answers thief with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E05 / 1600 | keeps debtor Accept discoverable while Money cannot pay at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E06 / 1600 | marks only a revealed unanswered secret in Homes and refreshes after answering at 1600px | Secret unanswered marker count0 vs1 | NR — unit setup HOLD | not assessed |
| E07 / 1600 | shows the stored lord trait tier benefits downsides and road counts at 1600px | Lord road region count0 vs1 | NR — unit setup HOLD | not assessed |
| E08a / 1600 | groups new arc band and secret events with the closing intents at 1600px | household group count0 vs8 after exact event setup checks | NR — unit setup HOLD | not assessed |
| E08b / 1600 | distinguishes requests from the NPC who wanted you but did not ask at 1600px | household group count3 vs4 after exact request setup checks | NR — unit setup HOLD | not assessed |
| E09 / 1600 | keeps every secret choice visible with measured keyboard contrast at 1600px | Secret for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E11 / 1600 | keeps focus where the player moved it while the NPC sheet loads at 1600px | CONTROL — existing lazy sheet has no D4 focus continuation | NR — unit setup HOLD | not assessed |
| E10 / 320 | reflows bonds secret and lord trait at 320px | Bonds for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |
| E10 / 375 | reflows bonds secret and lord trait at 375px | Bonds for Rhea count0 vs1 | NR — unit setup HOLD | not assessed |

## Existing npc-actions cases — not executed

File: `tests/e2e/npc-actions.spec.ts`. E11 at each width is expected RED because the base omits the new intent lines. The other22 cases are expected passing controls; no existing assertion outside the three E11 arrays changed. All24 are unrun because the pipeline stopped earlier.

| ID / viewport | Exact test name | Prediction | Observed | Match |
|---|---|---|---|---|
| E01 / 1280 | shows the Planning action counter and keyboard week tooltip at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E02 / 1280 | exposes seven action controls with exact disabled descriptions at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E03 / 1280 | selects one stored Gift by instance and dispatches once at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E04 / 1280 | lists all Intimacy parts and dispatches the selected part at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E05 / 1280 | accepts a saved refusal without refunding its point at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E06 / 1280 | keeps the same Force result after a checkpoint reload at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E07 / 1280 | answers request cards in roster sheet and Homes at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E08 / 1280 | refuses a request for free and explains every blocked Accept at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E09 / 1280 | shows jealousy bands and exact weeks without attention at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E10 / 1280 | does not steal focus when a held NPC sheet load finishes at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E11 / 1280 | renders household interactions grouped with opening NPC names at 1280px | RED — first Rhea array lacks Wanted you intent line | NR — unit setup HOLD | not assessed |
| E12 / 1280 | keeps keyboard focus visible and captures the three action surfaces at 1280px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E01 / 1600 | shows the Planning action counter and keyboard week tooltip at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E02 / 1600 | exposes seven action controls with exact disabled descriptions at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E03 / 1600 | selects one stored Gift by instance and dispatches once at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E04 / 1600 | lists all Intimacy parts and dispatches the selected part at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E05 / 1600 | accepts a saved refusal without refunding its point at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E06 / 1600 | keeps the same Force result after a checkpoint reload at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E07 / 1600 | answers request cards in roster sheet and Homes at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E08 / 1600 | refuses a request for free and explains every blocked Accept at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E09 / 1600 | shows jealousy bands and exact weeks without attention at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E10 / 1600 | does not steal focus when a held NPC sheet load finishes at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |
| E11 / 1600 | renders household interactions grouped with opening NPC names at 1600px | RED — first Rhea array lacks Wanted you intent line | NR — unit setup HOLD | not assessed |
| E12 / 1600 | keeps keyboard focus visible and captures the three action surfaces at 1600px | CONTROL — existing behavior; assertion bytes unchanged | NR — unit setup HOLD | not assessed |

## HOLD findings and next owner decision

1. **V007 — invalid slave fixture.** Observed first failure: `AssertionError: expected false to be true // Object.is equality`, at the initial isCharacterLifeSessionState assertion in imported(), unit file:36, called from:116. Predicted: missing npcBondsView. The case changes household.status to slave and contract to null, but leaves the Guild NPC's character.legalStatus as contract_bound. `packages/core/src/world/npc.ts:83` validNpcList rejects `c.legalStatus !== (household.status === 'slave' ? 'enslaved' : 'contract_bound')`. This is a test setup mismatch. The same unexecuted slave branches in V008 and V032 have that source pattern; they were not reached before their first missing-export failure. No correction was made.
2. **V016 and V035 — global draw mock poisons setup.** Observed first failure in both: `AssertionError: END_WEEK setup succeeds: expected false to be true // Object.is equality`, at closed():62, called from:166 and:297. Predicted V016 missing view; predicted V035 passing control. The test factory at:12–15 replaces npcLifeRandom with a function that always throws `A view must not draw random numbers.`. The real runBondStep constructs `npcLifeRandom(input.seed, 'bond-meet:<week>')` at `packages/simulation/src/npc-bonds-week.ts:83` before its shuffle even with no pairs; it imports that symbol from the mocked core barrel. Thus this mock also affects the real End Week fixture operation. This diagnosis is from source inspection, not a new probe or rerun. V035's preceding Planning codec loops completed, but the block as a whole failed and is not counted as a passing control.
3. **No feature fix inferred.** These mismatches occur before the intended UI boundary.32 other failing blocks reach their predicted missing-feature assertions; V034 is the only passing control. Typecheck and all browser results remain unknown. The mutation diagnostic V036 is written but stops at its missing export on base, so no mutation-proof success is claimed.

Recommended release scope for the owner/Orchestrator to consider: test-only corrections in the new unit file, keeping all assertions/values/names/timeouts: make the mock spy delegate to the actual npcLifeRandom by default (V019 still requires zero calls by the view), and make each slave fixture's legalStatus enslaved alongside its existing status/contract change. Then use a fresh red-view label before continuing the unspent prescribed labels. This is a proposal only; nothing was changed after the mismatch. No product fix or wider path is proposed.

## File bytes and scope proof

Read-only runner metadata (ReadAllBytes plus SHA256) recorded:

| Path | Change | Bytes after | SHA-256 after | CR | BOM | Final LF / blank EOF |
|---|---|---:|---|---:|---|---|
| packages/ui/src/__tests__/npc-bonds-view.test.ts | new,36 blocks | 32259 | a62fe7952665627c59bcf7727a962e5e140125c24a1c20eaac7dbdd610743b00 | 0 | none | yes / no |
| tests/e2e/npc-bonds.spec.ts | new,46 expanded cases | 30069 | c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b | 0 | none | yes / no |
| tests/e2e/npc-actions.spec.ts | E01:three arrays on two lines | 31955 | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 | 0 | none | yes / no |

E01 before SHA-256 from the accepted inventory: `559c8b58c0ff14443d709b962bb934c4a5414d30a29824361c5b825e7f0c0f9d`; before blob `b66f5ff2d8d4df8db1826cab5cebe798ccc10c6a`. The runner diff shows2 insertions/2 deletions, exactly the three arrays approved in Step 0 §10. Every other byte of the existing test stays unchanged. Its observed test result is **not run**, so the “only E11 fails” requirement is not yet verified.

Final porcelain from run:red-status:

```text
 M tests/e2e/npc-actions.spec.ts
?? packages/ui/src/__tests__/npc-bonds-view.test.ts
?? tests/e2e/npc-bonds.spec.ts
```

No product file appears. first-download.spec.ts, lazy-panel.ts and npc-sheet-view.ts remain byte-identical. HEAD/tree remain the base because no commit was made. The source files remain exactly as first run; only this report and read-only evidence logs were written afterward. D1–D3 closed evidence was not changed.

## E01 exact diff

The following is the runner's UTF-8 git diff output, not a reconstructed expectation. Git's autocrlf warning concerns a possible future checkout; the actual byte count above is CR0 and no BOM.

```diff
diff --git a/tests/e2e/npc-actions.spec.ts b/tests/e2e/npc-actions.spec.ts
index b66f5ff2..08a04dd0 100644
--- a/tests/e2e/npc-actions.spec.ts
+++ b/tests/e2e/npc-actions.spec.ts
@@ -130,8 +130,8 @@ for (const width of [1280, 1600]) {
       const state = imported(s), r = act(state, 'END_WEEK', { expectedWeek: state.city.world.week }); expect(core.isLiveCharacterLifeSessionState(r.next)).toBe(true); await open(page, state); await keyActivate(page, page.getByTestId('life-end-week'));
       const section = page.getByRole('region', { name: 'With your household', exact: true }); await expect(section.getByRole('heading', { name: 'With your household', exact: true })).toBeVisible(); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea', 'Sela']);
       expect(await section.locator('[data-npc-id]').evaluateAll(nodes => nodes.map(n => n.getAttribute('data-npc-id')))).toStrictEqual([npc(s).character.id, npc(s, 1).character.id].sort());
-      await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
-      const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done']);
+      await expect(section.locator('[data-npc-id]').nth(0).getByRole('listitem')).toHaveText(['Talk · Done', 'Request made', 'Wanted you: ' + r.next.npcs[0].intent!.factors.join(', ') + '.']); await expect(section.locator('[data-npc-id]').nth(1).getByRole('listitem')).toHaveText(['Date · Refusal accepted', 'Pursued a hobby — ' + core.NPC_HOBBIES[r.next.npcs[1].intent!.hobby!].name + ': ' + r.next.npcs[1].intent!.factors.join(', ') + '.']); await expect(section.getByText('Training · Done', { exact: true })).toHaveCount(0);
+      const solo = fixture(); solo.player.actions.entries = [{ seq: 0, action: 'talk', npcId: npc(solo).character.id, outcome: 'done' }]; const only = act(imported(solo), 'END_WEEK', { expectedWeek: solo.city.world.week }); expect(only.report!.npcLife).toBe(undefined); await open(page, solo); await keyActivate(page, page.getByTestId('life-end-week')); await expect(section.getByRole('heading', { level: 4 })).toHaveText(['Rhea']); await expect(section.getByRole('listitem')).toHaveText(['Talk · Done', 'Pursued a hobby — ' + core.NPC_HOBBIES[only.next.npcs[0].intent!.hobby!].name + ': ' + only.next.npcs[0].intent!.factors.join(', ') + '.']);
     });
     test('keeps keyboard focus visible and captures the three action surfaces at ' + width + 'px', async ({ page }, info) => { // E12
       const s = fixture(), metrics = []; await open(page, s); await expect(actions(page)).toBeVisible();
```

## Delivery status

Base first-download:11 passed/0 failed;197880B. New view unit:1 passed/35 failed (32 predicted feature boundaries, three setup/control mismatches). New browser file:46 not run. Existing npc-actions file:24 not run. Typecheck and RED rebuild: not run. No screenshots or accessibility measurements were generated. No assertion, value, timeout, threshold or product behavior was changed to obtain a pass.

**HOLD for an explicit test-only release.** The pending typecheck/build/browser labels have not been spent. Claude's independent base dry-run and GREEN remain pending. Full runner logs, base-size.json and this report are retained under p7d-prD4/delivery.

## Correction 30 — release, authorized setup edits and second-run HOLD

Owner (Tân), verbatim: “Sửa setup 3 test, làm tiếp (Recommended)”. The before-unit SHA-256 was verified as `a62fe7952665627c59bcf7727a962e5e140125c24a1c20eaac7dbdd610743b00`, matching the first report. Only the following setup mechanisms changed:

- Added enslaved legalStatus to every slave fixture in V007, V008's slave branch and V032's answered slave branch.
- The mocked npcLifeRandom delegates to the real seeded function during setup. A hoisted flag throws the original exact no-draw error only inside guarded view/lord/group/trait helpers and the card's SSR render. A try/finally restores the prior flag even when a helper throws. The V019 exact zero-call assertions and every assertion/name/value/timeout stay unchanged.

`red:red-view-2` ran36 blocks:34 failed/2 passed, duration4.82s (test bodies1511ms). V035's real End Week now succeeds; V016's first failure is the intended missing-export assertion.33 expected RED blocks match their first boundary, both expected controls pass, and V007 is the remaining mismatch. No source/test edit occurred after this run.

### Remaining V007 fixture defect — read-only finding

Observed first failure remains `AssertionError: expected false to be true // Object.is equality` in imported(), now:37, called from V007:118. The legalStatus fix is present, but the fixture still has household.source='guild'. `packages/core/src/world/npc-household.ts:53–56` accepts Guild households as servant or lifelong, and requires non-Guild sources for slaves. Changing status plus legalStatus does not satisfy that separate source invariant.

The corresponding source pattern remains in the unexecuted slave branches of V008 and V032. A source-only flip would also need a consistent generated acquisition id/source/boughtWeek and aligned profile, as hasAcquisitionRosterProof checks those identities at `packages/core/src/trial/acquisition-replay.ts:118`. A valid generated slave fixture is the appropriate next proposal; it was not constructed, probed or applied after this failure. No product bug or fix is inferred from this invalid setup. This is another failure of the same case, so the anti-loop HOLD applies.

### Second-run phases

| Phase | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:red2-status0 | 0 | 0 | confirmed base HEAD and the same three test paths |
| red:red-view-2 | 1 | 0 | 34 failed/2 passed;V007 setup mismatch → HOLD |
| run:red-typecheck | — | — | not run; label remains unspent |
| run:red-build | — | — | not run; label remains unspent |
| red:red-e2e | — | — | not run; label remains unspent |
| red:red-e11 | — | — | not run; label remains unspent |
| run:red-status-2 | 0 | 0 | three authorized test paths only; new suffix avoids spent red-status |
| run:red2-file-metadata | 0 | 0 | hashes,byte counts,CR/BOM/EOF checks |
| run:red2-final-ports | 0 | 0 | no4173/4174 listener |
| run:red2-report-check | 0 | 0 | UTF-8/LF/owner quote verified; comment-opener flag explained below |

Only read-only evidence collection followed the HOLD. The runner red phase itself exits0 on the expected nonzero child; it did not create HOLD.txt. The mismatched boundary is the reason work stopped. No patch retry or own tool error occurred.

Report-format check:CR0,no BOM,one final LF,no blank EOF line,no replacement characters,owner quote intact. Its broad comment-opener flag is true because the exact diff quotes the SSR HTML-comment regex; a literal read with an exact pending-marker pattern confirmed zero unfinished markers. This is quoted source, not a missing report section. First-run and second-run tables each contain36 unit rows; the unit diff has six hunks (11 additions/9 removals), and both70 unrun browser rows remain in the first-run history.

### Second-run block rows

File: `packages/ui/src/__tests__/npc-bonds-view.test.ts`. The first run's36 rows remain above; these are additional current observations.

| ID | Exact test name | Prediction | Observed first failure / control | Match |
|---|---|---|---|---|
| V001 | projects a fresh household without inventing an intent | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V002 | names all six stored intents and preserves three reasons | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V003 | names the stored hobby without inventing a venue visit | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V004 | copies stored factor labels without rescoring them | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V005 | writes every next gate and singular plural and ready time | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V006 | switches the current template without resetting the stage | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V007 | distinguishes Devoted from Broken on the Bound arc | Explicit missing npcBondsView assertion | `AssertionError: expected false to be true // Object.is equality` | **NO** |
| V008 | completes each five-stage arc without another gate | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V009 | uses shipped bond band boundaries and precedence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V010 | shows five bonds in other-id order from either endpoint | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V011 | returns null for an unknown NPC id | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V012 | hides absent and unrevealed secrets completely | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V013 | exposes all twelve answer effects in data order | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V014 | uses spendable Money at the exact debtor boundary | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V015 | reserves robbery Money when displaying debtor Accept | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V016 | matches phase and target refusal precedence for secret choices | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V017 | does not charge points or reuse the consent lock for secrets | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V018 | replaces all answered cards with one exact sentence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V019 | reads frozen NPC records without drawing or mutating | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V020 | shows no lord trait and exact zero road counts | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V021 | describes the Light trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V022 | describes the Dark trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V023 | honors the stored trait road and preserves both counters | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V024 | names arc events from their stage and current status | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V025 | writes every bond event for both named endpoints | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ …(2) ]` | yes |
| V026 | reports all secret reveals without exposing hidden records | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V027 | says Wanted you did not ask without inventing a request | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V028 | keeps a changed lord trait global and omits absent events | Explicit missing interactionTraitLine assertion | `AssertionError: interactionTraitLine export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V029 | reports only the closing week intent including intent-only weeks | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V030 | appends new report rows without disturbing old categories | Whole groups lack new event rows | `AssertionError: expected [ …(3) ] to strictly equal [ …(3) ]` | yes |
| V031 | formats every stored report intent without leaking a hidden secret | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` | yes |
| V032 | renders codec-valid imported late-stage and answered states | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |
| V033 | does not offer secret commands in a display-only sheet | Explicit missing NpcSecretCard module assertion | `AssertionError: NpcSecretCard module is required: expected 'undefined' to be 'string' // Object.is equality` | yes |
| V034 | preserves all existing action request and expiry report rows | CONTROL — old grouping/training omission | PASS — expected control | yes |
| V035 | round trips every proposed imported fixture before rendering | CONTROL — codec fixtures and real End Week setup | PASS — expected control | yes |
| V036 | proves the exact debtor oracle catches an enabled-choice mutation | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` | yes |

### Exact unit-file diff: first run → second run

Before:32259B, SHA-256 `a62fe7952665627c59bcf7727a962e5e140125c24a1c20eaac7dbdd610743b00`. After:32806B, SHA-256 `035790628ccbcd78313de2de1b2197db9fc50d9b62fdfd917f407209fdd62b21`. The following diff contains only the authorized legalStatus setup and scoped mock guard changes; no assertion is weakened or deleted.

```diff
--- first-run/packages/ui/src/__tests__/npc-bonds-view.test.ts
+++ second-run/packages/ui/src/__tests__/npc-bonds-view.test.ts
@@ -9,9 +9,10 @@
 import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
 import * as letters from '../report-letters.js';
 
+const readGuard = vi.hoisted(() => ({ active: false }));
 vi.mock('@haven/core', async importOriginal => {
   const actual = await importOriginal<typeof import('@haven/core')>();
-  return { ...actual, npcLifeRandom: vi.fn(() => { throw Error('A view must not draw random numbers.'); }) };
+  return { ...actual, npcLifeRandom: vi.fn((seed: number, salt: string) => { if (readGuard.active) throw Error('A view must not draw random numbers.'); return actual.npcLifeRandom(seed, salt); }) };
 });
 
 type S = core.CharacterLifeSessionState;
@@ -53,8 +54,9 @@
     n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
   }); s.bonds = []; return imported(s);
 }
-function view(s: S, id = npc(s).character.id) { const fn = modules['../npc-bonds-view.ts']?.npcBondsView; expect(typeof fn, 'npcBondsView export is required').toBe('function'); const before = JSON.stringify(s); const result = fn!(s, id); expect(JSON.stringify(s)).toBe(before); return result; }
-function lord(road: core.LordRoad) { const fn = lordModules['../lord-trait-view.ts']?.lordTraitView; expect(typeof fn, 'lordTraitView export is required').toBe('function'); const before = JSON.stringify(road), result = fn!(road); expect(JSON.stringify(road)).toBe(before); return result; }
+function reading<T>(read: () => T): T { const previous = readGuard.active; readGuard.active = true; try { return read(); } finally { readGuard.active = previous; } }
+function view(s: S, id = npc(s).character.id) { const fn = modules['../npc-bonds-view.ts']?.npcBondsView; expect(typeof fn, 'npcBondsView export is required').toBe('function'); const before = JSON.stringify(s); const result = reading(() => fn!(s, id)); expect(JSON.stringify(s)).toBe(before); return result; }
+function lord(road: core.LordRoad) { const fn = lordModules['../lord-trait-view.ts']?.lordTraitView; expect(typeof fn, 'lordTraitView export is required').toBe('function'); const before = JSON.stringify(road), result = reading(() => fn!(road)); expect(JSON.stringify(road)).toBe(before); return result; }
 function base(): View { return { intent: null, arc: { template: 'Retainer', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, bonds: [], secret: null }; }
 function revealed(s: S, id: core.SecretId = 'spy') { npc(s).secret = { id, sinceWeek: 1, revealed: true, answer: null }; return imported(s); }
 function secret(id: core.SecretId): SecretView { return { text: core.NPC_BONDS.secrets.reveal[id], answered: null, choices: answers.map((answer, i) => ({ answer, effect: effects[id][i], enabled: true, reason: null })) }; }
@@ -63,8 +65,8 @@
 function report(interactions?: core.InteractionReport): core.TileTrialReport {
   return { week: 2, before: { gold: 10000, food: 2000, wheat: 0, wood: 0, iron: 0 }, after: { gold: 10000, food: 1000, wheat: 0, wood: 0, iron: 0 }, taxMilli: 1000, farmBatchGoldMilli: 0, farmExtraUpkeepMilli: 0, upkeepPaidMilli: 1000, unpaidUpkeepMilli: 0, foodDemandMilli: 1000, foodConsumedMilli: 1000, happinessBefore: 50, happinessAfter: 50, goods: { demandMilli: 1000, servedMilli: 1000, fulfillmentBps: 10000, woodUsed: 0, ironUsed: 0, revenueMilli: 0 }, items: { materials: [], found: null, expired: [], legendary: null, hospitalOperated: false, regen: 0 }, activities: [], ...(interactions ? { interactions } : {}) };
 }
-function groups(r: core.TileTrialReport, names: readonly Context[]) { const before = JSON.stringify({ r, names }); const value = (letters.interactionReportGroups as (r: core.TileTrialReport, names: readonly Context[]) => Group[])(r, names); expect(JSON.stringify({ r, names })).toBe(before); return value; }
-function traitLine(r: core.TileTrialReport) { const fn: unknown = Reflect.get(letters, 'interactionTraitLine'); expect(typeof fn, 'interactionTraitLine export is required').toBe('function'); return (fn as (r: core.TileTrialReport) => string | null)(r); }
+function groups(r: core.TileTrialReport, names: readonly Context[]) { const before = JSON.stringify({ r, names }); const value = reading(() => (letters.interactionReportGroups as (r: core.TileTrialReport, names: readonly Context[]) => Group[])(r, names)); expect(JSON.stringify({ r, names })).toBe(before); return value; }
+function traitLine(r: core.TileTrialReport) { const fn: unknown = Reflect.get(letters, 'interactionTraitLine'); expect(typeof fn, 'interactionTraitLine export is required').toBe('function'); return reading(() => (fn as (r: core.TileTrialReport) => string | null)(r)); }
 function frozen<T>(value: T): T { if (value && typeof value === 'object') { for (const child of Object.values(value)) frozen(child); Object.freeze(value); } return value; }
 const context = (id: string, name: string, status: core.NpcStatus = 'servant'): Context => ({ character: { id, name }, household: { status } });
 const blankInteractions = (): core.InteractionReport => ({ actions: [], requests: [], expired: [] });
@@ -112,13 +114,13 @@
 });
 it('distinguishes Devoted from Broken on the Bound arc', () => { // V007
   for (const [road, stage, label] of [['light', 'Devoted', 'Light'], ['dark', 'Broken', 'Dark']] as const) {
-    const s = fixture(6); npc(s).household.status = 'slave'; npc(s).household.contract = null; npc(s).arc = { stage: 4, stageWeek: 5, road };
+    const s = fixture(6); npc(s).household.status = 'slave'; npc(s).character.legalStatus = 'enslaved'; npc(s).household.contract = null; npc(s).arc = { stage: 4, stageWeek: 5, road };
     expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template: 'Bound', stage, road: label, next: 'affection 75 or obedience 80; stay on the ' + label + ' road; 3 more weeks' } });
   }
 });
 it('completes each five-stage arc without another gate', () => { // V008
   for (const [status, template, stage] of [['servant', 'Retainer', 'Sworn'], ['slave', 'Bound', 'Yours'], ['lifelong', 'Beloved', 'Bound for life']] as const) {
-    const s = fixture(); npc(s).household.status = status; if (status !== 'servant') npc(s).household.contract = null; npc(s).arc = { stage: 5, stageWeek: 1, road: 'light' };
+    const s = fixture(); npc(s).household.status = status; if (status === 'slave') npc(s).character.legalStatus = 'enslaved'; if (status !== 'servant') npc(s).household.contract = null; npc(s).arc = { stage: 5, stageWeek: 1, road: 'light' };
     expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template, stage, road: 'Light', next: null } });
   }
 });
@@ -260,7 +262,7 @@
   expect(view(imported(complete))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: 'Sworn', road: 'Light', next: null } });
   const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null };
   expect(view(imported(lifelong))).toStrictEqual({ ...base(), arc: { template: 'Beloved', stage: 'Intimate', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' } });
-  const answered = revealed(fixture(), 'debtor'); npc(answered).household.status = 'slave'; npc(answered).household.contract = null; npc(answered).secret!.answer = 'use';
+  const answered = revealed(fixture(), 'debtor'); npc(answered).household.status = 'slave'; npc(answered).character.legalStatus = 'enslaved'; npc(answered).household.contract = null; npc(answered).secret!.answer = 'use';
   expect(view(imported(answered))).toStrictEqual({ ...base(), arc: { template: 'Bound', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, secret: { text: 'fled a debt she cannot pay.', answered: 'Secret: debtor — you used it.', choices: [] } });
   const locked = pending(revealed(fixture())); npc(locked).interaction.consentLocked = true;
   const expected = secret('spy'); expected.choices = expected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' })); expect(view(imported(locked))).toStrictEqual({ ...base(), secret: expected });
@@ -274,7 +276,7 @@
   const dependencies: Record<string, unknown> = { '@haven/core': core, './npc-bonds-view.js': modules['../npc-bonds-view.ts'] };
   new Function('require', 'module', 'exports', code)((id: string) => dependencies[id] ?? nativeRequire(id), component, component.exports);
   const projected = secret('spy'), before = JSON.stringify(projected);
-  const html = render(component.exports.default, { props: { npcId: 'a', name: 'Rhea', secret: projected } }).body;
+  const html = reading(() => render(component.exports.default, { props: { npcId: 'a', name: 'Rhea', secret: projected } })).body;
   const text = (body: string) => body.replace(/<!--.*?-->/gs, '').replace(/<[^>]*>/g, '').trim();
   expect([...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)].map(([, attrs, body]) => ({ name: text(body), ariaDisabled: /aria-disabled="([^"]*)"/.exec(attrs)?.[1] ?? null, nativeDisabled: /(?:^|\s)disabled(?:\s|=|$)/.test(attrs) }))).toStrictEqual(answers.map(answer => ({ name: { accept: 'Accept', punish: 'Punish', use: 'Use' }[answer], ariaDisabled: 'true', nativeDisabled: false })));
   expect([...new Set([...html.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)].map(([, body]) => text(body)).filter(value => value === 'Actions unavailable.'))]).toStrictEqual(['Actions unavailable.']); expect(JSON.stringify(projected)).toBe(before);
```

### Current file hashes and pending work

| Path | SHA-256 | Bytes | CR / BOM / EOF |
|---|---|---:|---|
| packages/ui/src/__tests__/npc-bonds-view.test.ts | 035790628ccbcd78313de2de1b2197db9fc50d9b62fdfd917f407209fdd62b21 | 32806 | 0 / none / one final LF,no blank line |
| tests/e2e/npc-bonds.spec.ts | c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b | 30069 | unchanged from first run;0 / none / final LF |
| tests/e2e/npc-actions.spec.ts | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 | 31955 | unchanged from first run;0 / none / final LF |

The E01 diff and before/after hash above remain current. First-download base evidence remains197880B,11/11 passed; it was not rerun. New browser46 and existing npc-actions24 cases remain unrun. Typecheck and RED rebuild remain unrun. No preview server was started during this release, and final ports are free. HEAD/tree remain f38a75e/2bc2d483 with no commit. **HOLD for the owner/Orchestrator; no GREEN or further fixture edit is authorized.**

---

## Correction 31 release and third run — typecheck HOLD

Owner (Tân), verbatim, 2026-12-14: **“Nô lệ mua thật từ Chợ nô lệ (Recommended)”**. Correction 31 was read in `binding-plan-dfe2914.md` (SHA-256 `83b799013747a3809122f35004add5f981e249a51387af629a2521df023deed6`). The previously written report is preserved above; its pre-release SHA-256 was `e3a6d7d2a480b051ee5decfcce524ce723048dd33e1e7b960f5828efe9e70442`.

Runner SHA-256 rechecked: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Config SHA-256 rechecked: `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`. Neither file was edited.

Only `packages/ui/src/__tests__/npc-bonds-view.test.ts` changed during this release. `succeeded` now joins the existing acquisition-fixture imports. `boughtSlave()` builds a real Slave Market on slum-1, buys slot 0 into estate-1 through BUY_NPC, and round-trips the result through the real codec. The six-resident fixture keeps the case at week 7. Slave cases V007, V008, V024 and V032 use the admitted NPC's actual id/name. Their case-specific arc or secret fields are then supplied without assigning a slave status, source, legalStatus or id by hand. Full-object assertion kinds and exact expected strings remain. The scoped random mock and no-draw assertions from Correction 30 are unchanged.

The RED run directly proves V007's first bought-slave setup and codec pass before the missing-export assertion. Later loop branches and later statements behind an earlier expected RED failure are written but are not claimed as independently executed: V008 first fails on its servant row, V024 first fails on its servant report row, and V032 first fails on its initial completed Retainer row. V035's codec/End Week control passes.

### Current release phases

All command logs name base/HEAD `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`, branch `feat/p7d-d4-ui`.

| Phase | Child exit | Runner exit | Result / UTC |
|---|---:|---:|---|
| run:red3-status0 | 0 | 0 | Exactly the two new test files and modified npc-actions.spec.ts; 12:11:40 UTC |
| red:red-view-3 | 1 | 0 | Expected RED: 34 failed / 2 passed; 12:12:44.598–12:12:51.918 UTC; Vitest 4.95s, test bodies 1714ms |
| run:red-typecheck | 1 | 1 | HOLD: 2 errors / 0 warnings in the unit test file; 12:15:05.405–12:15:44.106 UTC |
| run:red-build | — | — | NOT RUN after typecheck HOLD |
| red:red-e2e | — | — | NOT RUN after typecheck HOLD; all 46 written cases remain unexecuted |
| red:red-e11 | — | — | NOT RUN after typecheck HOLD; all 24 existing npc-actions cases remain unexecuted |
| final red-status phase | — | — | NOT RUN after typecheck HOLD; no label consumed |

No runner command was issued after the typecheck HOLD. The runner's HOLD.txt was read and preserved. No preview server was started during this release; no server teardown was needed. Prior first-download measurement and its original JSON annotation remain unchanged (197880 B gzip; 11/11 passed). No new first-download run was attempted.

### Typecheck evidence and proposed next decision

Core, simulation, persistence and content typecheck completed; `svelte-check` found the following two errors in the new UI test file. These are not intended missing-feature RED assertions and are not covered by the slave-fixture release:

| Block / source | Observed diagnostic | Exact offending value | Action |
|---|---|---|---|
| V030 — npc-bonds-view.test.ts:252:143 | `Type 'null' is not assignable to type 'string'.` | Report action `{ npcId: null, action: 'training', outcome: 'done' }` | HOLD; unchanged |
| V034 — npc-bonds-view.test.ts:292:143 | `Type 'null' is not assignable to type 'string'.` | Report action `{ npcId: null, action: 'training', outcome: 'done' }` | HOLD; unchanged |

The runtime V034 control passes, but this does not satisfy the RED contract's required clean typecheck. Recommendation for the owner/Orchestrator: authorize a narrow report-fixture correction using the report action type's valid training target while preserving every expected grouping value, assertion and training-omission check. No replacement value is chosen or applied in this release. All later phases remain pending the HOLD release.

### Third-run block rows

File for every row: `packages/ui/src/__tests__/npc-bonds-view.test.ts`. All 34 failures are AssertionError at the approved first feature boundary; V034 and V035 are passing controls. The earlier first- and second-run tables remain above.

| ID | Exact test name | Prediction | Observed first failure / control | Match |
|---|---|---|---|---|
| V001 | projects a fresh household without inventing an intent | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V002 | names all six stored intents and preserves three reasons | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V003 | names the stored hobby without inventing a venue visit | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V004 | copies stored factor labels without rescoring them | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V005 | writes every next gate and singular plural and ready time | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V006 | switches the current template without resetting the stage | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V007 | distinguishes Devoted from Broken on the Bound arc | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V008 | completes each five-stage arc without another gate | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V009 | uses shipped bond band boundaries and precedence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V010 | shows five bonds in other-id order from either endpoint | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V011 | returns null for an unknown NPC id | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V012 | hides absent and unrevealed secrets completely | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V013 | exposes all twelve answer effects in data order | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V014 | uses spendable Money at the exact debtor boundary | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V015 | reserves robbery Money when displaying debtor Accept | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V016 | matches phase and target refusal precedence for secret choices | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V017 | does not charge points or reuse the consent lock for secrets | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V018 | replaces all answered cards with one exact sentence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V019 | reads frozen NPC records without drawing or mutating | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V020 | shows no lord trait and exact zero road counts | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V021 | describes the Light trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V022 | describes the Dark trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V023 | honors the stored trait road and preserves both counters | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V024 | names arc events from their stage and current status | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:220:33) | yes |
| V025 | writes every bond event for both named endpoints | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ …(2) ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:226:137) | yes |
| V026 | reports all secret reveals without exposing hidden records | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:232:79) | yes |
| V027 | says Wanted you did not ask without inventing a request | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:237:107) | yes |
| V028 | keeps a changed lord trait global and omits absent events | Explicit missing interactionTraitLine assertion | `AssertionError: interactionTraitLine export is required: expected 'undefined' to be 'function' // Object.is equality` (traitLine packages/ui/src/__tests__/npc-bonds-view.test.ts:74:174) | yes |
| V029 | reports only the closing week intent including intent-only weeks | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:247:36) | yes |
| V030 | appends new report rows without disturbing old categories | Whole groups lack new event rows | `AssertionError: expected [ …(3) ] to strictly equal [ …(3) ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:255:28) | yes |
| V031 | formats every stored report intent without leaking a hidden secret | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:264:38) | yes |
| V032 | renders codec-valid imported late-stage and answered states | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V033 | does not offer secret commands in a display-only sheet | Explicit missing NpcSecretCard module assertion | `AssertionError: NpcSecretCard module is required: expected 'undefined' to be 'string' // Object.is equality` (packages/ui/src/__tests__/npc-bonds-view.test.ts:278:116) | yes |
| V034 | preserves all existing action request and expiry report rows | CONTROL — existing action/request/expiry grouping and training omission | PASS — expected control | yes |
| V035 | round trips every proposed imported fixture before rendering | CONTROL — real codec fixtures and End Week setup | PASS — expected control | yes |
| V036 | proves the exact debtor oracle catches an enabled-choice mutation | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |

### Exact unit-file diff: round 2 → round 3

Before SHA-256 `035790628ccbcd78313de2de1b2197db9fc50d9b62fdfd917f407209fdd62b21` (32806 B). After SHA-256 `d4841642aec18f06c27106dde668b7ab86aaa719ef0178e62b5170365a50bc89` (33373 B). Five hunks, 16 additions / 9 removals. The prior source was reconstructed in memory by reversing only these exact six replacements and matched the prior 32806-byte size; no old-source copy or helper script file was written.

```diff
--- round-2/packages/ui/src/__tests__/npc-bonds-view.test.ts
+++ round-3/packages/ui/src/__tests__/npc-bonds-view.test.ts
@@ -6,7 +6,7 @@
 import * as core from '@haven/core';
 import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
 import { executeCharacterLifeCommand } from '../../../simulation/src/character-life-command.js';
-import { populate, stock, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
+import { populate, stock, succeeded, town } from '../../../simulation/src/__tests__/acquisition-fixture.js';
 import * as letters from '../report-letters.js';
 
 const readGuard = vi.hoisted(() => ({ active: false }));
@@ -54,6 +54,11 @@
     n.intent = null; n.arc = { stage: 0, stageWeek: s.city.world.week, road: null }; n.secret = null;
   }); s.bonds = []; return imported(s);
 }
+function boughtSlave(): { state: S; index: number } {
+  const market = succeeded(fixture(6), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
+  const state = imported(succeeded(market, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next);
+  return { state, index: state.npcs.findIndex(n => n.household.source === 'slave-market') };
+}
 function reading<T>(read: () => T): T { const previous = readGuard.active; readGuard.active = true; try { return read(); } finally { readGuard.active = previous; } }
 function view(s: S, id = npc(s).character.id) { const fn = modules['../npc-bonds-view.ts']?.npcBondsView; expect(typeof fn, 'npcBondsView export is required').toBe('function'); const before = JSON.stringify(s); const result = reading(() => fn!(s, id)); expect(JSON.stringify(s)).toBe(before); return result; }
 function lord(road: core.LordRoad) { const fn = lordModules['../lord-trait-view.ts']?.lordTraitView; expect(typeof fn, 'lordTraitView export is required').toBe('function'); const before = JSON.stringify(road), result = reading(() => fn!(road)); expect(JSON.stringify(road)).toBe(before); return result; }
@@ -114,14 +119,15 @@
 });
 it('distinguishes Devoted from Broken on the Bound arc', () => { // V007
   for (const [road, stage, label] of [['light', 'Devoted', 'Light'], ['dark', 'Broken', 'Dark']] as const) {
-    const s = fixture(6); npc(s).household.status = 'slave'; npc(s).character.legalStatus = 'enslaved'; npc(s).household.contract = null; npc(s).arc = { stage: 4, stageWeek: 5, road };
-    expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template: 'Bound', stage, road: label, next: 'affection 75 or obedience 80; stay on the ' + label + ' road; 3 more weeks' } });
+    const bought = boughtSlave(), s = bought.state, target = npc(s, bought.index); target.arc = { stage: 4, stageWeek: s.city.world.week - 2, road };
+    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage, road: label, next: 'affection 75 or obedience 80; stay on the ' + label + ' road; 3 more weeks' } });
   }
 });
 it('completes each five-stage arc without another gate', () => { // V008
   for (const [status, template, stage] of [['servant', 'Retainer', 'Sworn'], ['slave', 'Bound', 'Yours'], ['lifelong', 'Beloved', 'Bound for life']] as const) {
-    const s = fixture(); npc(s).household.status = status; if (status === 'slave') npc(s).character.legalStatus = 'enslaved'; if (status !== 'servant') npc(s).household.contract = null; npc(s).arc = { stage: 5, stageWeek: 1, road: 'light' };
-    expect(view(imported(s))).toStrictEqual({ ...base(), arc: { template, stage, road: 'Light', next: null } });
+    const bought = status === 'slave' ? boughtSlave() : null, s = bought ? bought.state : fixture(), target = npc(s, bought?.index ?? 0);
+    if (status === 'lifelong') { target.household.status = 'lifelong'; target.household.contract = null; } target.arc = { stage: 5, stageWeek: 1, road: 'light' };
+    expect(view(imported(s), target.character.id)).toStrictEqual({ ...base(), arc: { template, stage, road: 'Light', next: null } });
   }
 });
 it('uses shipped bond band boundaries and precedence', () => { // V009
@@ -209,8 +215,9 @@
 });
 it('names arc events from their stage and current status', () => { // V024
   for (const [status, stage, road, line] of [['servant', 3, null, 'Retainer — now Confidant.'], ['lifelong', 3, null, 'Beloved — now Intimate.'], ['slave', 4, 'light', 'Bound — now Devoted.'], ['slave', 4, 'dark', 'Bound — now Broken.']] as const) {
-    const r = report({ ...blankInteractions(), arcs: [{ npcId: 'a', stage, road }] });
-    expect(groups(r, [context('a', 'Rhea', status)])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: [line] }]);
+    const bought = status === 'slave' ? boughtSlave() : null, target = bought ? npc(bought.state, bought.index) : context('a', 'Rhea', status);
+    const { id, name } = target.character, r = report({ ...blankInteractions(), arcs: [{ npcId: id, stage, road }] });
+    expect(groups(r, [target])).toStrictEqual([{ npcId: id, name, lines: [line] }]);
   }
   expect(groups(report({ ...blankInteractions(), arcs: [{ npcId: 'a', stage: 3, road: null }] }), [{ character: { id: 'a', name: 'Rhea' } }])).toStrictEqual([{ npcId: 'a', name: 'Rhea', lines: ['Bond arc — now stage 3.'] }]);
 });
@@ -262,8 +269,8 @@
   expect(view(imported(complete))).toStrictEqual({ ...base(), arc: { template: 'Retainer', stage: 'Sworn', road: 'Light', next: null } });
   const lifelong = fixture(6); npc(lifelong).household.status = 'lifelong'; npc(lifelong).household.contract = null; npc(lifelong).arc = { stage: 3, stageWeek: 5, road: null };
   expect(view(imported(lifelong))).toStrictEqual({ ...base(), arc: { template: 'Beloved', stage: 'Intimate', road: null, next: 'affection 65 or fear 60; Mind ≤ 40 or ≥ 60; 2 more weeks' } });
-  const answered = revealed(fixture(), 'debtor'); npc(answered).household.status = 'slave'; npc(answered).character.legalStatus = 'enslaved'; npc(answered).household.contract = null; npc(answered).secret!.answer = 'use';
-  expect(view(imported(answered))).toStrictEqual({ ...base(), arc: { template: 'Bound', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, secret: { text: 'fled a debt she cannot pay.', answered: 'Secret: debtor — you used it.', choices: [] } });
+  const bought = boughtSlave(), answered = bought.state, target = npc(answered, bought.index); target.secret = { id: 'debtor', sinceWeek: 1, revealed: true, answer: 'use' };
+  expect(view(imported(answered), target.character.id)).toStrictEqual({ ...base(), arc: { template: 'Bound', stage: 'Not started', road: null, next: 'familiarity 20; 2 more weeks' }, secret: { text: 'fled a debt she cannot pay.', answered: 'Secret: debtor — you used it.', choices: [] } });
   const locked = pending(revealed(fixture())); npc(locked).interaction.consentLocked = true;
   const expected = secret('spy'); expected.choices = expected.choices.map(c => ({ ...c, enabled: false, reason: 'Answer the pending refusal first.' })); expect(view(imported(locked))).toStrictEqual({ ...base(), secret: expected });
 });
```

### Current hashes, bytes and pending browser results

| Path | SHA-256 | Bytes | CR / BOM / EOF |
|---|---|---:|---|
| packages/ui/src/__tests__/npc-bonds-view.test.ts | d4841642aec18f06c27106dde668b7ab86aaa719ef0178e62b5170365a50bc89 | 33373 | 0 / none / exactly one final LF, no blank line |
| tests/e2e/npc-bonds.spec.ts | c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b | 30069 | 0 / none / exactly one final LF, no blank line; unchanged |
| tests/e2e/npc-actions.spec.ts | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 | 31955 | 0 / none / exactly one final LF, no blank line; unchanged |

After the runner HOLD, metadata was computed from literal UTF-8 raw file reads in the tool isolate, without a new runner command or script file. The digest calculation passed the standard SHA-256 `abc` vector and reproduced both unchanged browser-file digests exactly. Raw-read output's added terminal CRLF was removed; the source's single final LF was retained. The round-3 unit source contains 36 it blocks, as in prior runs.

The 46 new-browser and 24 existing-browser rows remain individually listed in the first-run history. Their current status is **NOT RUN — stopped at run:red-typecheck**, superseding the earlier reason “unit setup HOLD”; no new observed browser result, control pass or screenshot is claimed. E01's exact three-array diff and its before/after SHA-256 remain as recorded above. First-download, lazy-panel.ts, npc-sheet-view.ts and every product file remain untouched by this release. No report or training fixture assertion was changed after the compiler diagnostic. **HOLD for owner/Orchestrator review; no further attempt.**

---

## Correction 32 — two training rows, completed RED and review HOLD

Owner (Tân), verbatim, 2026-12-14: **“Đổi npcId null → 'a', làm tiếp (Recommended)”**. Correction 32 was read in `binding-plan-d271bde.md`, SHA-256 `3ba6b34caf36ba2fa9d6de99b8f7e8d700903351c3e9d5ab763a6e59e15cf0c9`. Pre-release report SHA-256 `65af89b7f76ab4e51ab54596bf17525afa0f1e176d94f1bb600ce36f7fb2fc8f` matches the binding record. This section preserves every earlier row and adds the current observations.

Runner digest verified before phases: `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`. Config digest verified: `c60a995d894e411f8049bda14d9b9608c3e7c985fde67e852799bf3ab74de3dd`. The explicit owner RED scope and shared runner override the general skill's workspace scripts and GREEN/full-suite steps: only the prescribed RED sequence was executed; this report is the task ledger. No helper script, runner or config file was created or changed.

### Phases and totals

Every runner log names HEAD/base `f38a75ec7919ad41f7e4a8f1ee72dfe904dc123c`, tree `2bc2d4834c56fd369a5402456f89d902ffe454fd`, branch `feat/p7d-d4-ui`.

| Phase | Child exit | Runner exit | Result | UTC start → end |
|---|---:|---:|---|---|
| red:red-view-4 | 1 | 0 | Expected RED: 34 failed / 2 passed; Vitest 4.73s, bodies 1574ms | 12:22:25.166 → 12:22:32.444 |
| run:red-typecheck-2 | 0 | 0 | 0 errors / 0 warnings | 12:22:38.467 → 12:23:19.016 |
| run:red-build | 0 | 0 | Fresh core/simulation/UI build | 12:23:26.275 → 12:23:56.957 |
| red:red-e2e | 1 | 0 | Expected RED: 42 failed / 4 passed, all 46 cases; Playwright 3.2m | 12:24:05.564 → 12:27:21.924 |
| red:red-e11 | 1 | 0 | Expected RED: 2 failed / 22 passed, only E11 at both widths; Playwright 3.3m | 12:27:36.383 → 12:30:57.111 |
| run:red-status-4 | 0 | 0 | Only the three authorized test paths | 12:31:04.019 → 12:31:04.091 |
| run:red4-final-ports | 0 | 0 | No 4173/4174 entries in netstat output | 12:31:10.962 → 12:31:11.020 |

`red-status` was already used in the first turn. `red-status-4` is the new label required by the never-reuse rule. Both browser phases inherited `CI=1`; each ran one worker with the project's existing retries/timeouts. No existing preview server was reused. Logs are `runner/<label>.txt`, with full child output and exits. The extra port phase is read-only. Standard Vite chunk-size and Node color-environment warnings are retained in the logs; they did not fail the build or a test. No timeout, retry, threshold, skip or only was added.

The two E11 failures are the specified missing-text assertions at npc-actions.spec.ts:133:83: received `['Talk · Done', 'Request made']`, expected the same two lines plus `Wanted you: high Arousal, longs for closeness, fond of you.`. Their existing 5000ms expect polling ends on this assertion; neither is a 60000ms test-budget timeout or setup failure. All 22 other cases pass. Later assertions behind E11's first failure remain written but are not claimed as executed.

The new-browser controls E03 (hidden secrets remain absent) and E11 (held lazy-sheet focus remains where the player moved it) pass at both desktop widths. All 42 feature failures are explicit count assertions with the expected received values. E08a's real End Week event preconditions and E08b's request/intent preconditions complete before their predicted count assertions. New D4 screenshots are behind E09's missing-UI assertion and are therefore not produced or claimed in RED.

### Authorized exact two-line diff

File: `packages/ui/src/__tests__/npc-bonds-view.test.ts`. Only the training row's npcId changes in V030 and V034; expected arrays and all assertion code remain byte-identical. Reversing these two substitutions reproduces the full round-3 SHA-256 `d4841642aec18f06c27106dde668b7ab86aaa719ef0178e62b5170365a50bc89` exactly, proving that there is no other test-file edit in this release.

```diff
@@ V030, line 252 (only changed token shown)
-{ npcId: null, action: 'training', outcome: 'done' }
+{ npcId: 'a', action: 'training', outcome: 'done' }
@@ V034, line 292 (only changed token shown)
-{ npcId: null, action: 'training', outcome: 'done' }
+{ npcId: 'a', action: 'training', outcome: 'done' }
```

The complete changed source lines are recorded next, preserving their expected values without abbreviation:

```diff
--- round-3/packages/ui/src/__tests__/npc-bonds-view.test.ts
+++ round-4/packages/ui/src/__tests__/npc-bonds-view.test.ts
@@ -252,1 +252,1 @@
-  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: null, action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'], unasked: ['c'], bonds: [{ a: 'a', b: 'b', kind: 'friend' }], arcs: [{ npcId: 'a', stage: 3, road: null }], secrets: ['b'], trait: { road: 'light', tier: 1 } });
+  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'], unasked: ['c'], bonds: [{ a: 'a', b: 'b', kind: 'friend' }], arcs: [{ npcId: 'a', stage: 3, road: null }], secrets: ['b'], trait: { road: 'light', tier: 1 } });
@@ -292,1 +292,1 @@
-  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: null, action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'] });
+  const r = report({ actions: [{ npcId: 'b', action: 'talk', outcome: 'done' }, { npcId: 'a', action: 'date', outcome: 'refusalAccepted' }, { npcId: 'a', action: 'training', outcome: 'done' }], requests: ['c', 'b'], expired: ['a'] });
```

### Round-4 unit blocks

File: `packages/ui/src/__tests__/npc-bonds-view.test.ts`. These 36 rows are additional current observations; all earlier tables are retained.

| ID | Exact test name | Prediction | Observed first failure / control | Match |
|---|---|---|---|---|
| V001 | projects a fresh household without inventing an intent | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V002 | names all six stored intents and preserves three reasons | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V003 | names the stored hobby without inventing a venue visit | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V004 | copies stored factor labels without rescoring them | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V005 | writes every next gate and singular plural and ready time | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V006 | switches the current template without resetting the stage | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V007 | distinguishes Devoted from Broken on the Bound arc | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V008 | completes each five-stage arc without another gate | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V009 | uses shipped bond band boundaries and precedence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V010 | shows five bonds in other-id order from either endpoint | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V011 | returns null for an unknown NPC id | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V012 | hides absent and unrevealed secrets completely | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V013 | exposes all twelve answer effects in data order | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V014 | uses spendable Money at the exact debtor boundary | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V015 | reserves robbery Money when displaying debtor Accept | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V016 | matches phase and target refusal precedence for secret choices | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V017 | does not charge points or reuse the consent lock for secrets | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V018 | replaces all answered cards with one exact sentence | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V019 | reads frozen NPC records without drawing or mutating | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V020 | shows no lord trait and exact zero road counts | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V021 | describes the Light trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V022 | describes the Dark trait at tiers one and three | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V023 | honors the stored trait road and preserves both counters | Explicit missing lordTraitView assertion | `AssertionError: lordTraitView export is required: expected 'undefined' to be 'function' // Object.is equality` (lord packages/ui/src/__tests__/npc-bonds-view.test.ts:64:156) | yes |
| V024 | names arc events from their stage and current status | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:220:33) | yes |
| V025 | writes every bond event for both named endpoints | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ …(2) ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:226:137) | yes |
| V026 | reports all secret reveals without exposing hidden records | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:232:79) | yes |
| V027 | says Wanted you did not ask without inventing a request | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:237:107) | yes |
| V028 | keeps a changed lord trait global and omits absent events | Explicit missing interactionTraitLine assertion | `AssertionError: interactionTraitLine export is required: expected 'undefined' to be 'function' // Object.is equality` (traitLine packages/ui/src/__tests__/npc-bonds-view.test.ts:74:174) | yes |
| V029 | reports only the closing week intent including intent-only weeks | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:247:36) | yes |
| V030 | appends new report rows without disturbing old categories | Whole groups lack new event rows | `AssertionError: expected [ …(3) ] to strictly equal [ …(3) ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:255:28) | yes |
| V031 | formats every stored report intent without leaking a hidden secret | Groups [] instead of new event/intent rows | `AssertionError: expected [] to strictly equal [ { npcId: 'a', name: 'Rhea', …(1) } ]` (packages/ui/src/__tests__/npc-bonds-view.test.ts:264:38) | yes |
| V032 | renders codec-valid imported late-stage and answered states | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |
| V033 | does not offer secret commands in a display-only sheet | Explicit missing NpcSecretCard module assertion | `AssertionError: NpcSecretCard module is required: expected 'undefined' to be 'string' // Object.is equality` (packages/ui/src/__tests__/npc-bonds-view.test.ts:278:116) | yes |
| V034 | preserves all existing action request and expiry report rows | CONTROL — existing action/request/expiry grouping and training omission | PASS — expected control | yes |
| V035 | round trips every proposed imported fixture before rendering | CONTROL — real codec fixtures and End Week setup | PASS — expected control | yes |
| V036 | proves the exact debtor oracle catches an enabled-choice mutation | Explicit missing npcBondsView assertion | `AssertionError: npcBondsView export is required: expected 'undefined' to be 'function' // Object.is equality` (view packages/ui/src/__tests__/npc-bonds-view.test.ts:63:160) | yes |

### New browser cases — current observed results

File: `tests/e2e/npc-bonds.spec.ts`. All 46 cases ran once, at the base production code, with CI=1. Predicted failures and control reasons are copied from the approved initial table; actual values and source positions come from `runner/red-e2e.txt`.

| ID / viewport | Exact test name | Predicted first failure / control reason | Observed first failure / control | Match |
|---|---|---|---|---|
| E01 / 1280 | shows the stored intent and next arc gate without changing the sheet tabs at 1280px | Bonds for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:103:83 (4.1s) | yes |
| E02 / 1280 | shows all five bond bands with exact numbers and id order at 1280px | data-npc-bond count0 vs5 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 5, received 0 at npc-bonds.spec.ts:111:123 (1.8s) | yes |
| E03 / 1280 | keeps an unrevealed secret absent from sheet and Homes at 1280px | CONTROL — base has no secret UI; hidden data stays absent | PASS — expected control (8.3s) | yes |
| E04 spy/accept / 1280 | answers spy with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.8s) | yes |
| E04 spy/punish / 1280 | answers spy with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.7s) | yes |
| E04 spy/use / 1280 | answers spy with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 debtor/accept / 1280 | answers debtor with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.7s) | yes |
| E04 debtor/punish / 1280 | answers debtor with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (2.4s) | yes |
| E04 debtor/use / 1280 | answers debtor with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (2.0s) | yes |
| E04 noble/accept / 1280 | answers noble with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.8s) | yes |
| E04 noble/punish / 1280 | answers noble with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.9s) | yes |
| E04 noble/use / 1280 | answers noble with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 thief/accept / 1280 | answers thief with accept once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 thief/punish / 1280 | answers thief with punish once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (2.3s) | yes |
| E04 thief/use / 1280 | answers thief with use once through the command boundary at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E05 / 1280 | keeps debtor Accept discoverable while Money cannot pay at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:137:178 (1.6s) | yes |
| E06 / 1280 | marks only a revealed unanswered secret in Homes and refreshes after answering at 1280px | Secret unanswered marker count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:153:108 (2.1s) | yes |
| E07 / 1280 | shows the stored lord trait tier benefits downsides and road counts at 1280px | Lord road region count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:160:243 (1.5s) | yes |
| E08a / 1280 | groups new arc band and secret events with the closing intents at 1280px | household group count0 vs8 after exact event setup checks | `Error: expect(received).toBe(expected) // Object.is equality`; expected 8, received 0 at npc-bonds.spec.ts:183:169 (2.7s) | yes |
| E08b / 1280 | distinguishes requests from the NPC who wanted you but did not ask at 1280px | household group count3 vs4 after exact request setup checks | `Error: expect(received).toBe(expected) // Object.is equality`; expected 4, received 3 at npc-bonds.spec.ts:195:163 (1.9s) | yes |
| E09 / 1280 | keeps every secret choice visible with measured keyboard contrast at 1280px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:201:211 (1.7s) | yes |
| E11 / 1280 | keeps focus where the player moved it while the NPC sheet loads at 1280px | CONTROL — existing lazy sheet has no D4 focus continuation | PASS — expected control (2.7s) | yes |
| E01 / 1600 | shows the stored intent and next arc gate without changing the sheet tabs at 1600px | Bonds for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:103:83 (1.5s) | yes |
| E02 / 1600 | shows all five bond bands with exact numbers and id order at 1600px | data-npc-bond count0 vs5 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 5, received 0 at npc-bonds.spec.ts:111:123 (2.6s) | yes |
| E03 / 1600 | keeps an unrevealed secret absent from sheet and Homes at 1600px | CONTROL — base has no secret UI; hidden data stays absent | PASS — expected control (8.6s) | yes |
| E04 spy/accept / 1600 | answers spy with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.3s) | yes |
| E04 spy/punish / 1600 | answers spy with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 spy/use / 1600 | answers spy with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (2.1s) | yes |
| E04 debtor/accept / 1600 | answers debtor with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.7s) | yes |
| E04 debtor/punish / 1600 | answers debtor with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 debtor/use / 1600 | answers debtor with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.7s) | yes |
| E04 noble/accept / 1600 | answers noble with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.5s) | yes |
| E04 noble/punish / 1600 | answers noble with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.9s) | yes |
| E04 noble/use / 1600 | answers noble with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.7s) | yes |
| E04 thief/accept / 1600 | answers thief with accept once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 thief/punish / 1600 | answers thief with punish once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E04 thief/use / 1600 | answers thief with use once through the command boundary at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:123:102 (1.6s) | yes |
| E05 / 1600 | keeps debtor Accept discoverable while Money cannot pay at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:137:178 (2.1s) | yes |
| E06 / 1600 | marks only a revealed unanswered secret in Homes and refreshes after answering at 1600px | Secret unanswered marker count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:153:108 (2.0s) | yes |
| E07 / 1600 | shows the stored lord trait tier benefits downsides and road counts at 1600px | Lord road region count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:160:243 (1.8s) | yes |
| E08a / 1600 | groups new arc band and secret events with the closing intents at 1600px | household group count0 vs8 after exact event setup checks | `Error: expect(received).toBe(expected) // Object.is equality`; expected 8, received 0 at npc-bonds.spec.ts:183:169 (2.0s) | yes |
| E08b / 1600 | distinguishes requests from the NPC who wanted you but did not ask at 1600px | household group count3 vs4 after exact request setup checks | `Error: expect(received).toBe(expected) // Object.is equality`; expected 4, received 3 at npc-bonds.spec.ts:195:163 (2.1s) | yes |
| E09 / 1600 | keeps every secret choice visible with measured keyboard contrast at 1600px | Secret for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:201:211 (1.9s) | yes |
| E11 / 1600 | keeps focus where the player moved it while the NPC sheet loads at 1600px | CONTROL — existing lazy sheet has no D4 focus continuation | PASS — expected control (2.5s) | yes |
| E10 / 320 | reflows bonds secret and lord trait at 320px | Bonds for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:220:159 (1.7s) | yes |
| E10 / 375 | reflows bonds secret and lord trait at 375px | Bonds for Rhea count0 vs1 | `Error: expect(received).toBe(expected) // Object.is equality`; expected 1, received 0 at npc-bonds.spec.ts:220:159 (1.7s) | yes |

### Existing npc-actions cases — current observed results

File: `tests/e2e/npc-actions.spec.ts`. All 24 cases ran once. Only E11 at each width fails as predicted; all 22 other cases are controls and pass. This file's three approved E11 arrays and its SHA-256 remain unchanged during Corrections 30–32.

| ID / viewport | Exact test name | Prediction / control reason | Observed first failure / control | Match |
|---|---|---|---|---|
| E01 / 1280 | shows the Planning action counter and keyboard week tooltip at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (3.4s) | yes |
| E02 / 1280 | exposes seven action controls with exact disabled descriptions at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (24.9s) | yes |
| E03 / 1280 | selects one stored Gift by instance and dispatches once at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (4.2s) | yes |
| E04 / 1280 | lists all Intimacy parts and dispatches the selected part at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (2.9s) | yes |
| E05 / 1280 | accepts a saved refusal without refunding its point at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (1.9s) | yes |
| E06 / 1280 | keeps the same Force result after a checkpoint reload at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (5.1s) | yes |
| E07 / 1280 | answers request cards in roster sheet and Homes at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (5.9s) | yes |
| E08 / 1280 | refuses a request for free and explains every blocked Accept at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (12.5s) | yes |
| E09 / 1280 | shows jealousy bands and exact weeks without attention at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (2.0s) | yes |
| E10 / 1280 | does not steal focus when a held NPC sheet load finishes at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (1.8s) | yes |
| E11 / 1280 | renders household interactions grouped with opening NPC names at 1280px | RED — first Rhea array lacks Wanted you intent line | `Error: expect(locator).toHaveText(expected) failed`; missing `Wanted you: high Arousal, longs for closeness, fond of you.` at npc-actions.spec.ts:133:83 (6.9s) | yes |
| E12 / 1280 | keeps keyboard focus visible and captures the three action surfaces at 1280px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (15.6s) | yes |
| E01 / 1600 | shows the Planning action counter and keyboard week tooltip at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (4.1s) | yes |
| E02 / 1600 | exposes seven action controls with exact disabled descriptions at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (24.6s) | yes |
| E03 / 1600 | selects one stored Gift by instance and dispatches once at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (3.6s) | yes |
| E04 / 1600 | lists all Intimacy parts and dispatches the selected part at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (2.2s) | yes |
| E05 / 1600 | accepts a saved refusal without refunding its point at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (2.1s) | yes |
| E06 / 1600 | keeps the same Force result after a checkpoint reload at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (5.9s) | yes |
| E07 / 1600 | answers request cards in roster sheet and Homes at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (7.2s) | yes |
| E08 / 1600 | refuses a request for free and explains every blocked Accept at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (16.9s) | yes |
| E09 / 1600 | shows jealousy bands and exact weeks without attention at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (3.1s) | yes |
| E10 / 1600 | does not steal focus when a held NPC sheet load finishes at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (1.9s) | yes |
| E11 / 1600 | renders household interactions grouped with opening NPC names at 1600px | RED — first Rhea array lacks Wanted you intent line | `Error: expect(locator).toHaveText(expected) failed`; missing `Wanted you: high Arousal, longs for closeness, fond of you.` at npc-actions.spec.ts:133:83 (7.1s) | yes |
| E12 / 1600 | keeps keyboard focus visible and captures the three action surfaces at 1600px | CONTROL — existing behavior; assertion bytes unchanged | PASS — expected control (16.4s) | yes |

### Final file hashes, byte scope and handoff

| Path | SHA-256 after Correction 32 | Bytes | CR / BOM / EOF |
|---|---|---:|---|
| packages/ui/src/__tests__/npc-bonds-view.test.ts | a083745cbea5d37f3e775716fb5d27c2426a6dd0909c138540426cbdc0910846 | 33371 | 0 / none / one final LF, no blank line |
| tests/e2e/npc-bonds.spec.ts | c33df9d704f75bc31bc8cab4b9616dc87ac6992efe02ff912082d3d37e414a1b | 30069 | 0 / none / one final LF, no blank line; unchanged |
| tests/e2e/npc-actions.spec.ts | c5b086ce2deff767482f64692a9940643998aeaa44aa9e782b93cf50f1f0bf94 | 31955 | 0 / none / one final LF, no blank line; unchanged |

The metadata calculation uses literal UTF-8 raw reads and the same SHA-256 calculation as round 3 (standard `abc` vector checked). Both unchanged browser-file digests match the earlier recorded values; reversing the only two current substitutions reproduces the round-3 unit digest exactly. No helper script file or persistent REPL state was used. Unit it-block count remains 36. All 36 unit, 46 new-browser and 24 existing-browser current rows have a matching prediction; no mismatch was repaired or concealed after running.

Final `git status --porcelain` in run:red-status-4 is exactly:

```text
 M tests/e2e/npc-actions.spec.ts
?? packages/ui/src/__tests__/npc-bonds-view.test.ts
?? tests/e2e/npc-bonds.spec.ts
```

All three paths are in the unchanged 14-path runner allowlist. No product, data, simulation, core, persistence, fixture, first-download test, lazy-panel or npc-sheet-view file changed. The original E01 exact three-array diff and before/after hash remain in the first-run history. The base-size JSON and its original annotation are retained unchanged: `197880 B gzip: assets/index--tESHmqj.js, assets/index-DoJjWli4.css`, 11/11 passed; it was not rerun in this release. Fresh build output uses those same eager asset filenames, but no additional size measurement is inferred from the build's rounded kB display.

No own tool error, runner failure or unexpected test result occurred in this release. The assigned worktree is retained with these uncommitted RED tests for Claude's independent base dry-run. No commit, push, PR, merge or GREEN occurred. **HOLD at the planned RED review boundary; awaiting Claude's acceptance/release.**
