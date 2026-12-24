# P6-C C3 Builder handoff

Status: BUILDER_COMPLETE. Branch `feat/p6c-c3` pushed and remote head verified.

Head: `3557d60a5d36a8edce3823d46c26b86d5dfb43a0`  
Tree: `8f316e4940b6428bf0fd767eb54cfc5c26dce5c7`  
Base: `560dc75337c1ee9612b3f0593b41c92fa31bdf20`  
RED commit: `a9dbd787946dd2a5248f84ebf54114ec6e7ef858`

## Results

| Check | Observed | Exit | Evidence |
|---|---|---|---|
| Step 0 | 15 test files, 19 product files; all existing assertion changes approved | 0 | step-0.md |
| RED | 20 failed / 670 passed (690), 13 files; gift suite cannot load | 1 | red-tests.txt |
| RED typecheck | expected two-argument/three-argument errors in canonical-state tests | 2 | red-typecheck.txt |
| GREEN focused | 761/761 in 13 files | 0 | green-focused.txt |
| Gates 1–7 | all completed in required order | 0 each | gates-1-7.txt; gate-1.txt … gate-7.txt |
| Full unit suite | 5,702/5,702 in 237 files | 0 | gate-6.txt |
| Care/gift availability, five checks for 100 NPCs | median under 5 ms (C3_A01 assertion passed); zero structuredClone calls | 0 | green-focused.txt, C3_A01 |
| Scoped secret scan | zero pattern hits | 0 | secret-scan.json |
| Push | remote branch equals final head; worktree clean | 0 | push.txt, push-proof.json |

Tests-only tree equals `435cc1352bedc4a2682d2d9533696bf2fb3dec2e`; both-patch tree equals `8f316e4940b6428bf0fd767eb54cfc5c26dce5c7`. No product or test change beyond the supplied patches. No dependency, state key, ruleset or image change.

The brief orders gates before the product commit. Those logs therefore name RED HEAD `a9dbd787946dd2a5248f84ebf54114ec6e7ef858` and the staged product tree; the final committed tree is byte-for-byte the same Git tree. The cloud Tester and Reviewer still need to run at final HEAD `3557d60a5d36a8edce3823d46c26b86d5dfb43a0`. No exact-head cloud PASS is claimed here.

## End Week timing after push

Both runs used the supplied end-week-timing.mjs on an otherwise idle PC, after all gates, commit and push. Each case has 32 warmups and 200 measured samples. The script validates identical output hashes between samples and unchanged input. Raw samples, machine details, final head/tree and UTC timestamps are in both JSON files.

| Run | Case | Median | Result |
|---|---|---|---|
| 1 | ordinary | 26.868 ms | below 50 ms |
| 1 | all-horny-neglected | 26.672 ms | below 50 ms |
| 1 | fourteen-worn-pieces | 35.280 ms | below 50 ms |
| 2 | ordinary | 26.221 ms | below 50 ms |
| 2 | all-horny-neglected | 26.662 ms | below 50 ms |
| 2 | fourteen-worn-pieces | 35.135 ms | below 50 ms |

Both runs meet the median cap in all three cases.

## Binding authority

Brief and patches: docs/codex-handoff at `c857e76e242333342ba3a535ddb6012cf2987260`. Plan with Corrections 1–5 and spec: docs/p7-npc-design at `240c8342ef7482fdc3e1a745998bc8fdfe73231c`. Local UTF-8 copies are included. Owner Tân approved: “Duyệt file và test C3”. The plan records “Duyệt spec P6-C”, “Duyệt plan, làm C1”, “Tăng tốc ở đầu C3”, and “ok đồng ý sửa cả hai”.

The supplied TUF brief explicitly defers full smoke and 500 bot seeds to the cloud Tester. No PR, browser run, full local smoke or merge was performed. No force push, amend, stash, reset, clean, or manual deletion was performed.

## Environment and delivery

Reused `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`: it was clean at C2 head 3eaeeb2c and now retains the pushed C3 branch and npm tooling for the next stage. No new worktree; other worktrees untouched. Storage reclaimed: 0 bytes. npm ci exited 0; its install-script notice for esbuild is preserved in npm-ci.txt.

All delivery files stay in this local-drafts/p6c-c3 folder. Relay destination: docs/codex-handoff/carry-over/p6c-c3-local/. SHA256SUMS.txt covers every delivery file except itself. No email addresses or secrets are included.

Next action: hand this folder and final head to the cloud Tester for the exact-head smoke, 500 bot seeds and independent review; the Orchestrator opens the PR afterwards.
