# P6-C C3 fix-3 Builder handoff

Status: BUILDER_COMPLETE. Branch feat/p6c-c3 pushed normally; remote head verified and worktree clean.

Head: `2acd4b30f548c72386c65413a8cda2bc9201aa22`  
Tree: `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`  
Base: `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a`  
Test commit: `61aa3cacbb594ff5b4a27c04861b0cf6dd09e6cd`  
Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/162

## Results

| Check | Observed | Exit | Evidence |
|---|---|---|---|
| Step 0 | One product path, two test paths; two new tests; only the approved assertion changed | 0 | step-0.md |
| RED | Exactly 2 failed / 89 passed (91), two files, C3_F11/F12 only | 1 | red-tests.txt, red-proof.json |
| RED typecheck | Pass, including zero Svelte errors/warnings | 0 | red-typecheck.txt |
| GREEN focused | 91/91, two files | 0 | green-focused.txt, green-proof.json |
| Gates 1–7 | Required order, all completed | 0 each | gates-1-7.txt, gate-1.txt … gate-7.txt |
| Full unit | 5,714/5,714, 237 files | 0 | gate-6.txt |
| Scoped secret scan | Zero pattern hits | 0 | secret-scan.json |
| Push | Remote SHA equals final HEAD, clean worktree | 0 | push.txt, push-proof.json |

Tests-only tree: `cc1bda41076c4923620592321f3882498389f1c3`. Both-patch/final tree: `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`. Both match exactly; tree checks made the decisions. No source/test changes beyond the supplied patches.

The brief orders gates before the product commit. Gate logs identify test HEAD `61aa3cacbb594ff5b4a27c04861b0cf6dd09e6cd` and the staged product tree; final HEAD has exactly that tested tree. No new independent exact-head cloud PASS is claimed here.

## Root fix and regressions

Every city/post step receives the validated plain command copy. The law-vote lobby is copied in the same way. C3_F11 protects the pending post while keeping the unrelated-tile positive controls. C3_F12 compares all 59 command types against plain-command controls through an object that refuses a second observation. Both went RED → GREEN. This comparison covers successful and refused results; it does not claim every command type succeeds.

The sole changed existing assertion is character-life-command.test.ts:328: toBe(raw) → toEqual(raw), so delegation is pinned by content. No other existing assertion, expected value or limit changed.

## TUF End Week timing

Both runs use the unchanged supplied script after commit/push and after the gates ended. Each case has 100 NPCs, 32 warmups and 200 measured samples. Raw files contain every sample, final HEAD/tree, machine details and UTC times. Input stayed unchanged; result hashes agree within each run and across both runs. CPU observations and any quiet wait are recorded before each run in cpu-before-timing-1.json and cpu-before-timing-2.json.

| Run | CPU before run | Quiet wait | Case | Median | Result |
|---|---|---|---|---|---|
| 1 | 4% | 0 ms | ordinary | 31.070 ms | below 50 ms |
| 1 | 4% | 0 ms | all-horny-neglected | 31.285 ms | below 50 ms |
| 1 | 4% | 0 ms | fourteen-worn-pieces | 42.827 ms | below 50 ms |
| 2 | 7% | 0 ms | ordinary | 30.690 ms | below 50 ms |
| 2 | 7% | 0 ms | all-horny-neglected | 31.197 ms | below 50 ms |
| 2 | 7% | 0 ms | fourteen-worn-pieces | 42.425 ms | below 50 ms |

Both runs meet the median <50 ms limit in all three cases.

Correction 8 makes TUF the absolute-limit reference. The relay allows a busy CPU to wait up to two minutes, then run and record its load; CPU load is not a HOLD. The script is referenced by source commit and SHA256 in timing-script-reference.json. No alternating cloud/main measurement was performed here.

## Authority and delivery

Brief, patches and TASK-44: docs/codex-handoff at `3a1c0c9c123f6523d4985c10dd3e8d7c9f192d68`. Corrections 8–9: docs/p7-npc-design at `ffaa789704605fa26d13ae4c81915d4e7f0b7696`.

Owner Tân answered the AGENTS §4 HOLD, verbatim “Sửa tận gốc C3”, to the question “Anh cho sửa tận gốc C3, gồm đổi một dòng kiểm tra trong test cũ, không?” This authorizes fix-3 and exactly the one assertion change. Timing authority, verbatim: “Lấy TUF làm chuẩn”.

Reused `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`, retained clean on the pushed head with installed tooling for the Tester. No new worktree; other worktrees untouched. Storage reclaimed: 0 bytes. No force push, amend, stash, reset, clean or manual deletion.

No browser run, full local smoke, PR creation/edit/review or merge. T3 association with the existing PR is registered locally. Cloud testing and G4 re-review remain pending at `2acd4b30f548c72386c65413a8cda2bc9201aa22`.

Delivery: local-drafts/p6c-c3/fix-3/. Relay destination: docs/codex-handoff/carry-over/p6c-c3-local/fix-3/delivery/. SHA256SUMS.txt covers every delivery file except itself. No copies of plan, spec, AGENTS or patches.

Next action: hand this folder and final SHA to the cloud Tester and independent Reviewer.
