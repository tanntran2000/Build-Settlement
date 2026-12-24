# P6-C C2 fix-1 — Builder delivery

The supplied TASK-40 fix is implemented and pushed on `feat/p6c-c2` at **3eaeeb2c00ff1d59b58deb992463769be1ec538e**. The tree is **163e55926a16de267816da47984427733f65e896**, exactly the approved combined tree. Full smoke and independent re-review remain with the Cloud Tester.

## Identity and authority

| Field | Value |
| --- | --- |
| Fix base | 531be7584f855c38418598f672630e1fe44fcd92 |
| Tests commit | f40747229b2e5fb11229b1a4d44b2e73ae930ebd |
| Tests-only tree | 1b38c254fab62075b028bf821ec07c24243597d2 |
| Product commit / remote HEAD | 3eaeeb2c00ff1d59b58deb992463769be1ec538e |
| Combined tree | 163e55926a16de267816da47984427733f65e896 |
| Brief/patch source | 5eca89324cd66ee34e535e941bc73e4202d91536 |
| Execution worktree | C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1 |
| Final source status | clean |

Owner approval, verbatim: **“Duyệt đổi test C2_W08”**. It covers only the one-week-lower expiry expected value, following spec §6.4 “3 weeks”. The other changes use standing approval for the two existing C2 product files, with no new file or rule.

## What now works

1. F1: a piece taken off into storage stays for exactly three planning weeks; C2_W08 verifies claim in the last week and expiry after it. The stored expiry uses the closed week.
2. F2: a loaded gear counter at Number.MAX_SAFE_INTEGER stops there; End Week succeeds after save/load. C2_G02 and the new guard self-test cover the boundary and a changed item restarting at one.
3. F3: the body loop reuses one worn list for its gear effects, Lust and taking off.

Step 0 reviewed every changed line: gear.test.ts adds boundary assertions; guard-bot-self.test.ts adds one test; checkGear's independent expected count saturates at the limit; C2_W08 lowers only its approved expiry expectation and adds last-week claim/expiry checks. No other existing expected value changed. The product patch touches only core/src/condition/gear.ts and simulation/src/npc-body-week.ts. Four test files (+23/-2), two product files (+17/-17), 59 changed lines overall. Both patches were applied unchanged with git apply --index via spawnSync argument arrays and shell:false. SHA256 and byte-exact export evidence are in artifact-integrity.json.

## RED and GREEN

| Stage | Measured result | Exit | Evidence |
| --- | --- | --- | --- |
| RED, six specified files | 3 failed / 290 passed (293) | 1, expected | red.txt, red-proof.json |
| RED failures | C2_G02; C2_W08; C2_GUARD_GEAR a loaded week count at its limit | — | red.txt |
| Focused GREEN | 293/293 in six files | 0 | green-focused.txt |
| Full unit suite | 5,577/5,577 in 236 files | 0 | gate-6.txt |
| Architecture tests | 154 passed, 0 failed | 0 | gate-5.txt |
| Targeted sensitive-content scan | no matches | 0 | secret-scan.json |

Tests commit message: `test: P6-C C2 storage weeks and week count limit`.
Product commit message: `fix: storage weeks and week count of worn items`.
The product was committed after focused GREEN and before gates so every gate ran at the exact final HEAD required by binding AGENTS §6.

## Exact-head gates and immediate push

All seven gates ran in order at 3eaeeb2c00ff1d59b58deb992463769be1ec538e, tree 163e55926a16de267816da47984427733f65e896. Child stdout/stderr streamed to each file during execution. Logs include full output, UTC times, command/argument arrays, exit status, HEAD and tree. [gates-1-7.txt](gates-1-7.txt) contains the combined full record.

| Gate | Command | Exit | Log |
| --- | --- | --- | --- |
| 1 | `git diff --check origin/main...HEAD` | 0 | [gate-1.txt](gate-1.txt) |
| 2 | `npm run lint` | 0 | [gate-2.txt](gate-2.txt) |
| 3 | `npm run typecheck` | 0 | [gate-3.txt](gate-3.txt) |
| 4 | `npm run check:architecture` | 0 | [gate-4.txt](gate-4.txt) |
| 5 | `npm run test:architecture` | 0 | [gate-5.txt](gate-5.txt) |
| 6 | `npm test` | 0 | [gate-6.txt](gate-6.txt) |
| 7 | `npm run build` | 0 | [gate-7.txt](gate-7.txt) |

Push began 0.146 seconds after build completed and exited 0. Remote HEAD was verified after push and again for this report. No force or amend. Vite printed its large-chunk advisory; build exited 0. See push.txt and push-proof.json.

## Two timing runs

The original end-week-timing.mjs was copied unchanged and ran twice sequentially after gates/build/push, with no other task command running concurrently. Each case uses 100 NPCs, 32 warmups and 200 samples; clone, validation and hashing stay outside the timer. Both runs exited 0 with met=true. The result hashes agree across runs.

| Case | Run 1 median ms | Run 2 median ms | Median <50 ms |
| --- | ---: | ---: | --- |
| ordinary | 31.5443 | 31.5014 | PASS |
| all-horny-neglected | 32.3363 | 32.0799 | PASS |
| fourteen-worn-pieces | 44.3230 | 46.6151 | PASS |

Raw samples, cold/p95/max values and machine metadata: [timing-1.json](timing-1.json), [timing-2.json](timing-2.json). The acceptance criterion is the median; p95/max values are preserved without changing the threshold.

## Scope and handoff

Changed repository files since the approved fix base:

| Status | File |
| --- | --- |
| M | packages/core/src/condition/__tests__/gear.test.ts |
| M | packages/core/src/condition/gear.ts |
| M | packages/simulation/src/__tests__/guard-bot-self.test.ts |
| M | packages/simulation/src/__tests__/guard-bot/properties.ts |
| M | packages/simulation/src/__tests__/npc-gear-week.test.ts |
| M | packages/simulation/src/npc-body-week.ts |

No browser run, full smoke on TUF, PR content/status/review action, merge, stash, reset, clean, force push, amend or deletion. T3 only registered the existing PR link after the push as required by its runtime instructions. No setup or dependency install was repeated. No helper error or HOLD occurred during fix-1.

The clean p6c-c1 worktree is retained on feat/p6c-c2 for handoff; other worktrees remain untouched. No worktree was created or removed, no cleanup ran, and no storage reclamation is claimed. Earlier C2 HOLD packets and artifacts remain in the parent delivery folder unchanged. This fix's full packet is local-drafts/p6c-c2/fix-1/; SHA256SUMS.txt hashes every delivered file.

Cloud Tester should run full smoke and independent re-review at exact HEAD 3eaeeb2c00ff1d59b58deb992463769be1ec538e. Orchestrator owns the subsequent PR/evidence steps; local evidence is not claimed as the required G5 evidence commit.

Next action (under two minutes): hand this exact HEAD and packet to the Cloud Tester.
