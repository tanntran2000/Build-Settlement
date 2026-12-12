VERDICT: PASS

# HEADROOM-01 · PR #129 · independent source review, round 1

Reviewer: Astra. Date: 2026-12-12. PR: https://github.com/tanntran2000/Build-Settlement/pull/129

Reviewed head `637e91d8433e29313df9f696353fa4f7f7f8ccea`, tree `02249d80bf3a28c91fc25aeaf55378b56f9d09d9`. Base `ca6afd9410df451b68a6904d62a14ff9e5c6b85d`, tree `5ee600386e3f92b593e396980b17987d97cb63dc`. The PR GET matched both commits. The parent chain is base → `380834ddfa930a41d5e0c0cd98a13a03daa2b3ea` → reviewed head. The binding WP is `b7e9701a7d6edda3401d6faff4c09c2a6d91e05d`, §§1–8 and Corrections 1–6. Step 0 §§0–10 were read with Correction 6 controlling the City opener.

## Findings

**P1 — None.** The source satisfies the corrected WP. The observations below concern test coverage or timing and require no expansion of this PR’s approved changes.

**P2 — Four ledger parity cases can sample an unmounted report.** `tests/e2e/ledger.spec.ts:82–85` clicks End Week and immediately uses `evaluateAll` for the letter IDs. Under a slow successful first load, the matching collection can still be empty and fail against the expected nonempty array. `packages/ui/src/LazyPanel.svelte:10–13` renders a status until the promise resolves. Step 0 §10 already identifies this timing risk. The Builder’s successful runs did not exhibit it. If a ledger test edit is separately authorized, await visibility of the existing report region before sampling it, retaining all order and state assertions. Correction 1 §4 permits locator-receiver changes only in this PR.

**P3 — A delayed mount can also mask the empty-state checks.** At `tests/e2e/ledger.spec.ts:67–70`, both zero-count assertions may pass during loading, and the relocated button can already satisfy its assertions. H003 independently awaits the mounted empty report at `tests/e2e/first-download.spec.ts:79–82`. If the ledger coverage is revisited, the same report-region visibility precondition makes the two zero counts meaningful.

**P3 — Scope of held-load coverage.** H005 drives progression and saving after rejection (`tests/e2e/first-download.spec.ts:127–151`), while H006–H009 hold the route in Planning (`:195–226`). They do not exercise advancing a resolved week or opening a modal while the response is still held. The command paths and focus guards below cover those paths by source inspection. The nine approved cases are present.

## Acceptance evidence

1. **Scope and bytes.** `git diff --name-status ca6afd9 637e91d` lists exactly the following 11 paths. No other path changed. All 21 extant base/head blobs, read by object ID from the raw Git diff, have zero CR bytes and no UTF-8 BOM. The new file is 1,157 bytes. `git diff --check` exited 0. No workflow, dependency manifest or lockfile, core, simulation, persistence, content, schema or save file changed.

```text
M	packages/ui/src/CharacterLifeShell.svelte
M	packages/ui/src/NpcActionsPanel.svelte
M	packages/ui/src/SoloWeekReport.svelte
M	packages/ui/src/TileManagement.svelte
M	packages/ui/src/lazy-panel.ts
A	packages/ui/src/report-labels.ts
M	packages/ui/src/report-letters.ts
M	tests/e2e/first-download.spec.ts
M	tests/e2e/items.spec.ts
M	tests/e2e/ledger.spec.ts
M	tests/e2e/mansion-needs.spec.ts
```

2. **Moved code and import boundary.** Raw bytes match for base `report-letters.ts:87–89` and head `report-labels.ts:4–6` after accounting for the new `export` keyword. Base `report-letters.ts:268–273` and `:289–290` match head `report-labels.ts:8–13` and `:15–16` exactly, including the Unicode minus and all display strings. The definition search found one definition of each name. `report-letters.ts:4` imports the four exports back. `CharacterLifeShell.svelte:13`, `NpcActionsPanel.svelte:6` and `TileManagement.svelte:13` now import the eager labels module. `TileManagement.svelte:12` imports the loader descriptor. `lazy-panel.ts:40` dynamically imports the component. `SoloWeekReport.svelte:5–7` owns the runtime imports of ReportLetter, report-letters and SocietyReport. `ReportLetter.svelte:3` is type-only. This is a source-level determination of reachability.

3. **Plan next week.** `TileManagement.svelte:342` has the original label, `ledger-wax` class, `aria-disabled={!locked}` and `event.detail < 2` guard. It calls `nextLifeWeek` directly, the same handler previously passed via `onnextweek`. Head `TileManagement.svelte:144–157` is byte-identical to base `:136–149`. The phase guard rejects repeat activation, and the eager button remains mounted across NEXT_WEEK without a focus call. `SoloWeekReport.svelte:15` and `:31` preserve `locked` solely for the two planning display lines. The callback, old button and its two dead style rules are the only removals there.

4. **Loading, focus and progression.** `TileManagement.svelte:49–55`, `:61` and `:338–342` implement first-open mounting and retain the same panel and promise while navigating. `CharacterLifeShell.svelte:153–164` hides the keyed sections and retains their contents. Both the component and the focus continuation use the same per-instance promise, including on rejection. `lazy-panel.ts:10–30` is byte-identical to base, so generic callers still log, clear pending and can retry. Here only the first call reaches that loader, yielding one `PANEL_LOAD_FAILED` for the reports area. `LazyPanel.svelte:10–15` displays the outcome.

   At `TileManagement.svelte:171–181`, focus is captured before the await. On fulfillment or rejection, after `tick()`, the destination, active window, revision, report identity and exact active-element identity must all match. There is no body exception. `CharacterLifeShell.svelte:54–68` sets the modal window before awaiting and manages modal focus. Options uses its own native modal (`OptionsDialog.svelte:12`), which takes focus inside the dialog. No report-completion path was found that can take focus out of an open modal. Head `TileManagement.svelte:182–186` equals base `:163–167` byte-for-byte. The robbery callback (`:291`) and City Open Report (`:327`) use that eager function, as Correction 6 specifies.

   `TileManagement.svelte:127–141` dispatches END_WEEK and changes destination before awaiting the report. Only focus and the subsequent ready announcement await loading. `:144–156` dispatches NEXT_WEEK independently, with the normal guarded autosave. The UI handles another End Week independently (`CharacterLifeShell.svelte:116`). The checkpoint lock at `TileManagement.svelte:62–65`, explicit save at `:248–255` and save control at `:353` depend on the game phase and session data. A pending or failed load adds no command or save lock.

5. **Test contract.** In `tests/e2e/first-download.spec.ts`, H001 (`:49–59`) enforces the strict 200,000 B cap, eight lazy chunks and two eager screens. The approved soft checks still fail the test on mismatch. H002 (`:62–66`) checks the exact startup set. H003 (`:68–83`) preserves Mansion checks and waits for actual report content after first open. H004 (`:85–102`) matches the base Mansion failure control byte-for-byte. H005 (`:104–193`) pins a positive `firstLoadRequests` at `:128–129`, requires exactly that count after the second End Week at `:188`, and checks the same single error entry, occurrence, state oracles, keyboard progression and explicit save with autosave off. H006–H009 (`:195–256`) run only at 1280 × 900, cover steady/control/body-success/body-failure focus, require `toBe(1)` at `:216` and `:242`, and release the route in `finally`. No timeout or retry configuration was added.

   The only changed lines in the three existing suites are `ledger.spec.ts:69,70,117,119`, `items.spec.ts:216` and `mansion-needs.spec.ts:23`. Only locator receivers changed. The last-child `BUTTON` check at `ledger.spec.ts:118` and all content, order and state expectations are intact.

## Execution provenance

The Builder’s GREEN report attributes gates 1–7 exit 0, 3,876/3,876 unit tests, 154/154 architecture tests, 504/504 smoke cases and 189,032 B gzip to the reviewed head (10,968 B under cap). Those are Builder measurements. This round used object reads and byte comparisons only. The exact-head GitHub check snapshot showed `quality-gate` in progress and `claude-review` successful. The independent Tester rerun was reported in progress at handoff. This verdict covers the independent source review and does not certify G5.

## Commands

The following source/evidence reads and GitHub GETs exited 0. Blob GETs returned base64, decoded in memory for byte comparisons. All Git source reads specified commits. The review draft was the sole file written.

```text
git fetch origin
git show b7e9701a7d6edda3401d6faff4c09c2a6d91e05d:docs/superpowers/plans/2026-12-11-headroom-01-report-on-demand.md
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/headroom-01/STEP0-HOLD.md' -Raw -Encoding UTF8
git diff --name-status ca6afd9 637e91d
git show -s --format='%H %T %P %s' 637e91d 380834d ca6afd9 b7e9701
gh api repos/tanntran2000/Build-Settlement/pulls/129 --jq '[.html_url,.head.sha,.base.sha,.state,.head.ref,.base.ref]'
git diff --no-ext-diff ca6afd9 637e91d -- packages/ui/src
git diff --no-ext-diff ca6afd9 637e91d -- tests/e2e
git show 637e91d:packages/ui/src/TileManagement.svelte
git show 637e91d:packages/ui/src/CharacterLifeShell.svelte
git show 637e91d:packages/ui/src/lazy-panel.ts
git show 637e91d:packages/ui/src/LazyPanel.svelte
git grep -n -E 'report-letters|SoloWeekReport|SocietyReport|ReportLetter\.svelte|report-labels' 637e91d -- packages/ui/src
Get-Content -LiteralPath 'C:/Users/Admin/.t3/local-drafts/headroom-01/delivery/GREEN-REPORT.md' -Raw -Encoding UTF8
git show 637e91d:tests/e2e/ledger.spec.ts
git show 637e91d:tests/e2e/first-download.spec.ts
git show 637e91d:packages/ui/src/OptionsDialog.svelte
git show ca6afd9:packages/ui/src/TileManagement.svelte
git diff --check ca6afd9 637e91d
git diff --raw --no-abbrev ca6afd9 637e91d
git show 637e91d:tests/e2e/character-life-navigation.helpers.ts
git show 637e91d:packages/ui/src/ledger-theme.css
git show 637e91d:AGENTS.md
gh api repos/tanntran2000/Build-Settlement/commits/637e91d8433e29313df9f696353fa4f7f7f8ccea/check-runs --jq '.check_runs[] | [.name,.status,.conclusion,.html_url]'
gh api repos/tanntran2000/Build-Settlement/git/blobs/bd7ce60c6eb7549a0bd8de1eab4757988443deee --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/d71889e01409cd47b9f71d8d13dc5b080d68ed58 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/fa350fc056c424a2b4a4e5a0596fd1a1f6eb39f6 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/a9b13cf02a88d8fb13aea4b1c9c3852b99e98a55 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/fe25c445cf3cfa5eaabdd0ef64421ceef51d5ebe --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/ad789f6172e5a290414d151abef28f26db9e67fa --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/a92d4ecb822885cf1a2a83fb5d242959101a1950 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/8629c689f8738a95fd4b76ad37dc2efcd99829f2 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/db8660d99d9b06c7dbd158d9415cce9c09428607 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/35a3b77aefe0dc0c947965148b4ad8035802f9a0 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/a745bcb8189776aebdb50d06fd7b636e9577829d --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/cf9842ec92460515d24a7e0ad8bb36ab65f4e938 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/f2150883a687f7cd8ab17ae075c9e9ad3a1e601e --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/f8eae41b4d6d6d5da91a0872cd9da8798b84c564 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/53cc2e0fb8cf8daa2980e5926e7e6dbe425e0dee --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/a20b89a4e4c012654a5f10ebe9d898715eea494f --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/9241b38645ea0f33ad7e4261a9429f11873f5575 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/ecc3d5fb226d915b6e9bac10ef5f46b8b414566d --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/b6537bf5a09ace7d99afd76ed624db7baa7833fb --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/667487da19c54e2ea6641dbc95971d135eec6599 --jq '.content'
gh api repos/tanntran2000/Build-Settlement/git/blobs/14ffc8d0e15d2f711766186d1431135bfbb4e45d --jq '.content'
git grep -n -E 'function signedMilli|const robberyOutcomeText|function homeRobberyReportText|const INTERACTION_(LABELS|OUTCOMES)' 637e91d -- packages/ui/src
git grep -n -E 'export async function go\(|export function reportRegion\(' 637e91d -- tests/e2e/character-life-navigation.helpers.ts
git grep -n -E 'locked|onnextweek' 637e91d -- packages/ui/src/SoloWeekReport.svelte
git diff --no-ext-diff 380834d 637e91d
Get-Item -LiteralPath 'C:/Users/Admin/.t3/local-drafts/headroom-01'
Test-Path -LiteralPath 'C:/Users/Admin/.t3/local-drafts/headroom-01/astra-review' -PathType Container
```

Artifact operations: wrote this requested UTF-8 draft and verified it using `Get-FileHash -Algorithm SHA256` and a first-line readback. The digest is returned to the requester.
