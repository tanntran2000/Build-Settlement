# P7-DESC D5 Fix-2

Status: COMPLETE
UTC: 2026-12-23T07:19:11.958Z
PR: https://github.com/tanntran2000/Build-Settlement/pull/159
Head: e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351
Tree: f7d81886841cc2d31be973ce89f6d6540f5b6aeb
Base: dc11363fbbfd994d4691e1bed2bd714276c48a5b
Base tree: 7e6b294bd633d5d71adf9edc7d974d0ebefd22d1
Remote ref: refs/heads/feat/p7desc-d5 = e3d017a3af5f5d190a5c6d30b8f68bcbe6dc3351
Model: gpt-6.1-sol; effort: xhigh; runtime: T3 Code through Codex harness.

| Check | Result |
|---|---|
| Stricter descriptions on old product | 12/12, exit 0 |
| RED build | Explicitly required by Fix-2; see red-build.txt |
| RED npc-body.spec.ts | 1 failed (only D5_E13), 19 passed, 20 total; expected exit 1 |
| RED tree | 86179a124733eef6ce4a689b29202601218a3283 |
| GREEN build | See green-build.txt |
| GREEN npc-body.spec.ts | 20/20, exit 0, source tree f7d81886841cc2d31be973ce89f6d6540f5b6aeb |
| Gates 1–7 at committed head | all seven exit 0 |
| Unit at committed head | 5388/5388 in 230 files, exit 0 |
| First download | 220631 B gzip < 250000 B; Fix-1 220630 B; delta 1 B |
| Local full smoke | Not run, explicitly excluded; cloud Tester and required CI own full smoke |

Third feature-branch commit, parent is the released Fix-1 head. No amend, force-push, PR creation or merge. Source differences from supplied patches: 0. Additional tests beyond the release: 0. Test-fixture repairs: 0. Evidence/packaging-script repairs: 0 for this Fix-2 run. RED's one failure is intentional; no unexpected failed-test retry or timeout change. RED and GREEN outputs are retained separately.

# Fix-2 independent patch check

Release, patches and TASK-35 report/review: `702db34abd03b067c8fd8b99168fed5b5a6af524`. Base: `dc11363fbbfd994d4691e1bed2bd714276c48a5b`.

Both complete patches and both TASK-35 documents were read. Only NpcBodyMap.svelte changes in product code; the two test files were already in PR #159. No additional edit or test was needed.

| Requirement | Check |
|---|---|
| Escape closes a preview from the Body tab | D5_E13 hovers Hand while focus remains on Body, presses Escape, checks zero cards and zero expanded dots, and preserves tab focus. |
| Mixed pointer/focus route also closes | E13 focuses Mouth, hovers Hand, Shift+Tabs to Body, then checks dismissal and no reopening on pointer leave. |
| Pinned card closes without moving outside focus | E13 pins Mouth, Tabs back to Body and checks that Escape keeps the tab focused. Existing E01/E03 retain inside-card focus restoration to the dot. |
| Other dialogs retain Escape | E13 opens Options over a pinned Mouth card, then checks Options closes and the card remains. |
| Hidden or detached map does not react | Source guard requires mapElement.getClientRects().length. The map binding is absent on the details branch and layout rectangles are absent under hidden views. Svelte owns the window listener's mount/unmount lifecycle. This guard was read directly, not claimed as a new dedicated hidden-view test. |
| Marked-leg text uses the exact build and seeded variant | D5_T07 now explicitly maps slim → slight, average → even, heavy_set → full; each checks the selected variant plus all five mark suffix cases and isolates other sections. The twelve-description suite remains GREEN before product changes. |

The event listener moves from the map section to svelte:window. It dismisses the same pinned/hovered/focused state once, restores the dot only when focus was inside the card, and leaves outside focus in place. document and layout inspection remain in UI, with no new core/simulation DOM use. The NPC sheet lives in the characters page; CharacterLifeShell and Options use native dialogs, so the open-dialog guard preserves their Escape handling.

Source context read: NpcBodyMap.svelte, the NPC sheet/tab wiring, CharacterLifeShell's dialog and characters view, OptionsDialog, and the navigation helpers. The graph generation `2026-12-22T14:38:43Z` was stale or missing for changed paths and excluded tests; direct source was used for those ranges. No completeness claim relies on graph absence.

## Step 0 and constraints

D5_T07 changes from membership in flattened build groups to exact seeded text for three named build groups. It strengthens the expectation and passes 12/12 on the old product. D5_E13 is new; all nineteen existing body tests remain. No timeout, threshold, balance, save key, dependency or CI change. Source differences from supplied patches: 0.

RED build is explicitly required and permitted by this Fix-2 release. RED and GREEN each run the complete npc-body.spec.ts once with CI=1, one worker, retries 0 and original timeouts. Separate output directories preserve the RED artifacts; no trace archive is delivered. A companion reporter retains focus arrays during those runs without an additional replay. No full local smoke or standalone/500-seed guard-bot run is started. Mandatory npm test remains unchanged, including its fixed unit tests.

TASK-35's preview anti-loop instruction remains in force: another incorrect preview round requires HOLD and owner review. Slow care-button computation remains the approved later task; Fix-2 claims no care-performance repair.

## Retained environments

The reused worktree `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b` remains for subsequent review. `D:/Thong_Tin/Build-Settlement` retains unrelated docs/worktree-storage-rules work; `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/feat-city-navigation-windows` retains unrelated feat/goods-stock-buffer work. No environment was created or removed. Reclaimed storage: 0 B.


## Packet

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d5/fix2/
RED.patch and FINAL.patch apply from the base commit to the tests-only and final Git trees. The browser phases run before the third commit; their Git-index trees identify the exact source, and GREEN's tree is the later committed tree. Worktree byte hashes do not decide identity. SHA256SUMS.txt protects delivery files only. Every file is smaller than 5,000,000 B; text has no address strings; no trace archive is included. Raw browser artifacts copied: 33. Full command stdout/stderr, exits and UTC times are in runner/.
