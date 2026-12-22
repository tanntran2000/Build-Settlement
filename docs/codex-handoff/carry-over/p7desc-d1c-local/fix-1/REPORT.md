# P7-DESC D1c fix-1 Builder report

Status: PUSHED. Date: 2026-12-22T10:09:28.543Z.
PR: https://github.com/tanntran2000/Build-Settlement/pull/154 (existing PR updated; no new PR).
Head: 2d606fadaad33a3de147bddddb2e682a2e7ff289
Tree: a0bd194524911a4f59c968ebda958ca21c7bade8
Fix base and parent: 3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c
Original feature base: 3bd5b84cf37014a1f41f80f71c6d64d154655430.
Remote: origin refs/heads/feat/p7desc-d1c-figure; the runner verified that its head equals the tested head.
New commit, no amend: fix(core): figure catalog accepts plain data only.
Builder: Codex in T3 Code, gpt-6.1-sol, xhigh reasoning effort, TUF.
Fix-1 brief and patches: 2c6b287c7524c33ee44027b0bc7facf1f96f5d53; TASK-24 report c06fb11f.
Standing approval (Tân): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Results at the committed head

| Step | Result | Evidence |
| --- | --- | --- |
| RED before product edit | Exactly 38 failures and 28 passes; test exit 1, shared runner exit 0 | runner/d1c-fix1-red.txt; red-results.json; RED.patch |
| Focused GREEN | 141/141 across three files; figure file 66/66 | runner/d1c-fix1-green.txt; green-results.json |
| Gates 1-7 | All seven commands exit 0; 5052/5052 unit tests in 219 files; architecture tests 154/154 | runner/d1c-fix1-gates.txt |
| Full CI=1 smoke | 610/610 passed (28.9m), exit 0 | runner/d1c-fix1-smoke.txt |
| First-download file | 11 passed, 0 unexpected, exit 0; 213,487 B gzip < 250,000 B | runner/d1c-fix1-size.txt; first-download.json |
| Push | Regular push, remote equals tested head, exit 0 | runner/d1c-fix1-push.txt |

First-download raw annotation: 213487 B gzip: assets/index-CQizppci.js, assets/index-DoJjWli4.css.
D1c reference: 213,344 B; difference: 143 B; remaining headroom: 36513 B.

## Fix and scope review

The catalog root now verifies plain data descriptors before reading any field. figure objects use existing ntrMap/ntrObject helpers, whose hasWeeklyKeys guard rejects accessors, non-enumerable fields and symbols before their values can be read. Figure range validation first calls readDenseArray, which reads own enumerable data descriptors into a fresh array and rejects inherited slots, getters, symbols and extra fields. The original ascending/range checks and all D1C06 exact error messages remain in place.

D1C07-D1C10 add 38 cases covering every nested figure object and range, an accessor on the root figure field, and hidden builds that previously escaped aggregate validation. All 28 original figure cases still pass, including the D1C04 output pins. No released assertion was removed or changed.

Only packages/core/src/data/validate.ts and packages/core/src/world/__tests__/npc-figure.test.ts changed: 70 insertions and 6 deletions. FINAL.patch is the complete committed fix delta from 3d6e032922eb8ea468fe1ad7c29f1b36b1f8a99c. Released product patch deviations: none. Generated values, data tables, snapshots, save format, ruleset, dependencies, timeouts and caps were unchanged. Existing worktree line endings were retained.

Fix attempt: 1 of 2. No unexpected failure, test/build retry, script correction or HOLD occurred. The original D1c delivery remains intact. Patches were extracted from exact git-show stdout saved by the shared runner; prepare-fix1.cjs and package-fix1.cjs are included as source artifacts.

## Environment and handoff

Retained C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on feat/p7desc-d1c-figure; the runner confirmed a clean worktree at the tested head. All prior branches and environments remain. No worktree creation, dependency installation or cleanup; storage reclaimed: 0 B.

Relay delivery-fix1 under carry-over/p7desc-d1c-local/fix-1/ using add/overwrite only. Independent review of this new head remains with the Orchestrator and Codex Cloud.
