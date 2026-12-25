# P6-C C4 fix-1 and fix-1b execution ledger

Current status: HOLD for fix-1b after push exit 128. Local product commit 0af216d54d085cdbd114dfedc3a895fd422be8cc, tree 81c1c26251317edb4ceb01d0a7105c86363f14a0. Tests and gates passed; remote head not verified after the failed push. Earlier fix-1 completion follows. Product commit 7fb69833105a69a6965524c606439101d90bd6fd, tree f4054953c706d1f3f121b53da93155c8246d33fa, pushed immediately to feat/p6c-c4. All resumed checks passed. The original HOLD evidence below is preserved as history. Base d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce, tree a5d269c778130c73ba947c11421e6b0887dae69b. Reused initially clean p6c-c1 worktree and branch, equal to origin at start. No worktree or dependency installation needed.

Authority: Tân, “Duyệt sửa 6 lỗi C4”, Correction 11 at eed90b3bb5158751956c5600e83e644ca2ee27d3. Brief at 171857d45dd3c8fd9003cbe85a80afdbdf8b89bc; review TASK-46 at aef6ca501a30f834c98ea67ee0ae48fec500da3b. Correction 11 takes precedence over review suggestions. Delivery is this user-assigned local fix-1 directory, overriding the brief's relay destination.

## Step 0

Allowed product paths: items-view.ts, EquipmentView.svelte, npc-gift-view.ts, DrugStorePanel.svelte, NpcBodyMap.svelte, CharacterLifeShell.svelte, npc-body-map-view.ts, npc-descriptions.json, and npc-descriptions.ts only if needed for types. All paths are under packages/ui/src. Allowed tests: npc-gear-view.test.ts, npc-gift-view.test.ts and tests/e2e/npc-items.spec.ts.

git ls-tree origin/main returned no entries for those three test files. They were introduced by C4. Existing expectations to change: C4_V01 and V02 use instance-aware Alone text; C4_V05 adds the approved capped-wear third-week warning; C4_E01 distinguishes standalone inventory, worn line without chance and combined line with one shared chance. No assertion in a main test will change.

Source review confirms the six findings: definition-only gearPreview shares the old item's weeks; per-piece values hide caps/rounding and gag obedience; shelf index keys shift after splice; the hold explanation replaces the refusal; map Escape only checks the focused tooltip; third-week warning ignores wearCap.

Planned bounded fixes: instance-aware singleton gearWeek and one aggregate gearWeek line; stable shelf presentation rows reconciled with current offers and week, plus repeated-click guard; refusal and held note share a description; shell capture dismisses a visible Actions tip before map capture; third-week text branches on data-defined wearCap. No simulation, catalog numbers, state schema, component, dependency or unrelated refactor.

Tests first: C4_V16–V20 and C4_E13–E15, with the approved C4 expectation updates. RED is measured before any product edit. Independent review and full smoke remain assigned to the relay; no subagent or PR action is added.

## RED and implementation

RED measured on the two unit files: **8 failed / 12 passed (20)**, exit 1 (red.txt). Reasons: C4_V01/V02/V16 pass actual instances to the old definition-string API and fail at its missing definition; C4_V17 lacks allGearLine; C4_V05/V18 receive the old wear warning at 74; C4_V19 lacks stable shelf rows; C4_V20 proves the actual rendered description includes only the held note, omitting the command refusal.

Tests commit: de10e9313f3cd313fa187340b031efb682ced60e, tree a94276bb3ed535ec69dbfe49b3a21ea3b637f1b8, exact requested message. No product edits preceded this commit.

Eight product files changed, all allowed. No npc-descriptions.ts change was needed because the JSON text type is inferred. gearLine now calls gearWeek on the exact singleton instance, including gag obedience; allGearLine applies the real group caps/rounding and shared chance once. Equipment passes instances from inventory, storage and equipped rows.

drugShelfRows retains original row keys and Sold buttons while unsold definition/price pairs equal the game's shelf; week or tile changes and mismatched offers reset the presentation. Unsold rows compute current indexes; C4_V19 executes real purchases in third, first, last order. The panel ignores repeated pointer clicks, records the sold row after successful dispatch and restores heading focus. good.reason alone guards purchases; the held note supplements its description.

The shell capture handler consumes Escape for a rendered Actions tip unless a dialog is open. The body map yields to any rendered tooltip and to a consumed event. The third-week warning uses the data's wearCap. All copies match Correction 11.

First two-file GREEN: **20/20**, exit 0 (green-two.txt). These ran with product files unstaged; the following focused/gate runs record the complete staged candidate tree. No product failure or helper correction has occurred.

## Gated candidate

Candidate tree: 9384c008d18b5ecb1b3ef45f6f00b276858b83a8. Scope from d0071a2d: 11 files, +216/−47 (263 changed lines), exactly eight allowed product files and three C4-only tests. No main test assertion changed.

Nine focused files: **355/355**, exit 0 (green-nine.txt). Gates 1–7 ran in order, exit 0 each, with the full staged candidate also checked for whitespace. Architecture tests: 154/154. Full unit suite: **5,734/5,734 in 239 files**, matching 5,729 plus five named tests. Gate 7 produced the normal production UI build.

First application download: **232,868 B gzip < 250,000 B**, exit 0 (first-download.txt, first-download.json). Breakdown: production HTML 411 B, initial JavaScript 226,592 B, linked CSS 5,865 B. The method follows static imports/modulepreloads, compresses each response using Node's default gzip and excludes lazy chunks and fonts, as in the existing C4 measurement. Raw production-index.html and per-asset hashes are preserved with budget.cjs. No threshold changed.

The ONE browser run is limited to npc-items.spec.ts, items.spec.ts, npc-body.spec.ts, npc-actions.spec.ts and npc-sheet.spec.ts, with CI=1, --trace off and output in this fix's browser-results directory. The normal UI build already exists; the project's unchanged pretest builds its regression harness. No full smoke or additional diagnostic run.

## Original HOLD packet (first browser run)

Browser: **111 passed / 2 failed (113)**, exit 1, 6.5 minutes (browser.txt). Failed at tests/e2e/npc-items.spec.ts:138: C4_E13 at both 1280 and 1600 px. Expected Weekly shelf heading focused; received inactive. Before that point the assertions passed for heading “Weekly shelf · 3 remaining”, four retained rows, the bought button aria-disabled and its description “Sold”. The final export, debit and full-state parity assertions were not reached, so they are not claimed as verified for the double click.

Single-purchase C4_E07 still passes at both widths, including heading focus and exported state. C4_E08 and the new hover-only C4_E14 pass at both widths. C4_E15 passes at both widths. All cases in items, npc-body, npc-actions and npc-sheet pass. The remaining failure is focus retention after the repeated pointer interaction in finding 3.

**Doubtful assumption:** ignoring a repeated click in the click handler was assumed to preserve the heading focus established after the first purchase. Native focus can move during the second mousedown, before the guarded click handler returns. This is the likely cause from source/event ordering; no extra browser probe was run to identify the active element. The artifact proves only that the heading is inactive. This is not a test typo or an invalid starting-state exception, and the focus assertion has not been changed or loosened.

The first implementation attempt has used the one browser run allowed by the brief. The two viewport failures belong to that one attempt; they are not counted as two fix iterations. Product work stopped under the unexpected-failure rule and the one-run constraint. No second product fix, browser retry or extra diagnostic was attempted.

| Acceptance | Evidence | State |
|---|---|---|
| Instance-specific piercing | V01, V02, V16; E01 | PASS |
| Combined gear values and shared chance | V17; E01 | PASS |
| Stable shelf/current indexes | V19; E13 reaches Sold/3 remaining | Focus incomplete; double-click export not reached |
| Refusal plus held Money | V20; E15 | PASS |
| Hover/focus Escape order | unchanged E08, new E14, npc-body/actions | PASS |
| Third-week wear cap | V05, V18; unchanged E03 below cap | PASS |

Tests commit retained locally: de10e9313f3cd313fa187340b031efb682ced60e, tree a94276bb3ed535ec69dbfe49b3a21ea3b637f1b8. Eight product files remain staged at candidate tree 9384c008d18b5ecb1b3ef45f6f00b276858b83a8. Remote remains d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce. hold-state.json records exact paths and remote proof; staged-product.patch preserves the uncommitted product change, candidate.patch the whole fix from d0071a2d. Both error-context.md files and all available screenshots/metrics remain in browser-results and are covered by SHA256SUMS.txt.

Proposed bounded next step for Human/relay release: in DrugStorePanel.svelte prevent the native focus action of a repeated shelf mousedown (event.detail > 1), retaining the existing click guard and all C4_E13 assertions; then run the required checks and authorize another five-file browser run. No code for this proposal has been applied.

No force, amend, stash, reset, clean, deletion, PR operation or merge. Worktree and tooling retained to preserve the unpublished test commit and staged product. Storage reclaimed: 0 bytes. No main test assertion, dependency, CI setting or threshold changed. The existing Vite chunk-size/terminal-color warnings are preserved in logs and are not treated as test failures.

## Relay release: repeated-mousedown focus correction

The relay released HOLD under standing approval for a routine in-plan correction in DrugStorePanel.svelte only. Scope: prevent the native focus action of repeated shelf mousedown with detail > 1; keep the click guard, keyboard/accessibility and every C4_E13 assertion unchanged. Rerun two unit files, nine focused files, gates 1–7, download budget and one further same-five-file browser run after a normal UI build. Any failure requires HOLD to Tân.

Applied exactly one product line: the shelf button's onmousedown calls preventDefault only for BUY_SHELF and event.detail > 1. No first-click, keyboard, click-guard or ARIA behavior was changed. No test changed. resume-1-scope.txt confirms that the only difference from held tree 9384c008d18b5ecb1b3ef45f6f00b276858b83a8 is DrugStorePanel.svelte. New candidate tree: f4054953c706d1f3f121b53da93155c8246d33fa.

Resumed unit results: 20/20 in the two files and 355/355 in the nine files, exit 0 (resume-1-green-two.txt, resume-1-green-nine.txt). Gates 1–7 now run in order under new resume-1 names. Prior failure logs, snapshots, HOLD state, candidate patch and original gate logs remain intact. Procedural helpers accept output prefixes solely to avoid overwriting that evidence.

Resumed gates 1–7 all exited 0 in the required order. Full unit suite: 5,734/5,734 in 239 files; architecture tests 154/154; typecheck 0 errors and 0 warnings. Gate 7 rebuilt the normal production UI before the browser (resume-1-gate-1.txt through resume-1-gate-7.txt).

Resumed first application download: **232,877 B gzip < 250,000 B**, exit 0. HTML 412 B, initial JavaScript 226,600 B, CSS 5,865 B. See resume-1-first-download.txt/json and resume-1-production-index.html. The method and threshold are unchanged.

The one released additional browser run uses exactly the same five files and --trace off, with new artifacts in resume-1-browser-results and its command/result in resume-1-browser.txt. No full smoke or extra diagnostic run is added.

## Resumed final results

The released additional browser run passed **113/113**, exit 0, 5.0 minutes (resume-1-browser.txt). C4_E13 passed at both 1280 and 1600 px with every assertion unchanged: one offer removed, Sold row and button retained, heading focused after the double click, one exact debit, and the entire exported game equal to one real BUY_SHELF command. C4_E14/E15 and unchanged E08 also passed at both widths. No further product change was made after this run.

| Acceptance/check | Final observed result | Exit | Evidence |
|---|---|---|---|
| Two unit files | 20/20 | 0 | resume-1-green-two.txt |
| Nine focused files | 355/355 | 0 | resume-1-green-nine.txt |
| Gates 1–7, in order | all passed | 0 each | resume-1-gates-1-7.txt |
| Full unit suite | 5,734/5,734 in 239 files | 0 | resume-1-gate-6.txt |
| Same five browser files | 113/113, trace off | 0 | resume-1-browser.txt |
| First application download | 232,877 B gzip < 250,000 | 0 | resume-1-first-download.json |
| Final scope and secret/email scan | 11 allowed files, no outside path, zero pattern hits | 0 | resume-1-scope-secret-scan.json |
| Product commit and immediate push | 7fb69833105a69a6965524c606439101d90bd6fd | 0 | commit-product.txt, push.txt |

The six display findings are covered by V16 (instance), V17 (aggregate), V18 (cap), V19 and E13 (shelf/index/double click/focus), V20 and E15 (refusal plus held note), E14 and unchanged E08 (hover/focus Escape). Updated V01/V02/V05/E01 follow exactly Correction 11. No test on main, expected value outside C4, timeout or threshold changed.

Two fix-1 commits: de10e9313f3cd313fa187340b031efb682ced60e (`test: P6-C C4 fix-1 six review findings`), then 7fb69833105a69a6965524c606439101d90bd6fd (`fix(ui): six display findings of TASK-46`). No amend. Final tree f4054953c706d1f3f121b53da93155c8246d33fa differs from held tree 9384c008d18b5ecb1b3ef45f6f00b276858b83a8 only by the released repeated-mousedown guard in DrugStorePanel.svelte.

The original browser.txt, browser-results, hold-state.json, staged-product.patch, candidate.patch and gates-1-7.txt remain intact. New runs use resume-1 names; SHA256SUMS.txt covers both histories and all nested raw artifacts. Existing PR #163 was registered in T3 metadata after the branch push; no GitHub PR body, comment, review or merge action was performed.

Next relay action: verify and review the exact pushed head 7fb69833105a69a6965524c606439101d90bd6fd, then refresh the required evidence on the docs branch. No independent G4 PASS, final-head CI PASS or full local smoke is claimed by this Builder delivery.


## Final delivery proof

Head 7fb69833105a69a6965524c606439101d90bd6fd; tree f4054953c706d1f3f121b53da93155c8246d33fa. Remote equals this head and worktree is clean. The final committed tree equals the candidate recorded by gates 1–7. Commands ran before the product commit, per the brief; the relay must still run exact-head review and full smoke. No final-head full-smoke or CI PASS is claimed.

Retained p6c-c1 with the pushed fix and tooling for the next relay stage. No new worktree, dependency install, merge, force, amend, stash, reset, clean or deletion. Storage reclaimed: 0 bytes.

## Fix-1b HOLD packet: push connection reset

Authority: Tân, “Duyệt sửa 6 lỗi C4”, Correction 11 at eed90b3bb5158751956c5600e83e644ca2ee27d3. Brief: 70322adeb78ab6d899810778249141249c070849, saved in fix1b-brief.md. Same initially clean p6c-c1 worktree and feat/p6c-c4 branch at 7fb69833105a69a6965524c606439101d90bd6fd, tree f4054953c706d1f3f121b53da93155c8246d33fa, equal to origin. No new worktree or dependency installation. The user's local delivery path takes precedence over the brief's relay destination.

C4_E16 starts with 23 Money and 4 held. It buys seed-42 Maiden Pearl for 15, requires its accessible description to equal exactly “Sold”, requires the 40-Money shelf offer to retain exactly “Not enough Money. 4 Money is held until the robbery is answered.”, checks 8 Money remaining with 4 still held, and compares the entire exported state with one real BUY_SHELF dispatch. No existing assertion changed.

RED: normal production build exit 0, then one browser run with -g C4_E16 and --trace off. Both desktop widths failed at the exact Sold description: received “Sold 4 Money is held until the robbery is answered.” Purchase/remaining-offer count passed first. Measured 2 failed / 0 passed, exit 1 (fix1b-red-browser.txt). No product edit preceded RED. Test commit 6c422bcf5048a983af7bab8eab5f6e3f5446008f, tree 4931f97869b988a4dc4716f5641c3e3798a12e83. No test/helper correction needed.

Product change: exactly one line in DrugStorePanel.svelte, excluding good.reason === Sold from heldNote. Product commit 0af216d54d085cdbd114dfedc3a895fd422be8cc, tree 81c1c26251317edb4ceb01d0a7105c86363f14a0. Scope audit passed: exactly two allowed files, one product line replaced, no removed old test lines, no main test entry and no secret/email-pattern hits. See fix1b-candidate.patch and fix1b-scope-secret-scan.json.

Gates 1–7 ran in order, exit 0 each; architecture 154/154; unit 5,734/5,734 in 239 files. Gate 7 built the normal UI. One GREEN run of npc-items.spec.ts only, --trace off: 31/31, exit 0, including C4_E16 at 1280 and 1600 px (fix1b-green-browser.txt). First download 232,868 B gzip < 250,000 B, unchanged measurement method. Existing chunk-size and NO_COLOR warnings only. No product failure after the change. No full smoke.

Immediately after the product commit, the authorized command “git push origin feat/p6c-c4” failed: “fatal: unable to access 'https://github.com/tanntran2000/Build-Settlement.git/': Recv failure: Connection was reset”, exit 128 (fix1b-push.txt). No retry or extra network diagnostic. Local worktree clean. Remote head is not claimed. The candidate tree recorded in all gates and the GREEN browser run is 81c1c26251317edb4ceb01d0a7105c86363f14a0, equal to the committed tree. Existing PR #163 registration in T3 metadata only returned alreadyLinked=true; no GitHub PR edit or merge.

HOLD question to Tân: “Tân duyệt chạy lại đúng lệnh git push origin feat/p6c-c4, rồi xác minh remote và niêm phong packet, được không?” No code, test, value or threshold change is requested. Preserve both commits and all evidence. Prior fix-1 report/checksum snapshots and original HOLD artifacts remain intact; all new artifacts use fix1b names. Retained the assigned auxiliary worktree for the pending push/review. Storage reclaimed: 0 B.
