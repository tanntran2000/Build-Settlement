# Lipstick L3 fix-1 — delivery

PR #167: https://github.com/tanntran2000/Build-Settlement/pull/167. Exact tested and pushed head: 522da51df6def2042e86cfcc77a1994439b922b1; tree 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9. No open HOLD. The Tester pass is next; no Builder review task or TASK-59 was launched. GitHub workflows were automatically triggered by the push; github-state.json records two pending checks at handoff.

## Authority and commits

Owner decisions, verbatim: "Duyệt sửa 3 lỗi L3" (plan 912b92e0c2935fd157ad061665891132b1958276, Decision on the TASK-58 findings) and "Ok làm đi" (plan f928b66103f00d8514388ca6ac53dc4976989be7, third correction of F02). TASK-58 report at 3847c3c1 and review at af0d7678 were read before implementation. Resume brief: mailbox 15f30671.

| Item | SHA / subject |
|---|---|
| Base | 3dd4d932be587a9350dd87376faae9441db5a6b4 |
| Base tree | f5fb882b69828bd344b8e498b2a40ee58e5c624a |
| RED | 0769ce2b0deeee7b8b7118e781896ecf0687383e — test(ui): cover TASK-58 scene refusals and History |
| GREEN | 522da51df6def2042e86cfcc77a1994439b922b1 — fix: explain scene refusals before actions and protect History |
| Final tree | 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9 |

The final tree exactly matches the approved cloud trial tree 95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9. The 14 accepted product files were compared against the preserved HOLD patch and hashed before resumption; their bytes remain unchanged. Only the approved F02 fixture changed during this resumed run. The GREEN commit also contains the already accepted new-test fixture corrections.

## What changed

1. History: the single allowed simulation line names an allowed regular only when discovered includes the lane id; otherwise it uses a stranger. Real Date cases cover unknown and discovered men before and after save/reload, and preserve a History line already stored. No random draws, meters, command rules or save fields changed.
2. Relationship and Secret: NTR choices, confrontations, boundaries and Let her go expose the command refusal before a press. Let her go does not open its dialog while blocked. The existing dialog consumer also retains its inline reason if the scene begins while the dialog is open. Secret preserves the command’s phase/refusal/scene order. Every scene reason uses SCENE_OPEN.message.
3. Other controls: Work Assign, Unassign and Release; roles; Equip, Unequip and basic sets; home Move; Sell; Replace of her post; Mansion room/training; and notice renew/release/accept/decline are guarded and linked to the visible reason with aria-describedby. Existing signatures retain optional last session arguments. Answering immediately clears the scene reason. Other NPCs, the Lord, Destroy, Claim, buying, building elsewhere and End Week keep their existing availability.

F02 now posts her to plain-1 with an enabled level-1 processor and replaces it with workshop after Silent. Its other assertions remain: Unassign and Replace blocked with the exact reason, Assign workers and Pause usable, export unchanged before the answer, and successful Replace afterward. The first resumed run passed both widths. The earlier HOLD was caused by an invalid new-test assumption: field-1 is fertile and only farm can be built there; ranch is not in the catalog. No further product fix was made.

## RED and final results

| Run | Passed | Failed | Notes |
|---|---:|---:|---|
| Verified RED unit | 70 | 11 | 81 total; 29 new cases, including answered/other-NPC checks that already passed |
| RED browser | 0 | 21 | 20 new cases plus changed existing L3_E06; two logs in red/ |
| Resumed F02 before GREEN | 2 | 0 | 1280 and 375 px |
| Final full unit | 6199 | 0 | 6199 total; 0 pending |
| Final affected browser set | 430 | 0 | 20 files; 0 skipped, 0 flaky |

The final browser set is exactly browser-files.json, covering lipstick/scenes, relationship, equipment, city/homes, Mansion, acquisition and notices. Normal production build gate 7 preceded it, --trace off was used, and retries remained 0. F01 covers all four controls with keyboard and touch at both widths, the before-press reason and unchanged export, and successful actions after Silent. L3_E06 verifies Move blocked with the reason, unchanged export, and successful Move after the answer. No existing assertion other than L3_E06 changed. No full smoke or standalone bot run was performed on TUF, per the brief.

## Gates 1–7 at the final head

| Gate | Command | Exit |
|---|---|---:|
| 1 | git diff --check origin/main...HEAD | 0 |
| 2 | npm run lint | 0 |
| 3 | npm run typecheck | 0 |
| 4 | npm run check:architecture | 0 |
| 5 | npm run test:architecture | 0 |
| 6 | npm test -- --maxWorkers=2 --reporter=default --reporter=json --outputFile=<delivery>/gate-6-results.json | 0 |
| 7 | npm run build | 0 |

Commands ran in this order with no source change. Each gate text log contains UTC, tested head/tree, command, full output and exit code. Architecture tests: 154/154. Typecheck: 0 errors and 0 warnings. Build retains its existing Vite chunk-size advisory; the measured first download below is the acceptance limit. Unit tests include their normal inspector-build and guard-bot tests; no separate bot command was run.

## First download

240,521 B gzip, below 250,000 B by 9,479 B. This includes index.html and every initial JS/CSS link, compressed with Node gzipSync defaults from the gate-7 normal production build at the final head.

| File | Raw B | Gzip B |
|---|---:|---:|
| index.html | 708 | 410 |
| assets/index-DI1-ZxMl.js | 735208 | 234246 |
| assets/index-DoJjWli4.css | 28059 | 5865 |

final-download.json records file hashes and gzip hashes; final-index.html.gz is a raw artifact. first-download.spec.ts independently checks initial asset loading and the asset budget. Build folders are excluded.

## Control inventory

| Commands / control | File | Line |
|---|---|---:|
| NTR_CHOOSE / NTR_CONFRONT / NTR_BOUNDARY / NTR_LET_GO | packages/ui/src/npc-ntr-view.ts | 34 |
| Let her go dialog (existing consumer) | packages/ui/src/NpcRelationshipTab.svelte | 36 |
| ANSWER_SECRET | packages/ui/src/npc-bonds-view.ts | 38 |
| ASSIGN_NPC / UNASSIGN_NPC | packages/ui/src/CharacterLifeCharacters.svelte | 169 |
| RELEASE_NPC | packages/ui/src/CharacterLifeCharacters.svelte | 188 |
| EQUIP_ITEM / UNEQUIP_ITEM / SET_BASIC | packages/ui/src/EquipmentView.svelte | 19 |
| Equip button consumer | packages/ui/src/ItemCard.svelte | 35 |
| MOVE_NPC_HOME | packages/ui/src/CharacterLifeCity.svelte | 130 |
| REPLACE of her post | packages/ui/src/CharacterLifeCity.svelte | 65 |
| SELL_NPC | packages/ui/src/AcquisitionPanel.svelte | 92 |
| MOVE_TO_ROOM | packages/ui/src/MansionPanel.svelte | 84 |
| SET_ROLE | packages/ui/src/RolePicker.svelte | 13 |
| SET_TRAINING for an NPC | packages/ui/src/MansionPanel.svelte | 23 |
| ANSWER_NOTICE renew/release/accept/decline | packages/ui/src/HouseholdNotice.svelte | 24 |
| NPC_ACTION (already correct) | packages/ui/src/npc-actions-view.ts | 12 |
| GIVE_ITEM / APPLY_LIPSTICK (already correct) | packages/ui/src/npc-gift-view.ts | 26 |
| APPLY_CARE / SURGERY (already correct) | packages/ui/src/npc-body-map-view.ts | 59 |

The search for additional SCENE_OPEN consumers found NPC_ACTION, GIVE_ITEM, APPLY_CARE, SURGERY and APPLY_LIPSTICK already using their real availability functions; these required no fix. BUY_NPC and BID_NPC also have defensive scene checks for the generated admission identity; buying was not globally locked. Existing pending-refusal-only gaps remain outside this task. No additional missing control requiring a product change was found.

## Scope and evidence

| Changed file | Added | Removed | Kind |
|---|---:|---:|---|
| packages/simulation/src/__tests__/lipstick-scenes.test.ts | 18 | 0 | test |
| packages/simulation/src/npc-lipstick-command.ts | 1 | 1 | product |
| packages/ui/src/AcquisitionPanel.svelte | 3 | 2 | product |
| packages/ui/src/CharacterLifeCharacters.svelte | 9 | 7 | product |
| packages/ui/src/CharacterLifeCity.svelte | 6 | 3 | product |
| packages/ui/src/EquipmentView.svelte | 9 | 4 | product |
| packages/ui/src/HouseholdNotice.svelte | 3 | 2 | product |
| packages/ui/src/InsideCity.svelte | 1 | 1 | product |
| packages/ui/src/ItemCard.svelte | 2 | 1 | product |
| packages/ui/src/MansionPanel.svelte | 6 | 6 | product |
| packages/ui/src/RolePicker.svelte | 8 | 6 | product |
| packages/ui/src/__tests__/lipstick-view.test.ts | 49 | 1 | test |
| packages/ui/src/__tests__/scene-view.test.ts | 43 | 1 | test |
| packages/ui/src/acquisition-view.ts | 7 | 3 | product |
| packages/ui/src/mansion-view.ts | 13 | 7 | product |
| packages/ui/src/npc-bonds-view.ts | 3 | 2 | product |
| packages/ui/src/npc-ntr-view.ts | 4 | 3 | product |
| tests/e2e/lipstick.spec.ts | 116 | 5 | test |

All 18 changed files are allowed by the fix-1 brief. Product: 123 changed lines (75 added, 48 removed). Tests: 233 changed lines (226 added, 7 removed). No fixture, golden, pin or baseline screenshot file was regenerated. Four fresh PNGs in pictures/ show the blocked relationship tab and equipment panel at 1280 and 375; only panels/text are captured in these four images. Additional raw captures and accessibility measurements produced by the existing browser tests remain under final-browser-artifacts/.

Core subtree is unchanged: fd63e2a1e26b4e22545b1b3630ffe74649873342. Simulation product diff is only the approved History line; the only other simulation diff is the new test cases. core-simulation-diff.txt and git-metadata.json record this. No dependency, new text, rule, tuning number or save field was added. final.patch reconstructs the fix against the supplied base. The pre-push scan found no credential or email pattern in the changed content.

The original HOLD packet files beside this delivery folder were left untouched. The assigned auxiliary worktree is retained clean on feat/lipstick-screens; other branches are preserved, no worktree was added or removed, and storage reclaimed is 0 B. Only this product branch was pushed as a fast-forward. The Orchestrator relays the packet to docs/codex-handoff; no mailbox branch was pushed.
