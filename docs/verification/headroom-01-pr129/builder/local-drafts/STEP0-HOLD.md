# HEADROOM-01 — completed Step 0 HOLD

Builder: gpt-6.1-sol / xhigh. Date: 2026-12-11. Base and final HEAD: ca6afd9410df451b68a6904d62a14ff9e5c6b85d; tree 5ee600386e3f92b593e396980b17987d97cb63dc. Final checkout is detached and clean. This is a preflight/measurement handoff; no RED, GREEN, commit, push, PR or merge was performed.

## 0. Owner decisions and handoff

0.1. Binding approvals, verbatim, Tân:

- “Giữ C3, xử lý trước P7-D (Recommended)”
- “Tải sau màn báo cáo (Recommended)”
- “Trả về 200.000 B (Recommended)”
- “Tải sau + giữ nút ở ngoài (Recommended)”
- G1: “Ok duyệt”.
- HOLD 1 release: “Cho làm tiếp, sửa nháp gọn hơn (Recommended)”. The second draft-edit attempt succeeded; no third attempt occurred.
- Helper: “Chuyển luôn signedMilli (Recommended)”. Move the helper once, the private robbery-outcome map and function, and their type/format imports; import the shared helper back where used.
- Display prop: “Giữ locked, chỉ bỏ onnextweek (Recommended)”.
- Tests: “Thêm 3 file, chỉ đổi chỗ tìm nút (Recommended)”. Only the Plan next week locator changes in those three files; ledger's last-child check reads the eager destination and still expects BUTTON.

0.2. No new budget exception, additional file or other performance split is needed. Recommended next step: A, approve the 11-path inventory and §8 RED contract for Claude's base dry-run, then release RED only. Alternative B: revise the proposed contract before tests are written. This packet itself does not start RED or GREEN. The 198000 B stop condition is cleared: measured draft is 188892 B.

Binding WP hash: 467a3c4c081783651f2603b757661b75d72f6d15ff90a84de3e3dc6f3c1c2f53. Runner: e6bbf3954d698480fd44ca10549f310d6f2f1ef71ccafd539f7176792b5df4f9. Released 11-path config: d606beacb57ade20532ef326a2472ae55992322dcba38c8adc6bf5d21d1dec45. Claude owns the config; the Builder did not edit it.

## 1. Base first download — actual measurement

The exact method is tests/e2e/first-download.spec.ts:15–26: parse script/link tags from packages/ui/dist/index.html; include module script and modulepreload/stylesheet asset URLs; gzip each byte buffer with gzipSync default options; sum the lengths. HTML, font and sourcemaps are not counted by that test. No server or browser test ran.

| Build / asset | Raw B | Default gzip B |
|---|---:|---:|
| Base assets/index-BcRHlIj-.js | 605234 | 193480 |
| Base assets/index-D5RZr5EX.css | 32599 | 6643 |
| Base first download | 637833 | **200123** |
| Draft assets/index-CkUs4ZHX.js | 567573 | 183027 |
| Draft assets/index-DoJjWli4.css | 28059 | 5865 |
| Draft first download | 595632 | **188892** |
| Deferred SoloWeekReport-F3lN8ME7.js | 38187 | 11561 |
| Deferred SoloWeekReport-WaDJP6zV.css | 4261 | 1198 |
| Deferred report JS + CSS | 42448 | **12759** |

Measured first-download saving: **11231 B**. Headroom under the restored 200000 B cap: **11108 B**. The initial clean ca6afd9 build is 3 B smaller than the supplied prior 200126 B measurement; this packet uses the actual fresh build, not the prior number. Draft was uncommitted; commit metadata and final focus/error plumbing can change the final number, so exact-head measurement remains a GREEN/gate requirement.

Base and draft builds exited 0. Measurement commands exited 0. Raw per-asset bytes, gzip and SHA-256 are delivery/step0/base-measurement.json and draft-measurement.json. The raw HTML files and the actual deferred JS/CSS are retained. Claude's attribution-70f7fa9.txt and attribute.cjs were read: its standalone attribution uses level 9 and raw mapped source slices, so those figures are an estimate, not this default-gzip budget measurement.

## 2. Throwaway patch, byte preservation and cleanup

The draft changes exactly six tracked product files and creates report-labels.ts. No test was edited. It adds SoloWeekReport to lazy-panel.ts, routes the reports snippet through LazyPanel, keeps its next-week button eager, retains locked for display, and moves the approved labels/formatter without copying helper code. `reportOpened` becomes true on the first reports destination visit and stays true: merely hiding a destination must not cause another load or reset expanded Details.

The shell actually renders every view snippet behind hidden (CharacterLifeShell.svelte:153–164); a bare lazy component replacement would still start loading on startup. The first-visit guard is therefore necessary. The measurement draft is a structural split, not a verified final implementation of §4's new held-load focus contract.

Preserved before restore:

- delivery/step0/draft-tracked.patch — git diff --binary of only the six edited tracked files.
- delivery/step0/draft-complete.patch — that diff plus a normal new-file diff for report-labels.ts.
- delivery/step0/draft-report-labels.ts — exact new-file text, SHA-256 fb5ebd4c483c056a85fa6603186ab559680c6e25f6dbf08fde58eeec0c0ef933.
- delivery/step0/draft-sources/ — all seven complete source files; draft-byte-inventory.json records their raw SHA-256, bytes, CR/LF and BOM.

The build emitted two non-failing unused CSS warnings at draft SoloWeekReport.svelte:186–187: the old `button` and `button[aria-disabled='true']` selectors no longer have a button. They do not appear in the built CSS. GREEN should remove only these two dead Plan-button selectors as part of the move; existing global shell/ledger control rules already style the eager button. No visible style, threshold or copy change is proposed. The ordinary Vite >500 kB chunk notice also remains; no work on other chunks is included.

Cleanup ran the exact approved `git restore --source=HEAD --staged --worktree --` command for lazy-panel.ts, TileManagement.svelte, SoloWeekReport.svelte, report-letters.ts, CharacterLifeShell.svelte and NpcActionsPanel.svelte; only the verified new report-labels.ts was removed. No stash/reset/clean or other deletion. Git's autocrlf checkout restores NpcActionsPanel in CRLF (5788 B, CR=LF=79, SHA e08df50c5f9ed0419dda3cc7582d605d02f3a1c0e4810efbdfb92a4b14219e0e), whereas the initial clean file physically used LF (5709 B, CR=0). An attempt to preserve the earlier physical LF gave an empty content diff but a modified stat entry; restoring that one file directly from HEAD resolved it. No content change is retained.

Actual final proof: step0-clean-status exited 0 with empty porcelain, and step0-base-head exited 0 with `## HEAD (no branch)`, at full HEAD ca6afd9410df451b68a6904d62a14ff9e5c6b85d and the original tree. The earlier restored-byte-verification.json records the intermediate LF comparison; final-restored-byte-inventory.json and the clean Git logs supersede that intermediate stat state. Built dist outputs still reflect the throwaway build and are reproducible; they are not a tested production head and no server was started.

## 3. Exhaustive import graph and moved names at base

Tracked-source scan: step0-exhaustive-importers used git grep across all tracked .ts/.svelte/.js/.mjs, not just UI. No other importer of the named report modules was found. Runtime chain: main.ts:4 → CharacterLifeApp.svelte:7 → TileManagement.svelte:11 → SoloWeekReport.svelte:5–7 → ReportLetter, SocietyReport and report-letters.ts. These are all eager at base. After the split the report-only bodies follow SoloWeekReport's dynamic import. Shared core, items-view, society-view and format functions remain wherever their other eager users require them; their whole modules are not claimed as savings.

| Imported module | Every direct production importer at base | Eagerness |
|---|---|---|
| SoloWeekReport | TileManagement.svelte:11 | Eager, becomes dynamic registry export |
| SocietyReport | SoloWeekReport.svelte:7 | Eager via report, becomes deferred |
| ReportLetter | SoloWeekReport.svelte:5 | Eager via report, becomes deferred |
| report-letters.ts | SoloWeekReport.svelte:6; TileManagement.svelte:12; CharacterLifeShell.svelte:13; NpcActionsPanel.svelte:6; ReportLetter.svelte:3 (type only) | Shell/Tile and report make it eager; NpcActionsPanel is in lazy NpcSheet, but currently shares the already-eager module; type import emits no runtime code |

Every test importer of report-letters.ts: UI acquisition-view.test.ts:4 (householdReportRows); crafting-view.test.ts:4, items-view.test.ts:5, mansion-needs-view.test.ts:4, mansion-roles-view.test.ts:7 (reportLetters); home-robbery-view.test.ts:3 and purse-view.test.ts:3 (purseReportRows); npc-actions-view.test.ts:8 (namespace, uses interactionReportGroups and the unchanged renderers); report-letters.test.ts:5 (npcLifeReportRows, reportLetters, reportStamps and four types); e2e ledger.spec.ts:6 (reportLetters/reportStamps). Tests are not part of production chunks. None imports the moved public names or mounts SoloWeekReport directly, so no unit import/prop edits are needed.

All report-letters.ts exports at base, with consumers and disposition:

| Export (base line) | Direct consumers | After |
|---|---|---|
| LetterId :6; Seal :7; LetterRow :8; ReportLetterView :9 | report-letters.test.ts:5; ReportLetter.svelte:3 for ReportLetterView | Same types and type-only imports |
| reportLetters :195 | SoloWeekReport:6; crafting/items/mansion-needs/mansion-roles/report-letters unit tests; npc-actions namespace; ledger:6 | Same body and path, deferred in production |
| householdReportRows :227 | SoloWeekReport:6; acquisition-view:4; npc-actions namespace | Same body/path |
| npcLifeReportRows :245 | SoloWeekReport:6; report-letters test; npc-actions namespace | Same body/path |
| reportStamps :257 | SoloWeekReport:6; report-letters test; npc-actions namespace; ledger:6 | Same body/path |
| homeRobberyReportText :269 | TileManagement:12; purseReportRows internally :285 | Moves to report-labels.ts; imported back for purseReportRows |
| purseReportRows :275 | SoloWeekReport:6; home-robbery-view:3; purse-view:3 | Same body/path |
| INTERACTION_LABELS :289 | CharacterLifeShell:13; NpcActionsPanel:6; interactionReportGroups :299 | Moves; both direct consumers change path; report-letters imports back |
| INTERACTION_OUTCOMES :290 | CharacterLifeShell:13; interactionReportGroups :299 | Moves; shell changes path; report-letters imports back |
| interactionReportGroups :291 | SoloWeekReport:6; npc-actions-view.test.ts namespace | Same body/path |

The interaction maps are literal objects with no helper dependency. homeRobberyReportText at :270–272 needs formatMilli, signedMilli and robberyOutcomeText. signedMilli at :87–89 needs only formatMilli/Math.abs. The private map at :268 is literal. HomeRobberyReport at :266 is type-only. These move together; nothing points from report-labels back into report-letters or the report components. This removes the eager import that would otherwise defeat the split. All copy, including `−`, remains exact.

## 4. Plan next week, mounting and complete report-focus matrix

Current control, SoloWeekReport.svelte:169:

```svelte
<button class="ledger-wax" aria-disabled={!locked} onclick={event => { if (event.detail < 2) onnextweek(); }}>Plan next week</button>
```

Current props :15–16: `export let locked: boolean;` and `export let onnextweek: () => void;`. locked also controls :32: `Previous report · Planning is active.` and `Planning {formatLifeWeek(planningWeek)}.` It stays display-only in SoloWeekReport; the callback and button leave. TileManagement.svelte:56 derives locked from state.phase === 'report'. The eager replacement has the same class, label and aria rule; only the callback becomes nextLifeWeek. That function at :136–149 returns outside Report, dispatches NEXT_WEEK, retains the report, announces Planning and performs the same guarded autosave. There is no explicit focus move in nextLifeWeek: the button stays mounted/focused, including repeat Enter/double-click. No UI mutation of business state is introduced.

Existing global styles remain ledger-theme.css:39–47 and CharacterLifeShell.svelte:255–269 (wax, disabled border, control geometry and focus ring). The two now-unused Solo button rules are the only proposed CSS deletions; the report's other styles do not move.

| Trigger / base code | Current target and behavior | Split contract |
|---|---|---|
| TileManagement :118–134, successful End Week | Sets destination reports; await tick; :130 focuses #life-reports-heading; :131 checks resolved revision/report/destination before ready announcement | Wait for report load outcome and tick before that network-delayed focus; exact saved-element equality plus still-current report/destination/window. Preserve ready-announcement guards. |
| TileManagement :163–167 focusLifeReport | await tick; activeWindow information → #life-window-heading, otherwise #life-reports-heading | Both headings remain eager. Preserve the Information branch and existing robbery-resolution behavior; it does not need a new network wait. |
| TileManagement :272 ANSWER_ROBBERY success | Calls focusLifeReport after updating the frozen report robbery copy (:103–108) | Same eager target, copy and focus behavior |
| TileManagement :308 city onopenreports | Sets destination reports, clears activeWindow, calls focusLifeReport | First-open load/focus uses the held-load rule below; existing eager fallback remains available on failure |
| CharacterLifeShell :149 Report navigation | Updates destination only; heading #life-reports-heading is rendered eagerly at :145 | First-open report continuation may focus this same heading after load, subject to exact equality; no focus inside the lazy component is required |
| CharacterLifeShell :54–68 modal open/close | #life-window-heading / original modal opener | Unchanged; report completion must not steal focus from a modal |
| Report body :29, :151 | Inner week h2 and #npc-life-report-title h3 | Not focus targets in current production source; no late lookup should be added to them |
| TileManagement :136–149 NEXT_WEEK | No focus call; report and button remain mounted | Same focus stays on eager next-week button |

Production lookup scan covers getElementById/querySelector/focus usages in the report chain and all uses of the report ids. No existing lookup targets ReportLetter or SocietyReport DOM. Other targets (#npc-slot, profile/work tabs, city management, crisis/robbery heading) remain eager or retain their current loader behavior. CharacterLifeCity.svelte:72–83 is the binding C2.7 example: equality on success and failure, no body exception.

Held-load contract for GREEN (not implemented/tested by this measurement): capture document.activeElement before the first network await. Await one report-specific cached load promise, then tick. Focus the same eager #life-reports-heading only when focus is still exactly that saved element, the report destination/current revision/report still match, and no modal took over. Catch a rejected load; the failure path has the same equality/cancellation rule and can use the eager heading. No `|| document.activeElement === document.body` or disconnected-element exception. A click on non-focusable text after capture changes focus to body and must cancel the continuation. Existing robbery/Information eager focus paths must not acquire a needless network wait or lose their current target.

Cache the load result per reports area, including rejection, when coordinating focus with LazyPanel. A small local PanelLoader facade can share that promise with the mounted LazyPanel; do not alter the generic lazyPanel retry contract. Keep reportOpened true after the first visit so navigation and NEXT_WEEK retain the component, Details and the failure view. The actual measurement uses only the first-visit gate and the existing loader; final focus/result sharing remains covered by §8 and an exact-head budget check.

Every existing Plan next week finder is in runner/step0-lookups-and-controls.txt, with selectors and base file:line. Principal pins: navigation :186, :240, :283, :573, :676, :700–710, :723–732, :871, :914, :1150, :1212, :1239, :1456; ledger :69–70, :119; items :216; mansion-needs :23; household :51; autosave :25/:31; boundary :131/:326; first-download :95; tile-trial :22–29; tile-save :13/:31; title :154/:233; character-life :350/:366. The complete grep also lists crafting, crime, error-log, goods-stock, home-robbery, laws, npc-sheet, outside, society, storage, checkpoint, population, workforce and world-session callers. Only the three approved report-descendant locators change. The global exact-role finders keep the same button and assertions. reportRegion stays content-only at navigation.helpers.ts:264.

## 5. Failure path and why the game keeps working

lazy-panel.ts:10–30 caches the component and shares a pending promise. Its :22–25 catch clears pending, records errorLog.record('RUNTIME','PANEL_LOAD_FAILED') and rethrows. LazyPanel.svelte:7–16 renders the component or awaits the load; status is exactly `Loading…`; failure alert is exactly `Could not load this panel.` Existing callers use this component (TileManagement will join them). lazy-panel.test.ts:12/:23/:38 pins success caching, failure logging/retry and shared pending loads. These tests and the generic loader behavior remain byte-identical.

Error catalog at error-log.ts:7 maps that code to kind `exception` and exact message `A game panel could not be loaded. Reload the game or download this log for review.` ErrorLog.svelte:24–32 renders one li per group, exact code/kind, message, context, times and occurrences/version. OptionsDialog.svelte:32 embeds it, and :33 closes Options. Existing first-download.spec.ts:80–97 aborts MansionPanel, checks the failure/log, and then resolves a week; it stays a control.

The reports equivalent is one retained LazyPanel in the eager reports snippet plus an always-present eager Plan next week button after it. On failure the retained panel shows the alert, and a shared report-specific rejected promise prevents a second lazyPanel.load call from re-recording the same cached Chromium import failure. Leaving/returning to reports or changing locked/report props must not recreate that load. One initial rejection means one PANEL_LOAD_FAILED entry with occurrences 1, even across the next week. This is stronger than deduplicating multiple failures into one group with occurrences >1.

End Week still dispatches in TileManagement:118–134; no report-render import is needed for the command. NEXT_WEEK remains :136–149 and the same callback guard/event.detail rule lives eagerly. Session controls remain :323–337; checkpointLocked at :53 follows phase/data, not whether a chunk loaded. Report phase still blocks saving as before; the eager next-week button restores Planning and unlocks save/export/import. Leaving reports remains destination navigation in CharacterLifeShell:134/:149, independent of the failed panel. Current modal/robbery controls remain eager. No error-log, options, save, ruleset, simulation or persistence change is needed.

R-033 Correction 3 at d35f48701597f6a645a22588c60af52868ae25fc was read fully: Chromium retains a failed dynamic import per URL, so “Try again” is not the recovery. The new recovery is the next-week control staying outside the failed report. CharacterCreation and CityFallen remain eager exactly as that correction requires.

## 6. Existing bytes, tests, fixtures and literals

No fixture, save record, ruleset, golden, snapshot or report-text value changes. No core/simulation/persistence file changes. Unit tests importing the moved names or mounting the removed prop: **none**. All nine UI test importers listed in §3 keep their paths and assertions. Data-inspector.test.ts:160 mounts CharacterLifeApp, not SoloWeekReport, and needs no edit.

Product before → exact planned after (base line numbers):

- lazy-panel.ts:39, last current export AcquisitionPanel → append `export const SoloWeekReport = lazyPanel('SoloWeekReport', () => import('./SoloWeekReport.svelte'));`.
- TileManagement.svelte:11 static SoloWeekReport import → `import LazyPanel from './LazyPanel.svelte';` plus `import { SoloWeekReport } from './lazy-panel.js';`. :12 homeRobberyReportText import path `./report-letters.js` → `./report-labels.js`.
- TileManagement :33/:319–321 → first-open/retained report mount, the local shared-load/focus plumbing of §4, and eager footer. Exact eager markup: `<button class="ledger-wax" aria-disabled={!locked} onclick={event => { if (event.detail < 2) nextLifeWeek(); }}>Plan next week</button>`. The draft's complete measured after-bytes are in draft-complete.patch; final focus additions remain a GREEN implementation, not a claimed byte-exact final commit.
- SoloWeekReport.svelte:16 onnextweek declaration → absent; :169 button → absent; :15 locked and :32 previous-report paragraphs → byte-identical. :188–189 two now-unused button-only CSS selectors → absent in GREEN; every other report-content/style line stays unchanged.
- report-letters.ts:87–90 signedMilli, :266 HomeRobberyReport import, :268–274 robbery map/function and :289–290 interaction maps → moved once into new report-labels.ts; new import `import { homeRobberyReportText, INTERACTION_LABELS, INTERACTION_OUTCOMES, signedMilli } from './report-labels.js';`. No report renderer body is rewritten.
- report-labels.ts: absent → exact preserved 16-line draft module (1157 B, LF/no BOM, SHA fb5ebd4c483c056a85fa6603186ab559680c6e25f6dbf08fde58eeec0c0ef933).
- CharacterLifeShell.svelte:13 and NpcActionsPanel.svelte:6: `from './report-letters.js'` → `from './report-labels.js'`; import names unchanged.

Test existing-line changes (new RED blocks are specified in §8):

| File:line | Before | Exact after |
|---|---|---|
| first-download.spec.ts:7 | `const BUDGET = 200_250;` | `const BUDGET = 200_000;` |
| :9 | Seven-panel comment | `// The eight panels load when opened; HEADROOM-01 keeps the next-week control eager.` |
| :10 | PANELS seven current ids | `const PANELS = ['MansionPanel', 'MarketPanel', 'WorkshopPanel', 'NpcSheet', 'EquipmentView', 'RolePicker', 'AcquisitionPanel', 'SoloWeekReport'];` |
| :11 | Three-screen recovery comment | `// CharacterCreation and CityFallen retain their eager recovery controls (R-033 Correction 3).` |
| :12 | `const EAGER = ['SoloWeekReport', 'CharacterCreation', 'CityFallen'];` | `const EAGER = ['CharacterCreation', 'CityFallen'];` |
| :48 | `the first download is under 200,250 B gzip` | `the first download is under 200,000 B gzip` |
| :54/:58 | hard own-file and budget expects | Same assertions/messages, `expect.soft` so the missing report chunk and excess bytes both produce explicit RED evidence |
| :4 and imports | existing helpers | Add exportLife and executeCharacterLifeCommand imports for the real-codec/full-state failure oracle |
| :73 onward in opening-panel case | Mansion-only load check | Retain it; add report absent before open, go reports, await exact No resolved week yet, then loaded SoloWeekReport true |
| ledger.spec.ts:69/:70 | `reportRegion(page).getByRole('button', { name: 'Plan next week', exact: true })` | `page.locator('[data-life-view="reports"]').getByRole('button', { name: 'Plan next week', exact: true })` |
| ledger :117 | `const children = await panel.evaluate(...)` | Same expression with `page.locator('[data-life-view="reports"]')` as receiver; :118 `expect(children.at(-1)).toBe('BUTTON');` unchanged |
| ledger :119 | `panel.getByRole('button', { name: 'Plan next week', exact: true })` | Same eager-destination locator as :69 |
| items.spec.ts:216 | reportRegion-scoped exact next-week button | Same locator rooted at `page.locator('[data-life-view="reports"]')`; click and later full-state assertion unchanged |
| mansion-needs.spec.ts:23 | reportRegion-scoped exact next-week button | Same eager-destination locator; all Needs/grace content assertions unchanged |

The three approved e2e files retain their physical line endings/BOM and every assertion byte; only locator receivers change. ledger's last-child value is still BUTTON. reportRegion remains unchanged, so all report-content oracles still inspect the report body itself. The existing Mansion-failure test and its legacy assertions stay byte-identical. New assertions use exact values, not partial message checks.

Unchanged regression pins, including every explicit R-032 and P7-C report contract found by the tracked-source scan:

| Test / base location | Pin that stays unchanged |
|---|---|
| UI r032-report-order-forecast.test.ts:17, `R-032 report-phase Order targets equal the next Planning forecast and End Week with Curfew` | Curfew active; no input mutation; Report targets equal NEXT_WEEK Planning targets and End Week; Security target 20; current values unchanged |
| UI npc-interaction-forecast.test.ts:77, `ordered rest forecasts use the same paid-wage opening as End Week` | Forecast/report Order targets, item/work/role inputs and complete state parity; no rule/forecast changes |
| UI report-letters.test.ts:122/:134/:138 | Six-letter spec order/senders, optional-letter order and crime-only Captain |
| Same file :368/:387/:395/:421/:424/:442/:487/:491/:504/:536 | Four-loss priority, material/type order, spoilage, candidate/class ties, zero Order metrics/garrison, helper order and cap; entire file byte-identical |
| Same file :89/:103/:556 | NPC event category/id order, unknown ids/empty notes, exact Household upkeep rows |
| UI acquisition-view.test.ts:27 | Full named household row arrays and `Auction House · 55 Gold`; paid/unpaid/notice/left order |
| UI npc-actions-view.test.ts:193 A027 | Full sorted groups: Rhea Date · Refusal accepted / Request expired; Sela Talk · Done / Intimacy · Forced / Request made; Tamar Request made |
| Same file :199 A028 / :207 A029 / :229 A032 | Every exact action/outcome copy, training omitted, empty/unknown groups and unchanged six-letter contracts; entire file byte-identical |
| e2e npc-actions.spec.ts:128 E11, 1280 and 1600 | Opening NPC names Rhea/Sela, id sort, exact list items, training absent and one-NPC control |
| e2e household.spec.ts:23, both widths | Renewal report/roster/sheet/Homes content and exact command behavior |
| e2e ledger.spec.ts:77, all four fixture kinds | Every letter, row, Details, state and report oracle unchanged; only approved footer lookups move |
| e2e order.spec.ts:13 and garrison.spec.ts:12/:21 | Order report matches engine, garrison sentence/deaths and complete Order parity |
| navigation.spec.ts:155/:667/:719/:1110/:1161/:1232/:1440/:1463/:1480 | Leaving Report does not acknowledge; repeat/focus/disabled style; all five report fixtures; keyboard/pointer flows; B2 report/City/checkpoint/error behavior |
| navigation-accessibility.spec.ts, home-robbery.spec.ts, mansion-needs.spec.ts, mansion-roles-view.test.ts, purse-view.test.ts | Existing contrasts, focus, robbery/cost/Needs and report values unchanged; only mansion-needs's approved next-week receiver changes |

Every unchanged test/fixture pin above is byte-identical in its assertions. No test was run in Step 0; “unchanged” is source/byte scope, not an inferred PASS. The exact source references and test names are in runner/step0-order-regression-pins.txt, step0-packet-tree-and-tests.txt and step0-control-and-focus-contract.txt. No file named tests/e2e/report-order.spec.ts exists at this base; the explicit R-032 test is the UI unit file above.

## 7. Final allowlist — exactly 11 paths

| # | Path | Reason / allowed changes |
|---:|---|---|
| 1 | packages/ui/src/lazy-panel.ts | One SoloWeekReport loader export; generic caching/error behavior untouched |
| 2 | packages/ui/src/TileManagement.svelte | Lazy import/mount, first-open retention, eager next-week control, report-label import, report-specific shared result and focus guards |
| 3 | packages/ui/src/SoloWeekReport.svelte | Remove callback/button and two dead button-only selectors; retain locked and every report-content line |
| 4 | packages/ui/src/report-letters.ts | Move the approved names/helper/map/type; import their shared definitions back; no renderer changes |
| 5 | packages/ui/src/report-labels.ts | New small eager module with approved exact names/text and shared formatter |
| 6 | packages/ui/src/CharacterLifeShell.svelte | Interaction-map import path only |
| 7 | packages/ui/src/NpcActionsPanel.svelte | Interaction-label import path only |
| 8 | tests/e2e/first-download.spec.ts | 200000 cap/title, eight lazy panels/two eager screens, load/failure/focus RED contracts |
| 9 | tests/e2e/ledger.spec.ts | Four locator-receiver changes only; last-child assertion still BUTTON |
| 10 | tests/e2e/items.spec.ts | One next-week locator receiver only |
| 11 | tests/e2e/mansion-needs.spec.ts | One next-week locator receiver only |

No unit test needs addition to scope, no further production file is needed, and no other lazy split is proposed. The full import/focus scan supports leaving LazyPanel.svelte, ErrorLog, OptionsDialog, the navigation helper and every core/simulation/persistence file unchanged. The current runner allowlist already matches these 11 paths.

## 8. RED tests first — exact proposed contract at ca6afd9

File for every block: tests/e2e/first-download.spec.ts. Reuse firstDownload/watchAssets/startGame/go/keyActivate and the real import/export helpers. Add executeCharacterLifeCommand and exportLife imports; no product-only export or missing module is imported by RED. Default test/matcher timeouts and retries remain unchanged. This contract proposes 13 browser cases: 11 expected RED and two existing controls; none was written into the repo or run in Step 0. Claude dry-runs the accepted tests at base before GREEN.

| ID | Exact test name | Assertions / first expected base failure |
|---|---|---|
| H001 | `the first download is under 200,000 B gzip` | Existing assets length >0, every PANELS own chunk true and absent from first download, EAGER own chunks false. Use expect.soft for the own-file and budget checks, retaining messages. PANELS is the exact eight-name list in §6; EAGER is the exact two-name list. `expect.soft(gzip).toBeLessThan(200_000)` and missing SoloWeekReport own-file check both fail explicitly at base (measured 200123 and no report chunk). Other seven panels / two eager screens are controls. |
| H002 | `the game screen requests no file beyond the first download until a panel opens` | Existing complete sorted request list equals firstDownload.files; loaded(requested, each of eight PANELS) false. Expected base PASS/control: report body is currently inside the eager file, so it makes no separate startup request. |
| H003 | `opening a panel loads its own file` | Preserve all Mansion assertions. After Mansion loads, assert loaded SoloWeekReport false; go reports, await exact `No resolved week yet` in Weekly city report, then assert loaded SoloWeekReport true. Base first failure: actual false vs true for the final report-loaded assertion. |
| H004 | `a panel that fails to load shows a message, logs once and the game keeps working` | Existing Mansion-abort case stays byte-identical. Expected base PASS/control; report stays eager today and its existing End Week/NEXT_WEEK path still works. |
| H005 | `a report file that fails to load logs once and leaves next week saving and End Week usable` | Full sequence and exact assertions below. Base first failure: exact panel-failure alert absent, because aborting SoloWeekReport-*.js intercepts no report request. |

H005 setup and oracle:

1. Install a counted abort route `**/assets/SoloWeekReport-*.js`. Start with the existing makeLifeWithNpcs fixture. In Options explicitly turn Autosave off, then close Options; this makes the later explicit save independent of autosave. Export the actual imported Planning state first and use that returned state for the engine oracle, preserving import revision semantics.
2. Execute END_WEEK with its exact current revision/week through the real simulation dispatcher; assert success true. In the UI go City and keyboard-activate life-end-week. Assert the reports destination is visible, its role=alert text is exactly `Could not load this panel.`, and the counted report request equals 1. The eager `#life-reports-heading` is focused after the rejected load when the opener still owns focus. Plan next week has aria-disabled `false`.
3. Compute the engine NEXT_WEEK result from the ended state; assert success true. Keyboard-activate the eager Plan next week and press Enter again. Assert that same button stays focused with aria-disabled `true`, End Week text is exactly `End Week`, and the full exported state is strictly equal to the one engine NEXT_WEEK result. This proves the rejected import cannot trap or double-advance the week.
4. Export leaves the UI in Session. Save locally is enabled. Click it and assert its status exactly `Saved in this browser.` (Autosave was disabled and no earlier explicit save was made). The full exported state is still strictly equal to the planned engine state.
5. Open Options and assert exactly one recorded-error li, with p[0] exactly `exception · PANEL_LOAD_FAILED`; p[1] exactly `A game panel could not be loaded. Reload the game or download this log for review.`; p[2] exactly `weekly · RUNTIME · Week 2`; p[4] exactly `Occurrences: 1 · App version: ${version} · Build unavailable`, where version is read from packages/ui/package.json. UTC strings are runtime values and are not matched partially. Close Options.
6. Compute a second END_WEEK oracle from that planned state and assert success true. Go City and activate End Week. Assert data-revision exactly the oracle revision, the exact sidebar `Week 3 · Year 1 · Report`, Plan next week aria-disabled `false`, the same exact failure alert and request count still 1. Reopen Options and repeat the same exact one-entry/occurrences assertions. This catches a failed-import retry after navigation/props change, not just coalescing into one error group.

All full-state comparisons use real-codec exports in Planning. No impossible Report checkpoint is exported and no pre-import revision is used as an oracle. Old first-download control assertions are retained; no existing test is skipped or made weaker.

Held-load RED blocks (same file). Each gets a fresh Playwright page/context, starts the normal fixture, then installs a gate on `**/assets/SoloWeekReport-*.js` before opening Report with keyActivate(#life-nav-report). The route increments a counter and awaits a promise released by the test. First assertion is `expect.poll(() => reportRequests).toBe(1)` with the existing default matcher timeout; base has no such request, so every row fails explicitly at actual 0 vs expected 1. The gate is released in finally; there is no hanging unbounded setup and no new timeout.

| ID | Exact name | Behavior after request counter reaches 1 |
|---|---|---|
| H006 | `a held report load focuses its heading after loading at 1280px` | Steady-focus success case below |
| H007 | `a held report load keeps the next-week control focused at 1280px` | Moved-control success case below |
| H008 | `a held report load keeps body focus after success at 1280px` | Body success case below |
| H009 | `a held report load keeps body focus after failure at 1280px` | Body rejection case below |
| H010 | `a held report load focuses its heading after loading at 1600px` | Same steady-focus assertions |
| H011 | `a held report load keeps the next-week control focused at 1600px` | Same moved-control assertions |
| H012 | `a held report load keeps body focus after success at 1600px` | Same body success assertions |
| H013 | `a held report load keeps body focus after failure at 1600px` | Same body rejection assertions |

Set viewport explicitly to the row's width and height 900. While held, assert exact `Loading…` status in the reports destination, Weekly city report region count 0, eager Plan next week visible and aria-disabled `true`, Report nav focused, and #life-reports-heading not focused. No % threshold, style threshold or timeout is added.

- Steady: release route.continue(); await the exact No resolved week yet paragraph in the report region; assert request count 1, that region visible and #life-reports-heading focused.
- Moved control: press Tab from the Report nav while the report file is held; assert the eager Plan next week button is focused. Release route.continue(), await exact No resolved week yet; assert Plan next week still focused and report heading not focused. This stays in reports throughout, so it diagnoses saved-element equality independently of the destination guard.
- Body success: click the non-focusable Loading… paragraph while held; assert document.activeElement === document.body is true. Release route.continue(), await exact No resolved week yet; assert body still focused and report heading not focused.
- Body rejection: same actual non-focusable click and body assertion, but release route.abort(); await the exact `Could not load this panel.` alert; assert body still focused, heading not focused and eager Plan next week still visible with aria-disabled `true`.

H005 additionally covers normal focus fallback after a rejected load, when focus was not moved. The success and rejection body cases reject any body exception. A future diagnostic mutation removing the saved-element comparison should fail the moved-control/body assertions; no mutation probe was executed or claimed in Step 0.

Source/byte controls in the approved three locator-only files should pass on base; no feature-boundary failure is expected there. Final first-download count after the proposed additions is 13 tests (11 RED / 2 controls at base); nine are new, so the later full smoke would contain 508 cases if no other test count changes. Counts are a prediction for the accepted RED contract, not a run result.

## 9. Evidence provenance, HOLD history and remaining stage

HOLD 1: step0-draft-letters failed a precondition before writing a tracked file, child/runner 1/1; only a new untracked labels file existed. It was preserved and removed. The full partial packet is STEP0-HOLD-1-partial.md and the runner HOLD text is preserved as HOLD-1-step0-draft-letters-released.txt. The owner's four releases are in §0. The second attempt used fresh reads and small per-file edits preserving actual line endings, succeeded, built/measured, and was restored. No third draft-edit attempt or runner/config modification occurred.

The initial bootstrap file/hash inspection ran directly before the first runner call; it changed no file and is retained as a disclosed process deviation from the original brief. Thereafter commands used run:<new label>. HOLD release/hash verification follows the explicit release step. An initial nested PowerShell read displayed mojibake; step0-primary re-read the complete WP/AGENTS and attribution with UTF-8 output. The binding file and its supplied hash never changed. Owner quotes in the finished packet are verified through UTF-8 readback.

CodeGraph is absent. Codebase-memory was queried first; generation 2026-12-08T08:43:42Z is stale/not watched for this checkout. Coverage checked all report-chain paths and both UI/test scopes: changed metadata for the modified production chain, test subtrees excluded, new names absent. Current source reads and exhaustive tracked git grep supplied the missing coverage; no stale graph absence was used as proof.

All command/output/exit/UTC records are delivery/runner/step0-*.txt. Base build/measurement, second draft edits/build/measurement, patch preservation, restore and final clean/head checks exited 0. The only failing command is the preserved, owner-released first draft edit. The packet also includes a byte inventory of draft versus base, exact existing-test replacements computed outside the repo, final restored byte counts, and raw built assets. No test, gate, smoke, tick, server or install was run in Step 0. No performance claim beyond this measured split is made.

HOLD here is the requested Step 0 handoff for Claude/owner review, not a current failing runner phase. The checkout remains clean at the original detached base. Implementation, RED runs, mutation probe, exact-head checks and any publication remain for later explicit releases. SHA256SUMS.txt is a point-in-time hash of every file in this packet tree except itself, including runner logs and the current launcher reply-file snapshots; launcher writes after this turn must be rehashed after those files close.

## 10. Exact after-images and audit notes

Machine-readable details: STEP0-byte-inventory.json and delivery/step0/existing-test-byte-edits.json. Complete locator-only proposed after-images are data files under delivery/step0/proposed-existing-test-edits/; none was applied to the repo.

| Existing test | Base raw SHA-256 | Proposed existing-line after SHA-256 |
|---|---|---|
| ledger.spec.ts | b2ed3fcc28f4da923a718c4418d91cf04205fd51c0e3c15acac46bbc3b277e9c | 37e02cfbd76e95aa8ddacd9666e646ec15ac299cd287fd9c3626ec3d37e406be |
| items.spec.ts | 69f061333a8ecb63218aaa3e9bdeac8d405e97f011f0817ae94590d2dbe510b3 | 6535b04b03ba49e53af361d3bcfd0ac36553763b1ed11d6f9843e5f719ad574a |
| mansion-needs.spec.ts | 77f85c4bdf086236b6b91f4150cbe7723470c4f02f031a9cbee0fc4372153d07 | 770c872106f172e0128444493011b83ef595c7138709b68ca0afe40d480f1431 |
| first-download.spec.ts | 4006370e1daabd41a9200ee7631061d8c360ffb7beab6e54b6da853ea8467562 | c68d86feef46b4b58bcab040d2505db22060352231a2fbb2b4256b9475ed0523 |

The first three after-images are complete and preserve every assertion, newline and BOM. The first-download hash covers only its literal/comment/soft-check/helper-import edits; the additional simulation import, report-open assertions and new §8 blocks are intentionally not represented as an already-written full RED file. Record that file's full SHA after the later authorized RED write. No fictitious hash for unwritten code is claimed.

Source-read caveat for later verification: ledger.spec.ts:84 uses evaluateAll before its first report-content assertion; asynchronous mounting must be exercised by targeted tests. Step 0 did not run those tests and does not claim their timing is already verified. Any required test change beyond the approved receiver edits is a scope HOLD, not permission to weaken that oracle.

The two dead Solo button CSS selectors are compiler-pruned in the measured draft. Removing them in GREEN changes source warnings, not the measured report CSS or user-visible style. The final focus/result-sharing code may add bytes; rerun the normal first-download test at the exact implementation head. No extra lazy split is authorized if that later check fails.

Final hashing covers completed logs, the original Claude attribution/dist tree, both measurements, the full patch and source copies, the byte inventories and this report. The hash writer's own completed log is included after closure; its captured output-to-file hash identity was independently checked in step0-log-stream-proof / step0-log-hash-proof. This avoids hashing that file while the runner is still appending it. The raw launcher response snapshots are included as they stand at the hash instant; externally appended replies after this turn need a later rehash before publication.
