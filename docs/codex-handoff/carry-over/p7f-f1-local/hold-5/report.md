# P7-F F1 fix-1: HOLD 5

Local head **1c77e81125e96dde1c320b33d1382bd7e9a162cc**, tree **abc47601de8ba3b20f235a1acc5cf1f66723291c**. Origin remains **9661b2f926af03709de13b7f0c6d66394d07bd20** on feat/work-slots-rules. Worktree clean. Two commits are local and unpushed. PR 170. Briefs 98ed0a5a and 4d5c0091; owner release at 5c55b3a9.

1. **Gate 6 failed; stopped immediately.** The brief requires HOLD on any other failing test. This is an existing-test regression outside the two approved PR-added test files, so no attempted correction or expected-value change followed. Gates 1-5 exit 0; gate 6 exits 1; gate 7 was not run. No push or new-head long measurement was started.
2. **Cause in the new product code:** packages/persistence/src/session-records.ts:305 reads player.actions.pending before the v22 condition. Normalized older rows, including v1-v13, can lack actions. The read throws TypeError: Cannot read properties of undefined (reading 'pending'). A UI wrapper catches it and changes the previous old-checkpoint refusal message to its damaged-file message. The read was placed outside the v22 guard in this fix; the product edit caused the regression.
3. Full unit result: **115 failed / 6517 passed, 6632 total**; **7 failed / 260 passed files, 267 total**, exit 1. Failures: session-records.test.ts 92; society-v8-fixture.test.ts 9; society-v9-fixture.test.ts 9; p7b-checkpoint.test.ts 2; item-records.test.ts 1; money-save.test.ts 1; character-life-session.test.ts 1. Complete output is in fix1-final-gate-6.txt. None of those test files was edited.
4. Before that failure: intended RED **12 failed / 47 passed**, exit 1; released simulation suite **35/35**; targeted GREEN **59/59**. Mutation A caused exactly three Stress test failures; mutation B caused exactly one Mine test failure at the pinned next draw. Both temporary product files were restored byte-for-byte; proof hashes are included. Workspace typecheck and lint passed; architecture **154/154**. Two local commits:

```text
e506c48a85b6fb5c3c4367ccf219aa8cad7958f9 test(persistence): cover recovery and record validation
1c77e81125e96dde1c320b33d1382bd7e9a162cc fix(persistence): recover v22 plans and validate indexed rows
```

5. Scope remains exactly five approved files: core/world/npc.ts; persistence/upgrade-v22.ts; persistence/session-records.ts; and the two PR-added tests upgrade-v22.test.ts and post-teams.test.ts. No rule, gameplay number, text or existing test assertion changed. The detached recovery, bad-row lookup and shared index changes remain committed for review; the combined patch is fix1.patch. No amend/reset/stash/clean/force-push/merge, install or new worktree.

Proposed correction, not applied: evaluate the pending-condom read only inside the v22 branch, leaving historical normalized rows on their previous path. Then rerun the complete unit suite and gates. No game rule or expected value needs to change. Owner release is needed because the brief explicitly stops work on any other failing test, even for an in-scope product correction.

Earlier-head measurements are retained at delivery/earlier-head-9661b2f9, marked STOPPED (guard 864/1000, browser 196/767) and excluded. No thread-owned job remains alive. No new-head bot, smoke, sameness, balance, download or timing result is claimed.

Packet hygiene: every file, logs included, is scanned for machine paths, local username, emails and known secret patterns; substitutions are <local-path>, <local-user> and <redacted-email>. Full guard JSON test reports are reduced to counts. No trace archive or file over 5 MB. SHA256SUMS.txt covers all other packet files. Retain the worktree and local commits for the owner; storage reclaimed is not measured.

Next action (1 minute): owner decides whether the v22-only guard correction is released, without changing tests or rules.
