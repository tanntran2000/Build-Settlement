VERDICT: FAIL

# P7-D D2 independent review, round 1

Astra · 2026-12-13 · [PR #132](https://github.com/tanntran2000/Build-Settlement/pull/132)

Reviewed head `71937da7fb932fc69acb00afd790616ff6e4612a`, tree `c5cec1acf8d3d5de79b183351f2d82899d8692a0`, against `e74dc8f7f7536ffe18bacd183664d4e6b359028c`. The fetched feature ref and GitHub PR head both match. The two commits are `8a1074c` and `71937da`. Source references below are at that head unless a different commit is given. The behavioral examples are static traces through the public dispatcher. The review brief reserved execution for the Tester.

## P1 · Blocks merge

**Reloading can change the next week’s drives for a valid live household.** `packages/simulation/src/npc-bonds-week.ts:12` subtracts from each NPC’s nested needs object in place. The live validator checks the shape and range of each record independently (`packages/core/src/world/npc.ts:46`, `:79`). Two distinct NPCs can share the same needs object. The dispatcher’s single roster clone preserves that shared reference (`packages/simulation/src/world-npc-apply.ts:18`), and the weekly life step separately copies only each life record (`packages/simulation/src/npc-life-week.ts:17`). Saving instead copies each occurrence by value and loading parses a JSON tree (`packages/persistence/src/world-session-save.ts:40`, `:43`; `packages/persistence/src/character-life-save.ts:22`, `:32`).

For a concrete witness, start with two neutral Hall NPCs from the B fixture (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:19`), both with intimacy 100, and let the second NPC reference the first NPC’s needs. Both choose Hobby, which leaves intimacy alone. An uninterrupted End Week takes the same intimacy field from 100 to 90 to 80, so both finish at **80**. After export/import, each finishes at **90**. Both starting states have the same save bytes. The same ownership problem affects shared emotion records at lines 14–15 and the request-decline sadness write at `packages/simulation/src/household-week.ts:145`.

This violates the plan’s LAW-03 reload criterion at `docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md:26` (e6aac8c). Detach the affected NPC’s writable needs/emotions before the first relevant write, including writes before the drive step. The regression should dispatch the same public command on the live input and on its codec round-trip, verify each NPC’s exact values, and preserve the original input. The existing shared-record test covers `life` only (`packages/simulation/src/__tests__/end-week-checks.test.ts:152`). B033 imports even the uninterrupted branch before the first decline (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:150`), which removes this distinction.

## P2 · Should fix

1. **Reversing the roster changes a D2-triggered exhaustion report.** Consider two working Hall residents on distinct valid posts, both at Stress 95, with a stored rival bond at rivalry 60, closeness below 60, neutral traits and no Authority reduction. Each receives +4 work and +1 rival Stress, reaches 100 and exhausts. Without the rival addition both would reach 99. The loop appends the two exhausted IDs in input order at `packages/simulation/src/npc-life-week.ts:20`, `:38`, `:46`. The dispatcher freezes that array as supplied at `packages/simulation/src/character-life-command.ts:132`. Reversing aligned NPC/profile arrays reverses the serialized report despite identical per-ID gameplay results. B033 compares full reports, but its fixture never arranges two such events (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:150`). Pin the two-ID report in both input orders and canonicalize the published ID list without reordering the state roster.
2. **Meeting generation scans unrelated groups.** `packages/simulation/src/npc-bonds-week.ts:78` traverses every pair in the entire roster and constructs a JSON key before checking whether the two NPCs met. At 100 NPCs that means 4,950 iterations even with small disjoint homes and no matching Hobby intents. C17.5 specifies generation within home/hobby groups (`docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md:343` at e6aac8c). Enumerating eligible group pairs, deduplicating overlaps and retaining ordinal pair order before the same shuffle preserves the seeded result. The new paths at `packages/core/src/bonds/rules.ts:11`, `packages/simulation/src/npc-interaction-week.ts:39` and `packages/simulation/src/npc-life-week.ts:33` also scan the whole bond list for individual NPCs, costing O(N × bonds). The five-edge degree cap keeps this quadratic overall. I found no cubic NPC loop in the D2 product diff. Claude’s separate measurement is required to establish the strict <50 ms tick criterion.
3. **E15 loses its ability to detect a wrong Authority input at the dispatcher.** The approved test still asserts the closing Authority and exact final Stress. Its two expected Stress values changed from 4 and 2 to 0 and 0. Hobby relief and the zero floor now hide a swap from closing to opening Authority at `packages/simulation/src/character-life-command.ts:129`. See `packages/simulation/src/__tests__/npc-life-week.test.ts:170`. B020 checks the arithmetic with an Authority value passed directly (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:95`), so it cannot detect this wiring regression. An additive public-command case starting above the floor would distinguish the two paths while preserving E15 exactly as approved.

## P3 · Notes

- **Forced Rest still scores every intent.** Spec §4.1 calls for forced Rest with no scoring competition. `packages/simulation/src/npc-bonds-week.ts:22` computes every eligible score, selects the highest and builds the tie list before testing `working` at line 25. The chosen Rest, top three Rest reasons and absence of a tie draw are correct. Computing only the Rest reasons on that path would avoid the extra work. The venue lookup at line 27 also runs for every chosen intent although only Hobby consumes it.
- **B015 protects an existing lover but does not exercise two successful new rolls that share an endpoint.** Its initial A–B pair is already flagged (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:79`). A case starting with two eligible unpaired edges and passing salts for both would detect losing either update of the occupied endpoints at `packages/simulation/src/npc-bonds-week.ts:115`. The implementation currently records both endpoints.

## Scope and rule checks

| Requested check | Evidence and result |
| --- | --- |
| LAW-01/08 and encoding | The inventory’s 12 production paths, 10 existing test paths and two new test paths, plus C19’s Mansion fixture, equal the runner’s list and the complete Git diff. **25 paths, +620/−55, zero extra paths.** UI, `trial/types.ts`, CI, manifests, lockfiles and dependency declarations have no diff. Git-object searches found zero CR bytes on the changed paths at either commit and the same single BOM at the start of `society-stock-integrity.test.ts`. The Builder’s separate raw checkout audit covers checkout-specific newlines. |
| Draws and ordering | All three new draws use the closing world seed and D2 salts at `packages/simulation/src/npc-bonds-week.ts:26`, `:83` and `:113`. The ordinal roster sort at line 69 plus increasing index pairs at line 79 emits lexicographic unique pairs before descending Fisher–Yates. Lovers iterate canonical pairs at line 109. The seeded generator creates a fresh stream per call at `packages/core/src/world/npc-life.ts:28`. No D2 production call consumes or reorders existing draws or introduces a clock/unseeded RNG. The P1 save/load difference and the P2 report-order difference occur independently of random draws. |
| Intents, expiry and requests | Inputs are clamped/truncated before forming complements, contributions truncate per term, and absolute contribution ties retain data order at `packages/core/src/bonds/rules.ts:21`, `:38`, `:41`. Expiry adds 10 sadness before the drive eases it by 5 at `packages/simulation/src/npc-interaction-week.ts:54`, `:58`. Decline stamps the current week at `household-week.ts:144`. Only eligible Seek Player NPCs with no open notice enter the score/ID ranking. The first three receive requests, and the overflow is `unasked` at `npc-bonds-week.ts:44`, `:48`, `:53`. N004, N008–N010 and N017–N019 pin these cases. |
| Bonds, boundaries and effects | New edges start at 10 and skip drift. Admission enforces five total and one new per endpoint at `packages/simulation/src/npc-bonds-week.ts:89`. Lines 99–106 apply +2 for meeting, another +1 for shared hobby on meeting, or −1 for absence. Rivalry adds the qualifying +2 and +1 together, otherwise decays by 1. B008–B010 distinguish jealousy 49/50, affection 59/60 and Mind gap 39/40. Lovers end on post-drift closeness <60. Starting uses post-drift ≥80, neglect ≥3 on both endpoints, the <10% draw and endpoint exclusion. Removal uses final 0/0 at line 128. Mind pull at ≥60 sums signed deltas from the start-of-step Mind snapshot at lines 71 and 129–138. B011–B018 pin the edge conditions. |
| Home Stress, jealousy, recovery and report | Prior-week same-home bonds halve positive work Stress once and add one rival point once, after Authority/lazy and before truncation (`packages/simulation/src/npc-life-week.ts:27`); rest retains −5. Stored rival attention adds two once before the cap, own-attention halving and trait calculation (`npc-interaction-week.ts:39`). B019–B023 cover stacking and week ordering. Both intent and post-Mansion recovery set the working flag and use `recordNpcLifeEvent` (`npc-interaction-week.ts:60`; `character-life-command.ts:167`). B034 pins final Stress 80/81, event count and frozen report. Band priority is lovers, friendRival, rival, closeFriend, friend, null (`packages/core/src/bonds/rules.ts:46`). Crossing rows use canonical pairs and threshold order, then callers omit empty fields and freeze rows and arrays (`npc-bonds-week.ts:119`; `npc-interaction-week.ts:70`). |
| Departures, commands and structural invariants | Sell and voluntary release remove incident edges on the private clone after guards/storage checks (`packages/simulation/src/npc-acquisition.ts:117`, `:130`, `:137`). Renewal release delegates at `household-week.ts:156`. Wife cleanup precedes the life step, and term/renewal departures precede intent processing (`character-life-command.ts:118`, `:139`). Public End Week validates before publishing at line 193. The validator checks IDs, pair order/uniqueness, bounds, degrees and lover uniqueness (`packages/core/src/bonds/invariants.ts:37`) and bounds the week at `packages/core/src/character/validate.ts:130`. B025–B030 check sale, release, automatic departure, the Wife and refused commands, including input bytes. E21 adds per-week bond invariants to the 100 × 60 replay. The changed D2 logic adds no resource debit or authority transfer. The existing admission check still guards subtraction at `npc-acquisition.ts:99`. |
| Test scope | All existing-file hunks correspond to E01–E21, including the authorized additive D001. E19/E20 retain full equality while delegating the D2 layer. C18’s explicit mock key is at `packages/simulation/src/__tests__/npc-bonds-week.test.ts:10`. C19 changes only Stress 10 → 20 in `packages/simulation/src/__tests__/mansion-week.test.ts:108`. No skip, timeout increase or removed failing assertion appeared. E15’s loss of behavioral discrimination is recorded above. |

## Execution evidence

The Builder’s final C19 section in `delivery/GREEN-REPORT.md` records gates 1–7 at this head with exit 0, architecture 154/154, unit 3,986/3,986 and full CI=1 smoke 506/506. Those results belong to the Builder. No unit, smoke, build, install, process query or performance script was run for this review. At the GitHub read, `quality-gate` was in progress, the separate `claude-review` check had succeeded, and the PR reviews endpoint returned an empty list. The Tester’s 100-NPC timing remains an independent acceptance item. Aggregate unit-suite durations cannot establish a per-tick bound.

## Commands run

`git fetch origin` ran first and exited 0. Commands below ran against Git objects, review-packet files, or repository GET endpoints. Git grep returned 1 for the no-CR search and two ancillary searches without matches (the P7-C spec rounding-text lookup and initial generator-literal lookup). Other inspection commands exited 0. The final artifact was written outside the checkout and read back for its SHA-256.

```text
git fetch origin
git show e6aac8c:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git show e6aac8c:docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/STEP0-HOLD.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/STEP0-byte-inventory.json'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/p7d-d2-run.json'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/GREEN-REPORT.md'
git diff --name-status e74dc8f 71937da
git show --no-patch --format="%H %T %P" e74dc8f 8a1074c 71937da e6aac8c 4881a19
git diff --no-color e74dc8f 71937da
gh api -X GET repos/tanntran2000/Build-Settlement/pulls -f head=tanntran2000:feat/p7d-d2-intents-bonds -f state=all --jq ".[].html_url"
git show 71937da:packages/core/src/bonds/rules.ts
git show 71937da:packages/core/src/data/npc-interaction.json
git show 71937da:packages/core/src/interaction/types.ts
git show 71937da:packages/simulation/src/__tests__/npc-bonds-week.test.ts
git show 71937da:packages/simulation/src/__tests__/npc-intents.test.ts
git show 71937da:packages/simulation/src/character-life-command.ts
git show 71937da:packages/simulation/src/household-week.ts
git show 71937da:packages/simulation/src/npc-acquisition.ts
git show 71937da:packages/simulation/src/npc-bonds-week.ts
git show 71937da:packages/simulation/src/npc-interaction-week.ts
git show 71937da:packages/simulation/src/npc-life-week.ts
git grep -l -P '\x0D' e74dc8f 71937da -- packages/core/src/bonds/rules.ts packages/core/src/data/npc-interaction.json packages/core/src/data/validate.ts packages/core/src/index.ts packages/core/src/interaction/__tests__/npc-interaction-data.test.ts packages/core/src/interaction/types.ts packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/end-week-checks.test.ts packages/simulation/src/__tests__/mansion-training.test.ts packages/simulation/src/__tests__/mansion-week.test.ts packages/simulation/src/__tests__/npc-bonds-imports.test.ts packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/npc-intents.test.ts packages/simulation/src/__tests__/npc-interaction-consent.test.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-week.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts packages/simulation/src/__tests__/society-stock-integrity.test.ts packages/simulation/src/character-life-command.ts packages/simulation/src/household-week.ts packages/simulation/src/index.ts packages/simulation/src/npc-acquisition.ts packages/simulation/src/npc-bonds-week.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/npc-life-week.ts
git grep -l -P '^\x{FEFF}' e74dc8f 71937da -- packages/core/src/bonds/rules.ts packages/core/src/data/npc-interaction.json packages/core/src/data/validate.ts packages/core/src/index.ts packages/core/src/interaction/__tests__/npc-interaction-data.test.ts packages/core/src/interaction/types.ts packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/end-week-checks.test.ts packages/simulation/src/__tests__/mansion-training.test.ts packages/simulation/src/__tests__/mansion-week.test.ts packages/simulation/src/__tests__/npc-bonds-imports.test.ts packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/npc-intents.test.ts packages/simulation/src/__tests__/npc-interaction-consent.test.ts packages/simulation/src/__tests__/npc-interaction-simple.test.ts packages/simulation/src/__tests__/npc-interaction-week.test.ts packages/simulation/src/__tests__/npc-life-week.test.ts packages/simulation/src/__tests__/society-stock-integrity.test.ts packages/simulation/src/character-life-command.ts packages/simulation/src/household-week.ts packages/simulation/src/index.ts packages/simulation/src/npc-acquisition.ts packages/simulation/src/npc-bonds-week.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/npc-life-week.ts
git diff --check e74dc8f 71937da
git diff 4881a19 e6aac8c -- docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
git diff --shortstat e74dc8f 71937da
git grep -n -E "function (applyWorldNpcCityCommand|npcLifeRandom|isNpcBondList|interactionDelta|isLiveCharacterLifeSessionState)" 71937da -- packages
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/delivery/runner/green-byte-audit.txt'
gh api repos/tanntran2000/Build-Settlement/pulls/132 --jq "[.number,.head.sha,.base.ref,.state]"
git show 71937da:packages/simulation/src/world-npc-apply.ts
git show 71937da:packages/core/src/bonds/invariants.ts
git show 71937da:packages/core/src/character/validate.ts
git show 71937da:packages/core/src/interaction/rules.ts
git show 71937da:packages/core/src/world/npc-life.ts
git diff --name-status e74dc8f 71937da -- packages/core/src/trial/types.ts .github package.json ":(glob)**/package.json" ":(glob)**/*lock*"
git show 71937da:packages/core/src/data/npc-bonds.json
git grep -n -E 'npcLifeRandom|Math\.random|new Date|Date\.now' 71937da -- packages/core/src/bonds/rules.ts packages/simulation/src/npc-bonds-week.ts packages/simulation/src/npc-interaction-week.ts packages/simulation/src/npc-life-week.ts
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/STEP0-HOLD.md','C:/Users/Admin/.t3/local-drafts/p7d-prD2/STEP0-byte-inventory.json' | Format-List Hash,Path
git show 71937da:packages/core/src/world/npc.ts
git show 71937da:packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -E "function (isCharacterSheet|isCharacter|serializeCharacterLifeSave|deserializeCharacterLifeSave|hasWeeklyKeys)|shared.*(needs|emotions)|alias.*(NPC|npc)" 71937da -- packages/core/src packages/persistence/src packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n "export function isNpcInteraction" 71937da -- packages/core/src
git show --no-patch --format="%H %T" origin/feat/p7d-d2-intents-bonds origin/docs/p7-npc-design
git show 71937da:packages/persistence/src/character-life-save.ts
git show 71937da:packages/core/src/domain/canonical-state.ts
git show 71937da:packages/simulation/src/mansion-week.ts
git show 71937da:packages/simulation/src/__tests__/acquisition-fixture.ts
git show e74dc8f:packages/simulation/src/npc-interaction-week.ts
git grep -n -E "isLiveCharacterLifeSessionState|runIntentStep" 71937da -- packages/simulation/src/character-life-command.ts packages/simulation/src/index.ts
git show 71937da:packages/persistence/src/world-session-save.ts
git show 71937da:packages/simulation/src/__tests__/npc-life-week.test.ts
git show e74dc8f:packages/simulation/src/npc-life-week.ts
git grep -n -E "function (applyNpcFurnitureDeltas|captureSaveData)|stressResume|function .*Snapshot" 71937da -- packages/persistence/src/world-session-save.ts packages/core/src/mansion
git grep -n -i -E "round|trunc" 71937da -- docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
git grep -n -A 4 -B 1 'W009' 71937da -- packages/simulation/src/__tests__/npc-interaction-week.test.ts
git grep -n -A 6 "function npcCityPostActive" 71937da -- packages/core/src
git grep -n -E "stressWork|stressRest" 71937da -- packages/core/src/data packages/core/src/world/npc-life.ts
git grep -n -E "every draw|### Correction 17|\*\*Meeting algorithm|Imported fractional factors" e6aac8c -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git grep -n -i -E 'truncat|round(ed|ing)? toward' e6aac8c -- 'docs/superpowers/*/*p7c*'
git grep -n -E "needs:|emotions:" 71937da -- packages/core/src/world/npc-generator.ts packages/core/src/world/npc-content.ts packages/core/src/world/npc-factory.ts
git show 71937da:packages/core/src/world/npc-generator.ts
git grep -n -E "needs:|emotions:" 71937da -- packages/core/src/world packages/core/src/character
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md'
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review'
gh api repos/tanntran2000/Build-Settlement/commits/71937da7fb932fc69acb00afd790616ff6e4612a/check-runs --jq ".check_runs[] | [.name,.status,.conclusion]"
gh api repos/tanntran2000/Build-Settlement/pulls/132/reviews --jq ".[] | [.state,.commit_id]"
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD2/astra-review/astra-round1.md'
```
