# HEADROOM-01 — Step 0 HOLD 1 (partial)

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. Base HEAD: ca6afd9410df451b68a6904d62a14ff9e5c6b85d. Tree: 5ee600386e3f92b593e396980b17987d97cb63dc. This is a partial failure checkpoint, not the completed Step 0 inventory or a GREEN release.

## 0. Owner decisions required

1. **Runner HOLD release.** A: release the HOLD for a fresh read, confirmation that tracked files are unchanged, one smaller draft edit, measurement, cleanup and completion of Step 0 (recommended). B: leave this partial checkpoint for Claude to complete. The shared runner writes HOLD.txt on a failing phase and refuses further commands until release; no retry was attempted.
2. **Helper dependency, WP §3.** A: move signedMilli with homeRobberyReportText into report-labels.ts and import that helper back into report-letters.ts (recommended). B: retain the old helper and copy its three-line body privately into report-labels.ts. The proposed new file also needs the private robberyOutcomeText map, the HomeRobberyReport type and formatMilli. No gameplay helper or simulation change is needed.
3. **Display prop, WP §4 item 3.** A: retain locked as a display-only SoloWeekReport prop and remove only onnextweek with the button (recommended). B: move the two previous-report paragraphs elsewhere, requiring a larger markup change. SoloWeekReport.svelte:32 still uses locked for “Previous report · Planning is active.” and the planning-week text.
4. **Selector scope.** A: add tests/e2e/ledger.spec.ts, tests/e2e/items.spec.ts and tests/e2e/mansion-needs.spec.ts for narrow button-location changes (recommended). B: move the entire report region to an eager wrapper, a larger product DOM change. The three files currently find Plan next week inside the report component; ledger also pins its last child to BUTTON. Letter-order, content and state assertions should remain unchanged, and the last-child assertion can keep BUTTON by inspecting the eager reports destination instead.

## 1. Failure and cleanup

run:step0-draft-letters failed with child exit 1 / runner exit 1 at 2026-12-11T09:37:40.498Z. First diagnostic: `Expected one exact moved block.` The precondition checks all extracted blocks before any WriteAllText call, so this command did not modify report-letters.ts. The PowerShell block-array construction must be re-read and simplified after release; no cause is asserted without verification.

The only successful source write before the failure created the new untracked packages/ui/src/report-labels.ts for the throwaway measurement. Its exact proposed text is retained as delivery/step0/draft-report-labels.ts. The newly created source file was removed with the file-edit tool as explicitly authorized by the cleanup requirement. No tracked source file was changed, no restore was needed, and no commit, branch switch, push, PR, merge, stash, reset or clean occurred. A final git status cannot be run through the blocked runner; its last actual git status was empty, and the runner's failure header still records base HEAD ca6afd9. Final clean-worktree verification remains required after release; no unexecuted verification is claimed.

All commands after the bootstrap file/hash inspection used run:<label>. That initial inspection was direct PowerShell, a process deviation disclosed here; it changed no file. The first nested PowerShell read used its default output encoding and displayed mojibake in the log. step0-primary re-read the full WP and AGENTS.md with UTF-8 console output; the binding file itself was never modified and its supplied SHA-256 matched.

## 2. Completed base measurement

run:step0-base-build passed, child/runner exit 0/0. run:step0-base-measure passed 0/0, using the exact first-download.spec.ts:15–26 selection: module script, modulepreload and stylesheet URLs from dist/index.html, with gzipSync default options for each file. No server was started. The measurement was an inline Node command, not a new wrapper file.

| Asset | Raw bytes | Default gzip bytes |
|---|---:|---:|
| assets/index-BcRHlIj-.js | 605234 | 193480 |
| assets/index-D5RZr5EX.css | 32599 | 6643 |
| Total | 637833 | **200123** |

Headroom under temporary 200250 cap: 127 B. The restored target is 200000 B, so the base is 123 B over that target. This fresh base measurement differs by 3 B from the supplied prior 200126 B measurement; it is the actual ca6afd9 build result. Raw data and index.html are delivery/step0/base-measurement.json and base-index.html. Draft build, draft chunk size and saving are NOT MEASURED because the runner stopped before a complete draft existed.

## 3. Verified findings and remaining work

- R-033 Correction 3 was read with git show d35f4870: SoloWeekReport stayed eager because a cached failed dynamic import trapped Plan next week. Its next-week control must now remain eager independently of report load success.
- report-letters.ts:87–89 defines signedMilli; :268–273 defines the robbery outcome map and function; :289–290 defines the two interaction maps. homeRobberyReportText calls signedMilli and formatMilli. The interaction maps have no helper dependency.
- TileManagement.svelte:319–321 mounts SoloWeekReport and passes locked/onnextweek. SoloWeekReport.svelte:169 owns the exact ledger-wax button with aria-disabled={!locked} and event.detail < 2. The nextLifeWeek function at TileManagement.svelte:136–149 independently guards report phase and performs the command/autosave.
- CharacterLifeShell.svelte:153–164 renders every destination snippet and hides inactive destinations. Replacing a static import with LazyPanel alone would still request the report at startup. The draft must gate its first mount on the reports destination, then retain it after first opening to preserve Details state and avoid repeat failed-import attempts.
- Current report focus lookups point to the eager shell heading life-reports-heading (TileManagement.svelte:130, :163–167), not the inner SoloWeekReport heading. The final packet still needs the full focus matrix and a precise held-load RED contract using exact saved-element equality and no body exception.
- Direct moved-name importers found: CharacterLifeShell.svelte:13, NpcActionsPanel.svelte:6, TileManagement.svelte:12. Current unit imports use report rendering functions, not the three moved names. The exhaustive root scan and remaining test inventory are not yet complete.
- Narrow selector pins: ledger.spec.ts:69, :70, :117–119; items.spec.ts:216; mansion-needs.spec.ts:23. Their report-content assertions must not be weakened.
- Codebase-memory was checked first. Its assigned-checkout index is stale (2026-12-08; not watched), so current source reads and git grep are authoritative. CodeGraph is absent.

Remaining requested work: complete throwaway draft/build/measurement and patch, actual restoration/status proof, exhaustive imports/exports and focus references, failure/log-once contract, exact test/byte inventory, final allowlist and RED test names/assertions/predicted failures. No RED test, functional pass, saving, or full Step 0 completion is claimed.

## 4. Evidence

Binding WP SHA-256: 467a3c4c081783651f2603b757661b75d72f6d15ff90a84de3e3dc6f3c1c2f53. Runner SHA-256: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. Config SHA-256: ebef1499bec45d6879c5b0cd850c23d8852e610a98ffc470bb6b7d098d937da0. No runner/config edit occurred. The runner logs, HOLD.txt, base-byte-inventory.json and measurement files are retained under delivery/. SHA256SUMS.txt is explicitly partial until the runner is released for the final folder-tree hash pass.
