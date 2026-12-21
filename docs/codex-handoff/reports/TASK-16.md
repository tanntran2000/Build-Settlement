# TASK-16 · Independent G4 review of PR #150 · P7-E E4a

| Field | Value |
|---|---|
| Inspected detached | f10b82d57c34663c4caa4abffed76b2290cded10 |
| Tree | bb9e0ca51b4228ddc101ff1cfbcc9a18c0ec34c3 |
| Sole parent and main base | f2f0227d15939bf5ff252e469b48282f17339d89 |
| Mailbox read | 73fbdcd95e60ec02514ad5b9c37bfd89b22728b4 |
| UTC date, model, launch | 2026-12-21 · GPT-6 Codex · T3 Claude on TUF, new PR thread, protocol v1.6 |
| Binding references | 865ae9a1 Corrections 1, 2, 4, 5, 19 and spec v0.10 §§7.2–7.3, 9.3, 10, 13 · Step 0 b792a3f1 · RED c7cc852a · delivery a1df8d2b |

## Results

| Check | Evidence at reviewed head |
|---|---|
| Scope | Git diff check and programmatic set comparison exited 0. Exactly 16 approved paths within 21, +803/−13. Five tabs in order with History last. No E4b feature, non-UI production path, dependency, CI, timeout or threshold change. |
| LAW-02 | Four E3 commands go through CharacterLifeCharacters.interact with session.city.revision. Only success publishes state. Direct Node probe on frozen, aliased NTR data left input unchanged after output mutations. |
| Disclosure | Visible lanes determine lead and level. Current warning precedes retained warning or excuse. Undiscovered regulars are masked in the grid. One confrontation leaks its lane category, see finding 1. |
| Context | Type-only parent imports forward the retained report into the lazy sheet. Week, NPC, exact spot, unique Peek/event rows and stored view gate the scene. A real Shadow result projected correctly. Missing and stale context returned null. No new save field or synthetic excuse. |
| Controls | Guard precedence and reason strings match E3, including free Plead with Allow and Boundaries blocked by a notice. Native buttons, keyboard tabs, modal focus wrap, Escape and Cancel without dispatch, one Confirm call. Date and Intimacy button entries disappear. See findings 2 and 3. |
| Accessibility and text | English, short non-graphic copy, empty art frame, text tiers and numeric Core marks. Bond uses arcStageName and “Core: not tracked”. Builder smoke log cases 362–363 passed sheet reflow at 320/375. Cases 297/320 passed E09 at 1280/1600 with incomplete coverage, see finding 4. |
| RED integrity | Compared all eight tests against c7cc852a delivery/RED.patch. Six identical Git blobs. Only npc-ntr.helpers.ts and npc-ntr.spec.ts differ by ntrReturn, returns after export, grid reopening and targeted keyActivate. All assertions and expected values retained. Finding 3 predates r1. |
| Bundle | Lazy NpcSheet imports the tab, grid and projection. Builder smoke log lists NpcSheet-DCS-yk7r.js and separate CSS. FIRST-DOWNLOAD-SUMMARY.json matches head/tree and reports 209,716 B gzip, +96 B from base, below 250,000 B. |

## Findings

### P2 · 1. An unidentified confrontation reveals the Strangers lane

`packages/ui/src/npc-ntr-view.ts:13,63` uses the grid label for the card before checking discovery. Spec §7.3 and Correction 2 require “a man” for an obscured view. The grid itself should still say “Strangers”.

Reproduced with the initialization from `tests/e2e/npc-ntr.helpers.ts:29–49`. Set mind to 0, clear discovered and confrontations, and set planned.laneId to strangers. The live-state validator passed before and after NTR_CHOOSE with peek. Advance city.world.week from 2 to 3 and call runNtrStep with week 3 and seed 2. Pass the returned rows in week 2 context. The view was shadow, discovered was empty and the card read “Strangers · Encounter · Week 2”. That tells the player which boundary Allow will affect despite the obscured view.

Gate the card label on discovery before calling laneName, using NPC_NTR.text.unidentifiedMan for any undiscovered card lane. Add a regression for this case alongside V10 and keep the grid pin.

### P2 · 2. An open Intimacy form survives Let her go

`packages/ui/src/npc-actions-view.ts:10`, `packages/ui/src/NpcSheet.svelte:175` and `packages/ui/src/NpcActionsPanel.svelte:52–58`. With the Corrupted fixture and points left, open Intimacy, leave Choose a part open and confirm Let her go on Relationship. The same NPC and actions panel stay mounted. Filtering the action list leaves local mode set to intimacy, so the selector, Continue and Cancel intimacy remain. Continue becomes disabled without a reason because its backing entry is gone. The command guard prevents submission.

The Node probe confirmed enabled Intimacy before the command and both entries absent afterwards. The remaining form follows from component lifetime and the mode-only condition. Key the actions panel by the letGo flag at the existing sheet call site to clear transient selection on transition. Check the open-form case before leaving the sheet.

### P2 · 3. E06 can pass with both forbidden buttons present

`tests/e2e/npc-ntr.spec.ts:108–110` and `tests/e2e/character-life-navigation.helpers.ts:157–159`. The final export selects Session. The next two zero-count locators start under the character window, so an absent sheet satisfies both. Restoring the old unfiltered button list would still satisfy these two checks.

Run both absence checks while the Let go status and NPC sheet are visible, before the final export. Keep the state equality check. Include a positive check for a retained action and verify the open selector from finding 2 disappears.

### P3 · 4. E09 skips focus measurements for new controls

`tests/e2e/npc-ntr.helpers.ts:79–94`. At either desktop width, trace inspect calls. The helper opens Relationship before measuring, activates Back to Relationship without inspecting it, and uses an enabled fixture only. Neither the new tab nor Back receives its own metrics. The Step 0 E2E-PLAN also calls for blocked controls.

Measure the focused tab and Back before moving on, then audit a blocked fixture at both widths using the existing thresholds. Preserve the separate secret controls.

## Limits

Independent Git checks and the Node 24 probe exited 0. The probe used in-memory TypeScript transformation and workspace import resolution against the detached source. It exercised the dispatcher, weekly step and projections. UI lifetime and focus findings are source traces. No browser run or full smoke was performed. The checkout lacked node_modules and the architecture command stopped at missing @typescript-eslint/parser. No dependencies were installed. I did not independently rerun Vitest, typecheck, lint, build or size measurement. Builder delivery/GREEN-REPORT.md records focused 38/38 and 110/110, gates 1–7 and 4,825/4,825 units. SMOKE-SUMMARY.json and runner/e4a-smoke.txt record 576/576 at the reviewed head. Correction 19 excludes a separate timing run.

VERDICT: FAIL
