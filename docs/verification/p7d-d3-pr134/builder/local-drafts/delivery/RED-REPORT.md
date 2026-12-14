# P7-D D3 — RED report and HOLD

2026-12-14. Builder **gpt-6.1-sol / xhigh**. HEAD `5e9c7760ddf411750584b7699532cba99f72f7ea`, tree `b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f`, branch `feat/p7d-d3-arcs-secrets`. No product edit, commit, push, PR or merge. Stop here for Claude's independent base dry-run; GREEN has not started.

Binding plan `binding-plan-e28a49b.md` SHA-256 `1b2dc6f4e64d5a13385940c7d1c3f7516a0245647221ed2cdd53d2f9f07f9189`; Correction 23 read in full. Owner (Tân), verbatim: **“Duyệt cả 6 theo A (Recommended)”**. Runner SHA-256 `e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9`; config SHA-256 `a22eb9056596b6c025c9beed50dfdc61306414b3e3c02854e319afd21ff676ea`; all three checked before phases.

## Result and unresolved mismatches

| File | Passed | Failed | Vitest duration | Child / runner exit |
|---|---:|---:|---:|---|
| npc-arcs.test.ts | 2 | 30 | 2.43 s | 1 / 0 (expected RED) |
| npc-secrets.test.ts | 2 | 23 | 2.55 s | 1 / 0 (expected RED) |
| npc-interaction-simple.test.ts (E01) | 19 | 0 | 44.08 s | 0 / 0 |
| npc-interaction-week.test.ts (E02) | 33 | 0 | 4.72 s | 0 / 0 |
| Workspace typecheck | — | — | 43.61 s command interval | 0 / 0; Svelte 0 errors / 0 warnings |

Total: **53 failed / 56 passed** over four files, 109 tests. New files: **53 failed / 4 controls passed**, exactly the predicted counts. **51 first failures match their contract; two do not.** All 53 failures are AssertionError, not import, compile, setup, mock or timeout errors.

**A024 and A025 are reported, not fixed.** The contract incorrectly subtracted emotionEase 5 from jealousy. Actual `npc-bonds-week.ts:10–16` eases **joy and sadness only**. A024 first failure is `expected 22 to be 18` (contract predicted base17); A025 is `expected 24 to be 21` (predicted base19). The existing jealousy layer correctly adds2/adds4 without a −5 drive term. No assertion or product value was changed after the runs.

Read-only diagnosis for an owner-authorized contract correction later: A024's corresponding intended Dark values would be 23/25, no-other-attention decay15, capped result100; A025 rival values26/30, own-attention+jealous22/23, capped35/45. A029 is masked by its intended missing-API first failure but also contains the same latent `17` jealousy oracle; opening-trait/no-retroactive gain should yield22 there. These are proposed oracle corrections, not edits or new measurements.

S024 setup note: an answered secret stays revealed and cannot reveal again. The test asserts the original spy remains revealed/accepted, then uses a **separate real-codec unrevealed probe** carrying its resulting Trust40 into the next tick, paired with Trust39. It does not clear an answer in the product or claim that normal play repeats a secret. Claude should review this explicit imported-state probe when checking the Step 0 integration contract.

One own read error and permitted retry: attempted nonexistent `packages/core/src/items/catalog.ts` (Get-Content exit1), no file changed by the read. Checked the tracked path through `run:inspect-items` and read `packages/core/src/trial/items.ts` successfully by a different, checked method. No runner failed and no test was rerun. The pre-existing Step 0 CR-expression retry remains in Step 0 evidence and was not repeated here.

## Per-block first failures

For compactness, the following abbreviations stand for these **exact observed first failure lines**:

- MT: `AssertionError: Missing core export arcTemplate: expected 'undefined' to be 'function' // Object.is equality`
- MN: `AssertionError: Missing core export arcStageName: expected 'undefined' to be 'function' // Object.is equality`
- MG: `AssertionError: Missing core export nextGate: expected 'undefined' to be 'function' // Object.is equality`
- MA: `AssertionError: Missing simulation export runArcStep: expected 'undefined' to be 'function' // Object.is equality`
- MS: `AssertionError: Missing simulation export runSecretStep: expected 'undefined' to be 'function' // Object.is equality`
- AS: `AssertionError: ANSWER_SECRET succeeds: expected false to be true // Object.is equality`
- EO: `AssertionError: expected { success: false, error: { …(2) } } to strictly equal { success: false, error: { …(2) } }`. The row also gives the exact expected→received code. Received message is always `This action is not supported in Character Life.` with received code `UNSUPPORTED_ACTION`.

MT/MN/MG/MA occur at `npc-arcs.test.ts:22`; MS at `npc-secrets.test.ts:21`; AS at secret helper `:40`; EO at secret deny helper `:51` except S025 at `:254`. Log files `runner/red-arcs.txt` and `runner/red-secrets.txt` contain each complete assertion diff and stack. Every title below is the exact `it` name.

### npc-arcs.test.ts (A001–A032)

| ID | Exact test name | Predicted first failure (§15) | Observed first failure | Match |
|---|---|---|---|---|
| A001 | selects arc templates from current household status | MT | MT | yes |
| A002 | names all five stages and the two slave roads | MN | MN | yes |
| A003 | projects the exact next gate and elapsed weeks | MG | MG | yes |
| A004 | checks every arc threshold below and at its shipped edge | MA | MA | yes |
| A005 | waits the exact minimum weeks at every gate | MA | MA | yes |
| A006 | advances once stamps the week and never regresses | MA | MA | yes |
| A007 | chooses stage four roads at Mind40 and Mind60 only | MA | MA | yes |
| A008 | requires the stored road again before stage five | MA | MA | yes |
| A009 | keeps stage three when a servant becomes lifelong | MT | MT | yes |
| A010 | counts completions once replaces the trait and caps tier three | MA | MA | yes |
| A011 | orders simultaneous completions by id without sorting the roster | MA | MA | yes |
| A012 | does not recount an imported completed arc | MA | MA | yes |
| A013 | uses this weeks bond Mind pull before choosing a road | MA | MA | yes |
| A014 | checks arc gates before the closing Bedroom affection gain | MA | MA | yes |
| A015 | omits empty arc events and freezes populated report fields | MA | MA | yes |
| A016 | adds Dark slave consent inside the service status term | base40 versus expected45 | `AssertionError: expected 40 to be 45 // Object.is equality`, :203 | yes |
| A017 | scales every Gift rarity once with the Dark tier | base12 versus expected11 | `AssertionError: expected 12 to be 11 // Object.is equality`, :215 | yes |
| A018 | scales Praise Respect once with the Dark tier | base13 versus expected12 | `AssertionError: expected 13 to be 12 // Object.is equality`, :226 | yes |
| A019 | adds Light harsh resentment only to affectionate other NPCs | other NPC10 versus expected12 | `AssertionError: expected [ 14, 10, 10 ] to strictly equal [ 14, 10, 12 ]`, :240 | yes |
| A020 | adds Light harsh resentment after a successful force only | base10 versus expected12 | `AssertionError: expected 10 to be 12 // Object.is equality`, :251 | yes |
| A021 | keeps failed force and accepted refusal free of harsh resentment | control: no new harsh effect on failure/Accept | PASS; existing target effects/logs equal no-trait control and other resentment stays10 | yes, control |
| A022 | adds Light acquisition bonuses at every admission source | baseline Trust versus baseline+5 | `AssertionError: expected 30 to be 35 // Object.is equality`, :272 | yes |
| A023 | leaves previews prices and no trait actions unchanged | control: previews/prices and no-trait commands unchanged | PASS; full no-trait states, previews/rivals and non-winning admission behaviour | yes, control |
| A024 | scales only positive jealousy gain with the Dark tier | base17 versus expected18 | `AssertionError: expected 22 to be 18 // Object.is equality`, :309 | **no** |
| A025 | combines rival halving and jealous trait before one rounding | base19 versus expected21 | `AssertionError: expected 24 to be 21 // Object.is equality`, :318 | **no** |
| A026 | slows Light tier three neglect on closing odd weeks only | base4 versus expected3 | `AssertionError: expected 4 to be 3 // Object.is equality`, :328 | yes |
| A027 | raises only Dark slaves obedience each week | base50 versus expected51 | `AssertionError: expected 50 to be 51 // Object.is equality`, :340 | yes |
| A028 | lets this weeks Dark obedience satisfy an arc gate | MA | MA | yes |
| A029 | does not apply a newly earned trait to earlier weekly hooks | MA | MA (latent jealousy oracle noted above) | yes, first failure |
| A030 | keeps new arc secret and harsh writes on owned NPC records | MA | MA | yes |
| A031 | rejects overflowing road completion atomically | MA | MA | yes |
| A032 | preserves deterministic full weeks with generated arcs and secrets | MA | MA | yes |

### npc-secrets.test.ts (S001–S025)

| ID | Exact test name | Predicted first failure (§15) | Observed first failure | Match |
|---|---|---|---|---|
| S001 | reveals each secret at eight weeks but not seven | MS | MS | yes |
| S002 | requires the third week and Trust40 for skill reveal | MS | MS | yes |
| S003 | uses negotiation divided by four percent without early rounding | MS | MS | yes |
| S004 | uses the stored Player negotiation source | MS | MS | yes |
| S005 | draws only the reveal stream in ordinal NPC order | MS | MS | yes |
| S006 | skips absent revealed answered and automatic secrets without draws | MS | MS | yes |
| S007 | replays the same reveal after a real codec round trip | MS | MS | yes |
| S008 | leaves every established seeded stream unchanged by reveals | MS | MS | yes |
| S009 | applies all twelve secret answers exactly once | success true versus base unsupported | AS, call site :126 | yes |
| S010 | refuses debtor payment below six wages and accepts exactly six | NO_MONEY versus unsupported | EO; NO_MONEY → UNSUPPORTED_ACTION, call :132 | yes |
| S011 | keeps robbery Money reserved when accepting a debtor | NO_MONEY versus unsupported | EO; NO_MONEY → UNSUPPORTED_ACTION, call :138 | yes |
| S012 | refuses unknown absent hidden and answered secrets atomically | UNKNOWN_NPC versus unsupported | EO; UNKNOWN_NPC → UNSUPPORTED_ACTION, call :142 | yes |
| S013 | pins secret revision phase and error precedence | STALE_COMMAND versus unsupported | EO; STALE_COMMAND → UNSUPPORTED_ACTION, call :148 | yes |
| S014 | captures secret fields once through the public boundary | INVALID_COMMAND versus unsupported | EO; INVALID_COMMAND → UNSUPPORTED_ACTION, call :153 | yes |
| S015 | blocks only a pending refusal target secret answer | REFUSAL_OPEN versus unsupported | EO; REFUSAL_OPEN → UNSUPPORTED_ACTION, call :166 | yes |
| S016 | answers a revealed secret with no action points left | success true versus base unsupported | AS, call :172 | yes |
| S017 | advertises secret answers only when Planning has an unanswered reveal | missing appended ANSWER_SECRET | `AssertionError: expected [ Array(14) ] to strictly equal [ Array(15) ]`, :177; diff lacks only ANSWER_SECRET | yes |
| S018 | does not lock End Week for an unanswered revealed secret | control: unanswered secret is not an End Week lock | PASS; secret preserved, no repeat reveal key, NEXT_WEEK succeeds | yes, control |
| S019 | clamps every secret stat write and preserves integer results | success true versus base unsupported | AS, call :194 | yes |
| S020 | keeps the corrected End Week roster detachment contract | control: Correction21 already independently clones NPCs | PASS; complete result equals codec round trip, input unchanged and records independently owned | yes, control |
| S021 | owns secret answer records independently of other NPCs | success true versus base unsupported | AS, call :214 | yes |
| S022 | refuses counter and Money overflow without partial effects | EXECUTION_ERROR versus unsupported | EO; EXECUTION_ERROR → UNSUPPORTED_ACTION, call :222 | yes |
| S023 | reports reveals after arcs and omits empty optional fields | MS | MS | yes |
| S024 | reads Trust and Mind from the completed earlier steps | MS | MS; imported probe note above | yes, first failure |
| S025 | keeps complete debtor diagnostics and original stored bytes | NO_MONEY versus unsupported | EO; NO_MONEY → UNSUPPORTED_ACTION, :254 | yes |

## Existing-test edits E01 and E02

E01 anchor is at **base line42**, as corrected in the RED brief (Step 0 said41). Exact unique-anchor insertion:

```diff
     npc.life.history.recent = [];
+    npc.arc = { stage: 0, stageWeek: state.city.world.week, road: null };
+    npc.secret = null;
```

File: `packages/simulation/src/__tests__/npc-interaction-simple.test.ts`. Git diff: 2 insertions, no removal. Every old assertion/name/timeout unchanged; observed **19/19 pass**. SHA-256 before `c76d78d86a4752406a8827fcade472dcc9d70c6ee23353e643331b6e529bd7af`; after `967ef77ad163deed06ce5fa50501af898523288087ab3d4b3dbf6603a28fd639`. The 100-NPC/60-week scenario uses its own town/populate setup and still runs unchanged.

E02 exact suffix substitution on the unique base line17 (all the preceding bytes on that physical line remain unchanged):

```diff
-n.interaction=core.createNpcInteraction();}
+n.interaction=core.createNpcInteraction();n.arc={stage:0,stageWeek:s.city.world.week,road:null};n.secret=null;}
```

File: `packages/simulation/src/__tests__/npc-interaction-week.test.ts`. Git diff: one line replaced (1 insertion / 1 removal); no other bytes changed. Every old assertion/name unchanged; observed **33/33 pass**. SHA-256 before `a3e23e53ca5a5ec76433ff52ddfc280933925e54d52643bb5d7a2297d5a6025d`; after `937aa6f722bc0780eda75bf2f01283646a1b4c61e2f2291e5642b6a1a1d57b78`. The full two-file diff is preserved verbatim in `runner/inspect-red-diff.txt`.

Both edits match the exact `beforeExact`/`afterExact` strings in the approved inventory; E01's line-number correction changes no bytes of the contract.

## Written repository file hashes and format

| File (all under packages/simulation/src/__tests__/) | SHA-256 after |
|---|---|
| npc-arcs.test.ts | `3abfcd914939102def269bda5733ba1c3ef11a55c5c6e14bfabdb47d34ef309f` |
| npc-secrets.test.ts | `7f139104df6b4159b2e0b5b508ee8c294ecf426a2aa91ec26d1cb9c0e568f146` |
| npc-interaction-simple.test.ts | `967ef77ad163deed06ce5fa50501af898523288087ab3d4b3dbf6603a28fd639` |
| npc-interaction-week.test.ts | `937aa6f722bc0780eda75bf2f01283646a1b4c61e2f2291e5642b6a1a1d57b78` |

Hashes were measured through new runner phases using `certutil -hashfile <path> SHA256`. Byte reads confirm **0 CR bytes in each file** and first bytes 105,109,112 (`imp`), not a BOM. All four retain LF and a final newline, no EOF blank line. No skip/only, timeout, threshold, partial equality or substring assertion was added. The only existing-test modifications are the two fixture changes above. No report self-hash is embedded in itself.

## Runner phases and exits

Logs are in `C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/`; filenames are the label plus `.txt`. Every phase is at the unchanged base HEAD/tree named above. Each row below ran once; no label was reused.

| Kind:label | Child exit | Runner exit | Result |
|---|---:|---:|---|
| run:fetch | 0 | 0 | git fetch origin |
| run:status | 0 | 0 | porcelain empty at detached base |
| run:switch | 0 | 0 | new feat/p7d-d3-arcs-secrets branch from exact base |
| run:ci | 0 | 0 | npm ci; 181 packages, 0 vulnerabilities |
| run:inspect-items | 0 | 0 | tracked trial/items.ts path checked for the read retry |
| run:inspect-red-diff | 0 | 0 | full E01/E02 diff saved |
| red:red-arcs | 1 | 0 | 30 failed / 2 passed; two numerical prediction mismatches retained |
| red:red-secrets | 1 | 0 | 23 failed / 2 passed; all first failures match |
| run:run-ex-simple | 0 | 0 | 19 passed, 44.08 s Vitest duration |
| run:run-ex-week | 0 | 0 | 33 passed, 4.72 s Vitest duration |
| run:red-typecheck | 0 | 0 | all workspace packages, 0 errors / 0 warnings |
| run:red-status | 0 | 0 | exactly the four prescribed repository paths |
| run:red-hash-arcs | 0 | 0 | measured new arc file SHA-256 |
| run:red-hash-secrets | 0 | 0 | measured new secret file SHA-256 |
| run:red-hash-simple | 0 | 0 | measured E01 after-hash |
| run:red-hash-week | 0 | 0 | measured E02 after-hash |

`npm ci` emitted the existing allow-scripts notice for esbuild; no approval command or configuration change was made. It exited0. All test failures were handled only by the two prescribed red-mode phases. No runner failure/automatic HOLD occurred.

Final porcelain at `run:red-status`:
```text
 M packages/simulation/src/__tests__/npc-interaction-simple.test.ts
 M packages/simulation/src/__tests__/npc-interaction-week.test.ts
?? packages/simulation/src/__tests__/npc-arcs.test.ts
?? packages/simulation/src/__tests__/npc-secrets.test.ts
```

**HOLD:** wait for Claude's independent dry-run and resolution of the jealousy contract mismatch before any test correction or GREEN implementation. No mutation probe, unit-all, gate, build or smoke run belongs to this RED-only turn.
