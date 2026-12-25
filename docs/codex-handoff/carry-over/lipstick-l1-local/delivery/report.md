# Lipstick L1 — Builder delivery

Status: gates 1–7 passed at the exact head; branch pushed and remote head verified. Tester/cloud smoke and PR creation belong to the Orchestrator. No PR, browser run, full smoke or merge was performed on TUF.

## Authority and revisions

Plan: `576ca86d7b28815cf5deb72566fd058c44bd4df6:docs/superpowers/plans/2026-12-25-lipstick.md`; its six Step 0 conditions govern this delivery. Owner approvals, verbatim: **“Duyệt kế hoạch son môi”** and **“Duyệt file và test L1”**. The plan takes precedence over spec v0.2.

| Revision | SHA |
|---|---|
| Base main | `49a294090c3bef92bfc2778b3f812ea4ab4c9601` |
| Base tree | `1d913236875ef593be7821d8c810b280a533e94a` |
| Final/pushed head | `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` |
| Final tree | `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07` |
| Trial retained unchanged | `565df14f7002d2c62e9a393f1ce2d3e39f232f63` |
| End Week branch retained unchanged | `d92716669556efa19f679caec40ef5899620df2c` |

Branch: `feat/lipstick-state`. Reused execution worktree: `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1`; it is clean and retained for Tester fixes. No other checkout was written, no worktree/dependency install was created, and no storage was reclaimed.

| Commit | Purpose |
|---|---|
| `a364f393344a4ac0f9122dea436121c5b71d8975` | test: lipstick L1 state and upgrade contracts |
| `6a4ee84a7c1bd5cabad2af76d41f873f9de38a03` | feat(core): lipstick items and data |
| `37129b7cee48ac96ecd80268718e1749364902d9` | feat(core): lipstick state and the Tsundere trait |
| `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` | feat(persistence): ruleset 21 |

## RED and GREEN evidence

| Run | Measured result | Exit | Evidence |
|---|---|---|---|
| Recapture on main before product edits | 1/1; byte-identical to frozen witness | 0 | [base-snapshot.txt](base-snapshot.txt) |
| RED at a364f393 | 1 passed / 33 failed / 34 total; only old-field baseline passed | 1 | [red.txt](red.txt), [red.json](red.json) |
| Data GREEN | 128/128 | 0 | [data-green.txt](data-green.txt) |
| State GREEN | 15/15 | 0 | [state-green.txt](state-green.txt) |
| First full development run | 5755/5786 passed; 31 failed; all existing failures approved | 1 | [unit-green-first.txt](unit-green-first.txt), [unit-green-first-failures.json](unit-green-first-failures.json) |
| Focused correction | 422/422 | 0 | [focused-round-one.txt](focused-round-one.txt) |
| Second full development run | 5986/5986, 243 files | 0 | [unit-green-second.txt](unit-green-second.txt) |
| Exact-head gate 6 | 5986 passed / 0 failed / 5986 total, 432 files | 0 | [gate-6.txt](gate-6.txt), [gate-6.json](gate-6.json) |

The baseline was split from one aggregate test into 200 seed cases (10 weeks each) plus one 500-NPC case. All witness hashes and the default 5,000 ms timeout remain unchanged; the split avoids an aggregate timeout under full-suite contention. Final new L1 test counts: packages/persistence/src/__tests__/upgrade-v20.test.ts 21/21; packages/simulation/src/__tests__/baseline.test.ts 201/201; packages/core/src/lipstick/__tests__/catalog.test.ts 9/9; packages/core/src/lipstick/__tests__/invariants.test.ts 5/5.

All units at gate 6 passed; no unapproved existing test failed. No assertion, expected old-field result, threshold or timeout was relaxed. Historical byte-count tests project out L1 fields before checking their original 101/139-byte deltas. The current save budget and complete state round trips are checked separately.

## Exact-head gates and push

Every row tested `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7` / tree `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07`, from a clean worktree, in this order. UTC start/end and full output are in each log and [gates.txt](gates.txt); [gates-results.json](gates-results.json) records command metadata.

| Gate | Command | Exit | Full log |
|---|---|---|---|
| 1 | `git diff --check origin/main...HEAD` | 0 | [gate-1.txt](gate-1.txt) |
| 2 | `npm run lint` | 0 | [gate-2.txt](gate-2.txt) |
| 3 | `npm run typecheck` | 0 | [gate-3.txt](gate-3.txt) |
| 4 | `npm run check:architecture` | 0 | [gate-4.txt](gate-4.txt) |
| 5 | `npm run test:architecture` | 0 | [gate-5.txt](gate-5.txt) |
| 6 | `npm test -- --reporter=default --reporter=json --outputFile=C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/delivery/gate-6.json` | 0 | [gate-6.txt](gate-6.txt) |
| 7 | `npm run build` | 0 | [gate-7.txt](gate-7.txt) |

Gate 5: 154/154 architecture tests. Gate 4: no violations, cycles or scan errors. UI typecheck: zero errors and warnings. Push ran immediately after gate 7; [push.txt](push.txt) and [push-verification.json](push-verification.json) prove the remote head. [pre-push-scan.json](pre-push-scan.json) records the credential/email scan of the complete patch.

## Snapshot, fixture and pin proof

The fresh main capture at the approved base has SHA-256 `4a0706b5ec5a9ccd91aca95ba1a54c32d9d2345275f8bd69c0b7766aaae6faa3` and equals both the trial witness and the frozen simulation fixture byte-for-byte. Gate 6 checks shelf, market and weekly find for 200 seeds × 10 weeks, plus 500 generated NPC keys, against that witness after removing only L1 fields.

Six v21 fixtures were made by the existing production-command generators, with `GENERATE_SOCIETY_FIXTURES=1`, `GENERATE_CRISIS_FIXTURES=1`, `GENERATE_LAW_FIXTURE=1`: `vitest run society-new-game-fixture.test.ts crisis-fixtures.test.ts law-fixture.test.ts` (47/47). The four crime witnesses were made by the new upgrade-v20 production-command generator with `GENERATE_LIPSTICK_FIXTURES=1`; it recreates each original setup, executes BUILD/SET_WORKERS where needed and END_WEEK, checks the event, then exports through the production serializer. Crime witnesses use the same scoped historic outfit-pool projection as their archived twins; other tests use the complete current catalog. Current fixtures are not hand-edited migrations.

For every fixture, remove only the L1 NPC/player fields and restore the ruleset strings to 20; JSON.stringify must equal the v20 twin's exact bytes. No v1–v20 archive was rewritten. The new test verifies this at every full run; [compare-fixtures.mjs](compare-fixtures.mjs) independently repeats it and records old/new/normalized SHA-256 in [fixture-comparison.json](fixture-comparison.json).

| v21 fixture | v20 comparison | Normalized SHA-256, equal to old SHA |
|---|---|---|
| life-5-weeks.json | Equal | `3351d54036a4969455e892d6febbad9bf445b2c9ebf69f3b2092efdd7c29c984` |
| life-crime-death.json | Equal | `cc6fea1522859d7354ea0f43329ada7f651575ae07915f10a78acc05aad4a4cf` |
| life-crime-raid.json | Equal | `c2144f6e2eb3f7b22e8e75203c46edebd961b1edee82123f75b138d500eaa5fb` |
| life-crime-robbery.json | Equal | `1484e6e6f74787c8ecc4aba4dc0f82f4d4d13c021bc19882f97f8e2d952f70f2` |
| life-crime-wound.json | Equal | `9e74ec6d2679e5632f1226bee26572460e1097dc9481a00f023cf7db19c28d9c` |
| life-demand-card.json | Equal | `b41f37a9790ccc48dc4757574adfb3d40b19d86d9f7392f46dc5b9540c2f9ed4` |
| life-laws.json | Equal | `9ba1d2e6bd6ad91bbec7ee4dc0a35ebbd723cb1441350f51e853bcd08923dd2b` |
| life-new-game.json | Equal | `b9998ed3bf50f084a7b872994ef78548d901d1a5e6518022b374fe9f903335ae` |
| life-rebellion-last-week.json | Equal | `1399049fe533b957042aef0727a4d52b8cc9276f153771dccf6393d88351eb12` |
| new-game.json | Equal | `900aee889e49f607d8fad50f70b30bb49db571d3e218203b8c6850d01f6e2ee8` |

`catalog-golden.json` was regenerated through the existing `runCatalogScenario` with `GENERATE_LIPSTICK_GOLDEN=1`, preserving its existing historic item/recipe mocks; 4/4 tests passed. Its old fields compare exactly for all three seeds:

| Golden seed | Old-field comparison | Normalized SHA-256, equal to old SHA |
|---|---|---|
| 0 | Equal | `4d4e6e738162cb82dabb9c907c5d721631e82f375a8b4c716c09ad33030de057` |
| 42 | Equal | `decd85cf095dda671933f82c4773855e865333a23255f279cca0abafb6df5f67` |
| 20261028 | Equal | `6dc0e0f6f7fa64add9af9c176f7e34c78a49941a909b8988df55231cf05effab` |

Approved SHA pins: SOCIETY_TRIAL `1ceee8c744fb974dc3a99a8bd12813280c9ea15da3f25e87abd4a702e973c4b5`; full item catalog `aef93b4d6238632a4e6e8803f54c63e98c5e2b0426995feafc0522df3ea6038d`. The earlier filtered item-catalog hash and the 33 C1 additions stay unchanged; the six L1 definitions are excluded separately.

## Scope and size

[changed-files.md](changed-files.md) compares every changed product file with the original L1 list or the six explicitly approved extensions, and lists all changed tests/fixtures. [changed-files.json](changed-files.json), [diff-size.json](diff-size.json), [scope-audit.json](scope-audit.json) contain machine-readable records. 57/63 approved existing files changed; six guard/NTR tests already pass on this base without an edit. Four browser files were adapted by reading only; the damaged checkpoint case uses v21 and retains the exact damaged-file message.

| Group | Files | Added | Deleted | Changed lines |
|---|---|---|---|---|
| product | 37 | 377 | 63 | 440 |
| tests | 61 | 577 | 200 | 777 |
| fixtures | 13 | 4923 | 3 | 4926 |

Total excluding JSON fixtures: **1217 lines**, below approximately 1,500. No outside-list file, BOM/EOF delta or archived save rewrite. All NPCs in the measured workload are adult women; L1 introduces no scene text, image, simulation command campaign or shop UI.

100-NPC production save: **447,791 B ≤ 1,048,576 B**, with lipstick and six prints on every NPC plus six player prints. The exact exported artifact is [save-100-npcs.json](save-100-npcs.json), measurement [save-size.json](save-size.json); the same test verifies full load equality.

## Corrections and remaining handoff

Routine script/test starting-state corrections are recorded in [progress.md](progress.md): missing generation env flags; unchanged historical BOM preservation; scoped historic catalog/paired recipe mocks; duplicate helper import; and the out-of-root helper moved into the new persistence test. The full unit failures were corrected in one classified round; all focused and full rechecks pass. No rule or number was decided outside the plan, no HOLD remains, and no unresolved plan/spec question is left for the Builder.

The owner-approved scene-reference rule is implemented: an open scene requires its NPC/lane, an answered scene may retain a departed NPC, and L2 will clear it. `guard-bot/properties.ts` validates the new state fields without new commands or runs.

Orchestrator next: run the independent Tester/cloud smoke against this exact head, then open the PR and publish this evidence on the docs branch. This local delivery is not itself the later G5 evidence commit.
