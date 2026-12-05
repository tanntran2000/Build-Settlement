VERDICT: PASS

# R-032 independent review, round 1

Astra · 2026-12-06 (Asia/Bangkok) · T3 review record `mcp:fea57909-6c10-4e9a-8307-68909734a58a`

## Findings by severity

**P1 / P2 — None.** The approved two-file patch fixes the Curfew discrepancy at the reviewed head. The Builder reproduced Security 10 against an expected 20 on the base. The corrected rows agree with an independently executed week-2 End Week in the regression test.

- **P3 — Command rejection has source coverage only.** The regression takes a successful `NEXT_WEEK`. A fallen city, for example, returns `success: false` and the selector returns the original report city by identity. That preserves the previous row calculation. The command's ordinary validation and execution failures return results. The outer `structuredClone(session)` is outside a try block, so the no-throw conclusion applies to the application's cloneable session data. An uncloneable argument could throw before dispatch. See `packages/ui/src/society-view.ts:159`, `packages/simulation/src/character-life-command.ts:25` and `packages/ui/src/__tests__/r032-report-order-forecast.test.ts:23`.
- **P3 — The pending-card case in D2 has no direct forecast assertion.** The fixture sets up Curfew but does not arrange a pending card or compare forecasts before and after a choice. The projection issues only `NEXT_WEEK`. A pending card blocks the real `END_WEEK`, and the explicit choice handler applies the choice and clears the card. The existing Planning selector previews the city week on a draft. The player can therefore see a different forecast after choosing. See `packages/simulation/src/tile-trial-apply.ts:17`, `:51` and `:71`, `packages/ui/src/society-view.ts:172`, and `packages/ui/src/__tests__/r032-report-order-forecast.test.ts:6`.
- **P3 — Opening latency is unmeasured.** Svelte memoizes the same reactive component prop for Planning and report. Opening Information or changing a tracked session input can synchronously recompute it. Repeated reads of that prop with unchanged inputs reuse the derived value. A successful report forecast adds one explicit full-session clone and the validated `NEXT_WEEK` command before the existing single city-week dry run. The dispatcher also validates and copies session data internally. A large save or slow device could show a pause on opening. The logs supply neither an isolated render timing nor a 100-character measurement against the §2.3 tick guideline of <50 ms. See `packages/ui/src/TileManagement.svelte:271`, `packages/ui/src/society-view.ts:159` and `:171`, `packages/simulation/src/world-npc-apply.ts:18`, and `packages/core/src/character/validate.ts:120`. Svelte 5.57.1 is pinned at `package-lock.json:3009`; its installed compiler wraps a conditional component prop in a derived value at `node_modules/svelte/src/compiler/phases/3-transform/client/visitors/shared/component.js:178`, `:188` and `:471`.

## Scope and Git identity

| Object | Verified value |
| --- | --- |
| Fetched branch | `origin/fix/r032-report-order-forecast` |
| Reviewed commit and tree | `c33984b51fd3282d3529aa958667284ee7150234` · `67c76db693e6c0c85d411f626c73d09f6edbc08f` |
| Direct parent and base tree | `73694fdae8c08db7e19f4148131d658c7b248ebb` · `c21a22858274a0c57945e209d23f0ff1652fa6e0` |
| Approved WP | `docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md` at `8cbf8fd862505b2f32c5eed6806c6c07af67ed9a` |
| Complete commit message | `fix(ui): forecast report-phase Order targets from next week's planning (R-032)` |

| Changed path | Lines | Committed blob | Bytes | CR bytes |
| --- | ---: | --- | ---: | ---: |
| `packages/ui/src/society-view.ts` | +7/−1 | `cf12e1bcbede1ec74add343728cfedcf1668cab6` | 22009 | 0 |
| `packages/ui/src/__tests__/r032-report-order-forecast.test.ts` | +35/−0 | `668ab5854861a7e4f3003018e354e578570707ed` | 2027 | 0 |

The raw diff exhausts the LAW-01 allowlist and matches both destination blobs in `docs/verification/r032-dryrun/r032.patch:3` and `:43`. It contains no core, simulation, save, ruleset, copy, e2e, package or workflow changes. The risk register at `docs/verification/PLAYTEST-RISK-REGISTER.md:72` describes the original city-only symptom. The approved WP locates the player-visible discrepancy in the report Information window.

## Command trace and callers

1. At `packages/ui/src/society-view.ts:157`, report phase alone enters the new branch. It passes the cloned session and the original city's current revision to the dispatcher. `packages/simulation/src/character-life-command.ts:24`, `:57`, `:78` and `:79` validate the live session and propagate the city command result. `packages/simulation/src/world-npc-apply.ts:14` delegates to the tile command.
2. The two legal phases are defined at `packages/core/src/trial/types.ts:29`. `packages/simulation/src/tile-trial-apply.ts:16` checks the revision, `:19` rejects `NEXT_WEEK` in Planning, `:28` clones the city, `:109` sets its phase to Planning, and `:191` increments its revision and validates the result. End Week already incremented the week on entering report at `packages/simulation/src/tile-trial-week.ts:119`. A successful `NEXT_WEEK` leaves the week number, current Order, laws and pending card in place. It neither generates another report nor runs another weekly tick. The enclosing commands copy NPCs, outside state, player and profiles, and check the resulting session.
3. There is exactly one recursive call on success, now in Planning. The existing Planning branch computes wages, Mansion, item, levy and stress inputs and runs the projected week on a city draft. At `packages/ui/src/society-view.ts:160` and `:175` only the three targets travel back. Values and bands come from the report city's own Order at `:183` and `:190`. Missing targets also return the original city. Seeded calculations such as `packages/simulation/src/tile-trial-week.ts:126` run on the projected data. Neither the live session nor its RNG advances. The actual report is a separate prop and never enters the selector (`packages/ui/src/TileManagement.svelte:99` and `:272`). This satisfies LAW-02 and LAW-03.
4. Production has one external caller of `planningOrderCity`, the Information-only prop at `packages/ui/src/TileManagement.svelte:271`, and one consumer of `orderRows`, `packages/ui/src/CharacterLifeShell.svelte:176`. Only report Information targets can change. Planning takes its existing path, closed/other windows pass raw state, and the remaining shell fields retain the report city's values. The remaining direct callers are tests in `mansion-order-forecast.test.ts:25`, `:29`, `:34`, `:59`, `society-view.test.ts:59`, and the new regression at `r032-report-order-forecast.test.ts:23` and `:27`, all under `packages/ui/src/__tests__/`.

## Test and delivery evidence

The regression uses seed 42, a staffed Town Hall and enacted Curfew. It verifies report phase, snapshots the entire session JSON immediately around projection, opens the real next week and executes End Week for expected week 2. It compares all three forecast targets with the real report, compares full rows with Planning, pins Security to 20 and checks every displayed current value against the report city. This independent End Week comparison catches a shared bug that simple equality between the two views could miss. See `packages/ui/src/__tests__/r032-report-order-forecast.test.ts:18`, `:21`, `:26`, and `:31`. The test retains the session's report-phase city. The separate UI report object is excluded by the call signature.

| Run | Result read from evidence | Evidence |
| --- | --- | --- |
| Claude dry run | WP records RED 10 vs 20, then 8 green. Archived unit run records 3,720 passed. | WP lines 38–39 and `docs/verification/r032-dryrun/r032-test.txt:10` |
| Builder RED, test-only patch on base | Received [10, 0, 50], expected [20, 0, 50]. Test exit 1 as expected, runner exit 0. | `delivery/runner/red.txt:28` and `delivery/runner-exits.json` |
| Builder GREEN, complete patch before commit | R-032 plus the seven existing Mansion Planning cases, 8/8, exit 0. | `delivery/runner/green.txt:16` |
| Builder gates 1–7, reviewed commit | All seven exits 0 in prescribed order. Architecture tests 154/154, unit tests 3,720/3,720. | `delivery/runner/gates.txt:11`, `:20`, `:33`, `:74`, `:1200`, `:1375`, `:1397` and `:1447` |
| Builder full smoke and push | CI=1, 473/473, exit 0. Push and remote lookup exited 0, fetched head matches. | `_shared/haven-run.cjs:117`, `delivery/runner/smoke.txt:531` and `:546`, `delivery/runner/push.txt:38` |

All 33 files listed in `delivery/SHA256SUMS.txt` matched independently computed SHA-256 values. The manifest accounted for every delivery file except itself. For all 20 named phases, raw log headers, child exits, first/last UTC timestamps and completion markers agree with `delivery/runner-exits.json`. The phase labels occur once each, in sequence, with no overlaps or retries. The two quiet samples before smoke belong to one quiet phase. The RED and GREEN header SHA is the base because both preceded the commit. Gates, smoke and push carry the reviewed commit and tree.

`delivery/runner/HOLD-1.txt:7` and `:16` record the earlier no-phase invocation failing on `spec.split` before phase dispatch. Its exact UTC was never logged. The subsequent preflight records the clean base. The owner decisions, in order, in `delivery/README.md` are “Dependabot trước rồi tới R-032”, “b đi”, “B” (answer to “B', A' hay C”), “Duyệt G1” and “Duyệt chạy lại”. This verdict covers the read-only independent review. The Tester rerun, PR CI and G5 are separate records.

## Reviewer commands

The first two commands were `git fetch origin` and the WP read below. The following reproduces the inspection commands with repeated object IDs and delivery paths abbreviated. Git's CR-byte search and searches with no matches returned 1 as expected. Test, build, push and process commands quoted in Builder logs were read as text.

```text
git fetch origin
git show <wp>:docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md
git diff --stat <base> <head>
git diff --numstat <base> <head>
git diff --raw --no-abbrev <base> <head>
git cat-file -p <head>
git show -s --format='%H %T' <base> origin/fix/r032-report-order-forecast origin/docs/r032
git show <wp>:docs/verification/r032-dryrun/
git grep -n -F R-032 origin/docs/playtest-risk-register -- docs/verification/PLAYTEST-RISK-REGISTER.md
git diff <base> <head>
git grep -n -E 'planningOrderCity|\borderRows\b' <head> -- packages
Get-ChildItem -LiteralPath '<delivery>' -Recurse -File -Name
Get-ChildItem -LiteralPath 'C:/Users/Admin/.t3/local-drafts/r032' -Name
git grep -n -E 'planningOrderCity|\borderRows\b' <head> -- ':!packages' ':!docs'
git grep -n -E "function executeCharacterLifeCommand|case 'NEXT_WEEK'|type === 'NEXT_WEEK'" <head> -- packages/simulation/src ':!*__tests__*'
git grep -n -E 'dryRun|EndWeek|executeCharacterLifeCommand|planningOrderTargets|orderFacts' <head> -- packages/ui/src/society-view.ts
git grep -n -i -E 'R-032|curfew|FAIL|[0-9,]+ passed' <wp> -- docs/verification/r032-dryrun/r032-test.txt | Select-Object -Last 16
Get-Content -Encoding UTF8 -LiteralPath '<delivery>/README.md','<delivery>/runner-exits.json','<delivery>/committed-blobs.json','<delivery>/SHA256SUMS.txt'
Get-Content -Encoding UTF8 -LiteralPath '<delivery>/runner/HOLD-1.txt','<delivery>/runner/r032-run.json','<delivery>/runner/tested-head.json','<delivery>/runner/r032.txt' | Select-Object -First 175
Get-Content -Encoding UTF8 -LiteralPath '<delivery>/runner/red.txt','<delivery>/runner/green.txt','<delivery>/runner/ci.txt' | Select-Object -First 150
git grep -n -e '^' <head> -- packages/simulation/src/character-life-command.ts
git grep -n -E 'NEXT_WEEK|function nextWeek' <head> -- packages/simulation/src ':!*__tests__*'
git grep -n -e '^' <head> -- packages/ui/src/society-view.ts | Select-Object -Skip 153 -First 49
git grep -n -e '^' <head> -- packages/ui/src/TileManagement.svelte | Select-Object -First 110
git grep -n -E 'Information|activeWindow|\$state|\$derived|\$:|CharacterLifeShell' <head> -- packages/ui/src/TileManagement.svelte packages/ui/src/CharacterLifeShell.svelte | Select-Object -Last 105
git grep -n 'TileManagement' <head> -- '*.svelte'
git show <head>:packages/simulation/src/world-npc-apply.ts
git show <head>:packages/ui/src/society-view.ts | Select-Object -Skip 154 -First 43
git show <head>:packages/simulation/src/character-life-command.ts | Select-Object -Skip 77 -First 7
git show <head>:packages/simulation/src/character-life-command.ts | Select-Object -Last 16
git grep -n -E 'pendingCard|NEXT_WEEK' <head> -- packages/core/src ':!*__tests__*' | Select-String 'NEXT_WEEK|next-week' | Select-Object -First 75
git show <head>:packages/ui/src/__tests__/mansion-order-forecast.test.ts
git show <head>:packages/simulation/src/tile-trial-apply.ts | Select-Object -First 46
git show <head>:packages/simulation/src/tile-trial-apply.ts | Select-Object -Skip 94
git grep -n -E 'function isLiveCharacterLifeSessionState|function payNpcWages|function runTileTrialWeek' <head> -- packages
git grep -n -E 'world.week|pendingCard|revision' <head> -- packages/simulation/src/tile-trial-week.ts
git grep -n -E 'pendingCard|NEXT_WEEK' <head> -- packages/simulation/src/__tests__ | Select-String -Pattern 'pending card|pending crisis|pendingCard.*NEXT_WEEK|NEXT_WEEK.*pendingCard|next week.*card|card.*next week' | Select-Object -First 18
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/r032/astra-brief-round1.md'
git grep -n --text -P '\x0d' <head> -- packages/ui/src/society-view.ts packages/ui/src/__tests__/r032-report-order-forecast.test.ts
git grep -n -E 'phase.*planning.*report|phase.*report.*planning' <head> -- packages/core/src | Select-Object -First 12
git show <head>:packages/core/src/character/validate.ts | Select-Object -Skip 116 -First 26
git grep -n -E 'next.revision = trialSafe|return \{ success: true, nextState|catch \{|next.phase = "planning"' <head> -- packages/simulation/src/tile-trial-apply.ts | Select-Object -Last 7
git show <head>:packages/simulation/src/household-week.ts | Select-Object -First 26
git grep -n -A 2 'node_modules/svelte":' <head> -- package-lock.json
Select-String -LiteralPath 'node_modules/svelte/src/compiler/phases/3-transform/client/visitors/shared/component.js' -Pattern 'memo|has_call|derived|push_prop|build_attribute_value' -Context 2,2
Select-String -Path '<delivery>/runner/gates.txt','<delivery>/runner/smoke.txt','<delivery>/runner/quiet-smoke.txt','<delivery>/runner/push.txt' -Pattern '^Command:|^Exit code:|3720 passed|473 passed|^# pass |^# tests |^HEAD:|^Tree:|^PASS:.*(round|quiet|remote)|^Phase completed:' | ForEach-Object { '{0}:{1} {2}' -f $_.Filename,$_.LineNumber,$_.Line }
Get-ChildItem -LiteralPath '<delivery>' -Recurse -File | Get-FileHash -Algorithm SHA256 | Select-Object Hash,Path | ConvertTo-Json -Compress
Get-Content -Encoding UTF8 -LiteralPath '<delivery>/SHA256SUMS.txt'
Get-Content -Encoding UTF8 -LiteralPath '<delivery>/runner-exits.json'
Select-String -Path '<delivery>/runner/*.txt' -Pattern '^(HEAD:|Tree:|Phase:|Phase completed:|UTC start:|UTC end:|Exit code:)' | ForEach-Object { '{0}|{1}' -f $_.Filename,$_.Line }
git grep -n -A 2 -F node_modules/svelte <head> -- package-lock.json | Select-Object -First 5
Get-Content -Encoding UTF8 -LiteralPath 'node_modules/svelte/src/compiler/phases/3-transform/client/visitors/shared/component.js' | Select-Object -Skip 174 -First 17
Select-String -LiteralPath '<delivery>/runner/smoke.txt','C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs' -Pattern 'CI.{1,8}1' | ForEach-Object { '{0}:{1} {2}' -f $_.Filename,$_.LineNumber,$_.Line }
git grep -n -E 'before the fix|after the fix|Review Focus|pending crisis' <wp> -- docs/superpowers/plans/2026-12-06-r032-report-order-forecast.md
Get-ChildItem -LiteralPath 'C:/Users/Admin/.t3/local-drafts/r032/astra-review' -Name
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/r032/astra-review/thread-start-r1.txt' | Select-Object -First 10
git cat-file -s cf12e1bcbede1ec74add343728cfedcf1668cab6
git cat-file -s 668ab5854861a7e4f3003018e354e578570707ed
git diff --check <base> <head>
git grep -n -E '^(diff --git|index |@@)' <wp> -- docs/verification/r032-dryrun/r032.patch
Select-String -LiteralPath '<delivery>/runner/gates.txt' -Pattern '154|skipped' | Select-Object -Last 7 | ForEach-Object { '{0} {1}' -f $_.LineNumber,$_.Line }
git grep -n -E 'pendingCard|CHOOSE_CARD_OPTION' <head> -- packages/simulation/src/tile-trial-apply.ts | Select-Object -First 15
Get-FileHash -Algorithm SHA256 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs' | Select-Object -ExpandProperty Hash
```
