# E4b r1 — RED HOLD, awaiting Orchestrator acceptance

Model: gpt-6.1-sol; effort: xhigh. Release: 87bba49131d93efa11b16beddf3431690b2ee9e6 on top of a6a18cd1.
Base and unchanged HEAD: a098d4d962e27c52c590fdae30a208ff6441e96b.
Tree: 919ead50e5ced1819d3164f688499e1176b1efc4.
Branch: feat/p7e-e4b-ntr-body-history.
Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b.
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/.

Result: all released r1 authoring corrections applied; compilation and lint pass; unit and browser RED fail only at E4B targets or intended changed pins. **No unexpected failure or unexpected pass.** RED is not accepted by this Builder; stop here for the Orchestrator's acceptance/release. No product edit, commit or push.

## Release and authoring repair

Before repair, verified the exact base, all eight original RED test hashes and an empty index. Preserved the previous handoff under hold-red-typecheck/. Moved only runner/HOLD.txt to runner/released/HOLD-e4b-red-typecheck.txt, as authorized. RELEASE-r1.json records the move; the original typecheck log remains untouched.

New helper: ../repair-red-r1.cjs; parsed and applied once under new labels e4b-author-r1-parse and e4b-author-r1. **author-red.cjs was not rerun.** RED-REPAIR-r1.json records the three changed test files and their byte hashes/EOL/BOM; RED-EDIT.json carries the final eight-file base-to-RED record.

The four named corrections are:

1. E4B_R02 uses exactly ['high Stress', 'sad', 'high Arousal'] and the matching exact closing line 'Rested: high Stress, sad, high Arousal.'.
2. npc-ntr.spec.ts imports the already-exported openBody.
3. Root cause of INVALID_STATE: ntrDateFixture set hobbies=['music']; isNpcLife at packages/core/src/world/npc-life.ts:58 requires exactly two distinct known hobbies. It now uses ['music','reading'], preserving the intended music match. Each actual BUILD checks planning, revision, week, unlocked ring, pending state, live validity and codec roundtrip, empty target, terrain and resources; then dispatches the real command and checks revision/building/result codec. Tavern worker assignment also remains a real command. No building or product state is fabricated for the browser controls.
4. E05 explicitly asserts E4B_TARGET: Body history tab is available before any tab walk. Its History and 18+ walks use the existing roving tab's keyboard Home/End/ArrowRight path; the existing History/adult expected values remain exact.

No other assertion was changed by r1. No threshold, timeout, retry or skip change, and no dependency, core, simulation, persistence, save, oracle, lockfile or product path edit.

## Actual execution

All commands below used the shared haven-run.cjs runner with the existing E4b config. HEAD/tree are logged on each command. RED tests intentionally returned child exit1; their red: runner phases returned0. GREEN-kind preparation used run:.

| Phase | Child exit | Runner exit | Actual result | Evidence under delivery/runner |
|---|---:|---:|---|---|
| e4b-red-typecheck-r1 | 0 | 0 | All workspace checks; Svelte0 errors/0 warnings | e4b-red-typecheck-r1.txt |
| e4b-red-lint-r1 | 0 | 0 | ESLint, max-warnings0 | e4b-red-lint-r1.txt |
| e4b-red-unit-r1 | 1 expected | 0 | **56 tests:14 failed,42 passed**,0 pending | e4b-red-unit-r1.txt |
| e4b-red-build-r1 | 0 | 0 | Normal production build | e4b-red-build-r1.txt |
| e4b-red-e2e-r1 | 1 expected | 0 | **138 tests:40 failed,98 passed**,0 skipped/flaky/global errors | e4b-red-e2e-r1.txt |

Browser command: CI=1 npm run test:smoke -- tests/e2e/npc-ntr.spec.ts tests/e2e/npc-sheet.spec.ts tests/e2e/npc-actions.spec.ts tests/e2e/npc-bonds.spec.ts --reporter=list,json. Used the normal TUF Chromium configuration; no cloud browser override or timeout edit. The mandatory pretest regression build also ran. Browser report duration579980.141ms (9.7 minutes); runner UTC11:56:27.074Z–12:06:12.510Z.

The original pre-edit focused baseline remains39/39, two files, exit0 (runner/e4b-baseline.txt); npm ci remains exit0 against the existing lockfile. No full gates, full smoke, standalone timing or first-download measurement was requested or run during RED.

## Failure classification — all cases covered

**r1/FAILURES.md lists all54 individual failures, with their viewport/title, classification, exact failure location and diagnostic.** r1/UNIT-CLASSIFICATION.json and r1/BROWSER-CLASSIFICATION.json include every passed and failed case; r1/unit.json and r1/browser.json retain raw diagnostics. Exact unabridged stdout/stderr are in the runner logs.

| Unit failure family | Class | Count | Actual failure |
|---|---|---:|---|
| E4B_B01–B07 | E4B target | 7 | npcBodyView export missing, explicit E4B_TARGET assertion at npc-ntr-view.test.ts:227 |
| E4B_R01, R02 | E4B target | 2 | NTR lines absent from exact grouping arrays, at316/325 |
| E4B_V01, V02 enabled=true/false | E4B target | 3 | Selected Brothel is not forwarded to availability guard, at335/340 |
| E4B_HISTORY | E4B target | 1 | Per-part counters still present in History, npc-sheet-view.test.ts:147 |
| Existing starting-past exact row | Intended changed pin | 1 | Hand outsider counter still present, npc-sheet-view.test.ts:63 |
| Unexpected failures/passes | Unexpected | **0** | — |

All42 unit controls pass, including the four new report-without-NTR/default-Tavern/pending/no-points controls and unchanged E4a tests.

| Browser failure family | Viewports | Class | Count | Actual failure |
|---|---|---|---:|---|
| E4B_E01–E05 | 1280,1600 | E4B target | 10 | Explicit missing Body history tab; E05 now fails at spec:209, not inside tabTo |
| E4B_REFLOW | 320,375 | E4B target | 2 | Explicit missing Body history tab |
| Existing bonds E09 extension | 1280,1600 | E4B target | 2 | Missing Body history tab after the existing controls' audit |
| E4B_E06,E07,E08 enabled=true/false,E09 | 1280,1600 | E4B target | 10 | Explicit missing Date venue picker; fixtures/real command preconditions completed first |
| E4B_E10 | 1280,1600 | E4B target | 2 | Exact emitted Rhea event missing under NPC report group at spec:263 |
| E4A_E01, actions jealousy E09, bonds sheet E01, sheet linked-keyboard test | 1280,1600 | Intended changed pin | 8 | Exact final six-tab list still has only five tabs |
| Bonds E08a Una row | 1280,1600 | Intended changed pin | 2 | Exact emitted Una warning missing before closing intent; dispatcher row pin passed first |
| Sheet measured accessibility | 1280,1600 | Intended changed pin | 2 | Body history tab absent at toBeFocused, sheet spec:345 |
| Sheet reflow loop | 320,375 | Intended changed pin | 2 | Body history tab absent at toBeFocused, sheet spec:390 |
| Unexpected failures/passes | All | Unexpected | **0** | — |

Totals: unit13 targets+1 pin; browser26 targets+14 pins. The raw Playwright report's stats.unexpected=40 is its normal name for failed expectedStatus=passed cases; every one is classified above as intentional RED. We did not mark tests as expected-to-fail to conceal them.

## Controls, preconditions and limits

All98 browser controls pass. The two new E4B_CONTROL cases pass at both widths (4/4): the exact existing Slum menu builds Brothel through real BUILD with full export parity, and a stored Brothel refusal survives codec/import and the existing Force path with exact state parity and Brothel history. Date E07's independent real Brothel dispatch/done/history/no-Tavern-bonus preconditions pass before the missing picker assertion. E09's independent paid Brothel-refusal precondition also passes before that assertion. No ReferenceError, INVALID_STATE setup failure,160-Tab reachability failure or failed control remains.

Existing bonds E09 records28 successful measurements at each desktop width before the new Body tab target: the original3 secret controls plus25 E4a visits, including enabled/blocked fixtures. The later Body/date controls are not yet auditable on the base; their new E09 code is not represented as passing. Both metrics files and every failure trace/error-context are preserved under r1/browser-artifacts/ (109 files), with r1/ATTACHMENT-MAP.json for source-to-delivery paths.

The new Body grid/details screenshot calls and deeper how/partner/navigation assertions are correctly gated by the missing tab on this base. **No Body grid/details1280 screenshot was captured during RED.** They remain for the later GREEN. Existing screenshots are retained as their actual surfaces, never relabeled as Body evidence.

## Final diff and retained state

**8 test files,413 insertions(+),15 deletions(-);428 changed lines.** RED.patch includes the complete unstaged base-to-r1 diff. DIFF-STAT.txt and r1/GIT-METADATA.json preserve exact paths/stat/status. All8 paths are in the accepted15-path subset; no new path is needed and the1,160-line full E4b estimate is unchanged. Nothing is staged. Product HEAD/tree remain the E4a merge above.

STEP0-CHECK.md, allowlist.json and ORACLE.json remain the accepted pins. Oracle w/lf SHA256010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834 is unchanged by r1. The only released move was the old HOLD file; nothing was deleted. E4a's worktree/branch and the current E4b worktree/branch remain in place. No product work, commit, push, PR, force, stash, reset, clean or new dependency.

Delivery SHA256SUMS.txt covers every delivery file except itself; the parent draft manifest is also refreshed. Old handoff and runner evidence remain preserved. The old author-red.cjs and its input templates are historical one-time inputs; do not rerun them. The final transferable source is RED.patch and its RED-EDIT.json record.

Next action under two minutes: relay p7e-e4b/ add/overwrite-only to docs/codex-handoff under carry-over/p7e-e4b-local/ for the Orchestrator's RED acceptance. Await the next release; do not begin GREEN.
