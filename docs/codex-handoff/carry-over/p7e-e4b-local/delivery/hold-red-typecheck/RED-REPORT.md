# E4b RED preparation HOLD

Status: HOLD at the first failed release/runner step, e4b-red-typecheck. RED tests have not run.
Model: gpt-6.1-sol; effort: xhigh.
Release: a6a18cd1dde6fb783967db202aaa1cdc3cd85c1f, docs/codex-handoff/carry-over/briefs/e4b-step0-red-tuf.md.
Base/HEAD: a098d4d962e27c52c590fdae30a208ff6441e96b. Base tree: 919ead50e5ced1819d3164f688499e1176b1efc4.
Branch: feat/p7e-e4b-ntr-body-history.
Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b.

## Step 0 and setup

Step 0: CONTINUE; 15 paths, all within the approved 21-path union. Re-pinned every E4b row against merged E4a, including the added E4a tab literal, E09 helper, keyed Let go action reset and the visible-view precondition before the unchanged Plead absence check. No new save/core/simulation/dependency path or owner decision. Estimate1,160 changed lines, range1,000–1,400. Full reasons and source locations: STEP0-CHECK.md and ../SOURCE-PINS.json.

Fetched origin/main is exactly the released merge a098d4d9. Main remote CI was not inspected; no claim about it is made. Created the new assigned worktree/branch from this merge, following the user's explicit instruction to retain E4a. No E4a worktree/branch or junction was removed.

The fresh checkout oracle showed i/lf,w/crlf, SHA256 BF2DAF7D31C9E200A8246EF64A2B126263DB19C26B11288C4618255D034EB67A. Applied the two approved r4 operations once on that exact working copy only: Remove-Item, then git -c core.autocrlf=false checkout -- packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json. It now shows i/lf,w/lf and SHA256 **010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834**. Details: ORACLE.json.

## Actual baseline and preparation results

| Step | Actual result | Evidence |
|---|---|---|
| npm ci, existing lockfile | exit0;181 packages added;0 vulnerabilities | runner/e4b-install.txt |
| Focused baseline, two existing allowlisted unit files | exit0;39/39 tests,2/2 files | runner/e4b-baseline.txt |
| One-time RED helper parse/application | both exit0; eight test files, zero product edits | runner/e4b-author-parse.txt, runner/e4b-author.txt, RED-EDIT.json |
| RED typecheck | **exit1**, Svelte1 error/0 warnings; preceding core/simulation/persistence/content checks reached UI | runner/e4b-red-typecheck.txt |
| RED lint | NOT RUN: stop rule | — |
| RED unit | NOT RUN: no actual failing/passing totals or classifications yet | — |
| RED build/e2e | NOT RUN: no actual failing/passing totals or classifications yet | — |

No full gates or smoke were requested before RED; neither was run. No GREEN, commit or push.

## Exact first failure

Location: packages/ui/src/__tests__/npc-ntr-view.test.ts:322:52, E4B_R02 fixture.
Cause: the new fixture supplies one intent factor, but the existing NpcIntent.factors contract is a tuple of three strings. This is an authoring error in this test, not an intended feature RED failure.

```text
Error: Type '[string]' is not assignable to type '[string, string, string]'.
  Source has 1 element(s) but target requires 3.
    const s = fixture(), n = s.npcs[0], id = n.character.id;
    n.intent = { id: 'rest', week: 2, hobby: null, factors: ['high Stress'] };
    const report = { week: 1, interactions: { actions: [{ npcId: id, action: 'talk' as const, outcome: 'done' as const }],

====================================
svelte-check found 1 error and 0 warnings in 1 file
```

The full exact command, stdout, stderr, exit1 and HOLD stack are retained in runner/e4b-red-typecheck.txt. Exact runner stop file: runner/HOLD.txt. UTC end:2026-12-21T11:42:32.030Z. No fix, retry or further runner command was attempted.

Proposed correction for an owner release: supply three explicit valid report fixture factors and update that new test's matching closing-intent literal; preserve all pre-existing assertions. This correction is **not applied**. Release must also authorize a fresh runner label and handling the existing HOLD.txt; do not rerun the one-time author-red.cjs.

## Prepared tests and limits

Prepared unit cases cover five catalog parts, tier/count/how sums, named/obscured partners, Earlier, empty body, frozen/aliased ownership, NTR grouping, venue availability/default and guard controls, and History filtering. Browser cases cover desktop keyboard/body/detail/how, date/build/real dispatcher parity, stored Brothel refusal/Force, NPC report grouping, final six-tab pins, unchanged E09 thresholds and320/375 geometry. Their runtime preconditions and outcomes remain **unverified** because compilation stopped the batch.

No intended RED failure or control pass is claimed for this prepared batch. The only observed unit total is the pre-edit baseline39/39. The 1280 Body grid/details screenshot calls are in the prepared tests; no such screenshot was captured because the browser step was not reached. Do not substitute E4a or failure screenshots.

Diff: **8 test files,387 insertions(+),15 deletions(-)**;402 changed lines. All are in the15-path allowlist. RED.patch includes the full unstaged diff; no new tracked/untracked test files were created. RED-EDIT.json records every original and resulting byte hash, BOM and EOL. The only modification to a pre-existing unit expectation is the approved removal of the Hand History row. Existing tab/order/count/Una pins change exactly as inventoried; other E4a assertions remain and the Plead visibility precondition is strengthened.

Product files, lockfile and oracle content remain unchanged relative to HEAD. No commit, push, PR, stash, reset, clean, force, dependency addition or cleanup. Both E4a and E4b worktrees/branches are retained; E4b holds the reviewable RED preparation.

Delivery: C:/Users/ADMIN/.t3/local-drafts/p7e-e4b/delivery/.
Next action (under two minutes): relay p7e-e4b/ add/overwrite-only to the Orchestrator for the compilation-HOLD release.
