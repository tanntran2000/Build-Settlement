# Lipstick L3 fix-1 — HOLD

No push. No GREEN commit. The local implementation and corrected test setup remain uncommitted, preserved in trial.patch and uncommitted-green.patch.

## HOLD and next decision

F02 did not complete after two verification rounds: first it expected Upgrade on a level-1 Farm, while Farm maxLevel is 1. After the one correction to use Assign workers as the unaffected control, it reached selectOption("ranch"); ranch is absent from the building catalog. Both widths now stop at tests/e2e/lipstick.spec.ts:265. The doubtful assumption is the new test fixture’s choice of available controls and replacement kinds. This is a test setup error, not evidence that the three product guards remain broken.

AGENTS.md §4 requires HOLD after two unsuccessful iterations on a test case. Product and test editing stopped. Proposal for a resumed run: inspect the actual enabled Building type choices for field-1 and choose a supported replacement; retain the before-press reason, unchanged-save and after-answer Move/Replace assertions. No new game rule or owner text is needed.

## Authority and Git state

Owner approval, verbatim: "Duyệt sửa 3 lỗi L3". Plan docs/p7-npc-design at 912b92e0c2935fd157ad061665891132b1958276, Decision on the TASK-58 findings. Read reports/TASK-58.md at 3847c3c1 and reviews/TASK-58.md at mailbox af0d7678.

| Item | Value |
|---|---|
| PR | https://github.com/tanntran2000/build-settlement/pull/167 |
| Base and unchanged remote head | 3dd4d932be587a9350dd87376faae9441db5a6b4 |
| Remote tree | f5fb882b69828bd344b8e498b2a40ee58e5c624a |
| Local RED head | 0769ce2b0deeee7b8b7118e781896ecf0687383e |
| Local RED tree | cbdddd46eba073ed0d4cd586ea5a9d6d98acef8a |
| New commit | test(ui): cover TASK-58 scene refusals and History |
| GREEN commit / push | none / not performed |

The only new commit is the RED commit. The working product code and later new-test fixture corrections are uncommitted. trial.patch reconstructs the full working change against the supplied base; red.patch contains the committed tests; uncommitted-green.patch contains the remaining diff. No branch switch, reset, stash, clean, amend, merge or force push was used.

## Implemented changes, awaiting completion

1. History: the single allowed line in npc-lipstick-command.ts names a regular only if discovered contains his lane; otherwise it uses a stranger. New real-Date and save/reload cases pass for undiscovered and known regulars, and an existing stored line is not rewritten. RNG calls, meters and other simulation code are unchanged.
2. Relationship and secret: view reasons use SCENE_OPEN.message before the checks that follow it in the commands. NTR keeps phase before scene; Secret keeps its earlier per-NPC refusal before scene. The existing dialog consumer prevents opening and already has an inline reason when open.
3. Other controls: Work, equipment/basic set, home move, Sell, Replace of her post, Mansion room/training/role, and non-request notices are wired to the scene guard. Each blocked control references the visible reason. Existing view signatures retain an optional final session argument. No save field, dependency, number or new narrative copy was added.

The working browser verification passes Let her go, Release, Equip and one secret answer at 1280 and 375 with keyboard and touch, before and after Silent, plus all four non-request notice answers. Aria-disabled controls receive real keyboard or forced touch attempts to verify their no-op handlers; native disabled controls cannot be pressed. Destroy and Claim stay enabled. L3_E06 passes with Move blocked before the press, unchanged exported state, and a working Move after Silent. The remaining F02 test is blocked by its catalog assumption.

## Evidence and counts

| Run | Passed | Failed | Total / state |
|---|---:|---:|---|
| Verified RED unit | 70 | 11 | 81; 29 new cases |
| RED browser (new cases plus changed E06) | 0 | 21 | 21 |
| Working targeted GREEN unit | 81 | 0 | 81 |
| First GREEN browser diagnostic | — | — | Stopped after fixture name/export error; raw log retained |
| Corrected-name browser | 19 | 2 | 21; F02 expected absent Upgrade |
| Latest working browser | 19 | 2 | 21; F02 selects absent ranch |
| Workspace typecheck | — | — | exit 0; 0 errors, 0 warnings |
| Normal working build | — | — | exit 0 |
| Final-head gates 1–7 | — | — | NOT RUN; HOLD before a final GREEN commit |
| Affected browser suites | — | — | NOT RUN; the 20-file intended set is in browser-files.json |

There are 20 new browser cases and one changed existing case, L3_E06. No other existing assertion changed. Normal production builds precede the browser diagnostics, all using --trace off. The full unit suite, architecture gates and final browser set must still run at the final head after resumption; prior release results are not substituted. No standalone bot or full smoke was run.

## First download

The normal working UI build measured 240524 B gzip: HTML 409 B plus JS/CSS, below the 250,000 B limit. This is an uncommitted working implementation measurement at the RED HEAD, not a final release result. working-download.json records exact initial files and hashes, and working-index.html.gz is the raw compressed HTML artifact. Build folders are excluded.

## Control inventory

| Commands | File | Line |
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

Additional command search found the existing NPC_ACTION, GIVE_ITEM, APPLY_CARE, SURGERY and APPLY_LIPSTICK consumers already use the real availability function. BUY_NPC/BID_NPC also have defensive scene checks for their generated admission identity; no global lock was added to buying, per the brief. End Week, Destroy, Claim, building elsewhere and the Lord are not given a per-NPC scene lock. Pending-refusal-only gaps noted on main remain out of scope.

## Changed files and retained work

| File | Added | Removed | Kind |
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

All changed files are allowed by the brief. Simulation product diff is only the History line. No fixture/golden/pin files or baseline screenshots were regenerated. The four requested PNGs in pictures/ show blocked relationship and equipment at 1280 and 375; the equipment capture excludes the figure. They come from the uncommitted working implementation.

The assigned auxiliary worktree is retained with its RED commit, uncommitted product work and new-test corrections. Other branches are unchanged. No worktree was added or removed; storage reclaimed: 0 B. The Orchestrator relays this local packet to the mailbox. No review or TASK-59 was started.
