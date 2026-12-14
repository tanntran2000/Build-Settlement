VERDICT: FAIL

# P7-D D3 independent review, round 1

Astra · 2026-12-14 UTC · branch `feat/p7d-d3-arcs-secrets`

Reviewed head `fa660caa5097cc018e34a2e1ddc6c5afe110ee6e`, tree `d51284a7fe01c97a949799d55d6c3e8a181c4fc2`, against main `5e9c7760ddf411750584b7699532cba99f72f7ea`. The fetched refs matched. All source locations below refer to the reviewed head unless a different commit is given. The two P1s are findings from source inspection. The reviewer did not execute the scenarios, tests, builds or timing probes.

## P1 · Fix before merge

1. **Answering a secret can change an unrelated history counter.** At `packages/simulation/src/npc-secret-command.ts:31–43`, cloning each NPC separates it from its neighbours but preserves references shared between fields of that NPC. A valid Planning state can use the same record for `character.relationshipToPlayer` and `life.history.counters` when its eight stats are integers. The relationship validator accepts these keys and values, and the history validator accepts any plain map of nonnegative safe integers (`packages/core/src/world/npc.ts:32–47`, `packages/core/src/world/npc-life.ts:65–71`). With a revealed spy and Trust 50, Accept writes Trust 60 at line 39, then copies the already-changed counters at line 43. The live result has `counters.trust = 60`. Answering after export/import leaves `counters.trust = 50`. Both increment `secret.accept` to 1, both results validate, and their saved bytes differ. The codec copies each record occurrence and JSON decodes it independently (`packages/persistence/src/world-session-save.ts:35–44`, `packages/persistence/src/character-life-save.ts:22,32`). This violates the one-counter effect in Decision 10 and replay in LAW-03. Detach the target relationship or snapshot the counter values before the first effect. Extend S021 to compare full public-command results for this within-NPC case. Its current shared records are all *between* two NPCs (`packages/simulation/src/__tests__/npc-secrets.test.ts:212–216`).

2. **The Light trait can give resentment to a bystander who began below the affection gate.** The new hook checks bystander affection at `packages/simulation/src/npc-interaction-command.ts:18–23` only after force success has written the target's relationship at lines 137–146. A valid live target and bystander can share a relationship record, and the existing session clone at line 129 preserves that sharing. Consider a successful forced Date on a slave, with both NPCs initially at 59 affection and no Date multiplier. The Date raises the target to 64 (lines 45–50), and the servant-only subtraction at line 142 does not apply. The hook now reads 64 on the bystander and adds the tier-1 penalty of 2. After reload the bystander stays at 59 and receives no Light penalty. Comparing Light against a no-trait control isolates the **new** hook's contribution: +2 live, +0 after reload. Copying the recipient at line 21 is too late to decide eligibility. Determine the eligible bystander IDs from the opening state, or detach the affected relationship records before the target write. A regression should compare the trait's incremental effect live and after reload. A020 uses distinct records, and A030 shares records between bystanders only (`packages/simulation/src/__tests__/npc-arcs.test.ts:247–255,365–367`). This finding concerns Decision 11's new 59/60 gate. The older target-write behaviour tracked separately by R-038 does not need a general clone refactor here.

## P3 · Coverage and tick cost

- **Departure coverage.** The state-removal paths are sound by inspection. Sale and release remove the roster row, bonds and profile (`packages/simulation/src/npc-acquisition.ts:125–143`). Household departure filters the roster (`packages/simulation/src/household-week.ts:54–87`). The Wife and household departures both finish before arc advancement and reveal (`packages/simulation/src/character-life-command.ts:115–125,141–149`). Arc and secret belong to the removed NPC. The previous completion tally belongs to the Player. Existing bond departure tests exercise roster removal, cleanup and save/load, including the Wife (`packages/simulation/src/__tests__/npc-bonds-week.test.ts:112–128`). The D3 tests would be stronger with a departing NPC due to reach stage 5 or reveal that very week, asserting the resulting tally, report and saved roster.
- **Tick cost.** D3 adds two independent roster copies and ordinal sorts at `packages/simulation/src/npc-arcs-week.ts:16,38`, despite an ordered roster already available at `packages/simulation/src/npc-interaction-week.ts:17`. Each new pass takes O(n log n) worst case including its sort and O(n) temporary space. The gate and reveal work per NPC is bounded. The largest visible existing path enumerates all n(n−1)/2 pairs and can store and shuffle that many candidates (`packages/simulation/src/npc-bonds-week.ts:78–89`). Existing per-NPC bond scans also occur in `packages/core/src/bonds/rules.ts:11–13`, `packages/simulation/src/npc-interaction-week.ts:42–46` and `packages/simulation/src/npc-life-week.ts:26–36`. The Builder's 35.522 s for the complete two-replay test includes setup and assertions. Claude's per-tick measurement is pending separately.

## Acceptance checks at the reviewed head

| Area | Evidence and result |
|---|---|
| LAW-01 / LAW-08 | The exact path sets match: Step 0 P01–P10, T01–T02, E01–E02 plus C27's consent test, the runner's 15 paths, and the Git diff. Total +838/−15. No changes to workflow files, dependencies, lockfiles, data JSON, ruleset, persistence or schema. `git diff --check` exited 0. Committed base and head blobs under review have LF endings and no UTF-8 BOM. The Step 0 working-copy CR counts describe checkout conversion. |
| Commit boundary | `7a8ff3226772804aa609e97b89140d8046a35d8e` implements arcs, trait hooks, the reveal step and report. `fa660caa5097cc018e34a2e1ddc6c5afe110ee6e` adds the secret answer, dispatcher route, observation advertisement, secret tests and C033. This matches C25 and C27. The spec blob was unchanged from 4881a19 to the plan pin 375c891. |
| Arcs and road | Gates read the shipped rows in `packages/core/src/data/npc-bonds.json:33–40`. A004/A005 check both sides of every stat edge and every 2/3/4/4/5-week minimum. The single forward write stamps the closing week, stage 4 waits for Mind ≤40 or ≥60, stage 5 requires the same road, and stage 5 does not count again. Counts advance in ordinal ID order, replace the trait and cap its tier at 3 (`packages/simulation/src/npc-arcs-week.ts:16–33`). A006–A012 cover those cases, including 41/59 and Dark returning to 50. Stage 0 is “Not started”, slave stage 4 is Devoted/Broken, and a servant becoming lifelong keeps stage 3 with the name Intimate (`packages/core/src/bonds/rules.ts:55–76`, `packages/simulation/src/__tests__/npc-arcs.test.ts:79–87,142–149`). |
| Decision 11 | Light admission applies on stock purchases and winning bids via the same helper (`packages/simulation/src/npc-acquisition.ts:105–114,159,180`). Neglect uses closing-week parity at tier 3. Dark slave obedience runs in (a) using the trait on entry, before bonds, arcs and reveals (`packages/simulation/src/npc-interaction-week.ts:13,26–28,55–57,76–79`). Dark consent, jealousy gain, Praise Respect and Gift affection use the specified tier factors. A016–A029 exercise tiers 1 and 3, rounding, status, caps, force success/failure, and delayed effect of a new trait (`packages/simulation/src/__tests__/npc-arcs.test.ts:200–357`). Light bystander eligibility has the P1 above. |
| Reveal and randomness | Reveal reads age from sinceWeek, uses the automatic threshold of 8 and tests age ≥3 and Trust ≥40 for the skill route. It uses stored negotiation / 4 percent and its own `secret-reveal:<week>:<npcId>` draw. The helper makes a fresh generator and the roster traversal sorts IDs (`packages/core/src/world/npc-life.ts:26–31`, `packages/simulation/src/npc-arcs-week.ts:36–50`). No existing stream is advanced or reordered by this draw and there is no new wall-clock or Math.random call. S001–S008 cover 7/8, 2/3, 39/40, fractional probability, equipment contrast, skip paths, order and real-seed reload. |
| Answers, money and errors | S009's independent whole-state expectations match all 12 catalog rows (`packages/core/src/data/npc-bonds.json:51–55`, `packages/simulation/src/__tests__/npc-secrets.test.ts:114–129`). The command multiplies by wageMilli[0], reserves robbery funds through canSpendMoney, clamps written stats, and increments revision and the answer counter. S010/S011 cover 5,999, exactly 6,000 to zero, and the 2,000 reserve. The route preserves the outer fallen/invalid-state guards, checks command shape, revision, phase, target, pending refusal, secret, prior answer and funds before writing. Overflow or final validation failure publishes no state (`packages/simulation/src/character-life-command.ts:27–42`, `packages/simulation/src/npc-secret-command.ts:11–48`). S009–S016, S019, S022 and S025 check errors and input bytes, second-answer rejection, pending-target isolation, zero AP, clamps and stored records. S017 pins the conditional Planning advertisement at `packages/simulation/src/character-life-observation.ts:113–126`. The within-NPC counter case above is the exception to exact answer effects. |
| Persistence and test integrity | A004–A012 and S001–S009 exercise mid-arc and mid-secret states with the real codec. S007 compares a live and decoded reveal using the real seeded draw. E01/E02 change only the fixture arc clocks and secrets. C033 preserves whole-report strict equality and appends precisely its stage-1 row (`packages/simulation/src/__tests__/npc-interaction-consent.test.ts:249`). C24's jealousy values agree with the final tests. Removing only A014's approved Bedroom setup line in memory reconstructs accepted RED2 blob `23e1e7dbbd33ae280218caf95cbb8617e5a9ee02`. The committed secret test matches its RED SHA-256 `7f139104df6b4159b2e0b5b508ee8c294ecf426a2aa91ec26d1cb9c0e568f146`. No existing assertion or performance threshold was weakened. |

## Execution evidence

The local Builder report records gates 1–7 at the exact head with exit 0, including architecture 154/154, unit 4,052/4,052 and full smoke 506/506. Those are Builder results. The reviewer independently read Git objects and the draft evidence. The branch lookup returned no PR at the time queried. The verdict applies to the commit above.

The following commands were issued for this review. BOM in the Git grep command list is displayed as <literal U+FEFF>. The BOM/CR searches returned exit 1 with no matches. The auxiliary risk-register lookups supplied no matching evidence; the scope of R-038 comes from Step 0 §10 and plan C21.4. The final report was written only to the requested draft path, then read back and hashed with Get-FileHash -Algorithm SHA256.

```powershell
git fetch origin
git show 375c891:docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md
git show 375c891:docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/STEP0-HOLD.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/STEP0-byte-inventory.json'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/runner/p7d-d3-run.json'
git diff --name-status 5e9c776 fa660ca
git show -s --format="%H %T %P %s" fa660ca 7a8ff32 5e9c776 375c891
git show --stat --oneline 7a8ff32 fa660ca
git diff --check 5e9c776 fa660ca
gh pr list --repo tanntran2000/Build-Settlement --head feat/p7d-d3-arcs-secrets --state all --json number,url,headRefOid
git diff 5e9c776 fa660ca -- packages/core packages/simulation/src ':(exclude)packages/simulation/src/__tests__'
git diff 5e9c776 fa660ca -- packages/simulation/src/__tests__/npc-interaction*
git diff 4881a19 375c891 -- docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md
git show fa660ca:packages/core/src/bonds/rules.ts
git show fa660ca:packages/core/src/interaction/rules.ts
git show fa660ca:packages/simulation/src/npc-arcs-week.ts
git show fa660ca:packages/simulation/src/npc-secret-command.ts
git show fa660ca:packages/simulation/src/npc-interaction-week.ts
git show fa660ca:packages/simulation/src/npc-interaction-command.ts
git show fa660ca:packages/simulation/src/npc-acquisition.ts
git show fa660ca:packages/simulation/src/character-life-command.ts
git show fa660ca:packages/simulation/src/index.ts
git show fa660ca:packages/simulation/src/character-life-observation.ts
git show fa660ca:packages/simulation/src/__tests__/npc-interaction-simple.test.ts
git show fa660ca:packages/simulation/src/__tests__/npc-interaction-week.test.ts
git show fa660ca:packages/simulation/src/__tests__/npc-arcs.test.ts
git show fa660ca:packages/simulation/src/__tests__/npc-secrets.test.ts
git show fa660ca:packages/simulation/src/__tests__/npc-interaction-consent.test.ts
git show fa660ca:packages/simulation/src/npc-bonds-week.ts
git show fa660ca:packages/simulation/src/household-week.ts
git show fa660ca:packages/simulation/src/npc-life-week.ts
git show fa660ca:packages/core/src/bonds/invariants.ts
git show fa660ca:packages/core/src/data/npc-bonds.json
git show fa660ca:packages/core/src/world/npc-life.ts
git show fa660ca:packages/simulation/src/tile-trial-week.ts
git grep -n -E 'isLiveCharacterLifeSessionState|function isCharacter|REQUIRED_RELATIONSHIP|export function hasWeeklyKeys|export function canSpendMoney|export function trialSafe' fa660ca -- packages/core/src packages/simulation/src/tile-trial-week.ts
git grep -n -E 'R-038|R038' 375c891 -- docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md docs/INTERNAL_PROGRESS_TRACKER.md
git grep -n -E 'depart|SELL_NPC|RELEASE_NPC|wifeSaved' fa660ca -- packages/simulation/src/__tests__/npc-bonds-week.test.ts packages/simulation/src/__tests__/npc-bonds-imports.test.ts
git diff --numstat 5e9c776 fa660ca
git show fa660ca:AGENTS.md
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/GREEN-REPORT.md'
git show fa660ca:packages/core/src/world/npc.ts
git show fa660ca:packages/core/src/domain/canonical-state.ts
git show fa660ca:packages/core/src/character/validate.ts
git show fa660ca:packages/core/src/character/purse.ts
git show fa660ca:packages/core/src/data/npc-interaction.json
git show fa660ca:packages/persistence/src/character-life-save.ts
git show fa660ca:packages/core/src/domain/gamestate.ts
git grep -a -l -P -e '\x0D' -e '<literal U+FEFF>' 5e9c776 -- 'packages/core/src/bonds/rules.ts' 'packages/core/src/interaction/rules.ts' 'packages/simulation/src/__tests__/npc-interaction-consent.test.ts' 'packages/simulation/src/__tests__/npc-interaction-simple.test.ts' 'packages/simulation/src/__tests__/npc-interaction-week.test.ts' 'packages/simulation/src/character-life-command.ts' 'packages/simulation/src/character-life-observation.ts' 'packages/simulation/src/index.ts' 'packages/simulation/src/npc-acquisition.ts' 'packages/simulation/src/npc-interaction-command.ts' 'packages/simulation/src/npc-interaction-week.ts'
git grep -a -l -P -e '\x0D' -e '<literal U+FEFF>' fa660ca -- 'packages/core/src/bonds/rules.ts' 'packages/core/src/interaction/rules.ts' 'packages/simulation/src/__tests__/npc-arcs.test.ts' 'packages/simulation/src/__tests__/npc-interaction-consent.test.ts' 'packages/simulation/src/__tests__/npc-interaction-simple.test.ts' 'packages/simulation/src/__tests__/npc-interaction-week.test.ts' 'packages/simulation/src/__tests__/npc-secrets.test.ts' 'packages/simulation/src/character-life-command.ts' 'packages/simulation/src/character-life-observation.ts' 'packages/simulation/src/index.ts' 'packages/simulation/src/npc-acquisition.ts' 'packages/simulation/src/npc-arcs-week.ts' 'packages/simulation/src/npc-interaction-command.ts' 'packages/simulation/src/npc-interaction-week.ts' 'packages/simulation/src/npc-secret-command.ts'
git grep -n -A 22 'function captureSaveData' fa660ca -- packages/persistence/src/world-session-save.ts
git show 375c891:docs/verification/PLAYTEST-RISK-REGISTER.md
git grep -n -i -e 'alias' -e 'shared' fa660ca -- packages/simulation/src/__tests__/npc-bonds-imports.test.ts packages/persistence/src/__tests__/character-life-save.test.ts
git show -s --format="%H %T" origin/feat/p7d-d3-arcs-secrets origin/main
gh api --method GET 'repos/tanntran2000/Build-Settlement/pulls?state=all&head=tanntran2000%3Afeat%2Fp7d-d3-arcs-secrets' --jq '.[] | {number, html_url, head: .head.sha}'
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/RED2-REPORT.md'
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/STEP0-HOLD.md','C:/Users/Admin/.t3/local-drafts/p7d-prD3/STEP0-byte-inventory.json' | Format-List Hash,Path
git grep -n -F 'R-038' fa660ca -- docs/verification/PLAYTEST-RISK-REGISTER.md
git show fa660ca:packages/persistence/src/world-session-save.ts
git grep -n -E 'secret-reveal:|Date\.now\(|new Date\(|Math\.random\(' fa660ca -- packages/simulation/src/npc-arcs-week.ts packages/simulation/src/npc-secret-command.ts packages/simulation/src/npc-interaction-command.ts packages/simulation/src/npc-interaction-week.ts packages/core/src/interaction/rules.ts packages/core/src/bonds/rules.ts
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/delivery/RED-REPORT.md'
git cat-file -s fa660ca:packages/simulation/src/__tests__/npc-arcs.test.ts
git cat-file -s fa660ca:packages/simulation/src/__tests__/npc-secrets.test.ts
$lines = @(git show fa660ca:packages/simulation/src/__tests__/npc-arcs.test.ts)
if ($LASTEXITCODE) { exit $LASTEXITCODE }
$prior = ($lines[0..182] + $lines[184..($lines.Count - 1)] -join [char]10) + [char]10
$bytes = [Text.Encoding]::UTF8.GetBytes($prior)
$prefix = [Text.Encoding]::ASCII.GetBytes("blob " + $bytes.Length + [char]0)
[BitConverter]::ToString([Security.Cryptography.SHA1]::Create().ComputeHash([byte[]]($prefix + $bytes))).Replace('-','')
$lines = @(git show fa660ca:packages/simulation/src/__tests__/npc-secrets.test.ts)
if ($LASTEXITCODE) { exit $LASTEXITCODE }
$bytes = [Text.Encoding]::UTF8.GetBytes(($lines -join [char]10) + [char]10)
[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($bytes)).Replace('-','')
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7d-prD3/astra-review/astra-round1.md'
```
