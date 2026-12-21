# E4a TASK-16 fix-1

Status: COMPLETE. Fix-1 is committed, fully verified and fast-forward pushed to the existing branch and PR #150.

Release: fd68499134665b4b169b35c7f0b6b739680902ab. Baseline: f10b82d57c34663c4caa4abffed76b2290cded10, tree bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3. Branch: feat/p7e-e4a-ntr-relationship. Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/150.

## Regression evidence before product edits

| Coverage | Actual RED result |
|---|---|
| Unit file | 31 total: 30 passed, only E4A_FIX1_CARD failed at its target |
| Card boundary control | Strangers permission row stayed Strangers and passed before the card failure |
| Browser batch | 110 total: 108 passed, 2 failed, no skipped/flaky/global errors |
| E4A_FIX1_FORM | Failed at both widths: selector expected count 0, actual count 1 |
| Moved E06 button checks | Passed at both widths while the sheet, Let go status and retained Talk action were visible |
| Form-open precondition | Passed at both widths before Let go |
| Strengthened E09 | Passed at both widths; 28 samples each, including two focused Relationship samples and one Back sample |

The discovered-Strangers unit assertion and the Continue/Cancel absence assertions were after the target failures, so they were not reached in RED. GREEN must exercise them. The full state export remains last in E06. Existing assertions retain their exact values; Date/Intimacy absence checks only moved to the visible sheet. Secret controls and all accessibility thresholds remain unchanged.

Raw evidence: red-unit.json, red-browser.json, RED-UNIT-AUDIT.json, RED-BROWSER-AUDIT.json and the runner e4a-fix1-red-* logs. RED.patch contains only the three test-file edits. All 55 browser artifacts are preserved in red-browser-artifacts/.

## Product fix

Confrontation text now checks disclosure before using the lane label, including Strangers; permission-row labels remain unchanged. The actions panel is keyed by npc.ntr.letGo so transient forms reset on the transition. Only npc-ntr-view.ts and NpcSheet.svelte were edited. NpcActionsPanel.svelte is untouched. PRODUCT-EDIT.json records byte hashes, BOM and preserved LF/CRLF endings. The one-time helper parsed and applied with exit 0.

GREEN typecheck exited 0 with Svelte 0 errors / 0 warnings; lint exited 0; the two focused unit files passed 39/39, including the complete new card case; build exited 0; focused browser passed 110/110, with zero failed/skipped/flaky/global errors. Both E06 cases now reach every new absence assertion and the final export equality. GREEN evidence is in green-unit.json, green-browser.json and green-browser-artifacts/.

Commit: 23e22cd02dc0015c4944e10e80686a2933f8fd60. Tree: 919ead50e5ced1819d3164f688499e1176b1efc4. One commit on top of f10b82d5, exactly 5 allowlisted paths, +57/-5; clean afterward. Commit message comes from ../../commit-message-fix1.txt (the exact approved file); ../runner/e4a-fix1-commit.txt records the message and commit. No NpcActionsPanel edit.

All seven gates exited 0 at the committed HEAD/tree, with a clean worktree before and after. Full unit suite: 4,826/4,826 in 213 files, including across60. Architecture tests: 154/154. GATES-SUMMARY.json records each command and exit; the exact log is ../runner/e4a-fix1-gates.txt. FIX.patch contains only fix-1; PR.patch contains the complete E4a branch changes. Both 1280 captures are retained here and in the parent delivery.

Full CI smoke passed 576/576 in 26.8 minutes, exit 0. First-download spec passed 11/11, exit 0; JS/CSS gzip is 209,716 B, strictly below 250,000 B. Regular push exited 0 and git ls-remote verified the tested HEAD. No new PR, force, timing run, stash, reset or clean occurred.

## Final delivery

Remote: `refs/heads/feat/p7e-e4a-ntr-relationship` at `23e22cd02dc0015c4944e10e80686a2933f8fd60`. The push log records the fast-forward `f10b82d5..23e22cd0`; the existing PR #150 was linked again immediately after push. No new PR was opened.

| Final check | Result |
|---|---|
| Typecheck / lint | Both exit 0; Svelte 0 errors and 0 warnings |
| Focused unit / browser | 39/39 and 110/110 |
| Gates | 7/7 exit 0; full unit 4,826/4,826 in 213 files; architecture 154/154 |
| Full CI smoke | 576/576, exit 0 |
| First-download spec | 11/11, exit 0; 209,716 B gzip |
| Push | Exit 0; remote equals tested HEAD |

Fix delta: **5 files, +57/-5**; `DIFF-STAT.txt` and `FIX.patch` contain it. Whole PR: **16 files, +856/-14**, 870 changed lines; `PR-DIFF-STAT.txt` and `PR.patch` contain the complete E4a change. No path was added to the approved allowlist. Commit message: `fix(ui): obscured card label, reset actions on let go, stronger E06/E09 (E4a TASK-16)`.

The runner checked the committed HEAD/tree and a clean worktree before and after gates and full smoke, and before push. Focused RED/GREEN ran before commit; the same cases are included in the committed unit and smoke suites. Raw runner logs are in `../runner/e4a-fix1-*.txt`. Raw focused reports, RED step results, metric files and failure traces are retained here. First-download files are `assets/index-BSjbNbTN.js` and `assets/index-DoJjWli4.css`; the exact annotation and JSON report are retained.

Both required 1280 captures are kept in this folder and the parent delivery:
- `C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/fix1/npc-ntr-relationship-1280.png`
- `C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/fix1/npc-ntr-boundaries-1280.png`

Delivery: `C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/`, with current fix evidence in `fix1/`. `RESULTS.json` gives machine-readable final results. SHA256SUMS.txt files cover fix1/, delivery/ and the parent draft folder. Earlier f10b82d5 top-level reports and patches are preserved in `../before-fix1/`; earlier RED and released HOLD evidence remains intact. The assigned worktree is retained for Orchestrator re-review. Relay p7e-e4a/ add/overwrite only.

Model: gpt-6.1-sol; effort: xhigh. No independent re-review verdict is claimed by this implementation delivery.
