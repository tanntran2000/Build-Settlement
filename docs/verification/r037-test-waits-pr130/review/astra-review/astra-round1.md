VERDICT: PASS

# R-037 independent review, round 1

Astra reviewed [PR #130](https://github.com/tanntran2000/Build-Settlement/pull/130) at `bc6d1e324bdc537e65184795d948f2b841503972`, tree `5eff3390c73319153171d5cdcb286860e9c56944`. Its only parent is the approved base `3de5dac125679599514bb741231efd5e9a8f2763`. The fetched branch and PR head agree. The binding WP was read in full from `ec326265aa1aad42fa8a27100e5e2d2c3c8df275`, including Correction 1.

## Findings by severity

**P1 and P2** — No findings.

**P3 — C.2 observes final focus only.** At `tests/e2e/first-download.spec.ts:313–320`, the revision must advance while the request is held. Focus is checked only after release and mount. An End Week regression that focused the eager shell heading during the hold and left it focused would pass. The neighboring test checks focus before release for the Report navigation button at lines 214–215 and 227–228. C.2 meets the approved final-focus assertion. This is a limit on the timing claim, with no change required for this WP.

## Acceptance evidence

| Item | Evidence at the reviewed head |
| --- | --- |
| LAW-01 and file integrity | The full-index diff contains exactly the three approved specs. Accessibility and ledger add the specified waits, with the single line split in A.2. Rejoining that line and omitting the additions leaves the base text. First-download appends after original line 257. Git reports base blob prefixes `afdae1a0`, `2dbbe8d6`, and `53cc2e0f` respectively for accessibility, ledger, and first-download. The CR/BOM scan across both commits returned no matches. Product files, workflows, dependency manifests, lockfiles, and existing assertions have no other diff. No timeout or retry was added or extended. |
| A.1 and A.2 | `tests/e2e/character-life-navigation-accessibility.spec.ts:21–24` waits for the resolved heading between keyboard End Week and summary enumeration. Lines 319–323 put the identical wait before the existing capture, then enumerate the summaries. The split preserves the order of the original watch, activation, and capture. |
| B | `tests/e2e/ledger.spec.ts:133–137` retains both preceding assertions and waits for the report region immediately before the original base line 135 fit check. The region also mounts for a week without a resolved report. |
| Mount signals | `tests/e2e/character-life-navigation.helpers.ts:264` selects the labelled region inside the report view. `packages/ui/src/SoloWeekReport.svelte:19–28,166` owns the region, its resolved heading, and the empty branch. `packages/ui/src/life-calendar.ts:4` supplies the “Week …” text. `packages/ui/src/LazyPanel.svelte:7–15` renders the component on success and displays separate loading/error text. The eager shell heading at `packages/ui/src/CharacterLifeShell.svelte:145` is a focus target. None of the added mount waits can succeed on that heading or on the loading/error shell. |
| C.1 | `tests/e2e/first-download.spec.ts:259–285` registers the chunk interception before keyboard navigation, waits for one request, opens Information, and positively checks dialog visibility and containment of the active element before release. After the named report region mounts, it checks one request, visible dialog, active element inside, and heading unfocused. If the page leaves focus outside the dialog, the containment check fails even if the heading itself is unfocused. Rechecking dialog visibility and the absence of the failure message are harmless additional checks. |
| C.2 | `tests/e2e/first-download.spec.ts:291–321` derives the successful END_WEEK oracle from the exported session's week and revision. It holds the same route, waits for one request, returns to City, activates End Week by keyboard, and requires the oracle revision **before** release. An action blocked or deferred until load completion fails at line 313. After the resolved heading mounts, the test requires the same revision, one request, Plan next week with `aria-disabled="false"`, and focus on the shell heading. The pre-release revision assertion strengthens the check. The oracle-success guard and absence-of-error assertion are harmless. |
| Request counting, cleanup, and race risk | `tests/e2e/first-download.spec.ts:264–272,278–287,302–310,313–323` increments the counter on every intercepted matching request, before awaiting release. A second network request observed by the post-mount count fails equality. The count measures network requests, not calls sharing a pending import. In each case the Promise constructor synchronously assigns its resolver, and calling it twice is harmless. A failed assertion inside the hold still runs the synchronous release in `finally`. The handler can then continue. Its page route and counter belong to that test's Playwright page fixture. No shared route or unresolved hold carries over. No additional flake identified in the current mount/focus path at `packages/ui/src/TileManagement.svelte:127–141,171–180,338–342`. |

## Execution evidence and status

The Builder report for the reviewed head records gates 1–7 at exit 0, 3,876/3,876 unit tests, 154/154 architecture tests and 506/506 full smoke tests (47.8 minutes). Targeted results were 16/16 accessibility, 8/8 ledger and 11/11 first-download. These are Builder results. This independent review ran object inspections and read-only GitHub GETs. At the review snapshot, [quality-gate](https://github.com/tanntran2000/Build-Settlement/actions/runs/48952407510/job/150562500446) was in progress and the [claude-review check](https://github.com/tanntran2000/Build-Settlement/actions/runs/48952407649/job/150562500447) had succeeded. The separately assigned Claude Tester re-run was reported in progress. This verdict covers the review only.

## Commands run

The initial search under root-level `src` and the explicit CR/BOM scan each returned exit 1 (no matches). The source search under `apps packages` found the implementation in `packages/ui/src`. All other commands below exited 0. Repeated reads are listed once.

```powershell
git fetch origin
git show ec326265aa1aad42fa8a27100e5e2d2c3c8df275:docs/superpowers/plans/2026-12-12-r037-test-waits.md
git diff --name-status 3de5dac125679599514bb741231efd5e9a8f2763 bc6d1e324bdc537e65184795d948f2b841503972
git cat-file -p bc6d1e324bdc537e65184795d948f2b841503972
git diff --no-ext-diff --full-index 3de5dac125679599514bb741231efd5e9a8f2763 bc6d1e324bdc537e65184795d948f2b841503972
git grep -n -E 'Weekly city report|life-reports-heading|SoloWeekReport' bc6d1e324bdc537e65184795d948f2b841503972 -- src
git show bc6d1e324bdc537e65184795d948f2b841503972:AGENTS.md
git grep -n -E 'Weekly city report|life-reports-heading|SoloWeekReport|Week .* report</' bc6d1e3 -- apps packages
git grep -n -E 'reportRegion|function go\(|function keyActivate|function exportLife|function startGame' bc6d1e3 -- tests/e2e
git grep -n '^' bc6d1e3 -- tests/e2e/first-download.spec.ts
git diff --check 3de5dac...bc6d1e3
Get-Content -Encoding UTF8 -LiteralPath 'C:/Users/Admin/.t3/local-drafts/r037/delivery/REPORT.md'
gh api repos/tanntran2000/Build-Settlement/commits/bc6d1e324bdc537e65184795d948f2b841503972/check-runs --jq '.check_runs[] | [.name,.status,.conclusion,.details_url] | @tsv'
git show bc6d1e3:packages/ui/src/TileManagement.svelte
git show bc6d1e3:packages/ui/src/LazyPanel.svelte
git show bc6d1e3:packages/ui/src/SoloWeekReport.svelte
git show bc6d1e3:packages/ui/src/lazy-panel.ts
git show bc6d1e3:tests/e2e/character-life-navigation.helpers.ts
git grep -n -E 'report-ready|focusReport|life-window-heading|data-life-view=|ReportDestination' bc6d1e3 -- packages/ui/src
gh api repos/tanntran2000/Build-Settlement/pulls/130 --jq '[.state,.base.ref,.base.sha,.head.ref,.head.sha] | @tsv'
git grep -n -P '(*UTF)^\x{FEFF}|\r' 3de5dac bc6d1e3 -- tests/e2e/character-life-navigation-accessibility.spec.ts tests/e2e/ledger.spec.ts tests/e2e/first-download.spec.ts
git show bc6d1e3:packages/ui/src/CharacterLifeShell.svelte
git show bc6d1e3:packages/ui/src/life-calendar.ts
git grep -n -E 'END_WEEK|revision:' bc6d1e3 -- packages/simulation/src/character-life-command.ts
git show --no-patch --format=%H origin/test/r037-lazy-report-waits origin/docs/r037-test-waits origin/main
git show bc6d1e3:tests/e2e/character-life-navigation-accessibility.spec.ts
git show bc6d1e3:tests/e2e/ledger.spec.ts
git grep -n -E 'focused|Focused' bc6d1e3 -- tests/e2e/first-download.spec.ts
git show bc6d1e3:tests/e2e/first-download.spec.ts
```
