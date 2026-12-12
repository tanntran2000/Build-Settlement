VERDICT: PASS

# HEADROOM-01 · PR #129 · Astra independent source review, round 2

Reviewed head `83b409a0aec21b1e4501a2ff71b5e33678da5e3a`, tree `fc7fa60deca3c1dcf247f3d8cda1bbb4e4319a69`, against parent `637e91d8433e29313df9f696353fa4f7f7f8ccea` and PR base `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`. The fetched branch refs and the GitHub PR GET agree. Correction 7 at `4a40db982ef16e803ddf25dc21ce9ebbcbf42b30`, lines 124–134 of `docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md`, authorizes the three waits and the twelfth path. Review date 2026-12-12.

## Findings by severity

**P1 — None.** All three waits observe content rendered by SoloWeekReport and precede the reads they protect. Correction 7 is satisfied.

**P2 — Two accessibility measurements can still omit report disclosures on a slow load.** At `tests/e2e/character-life-navigation-accessibility.spec.ts:21–23`, the Goods stock case activates End Week and immediately enumerates report summaries with `.all()`. If the chunk is pending, the loop opens zero disclosures and the subsequent audit can miss their content. The life-shell baseline uses the same enumeration at `:318–320`. That case visited Reports earlier at `:274–277` and runs a shell capture first, which gives loading more time. Neither step establishes that the report body mounted. The keyboard helpers wait for the target or the outer view (`tests/e2e/character-life-navigation.helpers.ts:65–73`). The later reflow case at `character-life-navigation-accessibility.spec.ts:368–369` already awaits expectReport. These two audit sites bypass the corrected helper. A scoped resolved-heading wait before measuring or enumerating would preserve their intended coverage in a follow-up.

**P3 — The urgent-letter layout check can measure the loading state.** At `tests/e2e/ledger.spec.ts:128–135`, the preconditions establish that the crisis card is visible and End Week is disabled. The shell renders that card eagerly (`packages/ui/src/CharacterLifeShell.svelte:93,161`). The call to fit() can reach the grid count and label enumeration at `tests/e2e/ledger.spec.ts:20–25` before SoloWeekReport mounts. The urgent-card assertions still run, but this layout sample can reflect the loading page. The other empty-report and four parity cases reach fit() after a mounted-content assertion. The fallen-screen call checks a screen where no weekly report is expected. This is a separate observation from the two round-1 ledger findings.

**P3 — Round-1 held-load coverage note remains.** The delta leaves `tests/e2e/first-download.spec.ts` untouched. As recorded in round 1, lines 127–151 exercise progression after rejection and lines 195–226 hold the load in Planning. Modal opening or advancing a resolved week while the response is held remains a coverage note outside Correction 7.

## Fix and closure evidence

- **Shared helper and the household failure.** The locator at `tests/e2e/character-life-navigation.helpers.ts:264` requires the Weekly city report region inside the reports view. SoloWeekReport creates that region at `packages/ui/src/SoloWeekReport.svelte:19` and its resolved-week heading at line 28. The pending and error branches in `packages/ui/src/LazyPanel.svelte:10–15` cannot satisfy that locator. The new wait at helper line 365 comes before enumeration at line 368. The helper can therefore open the closed base letters before checking the exact week and the three section headings at lines 374–378. The previously failing household case calls it at `tests/e2e/household.spec.ts:43`. Every expectReport call found in the e2e sources awaits it. The outstanding direct reportRegion samples are identified above.
- **Round-1 P2 closed for all four ledger fixtures.** At `tests/e2e/ledger.spec.ts:85`, resolved-heading visibility precedes both immediate reads, letter IDs at line 86 and stamp text at line 87. The order and expected values are preserved.
- **Round-1 P3 closed for the empty ledger.** At `tests/e2e/ledger.spec.ts:67`, exact empty-state visibility precedes both zero counts at lines 68–69. SoloWeekReport emits this text at `packages/ui/src/SoloWeekReport.svelte:166`. The duplicate City Requirements text at `packages/ui/src/TileManagement.svelte:299` is outside the scoped region and cannot release the wait.

## Scope and byte verification

Base to head contains the original eleven paths and one addition to the approved path list, `tests/e2e/character-life-navigation.helpers.ts`. The twelve paths are:

```text
M  packages/ui/src/CharacterLifeShell.svelte
M  packages/ui/src/NpcActionsPanel.svelte
M  packages/ui/src/SoloWeekReport.svelte
M  packages/ui/src/TileManagement.svelte
M  packages/ui/src/lazy-panel.ts
A  packages/ui/src/report-labels.ts
M  packages/ui/src/report-letters.ts
M  tests/e2e/character-life-navigation.helpers.ts
M  tests/e2e/first-download.spec.ts
M  tests/e2e/items.spec.ts
M  tests/e2e/ledger.spec.ts
M  tests/e2e/mansion-needs.spec.ts
```

Parent to head is one commit, two test files, +3/−0. I decoded the four Git blobs and compared their bytes in memory. Removing only head line 365 from the helper and lines 67 and 85 from the ledger reproduced both parent blobs byte for byte. All four blobs start with hex 69 6d 70 and contain zero CR bytes. There is no BOM or line-ending change. No prior assertion was changed or removed and no timeout, retry or skip was added.

| Blob | Parent bytes | Head bytes | Comparison after removing waits |
| --- | ---: | ---: | --- |
| character-life-navigation.helpers.ts | 52,389 | 52,477 | Identical |
| ledger.spec.ts | 12,447 | 12,638 | Identical |

## Execution provenance

This verdict covers the static review at the named head. The supplied Builder results at that head were gates 1–7 exit 0, 3,876 unit tests, 154 architecture tests, full smoke 504/504, and first download 189,023 B gzip. Independent Tester and required CI were reported in progress at handoff. This reviewer performed no build or test execution and makes no G5 determination.

## Commands run

The fetch ran first. Commands below exited 0 except the explicitly labeled no-match search. Repeated reads are listed once. Each path or object in a grouped command denotes a separate invocation.

```text
git fetch origin
git show -s --format='%H %T %P %s' ca6afd9 380834d 637e91d 83b409a origin/feat/headroom-01-report-on-demand origin/main
git show -s --format='%H' <ref>     [origin/feat/headroom-01-report-on-demand, origin/main, 4a40db9]
git diff --name-status ca6afd9 637e91d
git diff --name-status ca6afd9 83b409a
git diff --no-ext-diff 637e91d 83b409a
git diff --raw --no-abbrev 637e91d 83b409a
git diff --numstat 637e91d 83b409a
git diff --check 637e91d 83b409a
git grep -n -A 30 -B 2 -i 'correction 7' 4a40db9 -- docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/headroom-01/astra-review/astra-round1.md' -Encoding utf8
git grep -n -E 'expectReport|reportRegion' 83b409a -- tests/e2e
git grep -n 'reportRegion(page)' 83b409a -- tests/e2e
git grep -n -E 'reportRegion|expectReport' 83b409a -- ':!docs' ':!tests/e2e'    [exit 1, no matches]
git grep -n -E 'expectReport\(' 83b409a -- tests/e2e
git grep -n 'expectReport' 83b409a -- tests/e2e/household.spec.ts
git grep -n -C 4 'const panel = reportRegion' 83b409a -- tests/e2e/character-life-boundary.spec.ts
git grep -n -A 8 -E 'function (go|keyGo|keyActivate|tabTo)\(' 83b409a -- tests/e2e/character-life-navigation.helpers.ts
git grep -n -A 5 'async function auditTabOrder' 83b409a -- tests/e2e/character-life-navigation-accessibility.spec.ts
git grep -n -E 'H00[5-9]|firstLoadRequests|route.fulfill' 83b409a -- tests/e2e/first-download.spec.ts
git grep -n -E 'No resolved week yet|Week .* report|<SoloWeekReport' 83b409a -- apps packages
git grep -n -E 'Weekly city report|<h[123]|No resolved|reportPanel|LazyPanel' 83b409a -- packages/ui/src/SoloWeekReport.svelte packages/ui/src/LazyPanel.svelte packages/ui/src/TileManagement.svelte
git grep -n -E 'CrisisCard|crisisCard' 83b409a -- packages/ui/src/CharacterLifeShell.svelte packages/ui/src/TileManagement.svelte
git show 83b409a:<path>
  AGENTS.md
  packages/ui/src/{CharacterLifeShell.svelte,LazyPanel.svelte,TileManagement.svelte}
  tests/e2e/{character-life-navigation-accessibility.spec.ts,character-life-navigation.helpers.ts,crafting.spec.ts,household.spec.ts,items.spec.ts,ledger.spec.ts,mansion-needs.spec.ts,mansion-roles.spec.ts,npc-sheet.spec.ts}
gh api repos/tanntran2000/Build-Settlement/pulls/129 --jq '[.head.sha,.base.sha,.state]'
gh api repos/tanntran2000/Build-Settlement/git/blobs/<id> --jq '.content'
  fa8e657637199710e659cc3d28bcc471eace1ae9
  b062c85e0a52ea9173a4614759de595d10fcd856
  b6537bf5a09ace7d99afd76ed624db7baa7833fb
  2dbbe8d6ffdc8f208e468a878d16bd0fdacf8242
```

Artifact operations were limited to writing this requested draft and reading it back with Get-Content and Get-FileHash -Algorithm SHA256.