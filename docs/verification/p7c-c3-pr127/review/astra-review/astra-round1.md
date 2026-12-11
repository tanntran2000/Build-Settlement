VERDICT: FAIL

# Haven P7-C · PR #127 · Astra independent review, round 1

Reviewed 2026-12-11. PR head `749ee1b2bc3a0b96199dd9fefc755bdc30234462`, tree `1b40c12c54f461b688e6eb6b60b809ceddb79020`, base `b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0`. The PR GET confirmed both refs, two commits and 19 changed paths. The binding plan and spec were read at `ba03ad8affccfa201b54ac2668e670700c081e6c`. Product and test line numbers below refer to the reviewed head unless marked otherwise.

## P1 · Blocks merge

**The dispatcher can apply an action or notice to a different NPC from the one the guard checked.** At `packages/simulation/src/npc-interaction-command.ts:156` the guard receives the value of `raw.npcId` and checks that NPC's eligibility. At lines 158–161 the dispatcher reads `raw.npcId` again to select the recipient. Gift likewise checks one item ID and looks it up again at line 159. At `packages/simulation/src/household-week.ts:127` the guard checks the notice and its owner, then lines 129–130 re-read the ID and dereference the new index. A missing second target there causes an exception before the `try` at line 132. A different existing target can pass final state validation because a valid resulting state does not establish which target was authorized.

This is reachable at the public JavaScript command boundary. `packages/simulation/src/character-life-command.ts:30`, :39 and :66 validate descriptors and forward the original object. `packages/core/src/domain/canonical-state.ts:21` and :30 check plain data descriptors, which a live Proxy can expose while returning different values on successive reads. The repository already exercises changing command fields through this same public dispatcher at `packages/simulation/src/__tests__/end-week-checks.test.ts:165` and :175. Ordinary UI literals and deserialized JSON have stable fields. At base, `npc-interaction-command.ts:128`, :141 and :144 and `household-week.ts:109`, :110 and :122 reuse the indices established by the checks. Capture the validated command fields once, or carry the checked target/item indices through to application. Keep the shared UI guard interface and existing error order. A focused dispatcher regression should establish that the checked recipient receives the effect and a failed selection returns the normal failure result with the input intact. This finding is based on source inspection.

## P2 · Should fix

- **An available Date omits its venue.** The binding spec at `docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md:156` requires Date to show the venue. At `packages/ui/src/NpcActionsPanel.svelte:35`–40 a ready Date renders the approved button name, band and factors. The no-Tavern denial supplies the only guaranteed venue text when the Tavern is missing. Show “Tavern” adjacent to the enabled action and keep the exact opener name. E04 at `tests/e2e/npc-actions.spec.ts:75`–77 checks the band and factors but would pass with the venue missing.
- **The blocked request Part selector drops out of keyboard navigation.** At `packages/ui/src/HouseholdNotice.svelte:34` the selector uses native `disabled`. Its reason exists in the DOM, but a keyboard user cannot focus the selector to discover it. The adjacent Accept and Refuse buttons use the approved focusable `aria-disabled` pattern and suppress dispatch at line 24. Keep the selector keyboard-discoverable in the blocked state and preserve the exact reason. E08 at `tests/e2e/npc-actions.spec.ts:113`–114 checks only the buttons.
- **E07 does not pin the number of mounted notices.** `tests/e2e/npc-actions.spec.ts:103` multiplies the observed number of groups by the observed number of IDs in the first group. A missing or extra whole group can still satisfy the equality and the ID-uniqueness assertion. Correction 11 item 2 requires an exact count. For this single-NPC fixture the roster and selected sheet mount two cards, and selecting the occupied home mounts a third. Compare the count to the fixture's expected 2/2/3 by site and keep the scoped control, uniqueness and full-state checks. See `packages/ui/src/CharacterLifeCharacters.svelte:115`, :142, `CharacterLifeCity.svelte:137` and `CharacterLifeShell.svelte:153`–164.
- **E12 skips measurements while the two action pickers are open.** `tests/e2e/npc-actions.spec.ts:136`–141 measures the closed action panel, refusal card and request card. Lines 138–139 open each inline picker, choose a value and cancel without calling the audit. A clipped picker, undersized confirmation button or invisible focus ring on either select could pass. The request select is present during group geometry measurement, but its focused ring is never measured either. Run the existing audit while each promised picker control is focused, using the existing two viewports and thresholds.

## P3 · Notes

- **The Step 0 dispatcher-parity coverage is partial.** Step 0 §12.1 promises the full dispatcher error and unchanged input for every projected denial. `packages/ui/src/__tests__/npc-actions-view.test.ts:74`–104 and :158–173 mostly pin view messages. A023 compares a full request denial for zero points at :179–180. A031 adds two other full denials at :226–227. E02/E08 verify unchanged exports for blocked buttons, which intentionally short-circuit before dispatch. Comparing the remaining denied rows against the public dispatcher on independent inputs would cover the stated contract.
- **Two inherited/projection details qualify the UI result.** Step 0 §7 names observation `actionTypes` as the category source. The C3 views at `packages/ui/src/npc-actions-view.ts:5` and `npc-request-view.ts:8` use the shared guards directly. I found no separate category mismatch in the ordinary playable C3 request/action states. The pre-existing renewal/lifelong buttons at `HouseholdNotice.svelte:43`–47 still derive their reason only from phase/departure. On the target of a pending refusal, they can look enabled and dispatch an answer the simulator rejects. The baseline already had that behavior. Existing C020 pins the simulator outcome at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:159`–164.

## Checks against the review request

| Area | Result from static inspection |
| --- | --- |
| LAW-01 and bytes | All 19 paths below are authorized by Correction 10 item 4 and Correction 11 item 5. Other paths: none. No CI, package manifest, lockfile, dependency, schema, data, migration or save-version change. The 14 existing paths are free of CR and BOM in both commits. All five added blobs are free of both. The commit-to-commit whitespace check exited 0. |
| Semantic guards | For stable command fields, the three guards preserve the base ordering, codes and exact messages. NPC action checks shape → part → revision → phase → pending → target → lock → points → action-specific checks, with rest-used before no-post. Refusal checks shape → revision → phase → pending, then force-only target → lock → part → status. Notice checks shape → revision → phase → notice → pending, then request choice → lock → points → part. Decline with an own part property retains BAD_PART even if its value is undefined. Non-request part and choice checks remain at household-week.ts:148–150. No diff in roll, math, effects or save format. The P1 qualifies behavioral equivalence. |
| Refusal edge cases | Force requires an existing pending target at npc-interaction-command.ts:78–82 before the lookup on the clone at :119. Accept deliberately permits an orphan, and :67–70 updates trust only if found. This is distinct from the unchecked second selection in the P1. |
| LAW-02, copy and payloads | CharacterLifeCharacters.svelte:69–82 and TileManagement.svelte:71–78 dispatch with the current revision and publish successful next state. Simple actions and Date send only target/action, Gift sends the storage instance ID, Intimacy and accepted requests send the selected part, declined requests omit it, and refusal answers carry only the choice in addition to type/revision. No direct business-state write or duplicate chance calculation found in the new UI. The seven opener names, picker labels, refusal and request text, tooltip rows and report labels match the packet. Jealousy at npc-sheet-view.ts:79 uses the approved 40/70 core thresholds with the numeric value. The Planning counter at CharacterLifeShell.svelte:105–109 uses ledger-plaque, actionPointsLeft and the weekly budget. Venue and selector exceptions are above. |
| Focus and lazy loading | lazy-panel.ts:36 dynamically imports NpcSheet. NpcSheet.svelte:7 and :167 statically place Actions after the four panels. The eager request view has no import of the Actions view. LazyPanel.svelte:9–15 handles load success/failure without a focus call. CharacterLifeCity.svelte:74–83 compares the saved element on both load outcomes, with no body exception. HouseholdNotice.svelte:22–26 saves and compares focus synchronously before removal. E10 at npc-actions.spec.ts:119–124 holds the chunk, moves focus to body, releases or aborts, checks the resulting UI and checks body focus in both branches. |
| Household report | TileManagement.svelte:99–110 captures the opening roster for life or interaction reports before publishing the next roster. report-letters.ts:290–303 orders groups by ID, retains repeats and input action order, then appends requests and expiries. Unknown IDs stay distinct with “Unknown NPC”; training creates no row. SoloWeekReport.svelte:159–164 omits empty sections, renders names and preserves existing letters. A027–A032 and E11 include independent literal expectations and the interaction-only opening-name case. |
| Test inventory and authorized edits | All A001–A032 are present, and E01–E12 are present at 1280 and 1600. Tests use real codecs, full-state comparisons, explicit reasons, fixture-independent report copy and actual keyboard traversal. The approved A016 title and 61 fixture are at npc-actions-view.test.ts:145–148; its remaining assertions are intact. E06 at npc-actions.spec.ts:88–93 verifies only revision rose on reimport, derives the oracle from the re-export and compares the UI's complete exported state. E07 changed only its recorded assertion line; its remaining weakness is above. Commit 749ee1b changes exactly the two B09 pins at character-life-navigation.spec.ts:513 and :1299. The separate About paragraph at character-life-navigation-accessibility.spec.ts:294 matches Step 0. |

### RED provenance and execution evidence

In memory, I reversed only the recorded A016 or E06/E07 diff hunks in the respective head blobs and compared SHA-256 with the original RED record. Both original hashes matched.

| Test file | Head SHA-256 | Reconstructed original RED SHA-256 |
| --- | --- | --- |
| npc-actions-view.test.ts | `486ad8ac145e45fb330c58609fb01022415ad474bc9c7f04bedf895472fd9c87` | `cdd0298acacf966494dec66dd8e6905f6265d7f2656dd6dc4e16d6f90328ea9a` |
| npc-actions.spec.ts | `c1b9560a360652225ef1610d7c864cd196ea58f4974128bc133347d5c885ccbd` | `8fcac4c88dae484b74965da31fef7eb42a1d2af85b0372f7a3783c12ce7de448` |

Builder-reported at the head: gates 1–7 exited 0, unit 3,875/3,875, architecture 154/154, CI=1 smoke 499/499. The Builder attributes 199,993 B gzip to the style-fix measurement before the final two-line test commit. The head smoke passed the budget; its reporter did not record a fresh exact size. I did not rerun execution checks or claim a Tester result. Performance work is deferred by the owner.

### Reviewed path inventory

```text
M	packages/simulation/src/household-week.ts
M	packages/simulation/src/npc-interaction-command.ts
M	packages/ui/src/CharacterLifeCharacters.svelte
M	packages/ui/src/CharacterLifeCity.svelte
M	packages/ui/src/CharacterLifeShell.svelte
M	packages/ui/src/CharacterProfile.svelte
M	packages/ui/src/HouseholdNotice.svelte
A	packages/ui/src/NpcActionsPanel.svelte
M	packages/ui/src/NpcSheet.svelte
M	packages/ui/src/SoloWeekReport.svelte
M	packages/ui/src/TileManagement.svelte
A	packages/ui/src/__tests__/npc-actions-view.test.ts
A	packages/ui/src/npc-actions-view.ts
A	packages/ui/src/npc-request-view.ts
M	packages/ui/src/npc-sheet-view.ts
M	packages/ui/src/report-letters.ts
M	tests/e2e/character-life-navigation-accessibility.spec.ts
M	tests/e2e/character-life-navigation.spec.ts
A	tests/e2e/npc-actions.spec.ts
```

### Commands and file reads

The first command was the fetch. Read-only Git commands and the PR GET exited 0 except the four CR/BOM searches, each of which exited 1 with no matches or diagnostic. Those searches covered both pinned commits and the full path inventory above. Commands with a path or commit placeholder below expand exactly as marked. No repository script, build, test, checkout or worktree operation was run.

```powershell
git fetch origin
git show ba03ad8affccfa201b54ac2668e670700c081e6c:docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git diff --name-status b4f9e6e 749ee1b
git show -s --format='%H %T %P %s' 749ee1b 61ea18c b4f9e6e ba03ad8
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/STEP0-HOLD.md'
git show ba03ad8:docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/GREEN-REPORT.md'
git diff b4f9e6e 749ee1b -- packages/simulation
git diff b4f9e6e 749ee1b -- packages/ui/src ':(exclude)*test*'
git diff b4f9e6e 749ee1b -- tests/e2e/character-life-navigation*.spec.ts
git grep -n -A 12 -B 2 'function hasWeeklyKeys' 749ee1b -- packages
git grep -n -A 38 'function executeCharacterLifeCommand' 749ee1b -- packages/simulation/src/character-life-command.ts
git grep -n -E 'NpcActionsPanel|npc-actions-view|import\(.*NpcSheet|npc-request-view' 749ee1b -- packages/ui/src ':(exclude)**/__tests__/**'
git grep -n -A 20 '### Task C3' ba03ad8 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git diff --check b4f9e6e 749ee1b
git show 749ee1b:packages/ui/src/LazyPanel.svelte
git grep -n -E 'function isLiveCharacterLifeSessionState|function isCharacterLifeSessionState|society.*fallen' 749ee1b -- packages/core/src/character packages/ui/src/TileManagement.svelte packages/ui/src/CharacterLifeApp.svelte packages/simulation/src/character-life-observation.ts
git grep -n -E 'Date shows the venue|Tavern|use its actionTypes' ba03ad8 -- docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
Get-Content -Raw -Encoding utf8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/RED-REPORT.md'
git show 749ee1b:packages/core/src/character/validate.ts
git show 749ee1b:packages/simulation/src/character-life-observation.ts
git show 749ee1b:packages/core/src/domain/canonical-state.ts
git show 749ee1b:packages/core/src/interaction/invariants.ts
git diff --name-status 61ea18c 749ee1b
gh api repos/tanntran2000/Build-Settlement/pulls/127 --jq '{head: .head.sha, base: .base.sha, headRef: .head.ref, baseRef: .base.ref, files: .changed_files, commits: .commits}'
git grep -n -E -e '--ink:|--bg-secondary:|\.ledger-plaque|\.ledger-board' 749ee1b -- packages/ui/src/ledger-theme.css packages/ui/src/CharacterLifeShell.svelte
git grep -n -E 'function isPlayableCheckpoint|society' 749ee1b -- packages/ui/src/character-life-session.ts packages/persistence/src/character-life-save.ts
git grep -n -E -e 'aria-disabled|--text-main|--text-muted|opacity:|--bg-tertiary|--accent-blue' 749ee1b -- packages/ui/src/ledger-theme.css packages/ui/src/CharacterLifeShell.svelte packages/ui/src/HouseholdNotice.svelte
git grep -n -i -E 'skin|adult|underage|minor|18\+|seventeen|under 18' ba03ad8 -- docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
git grep -n 'NpcActions\|NpcSheet\|CharacterProfile' 749ee1b -- packages/ui/src/CharacterLifeApp.svelte packages/ui/src/CharacterLifeCharacters.svelte packages/ui/src/TileManagement.svelte
git grep -n -i -E 'proxy|accessor' 749ee1b -- packages/simulation/src/__tests__/character-life-command.test.ts packages/simulation/src/__tests__/npc-interaction*.ts packages/core/src/domain/canonical-state.ts packages/simulation/src/__tests__/household*.ts
git grep -n -i -E 'proxy|accessor' 749ee1b -- packages/simulation/src/__tests__ | Select-Object -First 35
git grep -n -A 6 -B 5 "type === 'ANSWER_NOTICE'" 749ee1b -- packages/simulation/src/character-life-command.ts
git show 749ee1b:packages/ui/src/ledger-theme.css
git grep -n -i -E 'C020|pending.*renewal|pending.*lifelong' 749ee1b -- packages/simulation/src/__tests__/npc-interaction*.ts
git show b4f9e6e:packages/simulation/src/npc-interaction-command.ts
git show b4f9e6e:packages/simulation/src/household-week.ts
git grep -n -A 12 'function changing\|return new Proxy' 749ee1b -- packages/simulation/src/__tests__/end-week-checks.test.ts
git grep -n -A 7 "notice guards distinguish" 749ee1b -- packages/simulation/src/__tests__/npc-interaction-consent.test.ts
git grep -n -E 'selectedId =|reset.*UI|function applyLife' 749ee1b -- packages/ui/src/TileManagement.svelte
git grep -n -E 'Correction 10|Correction 11|E06 / E07 oracles' ba03ad8 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git show 749ee1b:<path>  # once for each path in the inventory below
git grep -l -F -e ([string][char]13) <commit> -- <19 paths>
git grep -l -F -e ([string][char]0xFEFF) <commit> -- <19 paths>
```

The only output file of this review is this UTF-8 draft. Its SHA-256 is returned separately to avoid hashing a self-referential digest.
