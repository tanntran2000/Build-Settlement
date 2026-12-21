# E4 committed pins and before → after

All current product/test text below is pinned to origin/main f2f0227d15939bf5ff252e469b48282f17339d89, tree df062e6d5118213d96fb3c999c4e23c7f9d64862. SOURCE-PINS.md and source-index.json contain the complete numbered Git blobs; INSPECTION-LOG.json records commands, exits and UTC times. These are proposed edits, not execution results.

## Item 1 — exact proposed allowlist

The runner and allowlist.json contain the same 21 paths. Rows marked Owner decision require the collected release in STEP0-HOLD.md. An existing planned path is permission to make a necessary change, not an obligation to manufacture one.

| Exact path | Authority | Current origin/main lines | Before → after / reason |
|---|---|---|---|
| packages/ui/src/npc-ntr-view.ts | Plan new | Absent | Read-only NTR/body projections and control reasons; no dispatcher calls, rolls or writes. |
| packages/ui/src/NpcRelationshipTab.svelte | Plan Correction 5 new | Absent | Relationship cards, warned choices, Peek frame, confrontation controls, Boundaries entry and Let go dialog. |
| packages/ui/src/NpcBoundariesGrid.svelte | Plan new | Absent | Accessible who-by-kind permission grid using NTR_BOUNDARY. |
| packages/ui/src/NpcBodyHistory.svelte | Plan new | Absent | Data-driven grid/details, how counts, partner rows and empty art frames. |
| packages/ui/src/NpcSheet.svelte | Plan | 21; 142–165 | Six-tab integration and lazy child rendering; preserve existing Profile, Skills, 18+ and History behavior. |
| packages/ui/src/npc-sheet-view.ts | Plan | 29–50 | Remove per-part counter presentation, including fallback Other keys; preserve stored counters and unrelated history. |
| packages/ui/src/report-letters.ts | Plan | 284–320 | Append NTR text rows to each NPC group before the closing intent, preserving report order and all existing categories. |
| packages/ui/src/SoloWeekReport.svelte | Plan reserved | 159–164 | Existing generic group renderer already consumes lines. Keep this planned path available only if semantic NTR/frame markup is needed; no gratuitous edit required. |
| packages/ui/src/NpcActionsPanel.svelte | Plan actual date picker | 10; 19–26; 39 | Labeled Tavern/Brothel select; keep default Tavern one-click Date and dispatch venue only for date. |
| packages/ui/src/__tests__/npc-ntr-view.test.ts | Plan new test | Absent | Exact view/body/control/date/report contracts, read-only ownership, invalid/empty states and no lazy import leakage. |
| tests/e2e/npc-ntr.spec.ts | Plan new e2e | Absent | Desktop keyboard flows, real commands/import/export, E09 controls, screenshots, date/build and reload checks; local fixture builders. |
| tests/e2e/npc-bonds.spec.ts | Plan E09 plus decision 1 | 130; 207–208; 249–261 | Six-tab literal, Una warning prefix and expanded E09 audit; old three secret buttons remain exact. |
| packages/ui/src/npc-actions-view.ts | Owner decision 1 | 4; 11–14 | Optional selected date venue forwarded as guard argument 5; default two-argument view shape unchanged; hide Date/Intimacy after LetGo. |
| packages/ui/src/__tests__/npc-sheet-view.test.ts | Owner decision 1 | 60–66 | Exact History expectation drops only Hand per-part row; add exclusion controls without changing unrelated counts. |
| tests/e2e/npc-sheet.spec.ts | Owner decision 1 | 9; 229; 330; 344–407 | Six tab names, five hidden panels and six screenshot names; retain all old accessibility/reflow thresholds. |
| tests/e2e/npc-actions.spec.ts | Owner decision 1 | 76; 119; 128–134 | Six-tab literal; keep Tavern caption/default action and existing report expectations, cover chosen venue in new e2e. |
| tests/e2e/character-life-navigation.helpers.ts | Owner decision 1 | 136–137 | Hidden+visible panel total 5→7 and exact six-tab list; outer profile tabs unchanged. |
| packages/ui/src/TileManagement.svelte | Owner decisions 1–2 | 48; 110–116; 225; 339–340 | Pass retained read-only report context through character UI; use existing import/reset clearing. Do not change End Week dispatch or error whitelist. |
| packages/ui/src/CharacterLifeCharacters.svelte | Owner decisions 1–2 | 13–16; 68–74; 133–134 | Forward optional report context; existing dispatch callback supplies expectedRevision and displays command messages. |
| packages/ui/src/CharacterProfile.svelte | Owner decisions 1–2 | 12–22; 93 | Forward optional presentation context to lazy NpcSheet using type-only imports. |
| tests/e2e/npc-ntr.helpers.ts | Owner decision 1 new helper | Absent | Test-only valid NTR fixtures and shared keyboard audit helper for the new spec and existing E09; no product hook or test registration. |

The literal build-menu locations are packages/ui/src/society-view.ts:33–44 and packages/ui/src/CharacterLifeCity.svelte:61–63 (options), with rendering in CharacterLifeCity. Brothel is already active: society-view.test.ts:56–65 pins the complete Slum list, including { typeId: 'brothel', label: 'Brothel', available: true }. Correction 13 moved this work to E1. Both product menu files and that existing test remain read-only dependencies outside the edit allowlist. New E4 e2e coverage builds Brothel through the existing menu. NpcOutsideBlock.svelte is absent and must not be created; Correction 5 names NpcRelationshipTab.svelte instead.

The E4 plan row includes SoloWeekReport.svelte, but its current lines 159–164 already render arbitrary per-NPC group.lines. Adding NTR grouping may require only report-letters.ts; preserve the Svelte file unchanged unless actual markup is necessary. No new stylesheet, dependency, core/simulation/persistence path, generator draw, schema, migration, catalog value, golden or product test hook is proposed.

## Item 3 — changed pins, exact inventory

Proposed final tab order: ['Profile', 'Skills', '18+', 'Relationship', 'Body history', 'History']. History remains last, preserving the existing Home/End and wrap tests. The six-tab order is part of owner decision 2.

| File:line at pinned main | Current text/value | Before → after |
|---|---|---|
| packages/ui/src/NpcSheet.svelte:21 | const tabs = ['Profile', 'Skills', '18+', 'History'] as const | Replace with exact six-tab order above; add explicit Relationship and Body history branches so History is not a catch-all for new tabs. |
| tests/e2e/npc-sheet.spec.ts:9 | const names = ['Profile', 'Skills', '18+', 'History'] as const | Same six names/order. All keyboard/accessibility/reflow loops cover six tabs. |
| tests/e2e/npc-actions.spec.ts:119 | toHaveText(['Profile', 'Skills', '18+', 'History']) | Exact six-name list; Jealousy/neglect rows stay on Profile. |
| tests/e2e/npc-bonds.spec.ts:130 | toHaveText(['Profile', 'Skills', '18+', 'History']) | Exact six-name list; P7-D Bonds and secrets stay on Profile. |
| tests/e2e/character-life-navigation.helpers.ts:137 | toHaveText(['Profile', 'Skills', '18+', 'History']) | Exact six-name list; Description/Inventory/Work/Relations outer tabs unchanged. |
| tests/e2e/character-life-navigation.helpers.ts:136 | toBe(hasSheet ? 5 : 1) | toBe(hasSheet ? 7 : 1): one outer panel plus six sheet panels. Visible panel counts at 134–135 stay 2/1. |
| tests/e2e/npc-sheet.spec.ts:229 | hidden sheet panels toHaveCount(3) | toHaveCount(5); one visible linked tabpanel and one roving tab stop remain exact. |
| tests/e2e/npc-sheet.spec.ts:330 | ['profile', 'skills', '18plus', 'history'] | ['profile', 'skills', '18plus', 'relationship', 'body-history', 'history']; preserve screenshot index/name alignment at 365–367. |
| packages/ui/src/npc-sheet-view.ts:29–35 | startingPast spreads sex.<part>.outsider rows, then four general past rows | Exclude per-part counters from History presentation; keep Outsider partners, Brothel customers, Threesome and With another NPC. |
| packages/ui/src/npc-sheet-view.ts:49–50 | unknown counter keys are sorted into Other | Also exclude withPlayer.<part>, sex.<part>.player and sex.<part>.outsider for data-defined parts; otherwise removing startingPast rows silently puts them back in Other. Never delete stored counters. |
| packages/ui/src/__tests__/npc-sheet-view.test.ts:62–66 | counters={partners.outsider:2, sex.hand.outsider:4, act.withNpc:1}; exact rows include Hand · Outsider encounters /4 | Exact remaining rows: [{label:'Outsider partners',count:2},{label:'With another NPC',count:1}]. Move body-record assertions to the new view tests; do not pretend this counter-only fixture populated npc.body. |
| packages/ui/src/NpcActionsPanel.svelte:10,19–26,39 | mode gift/intimacy; Date immediately dispatches NPC_ACTION without venue; enabled Date shows Tavern | Add labeled Date venue select, default Tavern. Date remains one action and one activation. Explicit selected venue is sent only for date; preserve the visible default Tavern caption used by E04. |
| packages/ui/src/npc-actions-view.ts:4,11 | npcActionsView(session,npcId); npcActionAvailability(session,npcId,action,itemId) | Optional third selected-venue argument defaults tavern; pass guard argument 5 on Date. Preserve the existing default return shape so old full-view unit assertions stay exact. After LetGo, omit Date/Intimacy controls per spec §9.3. |
| packages/ui/src/report-letters.ts:309–320 | secrets followed by closing intent; no report.interactions.ntr loop | Append each NTR row.text under its npcId after existing categories, before closing intent, preserving NTR array order. Groups remain sorted by NPC id; unknown id uses Unknown NPC. No random/template reconstruction of report outcomes. |
| tests/e2e/npc-bonds.spec.ts:207–208, E08a | prefixes[4] is [] for Una; exact row is [intentLine(closing)] | prefixes[4] becomes ["Someone keeps lingering near Una at the Retainers' Hall."]; exact row is [that warning, intentLine(closing)]. Other seven prefix arrays unchanged. |
| tests/e2e/npc-bonds.spec.ts:255, E09 | loops only ['Accept','Punish','Use'] | Keep those exact three secret controls and add separate bounded Relationship/Boundaries/Body/date/dialog control visits. Exact targets and fixtures are in E2E-PLAN.md; do not replace the secret list or relax audit thresholds. |
| tests/e2e/npc-bonds.spec.ts:88 | measure enumerates querySelectorAll('button') | Enumerate button,select so the new Date venue picker receives the existing size and focus checks. Existing button checks and thresholds stay exact. |
| packages/ui/src/TileManagement.svelte:339–340 | CharacterLifeCharacters receives session, locked and callbacks only | Also forward the already-retained report as read-only presentation context. Existing report=null on import at 225 remains the clearing boundary. |
| packages/ui/src/CharacterLifeCharacters.svelte:13–16,133–134 | no report-context prop; CharacterProfile receives session/oncommand | Forward optional type-only context through CharacterProfile. |
| packages/ui/src/CharacterProfile.svelte:12–22,93 | LazyPanel NpcSheet receives npc/session/oncommand/description/notice | Forward optional report context into the lazy sheet without eagerly importing npc-ntr-view.ts. |

E08a's Una warning is a source-derived static pin: populate creates npc_w5_guild_0; count 8 means input week 9 and planning week 10; draw 1 of ntr-plan:10:npc_w5_guild_0 at seed 42 is 0.010266809491440654, below the Pure base 0.10. No post exists in that fixture, so the warning names Retainers' Hall. STATIC-PINS.json retains the draw table. This is not a product run or a substitute for RED. Freeze/confirm the exact independent warning assertion during the later released RED; a mismatch is a collected HOLD, not permission to change a fixture.

## Protected pins and negative inventory

Whole-repository search SEARCH-24.txt covers the requested UI/body/build/download terms across every tracked path. SEARCH-49.txt covers exact UI assertions/routes; SEARCH-81.txt covers snapshot/golden/chunk references across packages, tests and scripts; SEARCH-84.txt covers all tab and per-part-counter candidates. Full outputs remain attached, including long fixture JSON rows; none was rewritten. No .snap baseline update is proposed.

| Existing evidence | Before → after |
|---|---|
| npc-sheet-view.test.ts:89–102; npc-sheet.spec.ts:147–181 | Keep the five 18+ Sex-exp progress bars, labels, caps, Mind/Lust/Arousal/Beauty and no-interactive-child assertion. The spec replaces History per-part encounter counters, not Sex-exp. Body history additionally displays the same tier from life.sexExp. |
| npc-sheet-view.test.ts:105–122; npc-sheet.spec.ts:184–205 | Keep Posts/Wellbeing/Milestones/Other and recent-20 ordering. Add exclusion coverage; unrelated history values stay exact. |
| household.spec.ts:34–40 | End still focuses History; Starting past still has Outsider partners=2. No path edit needed. |
| npc-sheet.spec.ts:207–243 | One tab stop and one visible linked panel stay; wrap/Home/End still reach Profile/History. Only the hidden count and names change. |
| npc-sheet.spec.ts:332–418 | Desktop text contrast ≥4.5, boundary/focus ≥3, 44px targets; all 320/375 geometry bounds and recent report rows stay. Six-tab loops extend coverage; no count/threshold/time relaxation. |
| npc-actions.spec.ts:56–65,76; npc-actions-view.test.ts:88–93 | Seven actions and operating-Tavern guard stay for ordinary NPC/default Tavern. E04 can still find the exact Tavern caption. Brothel selection reads the real built-building guard, including disabled/zero-worker built Brothel; old default assertions stay. |
| npc-actions.spec.ts:128–134 (E11), npc-bonds.spec.ts:212–220 (E08b),222–247 (E08c) | Preserve existing full arrays/state comparisons. These seeded fixtures have no newly rendered NTR row in their pinned setup; the source-arithmetic table and fixture preconditions were reviewed. No generator/fixture change to hide NTR. Later RED must protect them unchanged. |
| npc-actions-view.test.ts:193–231; npc-bonds-view.test.ts:251–264 | Their synthetic reports omit ntr, so current exact grouped lines, six letters and stamps stay identical. Add NTR-only/mixed/unknown NPC/frozen-source assertions in npc-ntr-view.test.ts instead of altering unrelated synthetic reports. |
| report-letters.test.ts:89–109,113–151,545 onward; ledger.spec.ts:84 | Six letters/senders/ordering/stamps stay; NTR lives in the existing household section. Full report objects from the dispatcher are unchanged because no simulation code changes. No report or catalog golden regeneration. |
| society-view.test.ts:56–65; core/trial society-map/building pins; character-life-observation.test.ts building ids | Brothel is already present/buildable from E1. All list/count/catalog pins stay byte-identical. E4 adds an end-to-end menu check only. |
| first-download.spec.ts:8,11–14,49–65 | BUDGET=250_000; eight PANELS; two EAGER controls; assets/NpcSheet-*.js and SoloWeekReport-*.js patterns all stay. Content hashes may change naturally; no hard-coded hashed name assertion exists here. |
| npc-actions.spec.ts:124–125; npc-bonds.spec.ts:265–269; first-download.spec.ts:104 onward | Held/failing NpcSheet/SoloWeekReport routes and focus invariants stay exact. New components are static descendants of those lazy roots, not extra initial panels. |
| v16-load.test.ts:17; v17-load.test.ts:21 and migration/generator fixtures | withPlayer precedence and old sex counters stay in saves. E4 only filters presentation. No fixture/generator/migration edit. |
| simulation fixtures/p7e-e2-main-baseline.json; catalog-golden.test.ts and path-diff proofs | Frozen oracle/catalog/save bytes unchanged; no product core/simulation/persistence path is allowlisted. |
| npc-bonds.spec.ts:273–280; npc-actions.spec.ts narrow cases; navigation accessibility cases | Existing 320/375 overflow/focus/size and default P7-D secret/road checks remain exact; add narrow E4 surfaces using the same bounds. |

## Item 4 — actual UI command and error route

CharacterLifeCharacters.svelte:68–74 dispatches directly through executeCharacterLifeCommand with current session.city.revision and renders interactionError at 131 as role=alert. CharacterProfile:93 passes this callback to NpcSheet. Therefore the separate known-code whitelist in TileManagement:96 is not on the NPC-sheet action route and does not need an E4 edit. No simulation command is called merely to compute a view.

| Control | Payload, with expectedRevision supplied by existing callback | Disabled/absent condition | Keyboard and error display |
|---|---|---|---|
| Intervene / Peek | NTR_CHOOSE {npcId,choice:'intervene' or 'peek'} | phase not Planning; LetGo; any global pending refusal; no planned event for actions.week; choice already non-null; AP=0, in that precedence | Roving sheet tab → Tab to button → Enter/Space. Keep aria-disabled buttons focusable with aria-describedby; handler guard dispatches zero when blocked. Same exact E3 message appears beside control; unexpected denial is parent role=alert. Choice is not rerolled/resolved on click. |
| Plead | NTR_CONFRONT {npcId,confrontationId,answer:'plead'} | phase; LetGo; card no longer present. Pending refusal/notice does not independently block Plead. | Tab/Enter or Space; after removing card, focus next card or section heading. NO_CONFRONTATION shown verbatim, no stale optimistic removal. |
| Allow from now | NTR_CONFRONT {npcId,confrontationId,answer:'allow'} | phase; LetGo; any global refusal or this target's notice; missing card | Same keyboard path; PENDING='Answer the pending refusal or notice first.' beside card and in parent alert on failed dispatch. No past body/how rewriting. |
| Boundaries cells | NTR_BOUNDARY {npcId,laneId,kind:'harassment' or 'encounter',allowed:!current} | phase; LetGo; any global pending refusal or target notice; lane absent | Native table headers plus focusable aria-pressed button per cell; Tab/Shift+Tab then Enter/Space; exact Allowed/Not allowed text, no colour-only state. UNKNOWN_LANE/PENDING/LET_GO shown, original cell retained on refusal. |
| Let her go | NTR_LET_GO {npcId} after dialog confirmation only | Offered when actual highest lane reaches Corrupted and not already done; confirm disabled in Report or while this NPC has pending refusal | Open by Enter/Space; dialog focuses Cancel, traps Tab/Shift+Tab, Escape cancels, confirm dispatches once and closes only on success. Cancel/close restores opener; success moves focus to let-go status. PENDING/NOT_CORRUPTED/ALREADY_LET_GO/LET_GO displayed without guessing success. |
| Date venue + Date | NPC_ACTION {npcId,action:'date',venue:'tavern' or 'brothel'} | Real npcActionAvailability(...,undefined,venue): phase, global refusal, unknown NPC, LetGo, NPC_LOCKED, AP, then NO_VENUE or NO_TAVERN. Date/Intimacy omitted after LetGo; other five actions remain. | Tab to labeled select, Home/Arrow keys select, Tab to existing Date button, Enter/Space. Selection alone changes no business state. NO_VENUE='A built Brothel is required for a Date.'; refusal continues the existing P7-C prompt and paid-log flow. |

All new payloads use the existing expectedRevision contract; no extra player/AP/body fields are sent. A stale submission shows STALE_COMMAND='The plan changed. Refresh the action before retrying.' and leaves UI bound to the unchanged returned state. UNKNOWN_NPC, NO_EVENT, ALREADY_CHOSEN, NO_ACTION_POINTS, LET_GO, NO_CONFRONTATION, UNKNOWN_LANE, PENDING, NOT_CORRUPTED, ALREADY_LET_GO and generic INVALID_COMMAND/FORBIDDEN/INVALID_STATE/EXECUTION_ERROR stay distinct. Do not turn command errors into successful local toggles.

Correction 18 route coverage, with no new simulation edits:

| E3 route | E4 obligation |
|---|---|
| R01 | Global refusal disables both paid choices with REFUSAL_OPEN; no AP/log append. |
| R02 | Let go is PENDING for target refusal; existing Force guard reads LET_GO on imported residual states; Accept still settles a paid refusal. |
| R03 | Allow and grid share the same PENDING reason/precedence; Plead keeps its free independent path. |
| R04 | Let go's real command clears a request without penalty; imported residual request cannot be accepted. UI never edits household.notice itself. |
| R05 | Selected Brothel venue survives a refused Date and existing export/import/Force transaction; do not overwrite pending.venue from the selector. |
| R06 | UI reads completed body writes only. Voluntary/forced/request append once through core/simulation; viewing/switching tabs/parts cannot append or reroll extras. |
| R07 | No UI-side attention/neglect/jealousy/arc calculation or update. Let-go label and absent partner actions reflect committed state. |
| R08 | Real sale/release keeps paid ntrChoose cost; subsequent reports omit bookkeeping/departed NTR. Context rows never recreate removed NPCs. |

## Item 5 — bundle and End Week

Historical E3b evidence at tested head 349a776e (same tree as f2f0227d) records 209,620 B first-download gzip, measured files assets/index-Cxqd0Vgf.js and assets/index-DoJjWli4.css, cap strictly less than 250,000 B, headroom 40,380 B. It is a cited prior measurement, not a rerun here.

| New code | Intended output boundary |
|---|---|
| NpcRelationshipTab, NpcBoundariesGrid, NpcBodyHistory, npc-ntr-view, NpcActionsPanel venue changes | Static imports under assets/NpcSheet-<hash>.js and its lazy CSS; no new dynamic root/PANELS entry. |
| report-letters NTR grouping and any SoloWeekReport semantic markup | assets/SoloWeekReport-<hash>.js, or Vite's lazy shared helper if emitted; do not pull these functions into eager character parents. |
| Optional context prop plumbing in TileManagement/CharacterLifeCharacters/CharacterProfile | Existing index eager chunk; type-only imports erase. Estimated +300–1,000 B gzip total initial increase, approximately 209,920–210,620 B; this is an estimate to measure at GREEN. |

Actual chunk factoring/hashes must be checked after the later authorized build. The eight-panel filenames/patterns and no-extra-request-at-startup gate remain exact. No art asset, new font or dependency is added. NTR data is already consumed by simulation, so UI reuse does not introduce a new catalog download.

No proposed change affects END_WEEK dispatch, runInteractionWeek, runNtrStep, post readers or core rules. TileManagement only forwards an existing report; it does not change the End Week path. Recommend no separate paired timing benchmark for this UI-only PR, owner decision 4. Mandatory normal npm test still includes the existing 100-NPC across60 test at npc-interaction-simple.test.ts:390–470 with the same 600000 ms timeout, both replay variants and unchanged oracle. No timing helper, comparison metadata or transition script is changed/run. If the owner instead requests paired timing, a separate release must specify base f2f0227d and the helper's two metadata lines (currently E3a base 2fdff220/94f8968b); do not silently measure against the old comparison base.

## Item 7 / Item 8

LINE-ESTIMATE.md proposes a split above 1,500 lines. p7e-e4-run.json is the requested full 21-path proposal, with base f2f0227d, branch feat/p7e-e4-ntr-ui, future worktree p7e-e4 and delivery/runner. It is unrun and is not a release to create an environment. A split requires the Orchestrator's released subset and new Step 0 for the second base.

Next action (under two minutes): review the five collected choices in STEP0-HOLD.md.