# P7-DESC D2a — HOLD at RED
Head/base: 0f302a91df67a86387c4622d06b5c8dcf6055d7c
Tree: a0bd194524911a4f59c968ebda958ca21c7bade8
Local branch: feat/p7desc-d2a-body-week
Remote ref requested: refs/heads/feat/p7desc-d2a-body-week
Remote state: absent, checked with git ls-remote --heads origin feat/p7desc-d2a-body-week. Nothing pushed; no PR opened.
Worktree: C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b
Delivery: C:/Users/ADMIN/.t3/local-drafts/p7desc-d2a/delivery
Builder: gpt-6.1-sol, xhigh effort, T3 Code through Codex harness, TUF, 2026-12-22.
Brief: a3152db80cf916f683faf2321e387a369fae655d:docs/codex-handoff/carry-over/briefs/p7desc-d2a-tuf.md
Approved plan: Correction 3 at 995e5622; owner quote: "Ok theo A đi".

## Stop reason and exact output
Progress: step 1/5 done; step 2/5 stopped. No product edit, commit, GREEN, gates, smoke, size measurement or push occurred.

The RED unit run has seven new-test setup failures that cannot be attributed to missing D2a behavior:
- D2_W09 seeds 0, 1, 42 and 2026: `AssertionError: expected false to be true` at `saved`, npc-body-week.test.ts:62, caller :189. The test calls serializeCharacterLifeSave on END_WEEK result states in report phase. The existing codec accepts Planning checkpoints only; the test must move back to Planning before a checkpoint comparison, while comparing the actual report directly. This is a test defect, not a product defect.
- D2_H04 materials-short, paused and demolished: `AssertionError: END_WEEK: INVALID_STATE: expected false to be true` at `ok`, npc-body-week.test.ts:57, caller :290. The new test directly mutates buildings while retaining the saved post and related city fields, producing invalid fixture states. These fixtures need construction through valid command transitions, with their validity checked before the subject command. No assertion or fixture has been repaired after the run.

I then incorrectly launched `run:d2a-red-build -- npm run build` while the new tests referenced deliberately absent D2a types and modules. Simulation tsc includes tests, so build exited 2 and the shared runner created HOLD.txt. Exact diagnostics are in d2a-red-build.txt: TS2307 missing npc-body-week.js; TS2554 missing tally argument; TS2353 missing worked; TS2339 missing body. This preparation command should not have been issued as a passing build at RED. HOLD.txt was preserved; no bypass or further runner attempt occurred.

The brief requires every RED failure to come from missing D2a behavior, allows only a bounded evidence/packaging/runner-script repair without HOLD, and excludes fixture/assertion repairs from that exception. The stop is therefore required even though the five released existing-test failures are expected. No existing unreleased test failed in this targeted run. Full existing-suite state was not tested.

## Evidence and acceptance
| Evidence | Result | Exit code / UTC |
| --- | --- | --- |
| d2a-branch.txt | Existing clean worktree reused; requested branch created from origin/main | 0; 2026-12-22T10:58:28Z |
| d2a-tests-write.txt | Tests authored before any product changes | 0; 2026-12-22T11:02:29Z |
| d2a-red.txt | 325 tests: 56 failed, 269 passed; Vitest 3.49 s | test 1, RED runner 0; 2026-12-22T11:02:40Z–11:02:45Z |
| d2a-red-snapshot.txt / RED.patch | Complete tests-only diff, including untracked new test file | 0; 2026-12-22T11:03:12Z |
| d2a-red-build.txt / HOLD.txt | Incorrect RED build preparation halted the runner | 2 / runner 1; 2026-12-22T11:03:13Z–11:03:22Z |

Of 56 RED failures, 49 are missing-feature failures: 43 new simulation tests, D2_UI01, and the five released existing tests (C014, C038, C039, W004, C15_F1). Their output concerns absent wear/harassment helpers, missing body module, absent load/marks/tally/body report, uncleared Mansion load or absent overflow rejection. Seven are the setup failures above. The full output is retained.

Eight new simulation tests already passed at the base:
- D2_W09 counter overflow: existing checked history addition already preserves the input atomically.
- D2_H04 no-post, not-working, rest, training, encounter, skip and recovers: existing End Week paths already omit every everyday harassment stream; these negative controls remain useful when the feature is implemented. The skip test also observes the existing single opening absence draw.

The new e2e case was authored at 1280 and 1600 px but was not run. Its fixed seed is 4, closed week 1, npc_w1_guild_0; the happens draw is 0.06423396687023342, below 10%. It uses a real UI End Week and the exact household sentence. This is fixture selection for the explicitly requested hit scenario; the independent 2,000-seed rate test does not select seeds. Its final fixture validity remains unverified at HOLD.

No unit timeout occurred. No timeout, cap, product helper, assertion or fixture was changed after the RED run. The permitted evidence-script repair allowance was not used.

## Product draft and remaining work
Differences from the Orchestrator trial product patch: none implemented; the draft was read but never applied. All eight product paths are unchanged. FINAL.patch equals RED.patch because the work stopped with tests only.

Changes are confined to six of the fourteen allowed paths: new npc-body-week.test.ts; released expectations in npc-interaction-consent.test.ts, npc-interaction-week.test.ts and npc-ntr-c14.test.ts; added cases in report-letters.test.ts and npc-sheet.spec.ts. Existing expectations derive forced marks from the named stream and catalog lists, without product mark helpers.

GREEN, committed-head gates, full CI=1 smoke, first-download bytes and the 250,000-byte cap remain unverified. No completion or PASS verdict is claimed. Resolving the fixture defects and runner HOLD requires a release from the Orchestrator before implementation resumes.

Environment retained: p7e-e4b holds the uncommitted tests on the new branch; all old branches and other worktrees remain intact. No worktree, clone or dependency install was created. Storage reclaimed: 0 bytes.

Next action: read the seven setup failures in d2a-red.txt and issue a bounded release covering valid fixture preparation and the preserved runner HOLD.
