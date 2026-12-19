# Orchestrator release: P7-E E2b.2 (tier behaviour, style, Peek cover, gossip, cards, absences, distracted cut, guard bot): GREEN, timing, gates, smoke, push

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder (gpt-6.1-sol xhigh fast) on TUF, in the SAME thread "P7-E E2b.2 Step 0". Read this whole file before running anything. `R`, W, `<T3>` and `M` keep their meanings from the E2b.2 RED brief (`85e5d43b`). `<delivery>` = `<T3>/local-drafts/p7e-e2b2/delivery`.

Owner (Tân), 2026-12-19, verbatim: "Duyệt gửi GREEN E2b.2".

## RED accepted

- RED after releases r2–r4 (relay `a60d2468`): typecheck 0, lint 0. 84 intended failures at their target assertions; 256 passed, including every protected control.
- The Orchestrator applied your accepted `RED.patch` (`a60d2468`) at `000cf974` in the cloud and got the same result: 340 tests, 84 failed, 256 passed, no C16 failure, typecheck 0, lint 0. The LF-normalised hashes of the two edited test files are `b911cc59…` and `204ad357…`.
- The RED test files are now frozen. A test edit after RED needs an owner release. The only exception is a pure typo in a test name, which you list.

Binding documents:
- Plan `docs/superpowers/plans/2026-12-17-p7e-ntr-route.md` at `e54faba1`: Correction 16 items 1, 3 and 4, and Correction 17.
- Spec v0.10.
- Your Step 0 `BEFORE-AFTER.md`, `DETERMINISM.md` and `LINE-ESTIMATE.md` at `f753efe3`.

Allowlist: the 19 paths of `allowlist.json` at `f753efe3`, exactly. The frozen `p7e-e2-main-baseline.json` is never rewritten.

## Base

`origin/main` is now `6183641e` (PR #145: two lines in `tests/e2e/crafting.spec.ts` and `tests/e2e/items.spec.ts`, outside the 19 paths). Stay on `000cf974` for GREEN, timing, gates and smoke, as Correction 17 pins. The Orchestrator handles updating from `main` before G5, with the owner's approval. Do not merge or rebase.

## Steps

1. **Check.** Run `git fetch origin main docs/p7-npc-design docs/codex-handoff`.
   - W must be on `feat/p7e-e2b2-ntr-behaviour` at HEAD `000cf9744f44da28df01acddae0e29151889d37e`, with exactly your 8 RED paths changed and nothing staged.
   - The LF-normalised SHA-256 of `npc-ntr-data.test.ts` must be `b911cc59…`.
   - Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e2b2-red-accepted-r4.txt`. Move the r4 RED delivery files into `<delivery>/red-accepted/`.
   - Any mismatch is a HOLD.
2. **GREEN.**
   - Implement Correction 16 items 3 and 4 and the E2b.2 behaviour in spec v0.10, exactly as your RED pins them, in the production and support paths of the allowlist only.
   - That covers:
     - the text keys `unidentifiedMan` and `confrontation`, with catalog fields and validator rules;
     - tier loss;
     - style;
     - Peek, cover, catch and views;
     - gossip, which reuses the existing event template and report variants, with no `gossip` variant;
     - cards and tier-up;
     - the shared absent/distracted post rule in both context forms (`ItemWeekContext` and `readonly WorldNpc[]`), with no double scaling;
     - Willing positive jealousy scaling;
     - guard-bot invariants and diagnostics;
     - the measurement helper base `000cf974` with the bounded behaviour checkpoint.
   - Draw rules: no new draw stream or draw position beyond what your Step 0 `DETERMINISM.md` lists. Draws 1–3 of `ntr-regular` and every E2a/E2b.1 pin stay as they are.
   - Any need for a path outside the 19 is a HOLD.
   - Then run, before any commit:
     - `R run:e2b2-green-typecheck -- npm run typecheck`, which must exit 0;
     - `R run:e2b2-green-lint -- npm run lint`, which must exit 0;
     - `R red:e2b2-green -- npx vitest run <the 7 RED test files>` (or the runner's GREEN kind): all 340 pass.
   - Lesson from E2b.1 r4: tsc must pass here, not first at gate 3.
3. **Size.** Report `git diff --stat` plus the new file's line count. If the total is above about 1,500 changed lines (Correction 17 item 3), HOLD before committing.
4. **Commit.** `R commit:e2b2-commit "feat(simulation): ntr tier behaviour, Peek cover, gossip and guard bot (E2b.2)"`. That is one commit with exactly the changed allowlist paths. The runner writes `tested-head.json`.
5. **Quiet and timing** (Correction 16 item 4, Correction 17 item 1).
   - Run `R quiet:e2b2-quiet` right before timing. The config already has 30/50.
   - Then, in one PowerShell session:
     - set `$env:P7E_E2_MEASURE_CANDIDATE = '<delivery>/e2b2-timing.json'` and `$env:P7E_E2_EXPECT_HEAD = '<your commit SHA>'`;
     - run `R run:e2b2-timing -- npm test -- packages/simulation/src/__tests__/npc-interaction-simple.test.ts --testNamePattern=across60`;
     - remove both variables.
   - Use identical S1, S12 and behaviour-checkpoint inputs on base `000cf974` and on the candidate, as your helper does: cold, 32 warm-ups, 200 samples.
   - Pass: exit 0, and every warmed full-dispatch median strictly under 50 ms.
   - Report median, p95, max, cold and result hashes for base and candidate.
   - If timing fails: wait until the PC is lighter, rerun quiet, then rerun timing once with label `run:e2b2-timing-b` and output `e2b2-timing-b.json`. A second failure is a HOLD.
6. **Gates.** `R gates:e2b2-gates` (gates 1–7, AGENTS.md §6 order). The PC can be in normal use from here on.
7. **Smoke and size.**
   - `R smoke:e2b2-smoke` (full `CI=1` smoke).
   - Then `R run:e2b2-size -- npx playwright test tests/e2e/first-download.spec.ts --reporter=json`. Report the first-download gzip bytes (cap 250,000 B; E2b.1 206,873 B).
8. **Push.** `R push:e2b2-push e2b2-gates e2b2-smoke`. This creates a new branch `feat/p7e-e2b2-ntr-behaviour`; never force. Do not open a PR: the Orchestrator does that after the Tester pass.
9. **Evidence.** Do not push a separate evidence branch this time. T3 Claude on TUF relays `p7e-e2b2/` (delivery and runner logs) to `docs/codex-handoff` under `carry-over/p7e-e2b2-local/`, add/overwrite only, and that relay is the evidence. List any file over 5 MB with its SHA-256 in `LOCAL-ONLY-ARTIFACTS.txt` instead of relaying it.
10. **Report** in the thread, then stop:
    - commit SHA and tree;
    - GREEN totals; typecheck and lint exits;
    - size;
    - quiet rounds;
    - the timing table;
    - gate and smoke totals;
    - first-download bytes;
    - the remote ref.

Do not add checks that this brief does not list. E2b.1 ended in a HOLD from an extra archive check.

Unchanged rules:
- Shared runner for every test, gate, smoke and push.
- No `git stash`, `reset` or `clean`.
- No sed, native text pipes, inline `node -e` or inline `python -c` in PowerShell, and no `.ps1` files. Write helper scripts with your file tool and run them through the runner.
- If you need a file from the mailbox, copy it as r4 did (`cmd /c "git show <commit>:<path> > <file>"`, then a `Get-FileHash` check).
- Keep BOM and line endings (check committed blob ids). No blank line at the end of a file.
- Every NPC record gets its own copy before any write (R-038).
- No new per-test timeout or threshold.
- All NPCs are adult women (18+); mechanics only, non-graphic; public text never names other games.
- Any failure: HOLD with the exact output.
- Anti-loop: two failed attempts on one issue is a HOLD.
