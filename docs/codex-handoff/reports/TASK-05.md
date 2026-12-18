# TASK-05 · PR #142 · G4 E2a round 3

Inspected 8975226fd3f960b596375a576acec263fcd46045 · tree f837c758c9c4b284ebe63e7e1d438ab4d3a4336f
Mailbox d1fe6d7c46b35b5cd1deb67a7b140be86aca7654 · 2026-12-18 UTC · GPT-6 Codex Cloud · scheduled fallback after 240 minutes without a report

| Check | Evidence at the requested head | Result |
|---|---|---|
| TASK-01 A delta, C15.1 | packages/simulation/src/npc-interaction-command.ts:131–132,146,159–162 clears on the detached target before validation. household-week.ts:149 uses the same packages/core/src/ntr/rules.ts:22–26 helper. C15_F1 verifies 40/40 → 35/40, forced outcome, cleared pair and unchanged input. | PASS |
| TASK-01 B delta, C15.2 | packages/persistence/src/session-records.ts:195–207 captures each current NPC before list validation and retains the recovered copy. character-life-save.ts:18–36,73 shares narrow recovery with JSON. C15_F2 verifies frozen rows and store unchanged, compatible control preserved, incompatible plan dropped, END_WEEK advances with body unchanged. caught=4 still rejects. | PASS |
| C15.3 | Only five production files changed since c193d314. No additional gate writer or player-facing load entry. Stored Continue and migration race both use the corrected reader. Other TASK-01 rows unchanged. | PASS |
| C14.1–5 | Decline, two-pass order, skip-only draws, part compatibility and legacy RNG pins passed. npc-ntr-week.test.ts:85–87 and fixtures/p7e-e2-path-diff.ts:104 compare all 28 result strings against the pinned oracle across zero, Mansion, Hall 39 and mixed scenarios. | PASS |
| Scope | git diff --check e762c9d0 HEAD exited 0. 21 paths match C11 (13), C13 (+1), C14 (+4), C15 (+3) at d9960503. No E2b work, dependencies, CI, timeout or threshold changes. | PASS |
| Determinism | C15 changes no salts, catalog fields or save keys relative to C14. | PASS |

## Findings

P3 carried forward, nonblocking — packages/ui/src/character-life-session.ts:51 and packages/ui/src/world-npc-session.ts:14. Directly pass an otherwise valid Hall v18 snapshot with bond 40, harassment/hand and peek to the respective preparation functions. They still validate strictly. TileManagement.svelte:214,245–251,264–272 supplies decoder results, so no third product bypass was identified. Document the decoded-input contract in a future UI scope. No UI change requested here.

## Independent checks

Vitest 4.1.12 via startVitest with source aliases to the detached checkout. For the negative control a Vite load hook supplied all five changed production modules from git show c193d314 while retaining the candidate tests in memory. C15_F1 failed at npc-ntr-c14.test.ts:84 (false), C15_F2 hand failed at session-records.test.ts:159 (StoreRecordError), both controls passed, exit 1 as expected. Unmodified candidate modules passed 716/716 in 18 files (106.46 s, exit 0), including NTR, stored sessions, UI loaders, interactions, notices, intents, mansion and v17. Overlapping focused run passed 578/578 in 10 files (9.92 s, exit 0).

## Limits

Reused TASK-01 and Claude's recorded direct-object probe with source tracing. No new direct UI probe, timing, full suite, smoke, build, typecheck or live CI verification. This is a code review only. No merge authorization.

VERDICT: PASS
