# P6-C C3 fix-2 Builder handoff

Status: BUILDER_COMPLETE. Existing branch feat/p6c-c3 pushed normally; remote SHA verified and worktree clean.

Head: `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a`  
Tree: `806da2a0784cbcbdc89a2d9b62069a56f425a962`  
Base: `81539a039b4e46feca0d186ae8ed136cd3dabd7c`  
Test commit: `a7c35fcc4022a7c722d4e9f47be40247310b3e13`  
Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/162

## Results

| Check | Observed | Exit | Evidence |
|---|---|---|---|
| Step 0 | Five approved product paths; two test paths add three tests and two imports; existing assertions and limits unchanged | 0 | step-0.md |
| RED | Exactly 3 failed / 164 passed (167), two files; C3_F08–F10 | 1 | red-tests.txt, red-proof.json |
| RED typecheck | Expected 3 arguments, but got 4 | 2 | red-typecheck.txt |
| GREEN focused | 167/167, two files | 0 | green-focused.txt, green-proof.json |
| Gates 1–7 | All completed in required order | 0 each | gates-1-7.txt, gate-1.txt … gate-7.txt |
| Full unit | 5,712/5,712, 237 files | 0 | gate-6.txt |
| Scoped secret scan | Zero pattern hits | 0 | secret-scan.json |
| Push | Remote head matches final commit; clean worktree | 0 | push.txt, push-proof.json |

Tests-only tree: `1a0fb02d673f7ba7e7738a38b3b82419b1ae76e4`. Both-patch/final tree: `806da2a0784cbcbdc89a2d9b62069a56f425a962`. All tree checks match the packet. No source or test edits beyond the supplied patches.

The brief orders gates before the product commit. Logs name test HEAD `a7c35fcc4022a7c722d4e9f47be40247310b3e13` and the tested staged tree; final HEAD has exactly that tree. No independent exact-head cloud PASS is claimed by this local handoff.

## TASK-43 findings

| Finding | Resulting behavior | Regression | Result |
|---|---|---|---|
| R1 | The public dispatcher snapshots shop, care and gift commands; care preview requires the same type | C3_F08 | RED → GREEN |
| R2 | Key membership checks use the text of main, followed by the order check | C3_F09 | RED → GREEN |
| R3 | Only the unsettled book is retained; prior books yield and incoming events survive | C3_F10 | RED → GREEN |

Correction 7 keeps the original caller object for legacy city commands and the three post commands, preserving their existing identity test and main behavior.

## End Week after push

Both runs use the unchanged supplied script, after every test/build command ended. CPU load was recorded immediately before each run in cpu-before-timing-1.json and cpu-before-timing-2.json; the combined observations are in environment-before-timing.json. Each case uses 100 NPCs, 32 warmups and 200 measured samples. Raw JSONs include every sample, machine details, UTC timestamps and final HEAD/tree. Input stayed unchanged; result hashes agree within and across runs.

| Run | CPU before run | Case | Median | Result |
|---|---|---|---|---|
| 1 | 18% | ordinary | 29.846 ms | below 50 ms |
| 1 | 18% | all-horny-neglected | 30.560 ms | below 50 ms |
| 1 | 18% | fourteen-worn-pieces | 43.394 ms | below 50 ms |
| 2 | 26% | ordinary | 34.913 ms | below 50 ms |
| 2 | 26% | all-horny-neglected | 35.974 ms | below 50 ms |
| 2 | 26% | fourteen-worn-pieces | 47.905 ms | below 50 ms |

Both runs meet the <50 ms median limit in all three cases.

The script remains in the parent C3 delivery folder; timing-script-reference.json identifies its Git source and SHA256.

## Authority and handoff

HOLD was released by the TUF relay under standing approval for this routine in-plan step. HOLD.md remains unchanged as historical evidence of the earlier busy machine. The resumed work only ran timing and refreshed local artifacts; no code change, new commit or push.

Brief, patches and TASK-43: docs/codex-handoff at `8729d278b174d1822796b3f80bd12ac063de69f8`. Correction 7: docs/p7-npc-design at `c886697c76d00751644519a3810bf80e55603dfd`.

Owner Tân approved this third fix directly through the TUF relay, verbatim “ok”, to the question whether the Builder may execute C3 fix-2 as the brief describes: restore the key check to the text of main plus the order check, and read commands once at the public dispatcher. This explicit approval authorizes continuation under AGENTS §4 for TASK-42 F3/F2. No product file list, existing assertion, expected value or limit changes.

Reused `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`; retained on the clean pushed fix-2 head with existing tooling for the Tester. No new worktree; other worktrees untouched. Storage reclaimed: 0 bytes. No force push, amend, stash, reset, clean or manual deletion.

No browser run, full local smoke, PR creation/edit/review or merge. T3's association with the existing PR is registered locally; no forge-side PR action was performed. Cloud testing and G4 re-review remain pending at `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a`.

Delivery: local-drafts/p6c-c3/fix-2/. Relay destination: docs/codex-handoff/carry-over/p6c-c3-local/fix-2/delivery/. SHA256SUMS.txt covers every delivery file except itself. No copies of plan, spec, AGENTS or patches are included.

Next action: send this folder and final SHA to the cloud Tester and independent Reviewer.
