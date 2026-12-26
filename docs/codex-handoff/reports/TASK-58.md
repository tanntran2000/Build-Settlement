# TASK-58 · Independent G4 review · PR #167 · Lipstick L3

| Review record | Value |
|---|---|
| Commit inspected detached | `3dd4d932be587a9350dd87376faae9441db5a6b4` |
| Tree | `f5fb882b69828bd344b8e498b2a40ee58e5c624a` |
| Base | `f017c90aca4c2feecb12281ba915e36e31eb9482` |
| Mailbox head read | `56abd74743f658e72691be13335a3a4af767ba03` |
| Date, model and launch | 2026-12-26 UTC · GPT-6 Codex Cloud · T3 Claude on TUF, protocol v1.6 |
| Authority | Plan and spec at `02532da24c2d141014ae192cb072d897921f613e`, approved L3 Step 0 decisions, release brief and delivery |

| Check | Independent result |
|---|---|
| 1–3 · Availability, progress and refusals | Ask, Silent and Follow agreed with dispatch in 12 comparisons across normal, pending, exhausted and report states. In planning, End Week succeeded in all three cases. NEXT_WEEK restored answers from a locked fixture. Other controls disagree with dispatch, including a modal that hides the error. See findings 2–3. |
| 4 · Reminder and smear | Shell checks planning, unanswered scene and matching NPC. A week 2 door scene kept week 1 on the Follow confrontation. All six applications were blocked while unanswered and succeeded after Silent. Cherry smear survived each replacement and reload, then cleared at End Week. |
| 5–6 · Copy, identity and prints | Reviewed plan and approved table including Grape. Checked 336 scene projections across kinds, moods, lip states, answers and Peek views for unresolved placeholders. Allowed Date history reveals an unknown name. Both print lists use stored names. Unanswered End Week produced the approved Letters line. |
| 7–8 · Access and loading | Traced Talk, Gift, Order rest and Date through interact, heading focus on live opening, result focus after tick and no focus request on reload. Both panels use LazyPanel and its failure alert. Delivery records separate chunks and 21 passing lipstick browser cases at the final head. See modal exception below. |
| 9 · Scope and evidence | Four commits, 17 product and 7 test files, +526/−26. Only scene.enabled changed in core/simulation product code. Approved existing test deltas retain the switch-off check and other expectations. UI dispatches commands. git diff --check exited 0. Delivery reports gates 1–7 exit 0 and 6,170 unit passes. TASK-58 reports Tester smoke 689/689 and 239,380 B. Quality Gate CI run 51934378839 was in progress when checked. |

## Findings

### P2 · 1 · An allowed Date reveals an undiscovered regular in History

`packages/simulation/src/npc-lipstick-command.ts:56`, `packages/ui/src/npc-sheet-view.ts:55`, `packages/ui/src/npc-ntr-view.ts:14-16`

Reproduced with the L2 lipstick fixture, week 2. Add regular r1 (Aldric, makers) with Live 100, Core 0 and no discoveries. Allow Encounter for r1 through NTR_BOUNDARY, add the fixture Tavern, set world seed 9 and take a Tavern Date. Boundaries calls him “a man”. After save/load, History says “With Aldric while you were away, as you allowed.” The discovered list is still empty. The command inserts the private name into saved history before the view can mask it.

Use the approved “a stranger” fallback at history creation unless the lane is discovered. Test undiscovered and known regulars through reload. The writer exists on main, where the switch prevents this Date path. Enabling scenes exposes it here. This fix touches a rule file outside L3's switch-only scope.

### P2 · 2 · Let her go opens a modal that cannot confirm and hides the refusal

`packages/ui/src/npc-ntr-view.ts:32-41,65-74`, `packages/ui/src/NpcRelationshipTab.svelte:36-39,52-54,144-155`, `packages/ui/src/CharacterLifeCharacters.svelte:139`, `packages/simulation/src/npc-ntr-command.ts:28`

In fixture(), set world seed 1, Strangers Live 100 and doorstep to week 1, strangers, cherry. Talk in week 2, save and reload. With the door scene unanswered, both Let her go and Boundaries project enabled with a null reason. Both commands returned SCENE_OPEN. Confirm let go leaves the modal open on failure. The alert is outside the modal in the inert character page, so the player must cancel to reach the explanation or the scene. Warned-event and confrontation controls also omit this guard.

Apply sceneOpen(session, npcId) after the phase check to all four relationship command groups. Display SCENE_OPEN.message inline and prevent opening the blocked modal. Test keyboard and touch before and after answering. These projections and the guard already exist on main, where ordinary play cannot open the scene.

### P2 · 3 · Other controls offer actions the scene blocks

`packages/ui/src/npc-bonds-view.ts:38-44`, `packages/ui/src/CharacterLifeCharacters.svelte:172-189`, `packages/ui/src/EquipmentView.svelte:65-70`, `packages/ui/src/CharacterLifeCity.svelte:129-133,161-168`, `packages/ui/src/AcquisitionPanel.svelte:91-96`, `packages/ui/src/HouseholdNotice.svelte:54-58`

Use the same open scene. With a revealed unanswered spy secret (sinceWeek 1), all three choices project enabled. Accept returns SCENE_OPEN. Release with free storage, Assign to field-1, changing basic clothing and moving to house-5 also returned SCENE_OPEN despite usable controls. L3_E06 itself clicks Move and verifies the correct message only after rejection. Sell for an otherwise eligible slave and non-request notices likewise omit the scene from their reasons. This is a pre-action mismatch. The new item error mapping and City refusal text are correct after dispatch.

Use the shared per-NPC scene check in the affected availability projections, preserve command refusal precedence, and describe blocked controls with the exact reason. Keep unrelated NPCs usable. Cover open and answered states, including stale alerts after answering. Coordinate any extra paths and the Move test change with the owner. The omissions are present on main but become reachable through normal scene opening in L3.

## Limits

Independent checks used Node 24 in memory with TypeScript import resolution and Node assertions for the fixture helpers. The final command, reload, projection and smear probes exited 0. No dependencies were installed. The checkout lacked node_modules, so I did not rerun Vitest, build or browser checks. Focus, touch, 375 px layout and chunk behavior were assessed from source, tests and delivery evidence. No full smoke or 500-seed bot was run, per task. No merge or code edits.

VERDICT: FAIL
