# End Week speed fix-3 — HOLD after audit

**VERDICT: HOLD.** RED/GREEN, all gates and push finished; the required post-push read-only audit found a real case outside the allowed files. No further product edit or head timing ran.

Authority under AGENTS §4 (Tân, 2026-12-25), verbatim: “Duyệt sửa PR 164 lượt 3”. Binding Correction 4: 200b4526aa27f2eef8a56764e858bac2fdbcca14; TASK-51: 63edb5e8.

PR: https://github.com/tanntran2000/Build-Settlement/pull/164
Branch: feat/end-week-speed
Main base: 49a294090c3bef92bfc2778b3f812ea4ab4c9601
Start head/tree: 5d60c358b847333ffe2fbc00851ba5b1e6974f41 / bd36d552a4ab4ccf2e0977bda6fe51d5f605638c
Pushed head: d92716669556efa19f679caec40ef5899620df2c
Pushed and tested tree: d579bbd75f7343046a8cadaa4b58f6d228c144be

## Blocking case

A top-level session Proxy always returns the same own keys and data descriptors. Its player get returns a plain alternate player only after exactly one player-descriptor read. SET_WORKERS field-1 workers=1 succeeds on both revisions: main reads the descriptor twice and returns Money 0, head reads it once and returns Money 1000. Both target sessions remain unchanged; both results have workers=1 and revision=1.

Location: character/validate.ts:30-31,125,138 and character-life-command.ts:32,118. The live session check does not detach the root fields; the dispatcher reads session.player again when building next. These files are outside the allowed scope. This exceeds the approved changing-key-list behavior: the keys and descriptors never change.

Read-only paired probe exit 0: paired-session-audit.cjs/json/txt. It loads all three final PR product modules from original main Git objects for the control bundle and current code for the head bundle, with the same fresh fixture and input Proxy. No code or checkout mutation. The provisional probe metadata range 120-121 is corrected to actual line 118 in this report; measured values are unchanged.

Per release step 3, stopped immediately after confirmation: no fix outside scope, no full audit PASS, no head timing. Full bounded review, file/line/reason inventory and limitations: weekly-keys-audit.md/json. The graph found 94 production functions; tracked source inventory has 209 reference lines in 45 files. Remaining audit entries are marked unfinished because HOLD requires stopping.

## Delivered commits and checks

1. dc977375ae0bf049d9789e3a08f0f26ee40d034f — test: findings of TASK-51. RED exit 1: 4 failed / 159 passed, total 163. S_F03, both S_F06 variants, S_F07 at read 4 fail for the reported reasons.
2. d92716669556efa19f679caec40ef5899620df2c — fix: drop the fast copy and detach commands at the entry. Test/gate tree exactly equals the final Git tree. Pushed immediately after gate 7; remote head verified.

Focused 154/154; core/simulation 4138/4138; full unit 5760/5760; architecture 154/154; all exit 0. Clone count 18 for 3 NPCs, matching the restored main test and constant (15 + NPC count).

| Gate | Command | Exit |
|---|---|---|
| 1 | git diff --check origin/main...HEAD | 0 |
| 2 | npm run lint | 0 |
| 3 | npm run typecheck | 0 |
| 4 | npm run check:architecture | 0 |
| 5 | npm run test:architecture | 0 |
| 6 | npm test | 0 |
| 7 | npm run build | 0 |

Gates ran in order before the product commit, per release; each log records tested staged tree. Gate 1 additionally checked staged changes and the complete main diff. Build passed with the existing large-chunk warning. No product browser run or full smoke on TUF.

The fast copy and S_C01/S_C02/S_C03/S_C05 are removed; git grep copyData returns no matches, exit 1. npc-life-week.ts and society-week.ts match main exactly (empty Git diff, exit 0). S_F03 is now refused unchanged as on main. S_C04/S_F01/S_F02/S_F04/S_F05 remain. S_F06 checks input preservation and no shared output objects; S_F07 covers n=1..8. Final PR product files: canonical-state.ts, world-npc.ts, world-npc-apply.ts. Only allowed source/test files changed; complete pre/post validation remains.

One permitted helper correction: green-prep initially restored the clone test body without its main constant, causing ReferenceError only at the clone assertion. Restored the exact constant once and reran focused, core/simulation and all gates. First output is preserved in focused-helper-attempt-1.txt; helper-correction.json records the fix. No product correction loop.

## Timing status and preserved main baselines

Head timing: **NOT RUN — required audit HOLD**. The 15% threshold and head result hashes are not assessed. These are the two original main runs, not new measurements:

| Case | Main runs 1 / 2 ms | Head runs | Main result SHA256 |
|---|---|---|---|
| ordinary | 30.927 / 31.533 | N/A — HOLD | e1d9a3d7da33d61b76029005fd37534e54d17f8c718809c5f7ec644f8f516ab3 |
| all-horny-neglected | 31.626 / 32.217 | N/A — HOLD | c661752bdf17093d5adf4773bd36c5a90559dabba11befd1a12e8c6f33759935 |
| fourteen-worn-pieces | 43.825 / 43.605 | N/A — HOLD | 8f9d9668b0946df23ccb04314f40fedcafe25c1bbfc8181202e06d0d568dba66 |

The unmodified C3 script and raw baseline samples are included. No claim is made that head's three timing hashes equal baseline because no head timing ran. Repo equivalence uses Git commits/trees; SHA256SUMS protects delivery files only.

## Retained environment and next action

C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1 is clean and stays on feat/end-week-speed. L1 trial 565df14f7002d2c62e9a393f1ce2d3e39f232f63 is preserved on feat/lipstick-l1 without change, push or deletion. No new worktree, dependency install, clone, cleanup, amend, force push or merge. Reclaimed storage: 0 bytes. Delivery only at C:\Users\ADMIN\.t3\local-drafts\end-week-speed\fix-3; previous deliveries and all other checkouts untouched.

Orchestrator: present the concrete outside-scope case to Tân and decide the next scope before further work. Tester/Cloud acceptance remains pending.
