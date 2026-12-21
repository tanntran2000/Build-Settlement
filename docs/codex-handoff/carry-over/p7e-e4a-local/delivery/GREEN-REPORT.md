# E4a GREEN delivery

Status: **HOLD at the focused browser step**. The runner exited 1. No fix, rerun, commit or push followed.

Release: f8bb8b4e313d3f39a186fdaf5adbfb68fdfe4057, with the relay's corrections: GREEN uses the runner's run kind, and commit reads commit-message.txt. The later relay clarifies that exploratory read/search errors do not trigger release HOLD.

Base HEAD: f2f0227d15939bf5ff252e469b48282f17339d89.
Base tree: df062e6d5118213d96fb3c999c4e23c7f9d64862.
Branch: feat/p7e-e4a-ntr-relationship.
Model: gpt-6.1-sol; effort: xhigh.

## Change

Adds the read-only NTR view, Relationship tab, Live/Core cards, warning choices, retained Peek scene, confrontation answers, Boundaries grid and Let her go confirmation. The existing command callback supplies expectedRevision. Report context travels through the three parents using type-only imports; product UI remains inside the lazy NPC sheet. Date and Intimacy are omitted after Let go. Frozen RED assertions are unchanged.

## Verification

| Phase | Result | Evidence |
|---|---|---|
| Release pins and frozen RED | Passed; eight hashes match, nothing staged | GREEN-PREFLIGHT.json |
| Typecheck | Exit 0; Svelte 0 errors, 0 warnings | runner/e4a-green-typecheck.txt |
| Lint | Exit 0 | runner/e4a-green-lint.txt |
| Focused unit | 38/38 passed; 0 failed/skipped | green-vitest.json; runner/e4a-green-unit.txt |
| Browser prerequisite build | Exit 0 | runner/e4a-green-build.txt |
| Focused browser | Exit 1; 110 total, 94 passed, 16 failed, 0 skipped/flaky | green-playwright.json; runner/e4a-green-e2e.txt |

Browser duration: 345,779.227 ms (5.76 minutes), started 2026-12-21T08:25:47.784Z. Runner stopped at 2026-12-21T08:31:33.608Z and wrote runner/HOLD.txt. All 88 existing browser cases passed. The 22 new NTR cases gave 6 passes and 16 failures. There were no global browser errors.

## Failures and required release

Fourteen failures are UI assertions after the frozen helper exportLife() switches destination to Session. Its source at tests/e2e/character-life-navigation.helpers.ts begins with `await go(page, 'session')` and returns without restoring Characters. The new cases then query controls in the hidden Relationship tab: E02, E05, four E07 variants and E08, at both sizes. The real export state comparisons before those missing-control assertions pass. A missing navigation precondition is implicated; no test assertion or helper has been edited to resolve it.

Two failures are E06 at tests/e2e/npc-ntr.spec.ts:99:146, during the dialog's forward Tab loop: containment expected true, received false. The component currently relies on native dialog focus handling. Explicit Tab/Shift+Tab containment needs a product fix and re-verification on release.

Exact unabridged command stdout, stderr, failure excerpts, call logs and exit code are in runner/e4a-green-e2e.txt. All 16 error objects and locations are in GREEN-BROWSER-AUDIT.json; the raw browser report is green-playwright.json. Error contexts and traces are preserved under browser-artifacts/test-results/.

Requested release: repair the dialog focus handling in the approved product path, and resolve the missing post-export navigation preconditions under the frozen-test policy. Then use new runner labels. No such repair or test edit has been attempted after this HOLD.

## Diff and unpublished state

HEAD remains f2f0227d15939bf5ff252e469b48282f17339d89; tree remains df062e6d5118213d96fb3c999c4e23c7f9d64862. There is no E4a commit.

Sixteen allowlisted files are changed: 790 additions and 13 deletions, including new files; 803 changed lines. Ordinary tracked-only git diff --stat reports 10 files, 41 insertions and 13 deletions. The six new files have 749 lines total:

| New path | Lines |
|---|---:|
| packages/ui/src/NpcBoundariesGrid.svelte | 45 |
| packages/ui/src/NpcRelationshipTab.svelte | 167 |
| packages/ui/src/npc-ntr-view.ts | 76 |
| packages/ui/src/__tests__/npc-ntr-view.test.ts | 208 |
| tests/e2e/npc-ntr.helpers.ts | 114 |
| tests/e2e/npc-ntr.spec.ts | 139 |

GREEN-DIFF-STAT.txt contains the exact tracked stat and new-file counts. GREEN.patch contains all tracked changes and the six new files, for reproduction at the base. Existing product BOM/line-ending metadata and base blobs are in ../GREEN-EDITS-WRITTEN.json. Frozen RED files were not touched by implementation.

## Remaining release steps

Commit, gates, full smoke, first-download size and push were not run. First-download bytes are therefore unmeasured. No remote ref was pushed; the intended branch remains refs/heads/feat/p7e-e4a-ntr-relationship. No timing run, force operation, stash, reset, clean, PR or further cleanup occurred.

The captured 1280 Relationship screenshot is delivery/npc-ntr-relationship-1280.png (absolute path C:/Users/ADMIN/.t3/local-drafts/p7e-e4a/delivery/npc-ntr-relationship-1280.png). It was visually inspected: text, Live/Core cards and controls are visible, with no overflow in the captured panel. The Boundaries screenshot was not reached because E05 failed before its capture; no substitute was fabricated.

## Evidence retention

Accepted RED evidence is in red-accepted/. The old runner HOLD and both released pre-implementation holds are retained in runner/released/. The completed RED archival moves and author-green.cjs transition must not be repeated. Earlier E3 cleanup results remain in red-accepted/RED-REPORT.md: 236,612,743 logical file bytes reclaimed; dangling junctions left alone.

Structural inspection used codebase-memory Tier 2 on the haven-e4a index (generation 2026-12-21T08:17:48Z), with exact-path coverage checks. Tests are excluded from the graph, so their current sources were read directly. No completeness claim rests on graph coverage alone.
