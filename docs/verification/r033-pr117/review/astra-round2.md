VERDICT: PASS

# R-033 independent review, round 2

Astra · 2026-12-05 · tanntran2000/Build-Settlement · perf/r033-first-download

Reviewed commit `1b2c5bda39ae3a4a9bb41be84099e2da90c071e9`, tree `7ce69163974a4f6d433620a7a770d301f07d965d`, against main `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3`. The four commits form the stated parent chain. The binding WP and design were read at `d35f48701597f6a645a22588c60af52868ae25fc`. The preceding review's SHA-256 matched `0e37c1ef6775489e033ad5bc0a29d275a66d37a2232e591d63c3f4aaaa15d9bb`. UI filenames below are relative to `packages/ui/src/`.

## Findings by severity

**P1 and P2 — Closed.** All five named round-one findings are resolved under Corrections 1–3. All six optional panels leave an in-app exit available. The two P3 notes below concern what individual assertions can prove.

- **P3 — The browser log assertion permits a false positive for “once”.** In `tests/e2e/first-download.spec.ts:88–90`, two substring checks search the entire log. A panel failure with 10 occurrences matches “Occurrences: 1”. A count of one on a different entry also matches. Each entry has its own list item and count in `ErrorLog.svelte:26–31`. One matching list item with a bounded count of exactly one would prove this independently. The production handler records once per shared rejection at `lazy-panel.ts:18–28`, and `__tests__/lazy-panel.test.ts:23–36` asserts the exact mock count. The week-progression proof in the same smoke is sound.
- **P3 — The chunk-name matcher admits a nonliteral dot.** In `tests/e2e/first-download.spec.ts:13`, the template literal consumes the single backslash before the dot, so the RegExp receives a wildcard. For example, a directory entry named `assets/RolePicker-abcXjs` could satisfy the existence check at line 55. A literal `[.]js$` suffix would remove the ambiguity. The expected emitted JS filenames match, and the network listener at line 33 separately requires a real JS or CSS extension. This does not reopen the modulepreload gap.

## Round-one disposition and spec v4

| Round-one finding | Evidence at the reviewed head |
| --- | --- |
| P1 · Report could strand a resolved week | `TileManagement.svelte:11,319–320` statically imports and directly renders SoloWeekReport, passing the report and next-week callback. Its complete base-to-head diff is empty. |
| P2 · Creation and Fallen had no recovery | `CharacterLifeApp.svelte:5,63–71` imports and mounts CharacterCreation with its original create/cancel callbacks. `TileManagement.svelte:2,267–268` imports and mounts CityFallen with its New Game callback. Both files match the base byte for byte. `lazy-panel.ts:33–38` exports only the six approved panel loaders. |
| P2 · End Week could do nothing | `tests/e2e/first-download.spec.ts:81–95` aborts Mansion JS, observes the failure, leaves the panel, clicks End Week, requires the exact Week 1 report heading, clicks Plan next week and requires the End Week label to return. The report starts null (`TileManagement.svelte:46`). The heading requires a report (`SoloWeekReport.svelte:21–29`), and the shell displays distinct text while locked (`CharacterLifeShell.svelte:108`). Either no-op fails its respective check. |
| P2 · A preloaded panel could pass tests 2 and 3 | V4 lines 53–58 check six emitted names, exclude all six from the HTML list and check the three eager screens lack standalone named chunks. Lines 29–45 attach the listener before navigation and retain requests through game idle. Lines 61–65 require exact equality with the index list **and** separately reject each panel in observed traffic. Lines 68–73 establish Mansion's absence before selecting its tile and require both a visible Mansion region and a request afterwards. A preload now fails even when under budget. |
| P3 · Empty file list | V4 lines 48–52 reject zero parsed files before checking the byte limit. The former creation-download test was added on this branch and was retired by Correction 3 when Creation returned to static mounting. |

The SHA-256 of the raw Git blob for `tests/e2e/first-download.spec.ts` is `98efef2f39e281b8c9515969522478c6af8b4f64ea64d5e25d9cb893252d1ca9`, as specified in WP line 172. D1 counts the emitted index's module entry, modulepreload links and stylesheet links under /assets/ with JS/CSS extensions. It sums default gzipSync bytes per file and asserts strictly less than 200,000 B (v4 lines 7, 15–26, 51–52). The runtime comparison would also catch an extra startup JS/CSS request on the exercised path. Test 3 positively exercises Mansion. The spec does not claim to open all six in that test.

## Failure exits for every lazy panel

| Panel | Route, surviving control and reopen path |
| --- | --- |
| MansionPanel | City → estate. The wrapper requires the Mansion tile at `CharacterLifeCity.svelte:161–162`. Pick a different plot using `InsideCity.svelte:44` or `OutsideCity.svelte:23`, then reselect the estate. The tile callback updates selection at `TileManagement.svelte:64–65,307–308`. |
| MarketPanel | City → enabled town market. The plot selector at `InsideCity.svelte:44` stays mounted outside the market condition at lines 56–57. Selecting a non-market tile and returning recreates the wrapper. |
| WorkshopPanel | City → smithy uses the same plot selector outside `InsideCity.svelte:59`. For Hospital or Drug Store → Brew, the Buy/Brew tab controls at `PotionPanel.svelte:30–35` survive failure at line 42. Buy and then Brew recreates the wrapper. |
| NpcSheet | Characters → NPC → Description. The profile tabs at `CharacterProfile.svelte:48–55` remain available outside the failed sheet at line 82. Leave Description and return, or change character using `CharacterLifeCharacters.svelte:100–106,121–126`. |
| EquipmentView | Character → Inventory renders the snippet at `CharacterLifeCharacters.svelte:138` only in `CharacterProfile.svelte:83–84`. The profile tabs at lines 48–51 remain available to leave and reopen Inventory. |
| RolePicker | Mansion resident → Description → NPC sheet. `CharacterLifeCharacters.svelte:127–131` supplies the conditional picker in the notice snippet rendered by `NpcSheet.svelte:38`. The outer profile tabs and keyed character selector remain reachable at `CharacterProfile.svelte:48–55,82` and `CharacterLifeCharacters.svelte:100–106,124–126`. Switching away and back remounts the picker. |

## Review Focus 1–5

1. **Keyed remount.** Mansion retains the uiEpoch key at `CharacterLifeCity.svelte:162`. The loader caches the component before resolving (`lazy-panel.ts:15–21`). A new wrapper reads current() and renders synchronously on a hit, including the forwarded props (`LazyPanel.svelte:3–13`). Acquisition still mounts directly inside its original key (`InsideCity.svelte:4,60–63`).
2. **Retry on reopen and one log per failure.** Each reopen path above destroys and recreates the wrapper. A cache miss calls load() at `LazyPanel.svelte:10`. `lazy-panel.ts:18–28` shares one pending attempt, clears it on rejection and records one PANEL_LOAD_FAILED occurrence. The cache, retry and concurrency unit cases are at `__tests__/lazy-panel.test.ts:12–52`. Switching only a hidden shell destination can leave the same instance mounted (`CharacterLifeShell.svelte:141–155`), so the table identifies controls that actually remount it. Correction 3, WP lines 166–170, records that Chromium may reuse a failed import for the same URL. The application retries on remount. A fresh network request or successful same-session recovery is not guaranteed. Each optional route permits continued play.
3. **Report after End Week.** `TileManagement.svelte:99–102,118–138,319–320` stores the resolved report, selects Report, focuses its heading and dispatches NEXT_WEEK from the original callback. The existing smoke opens from the game, checks each week's exact heading, proceeds and compares the exported state against the expected simulation (`tests/e2e/smoke.spec.ts:36–42`). The navigation test checks report-heading focus at `tests/e2e/character-life-navigation.spec.ts:172–173`.
4. **No lazy file on startup.** The only production imports of these six components are deferred callbacks at `lazy-panel.ts:33–38`. Title starts at `CharacterLifeApp.svelte:10–11,70–71`. City starts with forest-1 (`TileManagement.svelte:27,33`), the character defaults to the player and Description (`CharacterLifeCharacters.svelte:17–18,124–126`), and potion services default to Buy (`PotionPanel.svelte:20–23`). V4's request listener covers title, checkpoint import and game idle (`tests/e2e/first-download.spec.ts:29–45,61–65`; `tests/e2e/character-life-navigation.helpers.ts:146–153`).
5. **Options first open.** Title and game retain their static imports, triggers and direct mounts (`TitleScreen.svelte:3,44,51`; `CharacterLifeShell.svelte:10,128,193`). Both use the original bound dialog and tick-to-showModal path (`OptionsDialog.svelte:12,22`). All three files have an empty diff. First-open modal and focus behavior therefore use the base implementation.

## Scope, safety and execution evidence

The base-to-head stat is **11 allowlisted files, 230 insertions and 16 deletions**. The UI diff preserves mount conditions, keys, callbacks and snippets and adds only the approved loader, wrapper, unit cases and D5 catalog entry. LAW-01 and LAW-02 hold. Core, simulation, persistence, content, saves, CI, .github, configuration, build tooling and dependencies have zero changed paths.

For LAW-08, `tests/e2e/error-log.spec.ts:26–43,92–99` is the sole change to a base test. D6 fulfills unmatched chunks unchanged, requires exactly one matched function in a patched file and checks exactly one patched file before the original log and redaction assertions. No base test was removed, skipped, weakened or given a longer timeout. The difference between the round-one and round-two smoke counts comes from the explicitly withdrawn branch-only creation-download case.

Builder-reported results for this head are 189,320 B gzip (182,646 JS + 6,674 CSS), against 205,794 B at base, leaving 10,680 B to the threshold. Gates 1–7 exited 0; the Builder reported 3,719 unit tests and 473 smoke passes (469 existing + 4 new). Those figures come from the brief. This verdict covers independent Git-object inspection. The parallel Tester run has its own evidence.

## Git commands run

All repository reads used committed objects. The empty static-file diff with --exit-code and the whitespace check both exited 0. The spec hash used the raw stdout stream of git show, before PowerShell text decoding.

```powershell
git show d35f48701597f6a645a22588c60af52868ae25fc:docs/superpowers/plans/2026-12-04-r033-first-download.md
git show d35f48701597f6a645a22588c60af52868ae25fc:docs/superpowers/specs/2026-12-04-r033-code-split-design.md
git show -s --format='%H %T %P' c840dd6 06515d0 4f841ed 5ea6aa0 1b2c5bd
git diff --stat c840dd6 1b2c5bd
git diff --exit-code c840dd6 1b2c5bd -- packages/ui/src/TileManagement.svelte packages/ui/src/CharacterLifeApp.svelte packages/ui/src/TitleScreen.svelte packages/ui/src/CharacterLifeShell.svelte packages/ui/src/OptionsDialog.svelte
git diff c840dd6 1b2c5bd -- tests/e2e/error-log.spec.ts
git grep -n '^' 1b2c5bd -- tests/e2e/first-download.spec.ts packages/ui/src/LazyPanel.svelte packages/ui/src/lazy-panel.ts
git show 1b2c5bd:packages/ui/src/TileManagement.svelte
git show 1b2c5bd:packages/ui/src/CharacterLifeApp.svelte
git show 1b2c5bd:packages/ui/src/CharacterLifeShell.svelte
git show 1b2c5bd:packages/ui/src/CharacterLifeCity.svelte
git show 1b2c5bd:packages/ui/src/InsideCity.svelte
git show 1b2c5bd:packages/ui/src/PotionPanel.svelte
git show 1b2c5bd:packages/ui/src/CharacterProfile.svelte
git show 1b2c5bd:packages/ui/src/CharacterLifeCharacters.svelte
git show 1b2c5bd:packages/ui/src/SoloWeekReport.svelte
git show 1b2c5bd:packages/ui/src/TitleScreen.svelte
git show 1b2c5bd:packages/ui/src/OptionsDialog.svelte
git diff c840dd6 1b2c5bd -- packages/ui/src
git grep -n -E 'function (go|importLife|makeLifeWithNpcs)|life-shell|focus|report|Occurrences' 1b2c5bd -- tests/e2e/character-life-navigation.helpers.ts tests/e2e/smoke.spec.ts tests/e2e/title.spec.ts packages/ui/src/ErrorLog.svelte
git show 1b2c5bd:tests/e2e/first-download.spec.ts
git diff --check c840dd6 1b2c5bd
git grep -n -E 'smithy|town-market' 1b2c5bd -- 'packages/core/src/*build*' 'packages/core/src/*society*'
git grep -n -E 'notice|active|onkeydown' 1b2c5bd -- packages/ui/src/NpcSheet.svelte
git grep -n -E '(SoloWeekReport|CharacterCreation|CityFallen|MansionPanel|MarketPanel|WorkshopPanel|NpcSheet|EquipmentView|RolePicker)\.svelte' 1b2c5bd -- packages/ui/src ':!packages/ui/src/__tests__'
git grep -n -E 'occurrences|entry.code|<li|render' 1b2c5bd -- packages/ui/src/ErrorLog.svelte packages/ui/src/error-log.ts
git grep -n -A10 'function makeLifeWithNpcs' 1b2c5bd -- tests/e2e/character-life-navigation.helpers.ts
git show 1b2c5bd:packages/ui/src/OutsideCity.svelte
git diff --numstat c840dd6 1b2c5bd
git grep -n -A12 'advances society weeks' 1b2c5bd -- tests/e2e/smoke.spec.ts
git grep -n -E 'uiEpoch|report: Readonly|report = null|function selectTile|selectedId = id' 1b2c5bd -- packages/ui/src/TileManagement.svelte
git grep -n -E 'life-end-week|life-reports-heading' 1b2c5bd -- tests/e2e/character-life-navigation.spec.ts
git grep -n '^' 1b2c5bd -- packages/ui/src/OptionsDialog.svelte
```
