VERDICT: FAIL

# R-033 independent review, round 1

Astra · 2026-12-05 · `tanntran2000/Build-Settlement` · `perf/r033-first-download`

Reviewed head `5ea6aa064fecab2616e6bf2aacf7060798983997`, tree `d57faa1308a4d0c672d42d04d73f47074a90eb5a`, against main `c840dd6ac433c7ee9969a8adaa0b061c8beab8c3`. The parent chain runs from that base through `06515d0` and `4f841ed` to the reviewed head. The binding WP and design were read at `c08a42310451b5b4222bdb14f80235e3b4e98db4`. WP lines 144–153 record the owner's decisions to keep OptionsDialog and AcquisitionPanel static. Source references below are at the reviewed head. UI filenames are relative to `packages/ui/src/`.

## Findings by severity

1. **P1 — Reopening Report after a transient load failure leaves the week locked.** If the first SoloWeekReport load rejects, visit City and then Report again. `TileManagement.svelte:33–35,321–325` keeps `reportsSeen` true. `CharacterLifeShell.svelte:141,146,155` changes the section's visibility and keeps its content mounted. The same wrapper stays in its catch branch. Its await expression depends only on the unchanged loader, and neither navigation nor the error view calls `load()` again (`LazyPanel.svelte:3–15`). Once End Week succeeds, the player needs the action inside the missing panel to return to planning (`TileManagement.svelte:58,120–138,323,334`, `SoloWeekReport.svelte:163`). Clearing `pending` in `lazy-panel.ts:22–28` is sufficient only when a caller actually retries. This violates WP Review Focus 2, line 56. On a return to Report, retry a failed instance while preserving the state of a successfully loaded report. The acceptance case is one transient failure, a departure and return without page reload, the resolved week's report and a working Plan next week action, with one logged occurrence for the failed attempt.

2. **P2 — A failed first load can strand the player on either full-screen route.** Character Creation replaces the title with a heading and the wrapper. Its Cancel callback is reachable only from inside the downloaded component (`CharacterLifeApp.svelte:65–72`, `CharacterCreation.svelte:177–178`). On the fallen route, the only New Game button also lives inside the downloaded component (`TileManagement.svelte:269–272`, `CityFallen.svelte:6–8`). The shared catch branch offers only an alert (`LazyPanel.svelte:14–15`). A failed chunk on either route leaves no in-app control to retry or leave that screen. Provide a recovery action the player can reach while the chunk is unavailable.

3. **P2 — The failure smoke can pass even if End Week stops working.** Test 5 opens Report before clicking End Week, then checks only that Plan next week is visible (`tests/e2e/first-download.spec.ts:90–92`). That button is already visible in planning, with `aria-disabled` set, outside the report conditional (`SoloWeekReport.svelte:160–163`). The same assertion succeeds if End Week does nothing. Assert the heading for the week just resolved or the transition to an enabled Plan next week, as distinct from visibility. The failure message and log assertions at lines 80–89 still exercise a real failure.

4. **P2 — The start-up assertion catches unlisted requests but admits a preloaded lazy panel.** Test 2 compares two independently collected sets, so an extra request for a lazy file absent from the HTML fails the test. But a modulepreload for MansionPanel in the HTML would put that chunk in both sets (`tests/e2e/first-download.spec.ts:14–20,24–30,50–52`). If the total stays under budget, test 1 also passes. Test 3 uses the cumulative request set, so line 62 would accept that start-up request as evidence of an on-open fetch (lines 55–62). This is a gap in the test contract, not an observed fetch at this head. Assert that the nine panel JS chunks are absent from the pre-action set. For each panel exercised by an on-open check, establish its absence before the action and observe its request afterwards.

## Review Focus 1–5

| Focus | Result at head | Evidence |
| --- | --- | --- |
| 1. Keyed remount | Holds | The Mansion wrapper remains inside the original key at `CharacterLifeCity.svelte:162`. Success sets the component before resolving at `lazy-panel.ts:15–21`. A new wrapper reads it synchronously and takes the component branch before the await block at `LazyPanel.svelte:4–10`. Acquisition mounts directly inside its key at `InsideCity.svelte:60–63`. |
| 2. Retry and log | Fails for Report | One rejection handler records one occurrence per shared attempt at `lazy-panel.ts:18–28`. The unit case calls the loader a second time explicitly at `__tests__/lazy-panel.test.ts:23–36`. The production reopen path in finding 1 never makes that call. The browser failure case at `tests/e2e/first-download.spec.ts:79–92` aborts Mansion and navigates elsewhere. |
| 3. Report after End Week | Holds on successful load | The dispatcher result supplies the report at `TileManagement.svelte:102–108`. A successful non-fallen End Week selects reports and focuses the static destination heading at lines 120–135. The seen flag opens the wrapper, which receives the current report at lines 321–325. `SoloWeekReport.svelte:21–29` renders the resolved week. `tests/e2e/smoke.spec.ts:39–40` checks content and the specific week heading. |
| 4. Start-up requests | Normal start-up path is guarded; test 2 has the gap in finding 4 | `lazy-panel.ts:33–41` declares nine deferred imports. Entry starts on the title at `CharacterLifeApp.svelte:11,65–72`. The game starts at City with forest-1 selected and Report unseen at `TileManagement.svelte:27,33–35`. The character view defaults to the player and Description at `CharacterLifeCharacters.svelte:17,126`. The listener is attached before navigation, the helper imports a real session and awaits the visible shell, and test 2 waits for networkidle then compares exact sorted filenames (`tests/e2e/first-download.spec.ts:24–41,50–52`, `tests/e2e/character-life-navigation.helpers.ts:146–154`). This exercises the title-to-game path via checkpoint import. |
| 5. Options first open | Holds | Static imports, open controls and direct mounts appear at `TitleScreen.svelte:3,44,51` and `CharacterLifeShell.svelte:10,128,193`. The bound dialog and tick-to-showModal path remain at `OptionsDialog.svelte:12,22`. All three files have an empty base-to-head diff. `tests/e2e/title.spec.ts:6–9,63` exercises modal opening and focus restoration. |

## HOLD 4 focus audit and all ten mount sites

No caller was found trying to focus, scroll to, query or use a bound element **inside any of the nine chunks before it loads**. The following table also records the base-to-head prop comparison. Each callback and snippet listed retains its original value or expression.

| Lazy component and head mount | Immediate focus or element access | Forwarded props |
| --- | --- | --- |
| SoloWeekReport · `TileManagement.svelte:323` | End Week focuses the shell's heading at `TileManagement.svelte:131–132`, defined at `CharacterLifeShell.svelte:137`. The robbery focus at shell line 78 targets `HomeRobberyCard.svelte:19` in the separately rendered urgent letter. | report, difficulty, npcs, planningWeek, locked, onnextweek |
| MansionPanel · `CharacterLifeCity.svelte:162` | Tile activation uses the existing management heading at lines 72–74,103. The Mansion's own bound heading is focused after an in-panel move at `MansionPanel.svelte:26–37`. The management-error scroll uses its own paragraph at `CharacterLifeCity.svelte:90–93,158`. | session, city, npcs, player, locked, managementError, oncommand, onopenreports |
| MarketPanel · `InsideCity.svelte:56–57` | Same management-heading path. The market's controls and local ARIA description live in `MarketPanel.svelte:22–25`; opening it performs no lookup into them. | state, purse, locked, managementError, oncommand |
| WorkshopPanel · `InsideCity.svelte:59` and `PotionPanel.svelte:42` | Smithy uses the city heading. Brew keyboard navigation targets the already-mounted potion tab bar at `PotionPanel.svelte:26–33`. The workshop's own tick, opener and fallback button lookup follow an in-panel command at `WorkshopPanel.svelte:29–37,46`. | Both sites retain session, state, npcs, purse, tileId, locked, managementError, oncommand. Smithy passes selectedId as tileId and Brew passes tileId. |
| NpcSheet · `CharacterProfile.svelte:82` | Profile navigation focuses its own bound tabs at lines 39–51. The sheet's keyboard handler uses sheet-owned tab buttons after mount at `NpcSheet.svelte:22–33,41–52`. | npc, age, description and notice snippets |
| EquipmentView · `CharacterLifeCharacters.svelte:138` | Inventory is rendered by the profile area at `CharacterProfile.svelte:83–84`. The equipment dialog opens from a mounted item action and restores focus on close at `EquipmentView.svelte:22–31,74`. | session, characterId, locked, onapply |
| RolePicker · `CharacterLifeCharacters.svelte:130` | Open Work looks up the static post select or profile tab at `TileManagement.svelte:157–163`, owned by `CharacterLifeCharacters.svelte:158–159` and `CharacterProfile.svelte:50`. The role select consumes its own change event at `RolePicker.svelte:15–19,24–26`. | city, npcs, npc, locked, onassign. The added callback parameter type is erased at runtime. |
| CharacterCreation · `CharacterLifeApp.svelte:69` | New Game switches screen at line 35. The creation form uses its tab refs from the keyboard handler at `CharacterCreation.svelte:33–38,80–81`. | oncreate, oncancel |
| CityFallen · `TileManagement.svelte:270` | The fallen branch at lines 125–129 returns before report-heading focus. The fallen screen binds its button directly to the callback at `CityFallen.svelte:8`. | fallCause, weeks, onnewgame |

The immediate id lookup that motivated HOLD 4 still runs at `CharacterLifeCity.svelte:72–74`. Its target is the statically mounted `AcquisitionPanel.svelte:57` via `InsideCity.svelte:4,60–63`. No new lookup changes that behavior.

## Loader, scope and budget

- **D4/D5.** `lazy-panel.ts:10–29` keeps one cache and one pending promise per exported loader. Concurrent callers receive that same promise, success sets the cache, and rejection clears pending before recording and rethrowing. The three unit cases check reuse, retry and promise identity at `__tests__/lazy-panel.test.ts:12–20,23–36,39–52`. There is one catalog definition at `error-log.ts:7` and one production recording site at `lazy-panel.ts:24`. `LazyPanel.svelte:3,8,13` consumes only panel and spreads `$$restProps` on both render paths. All ten original sites use ordinary props, including callback and snippet props. None uses a legacy component event listener or a component binding that needs forwarding.
- **LAW-01/02/08 and D6.** The diff contains 13 allowlisted paths, 241 insertions and 22 deletions, all under UI source and e2e tests. No changes to core, simulation, persistence, content, fixtures, CI, .github, configuration, build tooling or dependencies. No existing test deletion, skip, timeout increase or assertion weakening. The sole existing test edit is `tests/e2e/error-log.spec.ts:26–43,92–99`. A chunk with zero marker matches is fulfilled unchanged. A matched chunk still requires exactly one matching declaration and a valid argument. The test counts patched files and asserts exactly one before the original log, rendering and redaction checks. The full diff passed the Git whitespace check (exit 0).
- **D1.** `tests/e2e/first-download.spec.ts:7,10–21,44–47` reads the built index and counts its emitted /assets/ JS and CSS module script, modulepreload and stylesheet tags. Each file is compressed separately with Node's default gzipSync options. The assertion is strictly less than 200,000 bytes. The SHA-256 of the spec text from the head blob matches Correction 1: `4cd0b79e35884069e32618597e63ac7bc29bd5a650c92be8b2e31a4011afae7b`.
- **P3 — Limits of the remaining assertions.** Test 1 in isolation accepts an empty parsed file list as zero bytes; the nonempty browser traffic and equality in test 2 guard the current build. Test 4 at `tests/e2e/first-download.spec.ts:69–76` correctly checks that a CharacterCreation request appears only after New Game. Its immediate zero-error assertion can run while the response is pending. A visible creation-form assertion would establish successful rendering. Test 3 positively checks rendered Mansion and Options content at lines 61–65. Tests 3 and 4 exercise selected routes rather than all nine loaders individually.

The brief reports 176,635 B gzip at head versus 205,794 B at base, gates 1–7 at exit 0, 3,719 unit tests and 474 passing smoke tests. These are Builder results. This independent review inspected committed objects only. The green totals are compatible with the failure paths above.

## Git commands run

The commands below use PowerShell quoting. Two grep probes returned exit 1 (no match): the basic-regex InsideCity probe with “source”, and the “const views” probe. The follow-up extended-regex query located the static Acquisition mount. The remaining Git commands exited 0, including the empty diff of the four static files.

```powershell
git show c08a42310451b5b4222bdb14f80235e3b4e98db4:docs/superpowers/plans/2026-12-04-r033-first-download.md
git show c08a42310451b5b4222bdb14f80235e3b4e98db4:docs/superpowers/specs/2026-12-04-r033-code-split-design.md
git show -s --format='%H %T %P' c840dd6 06515d0 4f841ed 5ea6aa0
git diff --stat c840dd6 5ea6aa0
git diff -U2 c840dd6 5ea6aa0 -- packages/ui/src tests/e2e/error-log.spec.ts
git grep -n '^' 5ea6aa0 -- tests/e2e/first-download.spec.ts
git grep -n -E 'focus|scrollIntoView|querySelector|getElementById|bind:this|await tick|onMount|autofocus' 5ea6aa0 -- 'packages/ui/src/*.svelte'
git grep -n -E 'function importLife|function go\(|toBeVisible|goto\(|reload\(' 5ea6aa0 -- tests/e2e/character-life-navigation.helpers.ts
git grep -n -E 'destination|reports\(|report =|advance|onendweek|uiEpoch|setArea|activeWindow' 5ea6aa0 -- packages/ui/src/TileManagement.svelte packages/ui/src/CharacterLifeShell.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/CharacterLifeShell.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/CharacterProfile.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/CharacterLifeCharacters.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/CharacterLifeApp.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/NpcSheet.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/MansionPanel.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/OptionsDialog.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/MarketPanel.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/RolePicker.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/CityFallen.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/SoloWeekReport.svelte
git grep -n '^' 5ea6aa0 -- packages/ui/src/TileManagement.svelte
git grep -n -E 'document\.(getElementById|querySelector)|scrollIntoView|\.focus\(' 5ea6aa0 -- 'packages/ui/src/*.ts' ':!packages/ui/src/__tests__'
git grep -n -E 'OptionsDialog|newGame|life-end-week|formatLifeWeek|Plan next week|loading' 5ea6aa0 -- packages/ui/src/TitleScreen.svelte tests/e2e/smoke.spec.ts
git grep -n -E 'if report|:else|/if|Plan next week' 5ea6aa0 -- packages/ui/src/SoloWeekReport.svelte
git grep -n -E '(SoloWeekReport|MansionPanel|MarketPanel|WorkshopPanel|NpcSheet|EquipmentView|RolePicker|CharacterCreation|CityFallen)\.svelte|<LazyPanel' 5ea6aa0 -- packages/ui/src ':!packages/ui/src/__tests__'
git grep -n -A10 'function importLife' 5ea6aa0 -- tests/e2e/character-life-navigation.helpers.ts
git show 5ea6aa0:tests/e2e/first-download.spec.ts
git diff --check c840dd6 5ea6aa0
git diff c840dd6 5ea6aa0 -- packages/ui/src/CharacterLifeShell.svelte packages/ui/src/TitleScreen.svelte packages/ui/src/OptionsDialog.svelte packages/ui/src/AcquisitionPanel.svelte
git grep -n -E 'function record|PANEL_LOAD_FAILED|occurrences' 5ea6aa0 -- packages/ui/src/error-log.ts packages/ui/src/lazy-panel.ts
git grep -n -E 'ADVANCE|locked|nextLifeWeek|showModal\(' 5ea6aa0 -- packages/ui/src/TileManagement.svelte
git grep -n -E 'Content|name: .Options|ocus|dialog' 5ea6aa0 -- tests/e2e/title.spec.ts
git grep -n -E 'EQUIP|DESTROY|opener|cancelOrder|onkeydown|onTabKey|reveal' 5ea6aa0 -- packages/ui/src/CharacterLifeCity.svelte packages/ui/src/WorkshopPanel.svelte packages/ui/src/CharacterCreation.svelte
git grep -n -E '^## (Global Constraints|Decisions|File allowlist|Review Focus|Correction)|Reopen after|Hidden start-up|A panel that failed|OptionsDialog stays|AcquisitionPanel stays|v2 drops' c08a423 -- docs/superpowers/plans/2026-12-04-r033-first-download.md
git grep -n -E 'D1|Loophole|keeps running|Goals|Acceptance' c08a423 -- docs/superpowers/specs/2026-12-04-r033-code-split-design.md
git grep -n -A18 'async function endLifeWeek' 5ea6aa0 -- packages/ui/src/TileManagement.svelte
git grep -n -A6 'if \(source\)|{#if source}' 5ea6aa0 -- packages/ui/src/InsideCity.svelte
git grep -n -E 'selected =|requestedCharacterId =|active.*Buy|home-robbery-title|acquisition-panel-' 5ea6aa0 -- packages/ui/src/CharacterLifeCharacters.svelte packages/ui/src/PotionPanel.svelte packages/ui/src/AcquisitionPanel.svelte packages/ui/src/CharacterLifeShell.svelte
git grep -n -E 'AcquisitionPanel|source\}|selectedId.*town-market|smithy' 5ea6aa0 -- packages/ui/src/InsideCity.svelte
git grep -n -E 'oncancel|oncreate|Create character' 5ea6aa0 -- packages/ui/src/CharacterCreation.svelte
git grep -n -E 'home-robbery-title' 5ea6aa0 -- packages/ui/src
git grep -n -E 'END_WEEK|Plan next week|aria-disabled' 5ea6aa0 -- tests/e2e/error-log.spec.ts
git grep -n -A23 '{#snippet city()}' 5ea6aa0 -- packages/ui/src/TileManagement.svelte
git grep -n -A23 'const views' 5ea6aa0 -- packages/ui/src/CharacterLifeShell.svelte
git grep -n -A8 'function continueLocally' 5ea6aa0 -- packages/ui/src/CharacterLifeApp.svelte
git grep -n -E 'makeLifeWithNpcs|createCharacterLifeSession' 5ea6aa0 -- tests/e2e/character-life-navigation.helpers.ts
```
