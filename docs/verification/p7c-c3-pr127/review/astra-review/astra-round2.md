VERDICT: PASS

# Haven P7-C · PR #127 · Independent review, round 2

Astra reviewed `feat/p7c-c3-ui` on 2026-12-11. The round 1 P1 and all four P2 findings are closed. The seven-file repair introduces no new P1 or P2 in the reviewed scope. This verdict covers the independent code review. The separate Claude Tester rerun was still in progress at handoff.

| Reference | Verified value |
| --- | --- |
| PR | https://github.com/tanntran2000/Build-Settlement/pull/127 |
| Head | `e0cfcd5f9de16131b82af63aa49c3ba90d79da8e` |
| Head tree | `d24bf286f024008872f03b86c1832f5139171f2e` |
| Base | `b4f9e6e5b5c7d46f6d765125cc9c9dd0325e2de0` |
| Commits in order | `61ea18c`, `749ee1b` (round 1), `e0cfcd5` (repair) |
| Binding spec and plan | `b440b2f2e354e59f6f8d28452aeac8516fe38c82`, plan lines 276–304 |

## P1 · Closed

- **NPC_ACTION.** The public dispatcher inspects descriptors and forwards the command at `packages/simulation/src/character-life-command.ts:30–40`. The shared key checker reads descriptors and key presence at `packages/core/src/domain/canonical-state.ts:21–32`. At `packages/simulation/src/npc-interaction-command.ts:149–161`, the action handler captures the action, reads the applicable part value once, checks it, and captures the NPC and item IDs once. Both later lookups use those locals. Lines 168–172 use the checked part for completion or pending state, and lines 178–182 consume the checked storage instance.
- **ANSWER_NOTICE.** At `packages/simulation/src/household-week.ts:124–133`, the handler checks the key set, reads the NPC ID and choice once, checks the revision, then reads the part value once. The guard, selected index, request branch and consent effect all use those locals (lines 130–145). Renewal, release and lifelong responses use the same captured ID or choice (lines 151–170). The own-property check at line 151 tests whether an inadmissible field is present. It does not fetch a new part value for an effect.
- **Ordinary command parity.** The base-to-head diff preserves the action error order of shape, part, revision, phase, pending refusal, target, lock, points and action-specific rules. Rest-used still precedes missing post. Notice errors preserve shape, revision, phase, missing notice and pending refusal before request-specific choice, lock, points and part. An explicitly present part on decline still produces BAD_PART, including an own property set to undefined. Codes and message strings match the base branches. The roll inputs, action sequence, item removal, request effects, revision increment and final validation match for stable command values. See `npc-interaction-command.ts:87–105,149–202` and `household-week.ts:106–120,123–175`. The fixes introduce no new clock, RNG, state field or UI mutation of simulation state.
- **Regression oracle.** The single appended test at `packages/simulation/src/__tests__/npc-interaction-consent.test.ts:286–322` covers seven cases. A real-codec input, two distinct recipients and two item instances make wrong selections observable. The stable public command must succeed. Each variant must finish without throwing, equal its stable control's entire result and preserve the original serialized input. The retained RED log records eight assertion failures across the seven cases on the old implementation, with 45 other tests passing (child exit 1). The GREEN consent log records 46/46 (exit 0). The comparison is behavioral, and the source inspection above establishes the single value reads.

## P2 · All four closed

| Round 1 finding | Head evidence |
| --- | --- |
| Available Date lacked the venue | `packages/ui/src/NpcActionsPanel.svelte:35–41` adds the standalone “Tavern” label only for an enabled Date. The opener and existing denial text are preserved. E04 checks both the exact opener and visible venue in the Date group at `tests/e2e/npc-actions.spec.ts:76`. This meets design spec line 156. |
| Blocked Part selector lost keyboard focus | `packages/ui/src/HouseholdNotice.svelte:19–26,34–36` keeps the native select focusable, sets aria-disabled, and links it to the exact Accept denial. On change, only an available select updates the held value. The handler restores the DOM value from that selection and never calls the dispatcher. The answer button also short-circuits on its denial. E08 exercises Tab, accessible description, ArrowDown and retained selection at `tests/e2e/npc-actions.spec.ts:110–116`, including focus and the phase description for the report-state select. |
| E07 could miss a missing or extra whole notice | `tests/e2e/npc-actions.spec.ts:17–22,98–105` uses fixed expectations for the known fixture and selected site. One NPC has one request. The roster and selected sheet mount a card each, and opening the occupied home adds the third. The test explicitly expects **2 / 2 / 3** and checks the group count, ID count, ID uniqueness, scoped answer and full exported result. The expected count is a fixture/site lookup independent of the rendered DOM. Mounts are at `CharacterLifeCharacters.svelte:115,142` and `CharacterLifeCity.svelte:137`. |
| E12 missed open pickers | `tests/e2e/npc-actions.spec.ts:140–147` focuses the select, confirm and cancel in each open Gift and Intimacy group and audits each before closing. It also audits the focused request Part select. Lines 35–49 and 138 retain both viewport sizes, full focus visibility, page overflow, 3 px outline, 3:1 focus contrast, 4.5:1 text contrast and 44 × 44 px control checks. The Tab helper compares the target to the actual active element at `tests/e2e/character-life-navigation.helpers.ts:55–60`. |

**E08 change provenance.** Relative to round 1, E08 gained blocked-select coverage as required by Correction 12 item 1. Within that strengthened test, item 4 changed exactly the two native-enabled assertions at lines 114 and 116. The head E2E blob's SHA-256 is `559c8b58c0ff14443d709b962bb934c4a5414d30a29824361c5b825e7f0c0f9d`. Reversing only those two expressions in memory reproduced SHA-256 `20e228f1b49a0cbedff5b10d94d3edf3c5760a8a3df993b439b89598d2c0c38b`, the pre-release hash in the E08 HOLD record. This accounts for the entire file.

## P3 · Notes carried forward

- Step 0 §12.1 dispatcher-parity coverage remains partial. Several denied UI rows assert the message alone. The zero-points request, ineligible refusal and absent gift checks also assert the full dispatcher error and unchanged bytes at `packages/ui/src/__tests__/npc-actions-view.test.ts:179–180,226–227`.
- The views use the shared per-option guards directly at `packages/ui/src/npc-actions-view.ts:11,16` and `packages/ui/src/npc-request-view.ts:9–10`. Step 0 §7 also names observation.actionTypes as the category source. The inherited renewal/lifelong buttons at `packages/ui/src/HouseholdNotice.svelte:43–47` can still appear available for the target of a pending refusal. The simulation rejects that answer at `packages/simulation/src/household-week.ts:111–112`. The repair only changes the request Part selector in this component.

## LAW-01 and verification evidence

The PR GET and Git object comparison agree on **21 paths**. All 19 round 1 paths match Corrections 10–11. Correction 12 adds the consent test and the first-download test. **Other paths: none.** There is no workflow, package manifest, lockfile, dependency, schema or save-version change. The consent diff is a single end-of-file addition, 38 insertions and zero deletions. The only first-download changes are `tests/e2e/first-download.spec.ts:7,48`, setting the constant to `200_250` and matching the title. The strict budget comparison is preserved. The whitespace check exited 0. Searches of both commits found no CR or BOM in the relevant Git blobs, including all five newly added paths at head.

The Builder's recorded exact-head gates 1–7 exited 0 with **3,876 unit tests** and **154 architecture tests**. Full smoke recorded **499/499**, exit 0. The recorded first download was **200,126 B gzip**, leaving **124 B** under the approved cap. I inspected existing execution records and did not run a build, test or repository script. The Tester's separate rerun has no result in this verdict.

### Reviewed paths

```text
M	packages/simulation/src/__tests__/npc-interaction-consent.test.ts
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
M	tests/e2e/first-download.spec.ts
A	tests/e2e/npc-actions.spec.ts
```

### Commands and reads

The first command was the fetch, followed by the round 1 verdict read. The byte searches below use the 21 explicit paths listed above in the same order. Each returned exit 1 with no matches or diagnostics. All other listed review commands returned exit 0. Hash comparisons used the retrieved file contents in memory. The only write was the requested UTF-8 verdict outside the repository. Its digest was obtained by reading the finished file with Get-FileHash -Algorithm SHA256.

```powershell
git fetch origin
Get-Content -Encoding UTF8 -Raw -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/astra-review/astra-round1.md'
git show -s --format='%H %T %P %s' origin/feat/p7c-c3-ui e0cfcd5 749ee1b 61ea18c b4f9e6e b440b2f2
git diff --name-status b4f9e6e e0cfcd5
git diff --no-ext-diff 749ee1b e0cfcd5
git diff --check b4f9e6e e0cfcd5
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/ASTRA-FIX1-REPORT.md'
git grep -n -A 32 -E '^#{1,5} Correction (10|11|12)' b440b2f2 -- docs/superpowers/plans/2026-12-07-p7c-npc-player.md
git show e0cfcd5:tests/e2e/npc-actions.spec.ts
git show e0cfcd5:packages/simulation/src/npc-interaction-command.ts
git show e0cfcd5:packages/simulation/src/household-week.ts
git show e0cfcd5:packages/simulation/src/character-life-command.ts
git show e0cfcd5:packages/ui/src/HouseholdNotice.svelte
git show e0cfcd5:packages/ui/src/NpcActionsPanel.svelte
git show b440b2f2:docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md
git show b440b2f2:docs/superpowers/plans/2026-12-07-p7c-npc-player.md
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/STEP0-HOLD.md'
gh api repos/tanntran2000/Build-Settlement/pulls/127 --jq '{head: .head.sha, base: .base.sha, branch: .head.ref, files: .changed_files, commits: .commits}'
git diff b4f9e6e e0cfcd5 -- packages/simulation/src/household-week.ts packages/simulation/src/npc-interaction-command.ts
git show e0cfcd5:packages/simulation/src/__tests__/npc-interaction-consent.test.ts
git grep -n -A 9 'function hasWeeklyKeys' e0cfcd5 -- packages/core
git show e0cfcd5:packages/core/src/domain/canonical-state.ts
git diff --numstat 749ee1b e0cfcd5
git show e0cfcd5:packages/ui/src/__tests__/npc-actions-view.test.ts
git grep -n -E 'HouseholdNotice|role="region"|Home residents|CharacterLifeCharacters|CharacterLifeCity' e0cfcd5 -- packages/ui/src/CharacterLifeCharacters.svelte packages/ui/src/CharacterLifeCity.svelte packages/ui/src/CharacterLifeShell.svelte
git grep -l -F -e ([string][char]13) b4f9e6e -- <21 paths>
git grep -l -F -e ([string][char]0xFEFF) b4f9e6e -- <21 paths>
git grep -l -F -e ([string][char]13) e0cfcd5 -- <21 paths>
git grep -l -F -e ([string][char]0xFEFF) e0cfcd5 -- <21 paths>
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/ASTRA-FIX1-e08-release-record.md'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/runner/astra1-red-consent.txt'
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/runner/astra1-green-consent.txt'
git show e0cfcd5:tests/e2e/first-download.spec.ts
git grep -l -P -e '\r' b4f9e6e -- <21 paths>
git grep -l -P -e '\x{feff}' b4f9e6e -- <21 paths>
git grep -l -P -e '\r' e0cfcd5 -- <21 paths>
git grep -l -P -e '\x{feff}' e0cfcd5 -- <21 paths>
Get-Content -Raw -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/ASTRA-FIX1-RED-REPORT.md'
Get-Content -Encoding UTF8 -Tail 28 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/runner/astra1-gates.txt'
Get-Content -Encoding UTF8 -Tail 20 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/p7c-prC3/delivery/runner/astra1-smoke.txt'
git grep -n -A 6 'function tabTo' e0cfcd5 -- tests/e2e/character-life-navigation.helpers.ts
git grep -n -E 'actionTypes|Availability' e0cfcd5 -- packages/ui/src/npc-actions-view.ts packages/ui/src/npc-request-view.ts
```
