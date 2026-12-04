### Correction 6 — Astra round 2 command read (2026-12-04)

Owner (Tân), verbatim: "Duyệt cách A".

- **Cause:** Astra round 2 FAIL at `82baa78` (T3 `mcp:69c94d5b-053d-4733-a82e-8bf3c45497cf`, `astra-round2.md` SHA-256 `0717e5633b10b11617582b9fd61d7a2c24db1e3a50c8689f91c7fe9f3d0fc63e`). All three round-1 P1s are closed. Two new P1s, both only reachable with a JavaScript Proxy whose answers change between reads; Astra found no difference for ordinary data:
  1. The exported `executeWorldNpcCommand` was split into a wrapper and `applyWorldNpcCommand`, so it reads `expectedRevision` three times instead of `main`'s two. A command that turns stale on its third read succeeds on `main` and gives `STALE_COMMAND` at head. The repository already pins single-capture command reads (`society-command-transaction.test.ts`, "uses one captured live command snapshot instead of rereading Proxy fields").
  2. D1 runs `isLiveCharacterLifeSessionState` once per command where `main` ran it up to twice. A session Proxy whose second prototype inquiry throws is refused on `main` and accepted at head.
- **Claude dry-run** in the Builder worktree at `82baa78`, then restored (evidence `C:/Users/Admin/.t3/local-drafts/r026/claude-tester/c6-red/`): the test below fails at `82baa78` (2 failed, `STALE_COMMAND`, exit 1) and passes with `main`'s `world-npc.ts` (2 passed, exit 0). With the patch: `end-week-checks.test.ts` 15 passed, `npm run typecheck` exit 0, eslint on the 3 files exit 0, `npx vitest run packages/simulation` 67 files / 1,428 tests passed.
- **Decision changes:**
  - Finding 1 is fixed: `executeWorldNpcCommand` returns to its `main` body byte for byte; `applyWorldNpcCommand` is removed from `world-npc-apply.ts`. `applyWorldNpcCityCommand` and D2 for city commands stay.
  - Finding 2 is a scope clarification, not a code change: the same-result requirement (Goal, D1) applies to session data as the game holds it (saves, imports, UI state), whose answers do not change between reads. A session object whose inspection changes between reads is outside it; `main` itself answers such input differently depending on how many checks a command path runs. D1 stays.
- **Exact change:** the patch `c6-dryrun.patch` (SHA-256 `d27d43a035628895d710d18cdf8c751330f08c3e963e8ed0efdab8ea594b030e`, 3 files, +58 / −58, all on the allowlist):
  - `world-npc.ts`: `main`'s `executeWorldNpcCommand`; imports `homeBeds`, `homeResidents`, `managerSlotTileIds`, `trialSafe`, `moveNpcToMansionRoom`; imports only `applyWorldNpcCityCommand` from `./world-npc-apply.js`.
  - `world-npc-apply.ts`: `applyWorldNpcCommand` and its now-unused imports removed.
  - `end-week-checks.test.ts`: imports `executeWorldNpcCommand`; new `it.each` test `%s reads an NPC command revision as often as main` for the NPC handler and the Character Life dispatcher (a Proxy command whose `expectedRevision` turns stale on its third read must succeed with revision + 1 and leave the input unchanged). Nothing is deleted, skipped, weakened or given a longer timeout.
- **Perf:** the NPC commands are not on the End Week path; Claude still re-measures base `e2f4b78` against the new head with the unchanged predeclared rule. A rule miss is a HOLD for the owner.
- **Release:** the Builder applies the patch with the shared runner (check, apply, typecheck, simulation tests, commit, quiet, gates, quiet, smoke, push), all at new labels. Then Claude Tester (perf, gates, smoke, bundle) and Astra round 3 on the new head.

