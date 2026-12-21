# E4b Step 0 re-pin

Release: a6a18cd1dde6fb783967db202aaa1cdc3cd85c1f. Model: gpt-6.1-sol; effort: xhigh.
Base: a098d4d962e27c52c590fdae30a208ff6441e96b; tree: 919ead50e5ced1819d3164f688499e1176b1efc4.
The fetched origin/main matches the release. E4a's merge has the tested fix-1 tree. This is a source inspection, not a claim about the running remote CI.

Result: CONTINUE. No owner decision found: all 15 paths below are in Correction 19's 21-path union. No save, core, simulation, catalog, dependency, timing, golden or CI edit. Estimate 1,160 changed lines (range 1,000–1,400); stop if the actual scope exceeds about 1,500.

## Allowlist with reasons

The exact runner array is allowlist.json. Permission for a product path is for the later GREEN; this turn changes tests only.

| Path | E4b reason |
|---|---|
| packages/ui/src/npc-ntr-view.ts | Add read-only npcBodyView to the existing lazy projection module; catalog parts/acts, tier, counts, how, Earlier and disclosure. |
| packages/ui/src/NpcBodyHistory.svelte | New catalog-driven five-part grid/details, empty frames, how text/bar and keyboard navigation. |
| packages/ui/src/NpcSheet.svelte | Final sixth tab and Body history branch; preserve E4a Let go keyed action reset. |
| packages/ui/src/npc-sheet-view.ts | Filter per-part counters from Starting past and Other only; preserve stored data and all unrelated History. |
| packages/ui/src/report-letters.ts | Group emitted NTR text under its NPC after existing categories and before closing intent. |
| packages/ui/src/NpcActionsPanel.svelte | Accessible Tavern/Brothel picker; selected date dispatch; reset transient selection when its underlying target/state changes. |
| packages/ui/src/npc-actions-view.ts | Optional date venue forwarded to the existing real availability guard; default shape unchanged. |
| packages/ui/src/__tests__/npc-ntr-view.test.ts | Add exact body, disclosure, ownership, grouping and venue regressions without touching E4a assertions. |
| packages/ui/src/__tests__/npc-sheet-view.test.ts | Approved Hand expectation removal and full per-part exclusion tests. |
| tests/e2e/npc-ntr.spec.ts | Body keyboard/counts/bar, date/build/export, report, blocked controls, screenshots and narrow tests; final E4a tab literal. |
| tests/e2e/npc-ntr.helpers.ts | Valid complete body/date fixtures and bounded Body/date E09 visits using existing callbacks. |
| tests/e2e/npc-bonds.spec.ts | Final tab literal, exact Una warning, selector measurement and bounded separate E4b audit. Keep Accept/Punish/Use unchanged. |
| tests/e2e/npc-sheet.spec.ts | Six-name, hidden panel and capture-name pins; existing keyboard/desktop/320/375 loops extend to Body history. |
| tests/e2e/npc-actions.spec.ts | Final six-tab pin only; preserve default Tavern action/report controls. |
| tests/e2e/character-life-navigation.helpers.ts | Seven hidden+visible panels and final six-name list only. |

## Every E4b before → after row, re-pinned to a098d4d9

| Base file:line | Before → after |
|---|---|
| npc-ntr-view.ts:28–77 (packages/ui/src/) | Only npcNtrView/NpcNtrView → append npcBodyView(session: Pick<CharacterLifeSessionState,'npcs'>, npcId). Unknown id null. Catalog order; tier from life.sexExp; recorded=sum acts; fresh how. Earlier first only when positive; configured rows even zero. Partners You, r1/r2/r3 (a man unless discovered), Strangers; empty array renders No recorded partners. |
| NpcBodyHistory.svelte (packages/ui/src/, absent) | No Body surface → grid Hand/Mouth/Breast/Vagina/Ass with tier/count/frame and unique Open details controls; details Back to grid/Previous part/Next part, edge reasons, Together/Cheating/Shared counts and act rows. Local selection resets for underlying NPC/body changes, no state writes or image request. |
| NpcSheet.svelte:24,145–171 | Profile/Skills/18+/Relationship/History; History fallback → Profile/Skills/18+/Relationship/Body history/History, explicit new branch. Keep History last, roving arrows/Home/End and E4a action key at175–179. |
| npc-sheet-view.ts:29–36,45–50 | Per-part outsider rows appear in Starting past; unknown per-part keys fall into Other → exclude sex.<part>.outsider, sex.<part>.player and withPlayer.<part> for catalog parts from both groups. Keep four general past counters, unrelated Other and recent20 unchanged. |
| __tests__/npc-sheet-view.test.ts:60–66 | Exact Hand outsider4, Outsider partners2, With another NPC1 → exact Outsider partners2, With another NPC1. Counter-only fixture does not invent body records. Add all-part exclusion and stored-data controls. |
| report-letters.ts:284–320 | Existing categories then closing intent, ignoring interactions.ntr → append each emitted NTR row.text under row.npcId before closing intent, array order retained, sorted NPC groups and Unknown NPC fallback unchanged. |
| SoloWeekReport.svelte:159–164 (read-only) | Generic group.lines renderer → unchanged; report projection is sufficient. Six letters/senders/stamps remain. |
| NpcActionsPanel.svelte:10–26,39 | No selected venue, immediate date without venue, Tavern caption → labeled Date venue select; Tavern default and exact caption preserved; Brothel option/reason reflects built guard; date only sends selected venue. Selection is presentation only; pending venue belongs to the stored refusal. |
| npc-actions-view.ts:4,11 | Two arguments; default availability call → optional third Tavern/Brothel argument; pass venue as guard argument5 for Date, preserve all default view fields and E4a LetGo filter. |
| tests/e2e/npc-bonds.spec.ts:208–209 | Una prefix [] → ["Someone keeps lingering near Una at the Retainers' Hall."]; exact row warning then closing intent; other seven prefixes unchanged. Confirm emitted warning before target UI assertion. |
| tests/e2e/npc-bonds.spec.ts:89,249–271 | button measurement; original3 secret visits plus28 E4a visits → button,select measurement and separate bounded Body/date visits including focused tab, grid controls, Back, previous/next and blocked states at1280/1600. No threshold or timeout change; original controls remain exact. |
| tests/e2e/npc-sheet.spec.ts:9,229,330,344–407 | Five names,4 hidden panels,five capture names → six names,5 hidden panels,six capture names (body-history before history). Keep one tab stop, visible panel count,44px,4.5/3 contrast,3px outline and all320/375 bounds. |
| tests/e2e/npc-actions.spec.ts:119 | Five-name list → exact final six-name list; default Tavern caption and E11 reports untouched. |
| tests/e2e/character-life-navigation.helpers.ts:136–137 | hasSheet?6:1 and five tabs → hasSheet?7:1 and six tabs; visible counts and outer tabs unchanged. |
| tests/e2e/npc-ntr.spec.ts:10 | E4a-added five-tab assertion → exact six-tab list. This is the new pin since the original E4 Step0. |
| tests/e2e/npc-ntr.spec.ts:69–70 | E4a Plead absence check follows exportLife → return to Relationship and assert panel visible before the unchanged absence assertion. This strengthens a control under the release's visible-view lesson; no expected value changes. |
| tests/e2e/npc-ntr.helpers.ts:79–114 | E4a focus audit with enabled and blocked fixtures → retain it, add independent Body/date audit helper; exports return to their visible sheet before further UI assertions. |
| society-view.ts:33–44, CharacterLifeCity.svelte:61–63 (read-only) | Brothel already buildable → no menu edit; new browser test performs real BUILD on Slum and compares full dispatcher/export state. |

Paths without a prefix in this table are under packages/ui/src unless explicitly marked tests/e2e. SOURCE-PINS.json records the complete Git blobs and numbered lines read at the base; all references above are from git show origin/main, not the docs checkout's product tree.

## Changes since E4 Step0 and protected pins

E4a already ships npcNtrView and both Relationship surfaces; the three context parents are therefore excluded from this subset. E4a changed every old four-tab pin to five, panel total5→6, hidden3→4 and screenshot mapping4→5. E4a also added npc-ntr.spec.ts:10, the existing E09 helper, and the Let go actions key. These are re-pinned above; retain all E4a assertions except the exact final tab literal.

TASK-16 disclosure rule applies to Body partners: a regular name appears only when discovered, including Earlier records. Strangers is the explicit body partner category. Every presence/absence test has a visible containing view; exportLife leaves Session, so return before subsequent assertions. Body navigation and date selection preserve full checkpoint equality. Date tests check ordinary Tavern, no Brothel, built disabled/zero-worker Brothel, no Tavern, real build, real Brothel dispatch, and stored Brothel refusal roundtrip. No body is inferred from old counters. Zero bars must have finite zero widths. Every new control, focused tab, Back and previous/next gets enabled/blocked E09 coverage with the existing bounds. No new dialog is needed.

Protected: five18+ Sex-exp bars/caps, general Starting past, unrelated Other/recent20, default seven actions, original secret choices and E4a LetGo form reset, report arrays without NTR, E08b/E08c seeded rows, Brothel catalog/menu pins, first-download250000 cap/panel patterns, lazy loading, save/codec/oracle bytes and normal across60 timeout. No separate timing run.

## Estimate and environment decision

Estimated product:330 lines; unit:230; browser/helpers:560; exact existing pins:40; total1,160 (1,000–1,400). RED will leave all product files unchanged. If a new path, state shape or larger range becomes necessary, collect HOLD before editing it.

The user explicitly requests a new worktree and preservation of p7e-e4a. Worktree inventory before setup: main docs/worktree-storage-rules; retained unrelated feat-city-navigation-windows; p7e-e4a at23e22cd0. Create only p7e-e4b at the pinned merge, branch feat/p7e-e4b-ntr-body-history. E4a cleanup remains an owner decision. No removals, stashes or resets.

Next: create the assigned E4b worktree and run npm ci through the shared runner.
