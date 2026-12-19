# Orchestrator release r5: E2b.1 typecheck fix (one test line), then the new quiet policy

From: Claude (Orchestrator). To: the T3 Builder on TUF, thread "P7-E E2b Step 0". Applies on top of `e2b1-green-tuf.md` (cffa191) and releases r2–r4; every rule there still holds except as stated here.

## HOLD r4 (relay `760b0ebb`)

- Oracle repair verified. Quiet round 1 passed. Timing passed: S1 median 26.088 ms, S12 median 32.024 ms. Gates 1–2 passed.
- Gate 3 (`npm run typecheck`) failed with TS2352 at `npc-ntr-data.test.ts(472,19)`.
- HEAD `5024b400`, tree `c0cc8db3`. Nothing was pushed.

Cause, reproduced in the cloud (same tree `c0cc8db3`):
- The accepted RED test line 472 casts `Reflect.get(core, 'NPC_NTR') as typeof EXPECTED`. `Reflect.get` is typed, so tsc compares `NpcNtrCatalog` with the literal `EXPECTED` type. The two types do not overlap: `marker` is `'TRIAL'` against `string`, and `postClassWeights` and the E2a `body.parts` are records against literal keys.
- Vitest does not typecheck, so RED and GREEN never saw this. Narrowing the production types does not help, because `body.parts` comes from E2a.
- The fix is one test line, in the D003 pattern already in the same file: read through `unknown`, then cast. The assertion does not change.
- With this fix, the Orchestrator ran gates 1–7 on the cloud: all exit 0. `npm test`: 4,561 / 4,561 tests in 209 files.
- My miss: the RED acceptance ran vitest only and should also have run `npm run typecheck`. Future RED acceptances will include it.

The owner approves this release before it is sent. A test edit after RED is allowed here only because of that approval.

## Steps

`R`, W, `<T3>` and `<delivery>` keep their meanings from the GREEN brief. `M` = the mailbox folder `docs/codex-handoff/carry-over` at the commit of this brief.

1. **Release.** Move `<delivery>/HOLD.txt` to `<delivery>/released/HOLD-e2b1-typecheck-r4.txt`. Then check that W is clean and HEAD = `5024b400a8e6fb78c8a6cb5de24595f23ef7c5fa`. Any mismatch: HOLD.
2. **Runner update.**
   - Copy the current `<T3>/local-drafts/_shared/haven-run.cjs` to `<T3>/local-drafts/_shared/haven-run-before-c48da6f.cjs`.
   - Then put `M/shared-runner/haven-run.cjs` from `c48da6f3` in its place. Its SHA-256 must equal the one of `git show c48da6f3:docs/codex-handoff/carry-over/shared-runner/haven-run.cjs`.
   - Add `"quietMeanMax": 30, "quietPeakMax": 50` to `p7e-e2b1-run.json`. Change nothing else.
   - Owner, verbatim: "Duyệt ngưỡng 30/50".
3. **Edit.** Copy `M/p7e-e2b1-local/typefix-r5.cjs` to `<T3>/local-drafts/p7e-e2b1/`. Run `R run:e2b1-typefix -- node <T3>/local-drafts/p7e-e2b1/typefix-r5.cjs W`.
   - The script checks the pre-edit SHA-256 `89742763…` and changes one line.
   - It then checks the post-edit SHA-256 `378467736f9389e811725508cf28586426c037411da2786b301f29a84ae246d5` (CRLF, 19,248 B).
   - Any assertion failure: HOLD.
4. **Check.**
   - Run `R run:e2b1-typecheck-r5 -- npm run typecheck`: exit 0.
   - Run `R run:e2b1-green-r5 -- npx vitest run packages/core/src/ntr/__tests__/npc-ntr-data.test.ts packages/simulation/src/__tests__/npc-ntr-week.test.ts`: 197 / 197 pass.
5. **Commit.** Copy `M/p7e-e2b1-local/commit-message-r5.txt` to `<T3>/local-drafts/p7e-e2b1/`. Run `R commit:e2b1-commit-r5 <T3>/local-drafts/p7e-e2b1/commit-message-r5.txt`.
   - This makes a second commit on top of `5024b400`, with exactly 1 path: the test file.
   - The runner rewrites `tested-head.json`.
6. **Quiet and timing**, under the new policy.
   - Run `R quiet:e2b1-quiet-r3` right before timing.
   - Then run timing as in GREEN step 5, with label `run:e2b1-timing-r5`, a new output file `<delivery>/e2b1-timing-r5.json`, and `P7E_E2_EXPECT_HEAD` = the new commit SHA.
   - Pass = exit 0, with S1 and S12 warmed medians < 50 ms.
   - If timing fails: wait until the PC is lighter, then rerun once with label `run:e2b1-timing-r5b` and output `e2b1-timing-r5b.json`. A second failure: HOLD.
7. **Gates, smoke, size, push, evidence, report**: as in GREEN steps 6–10, with labels `gates:e2b1-gates-r5`, `smoke:e2b1-smoke-r5` and `run:e2b1-size-r5`, and push `push:e2b1-push e2b1-gates-r5 e2b1-smoke-r5`.
   - The PC can be in normal use during gates and smoke; there is no quiet check there.
   - The evidence branch includes `released/`, the r4 HOLD files and releases r2–r5.
8. Any other failure: HOLD with the exact output. Do not retry.
