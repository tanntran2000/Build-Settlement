# P6-C C2 — Builder delivery

Builder work is complete. Branch `feat/p6c-c2` is pushed at **531be7584f855c38418598f672630e1fe44fcd92**. Its tree is **709d595c5b3f08ce76ab44be87d27d1b1488d754**, exactly the approved combined tree. Full smoke and independent review remain with the Cloud Tester; no PR was opened on TUF.

## Identity and authority

| Field | Value |
| --- | --- |
| Base | c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004 |
| Tests commit | 7a76134f4bc2c63bcf27efd432abb3df27264300 |
| Tests tree | 910d04ead3f8902d0cc96ee56c6e5752aac5e0ed |
| Product HEAD / remote HEAD | 531be7584f855c38418598f672630e1fe44fcd92 |
| Product tree | 709d595c5b3f08ce76ab44be87d27d1b1488d754 |
| Brief and artifact source | 8fd7edc107bd347c257ea89a54bbf7c3da4a0d1f |
| Approved plan/spec with Corrections 1–3 | f19bba60bb11fa7cc9629c1b4734219448c59de1 |
| Worktree | C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1 |
| Final Git status | clean |

Owner decisions, verbatim: “Duyệt plan, làm C1”; “Duyệt thêm 1 file” (simulation/src/household-week.ts); “Cho T3 làm tiếp C2”. The relay also released the optional read-only diagnostic HOLD under standing approval.

## What now works

Weekly gear effects, underwear bonuses, gag restrictions, long-wear limits, Lust drift, pheromone and taking items off are verified by the approved tests. Items return without loss, long gear alone never makes wear permanent, and seeded execution/save-load remains deterministic. Boredom remains disabled. Product and tests were applied without changes to their approved patches.

Step 0: seven test files (+372/-1), ten product files (+154/-25); 552 changed lines overall. C033 only aligns fixture opening Lust with its Lust; expected values stay unchanged. The bot gains an independent checkGear oracle, and bot-self/report tests gain rows. Product paths match C2 plus approved household-week.ts. Correction 3 explains why workshop-operation.ts, report-letters.ts and the command generator need no product edits.

## RED and GREEN evidence

| Stage | Result | Exit | Evidence |
| --- | --- | --- | --- |
| Tests-only tree | exact 910d04ead3f8902d0cc96ee56c6e5752aac5e0ed | 0 | test-commit.json |
| RED, six files only | 44 failed / 248 passed (292) | 1, expected | red.txt, red-proof.json |
| RED distribution | gear 22; npc-gear-week 16; C2_GUARD_GEAR six rows | — | red.txt |
| Focused GREEN | 292 passed in six files | 0 | green-focused.txt |
| Full unit suite | 5,576 passed in 236 files | 0 | gate-6-r2.txt |
| Architecture tests | 154 passed, 0 failed | 0 | gate-5-r2.txt |
| Targeted staged sensitive-content scan | zero matches | 0 | secret-scan.json |

Both commits have the required messages. The product was committed after focused GREEN and before gates so every gate ran at the exact final HEAD required by binding AGENTS §6. No pushed commit was amended.

## Gates 1–7 and immediate push

All seven gates ran in order at 531be7584f855c38418598f672630e1fe44fcd92, tree 709d595c5b3f08ce76ab44be87d27d1b1488d754. Child stdout/stderr streamed directly to log files during execution; UTC start/end and exit codes are recorded. [gates-1-7.txt](gates-1-7.txt) contains all seven full logs.

| Gate | Command | Exit | Full log |
| --- | --- | --- | --- |
| 1 | `git diff --check origin/main...HEAD` | 0 | [gate-1-r2.txt](gate-1-r2.txt) |
| 2 | `npm run lint` | 0 | [gate-2-r2.txt](gate-2-r2.txt) |
| 3 | `npm run typecheck` | 0 | [gate-3-r2.txt](gate-3-r2.txt) |
| 4 | `npm run check:architecture` | 0 | [gate-4-r2.txt](gate-4-r2.txt) |
| 5 | `npm run test:architecture` | 0 | [gate-5-r2.txt](gate-5-r2.txt) |
| 6 | `npm test` | 0 | [gate-6-r2.txt](gate-6-r2.txt) |
| 7 | `npm run build` | 0 | [gate-7-r2.txt](gate-7-r2.txt) |

The branch was pushed 0.083 seconds after build finished. Push exited 0; remote HEAD was checked after push and again for this report. See push.txt and push-proof.json. The Vite large-chunk advisory and npm ci esbuild allowScripts notice are preserved; both commands exited 0.

## Timing: both runs meet the median limit

The unmodified supplied end-week-timing.mjs ran twice, sequentially after gates/build/push with no concurrent task command. Each case has 100 NPCs, 32 warmups and 200 samples; clone/validation/hashing stay outside the timer. Raw samples and machine metadata are in [timing-1.json](timing-1.json) and [timing-2.json](timing-2.json). Both script exits were 0, met=true, and result hashes agree across runs.

| Case | Run 1 median ms | Run 2 median ms | Limit: <50 ms |
| --- | ---: | ---: | --- |
| ordinary | 30.7035 | 30.6516 | PASS |
| all-horny-neglected | 31.7615 | 31.6570 | PASS |
| fourteen-worn-pieces | 43.7785 | 44.8712 | PASS |

The supplied script also records cold, p95 and max values. The acceptance criterion is the median; no timing threshold was altered.

C2_B01 passed in the full unit suite; the default reporter did not emit its JSON. No additional diagnostic or rerun was made. The approved plan records cloud baseline 60.4%, shipped C2 60.4%, boredom enabled 63.0% (+2.6 points, cap 5). Those figures are cloud evidence, not a new TUF baseline run.

No separate 500-seed or worn-item bot batch was rerun on TUF; the cloud run described in the approved plan is not claimed as a local run. The exact-head full smoke and further Tester checks remain pending in the cloud.

## Changed files

| Status | File |
| --- | --- |
| A | packages/core/src/condition/__tests__/gear.test.ts |
| A | packages/core/src/condition/gear.ts |
| M | packages/core/src/condition/outfit.ts |
| M | packages/core/src/condition/rules.ts |
| M | packages/core/src/index.ts |
| M | packages/core/src/interaction/rules.ts |
| M | packages/core/src/interaction/types.ts |
| M | packages/core/src/trial/items.ts |
| M | packages/simulation/src/__tests__/guard-bot-self.test.ts |
| M | packages/simulation/src/__tests__/guard-bot/properties.ts |
| A | packages/simulation/src/__tests__/npc-gear-balance.test.ts |
| A | packages/simulation/src/__tests__/npc-gear-week.test.ts |
| M | packages/simulation/src/__tests__/npc-interaction-consent.test.ts |
| M | packages/simulation/src/household-week.ts |
| M | packages/simulation/src/npc-body-week.ts |
| M | packages/simulation/src/npc-interaction-command.ts |
| M | packages/ui/src/__tests__/report-letters.test.ts |

## Preserved HOLD history and handoff

HOLD.md, HOLD.json, HOLD-resumed.md, HOLD-resumed.json, HOLD-search.md and HOLD-search.json remain unchanged. They document two helper quoting failures and the optional read-only diagnostic failure. The optional diagnostic was dropped. No product change was made to resolve tooling failures. The earlier interrupted gate 6 has no completed result and is superseded by the complete ordered rerun; it is not reported as a unit-test failure.

The old helper remains in run-before-argv.cjs; run.cjs now passes argument arrays with shell:false and streams logs. The report helper is report.cjs. Initial artifact copies were exported byte-exact using cmd Git redirection and Get-FileHash; the relay independently confirmed all three SHA256 values against Git blobs. SHA256SUMS.txt hashes the delivered artifacts.

No PR, browser run, full smoke on TUF, merge, force push, amend, stash, reset or clean occurred. All scope, tests and expected trees stayed unchanged. No new dependency, command, state key, ruleset or screen change was added.

The approved p6c-c1 worktree is retained, clean, on feat/p6c-c2 for handoff. Other worktrees were left untouched; no auxiliary worktree was created or removed. No cleanup was performed and no storage reclamation is claimed.

Cloud Tester: use exact HEAD 531be7584f855c38418598f672630e1fe44fcd92 for full smoke and independent review. Orchestrator: open the PR after the Tester pass and commit these exact-head evidence files to the approved docs branch before G5. This local packet alone is not the G5 evidence commit.

Next action (under two minutes): read this README and hand the exact HEAD to the Cloud Tester.
