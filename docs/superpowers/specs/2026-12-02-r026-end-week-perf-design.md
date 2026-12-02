# R-026 End Week performance — short design

- **Date:** 2026-12-02. **Owner:** Tân. **Author:** Claude (Orchestrator).
- **Base:** `main` `e2f4b781cde09950458cf92067aad5e317656b64` (DEPS-02 merged).
- **Risk:** R-026 in `docs/verification/PLAYTEST-RISK-REGISTER.md` (branch `docs/playtest-risk-register`, `8155ba5`).
- **Owner decisions (verbatim, 2026-12-02):** "R-026 tối ưu perf"; target "Trung vị dưới 50 ms"; approach "Duyệt cách A".

## Intent

End Week with 100 NPCs must stay smooth on low-end laptops while P7 adds more weekly NPC work. AGENTS.md §2.3 sets a 50 ms tick budget. The Normal median is about 45 ms on main, the first End Week after a load about 57 ms, and the Normal p95 60–67 ms. The owner's target for this work is the **median** End Week under 50 ms, with clear headroom gained, not a lucky run.

## Where the time goes today (main `e2f4b78`)

One `END_WEEK` through `executeCharacterLifeCommand` (`packages/simulation/src/character-life-command.ts`):

| Step | Full-size checks of the input | Checks of the output | Copies |
|---|---|---|---|
| `character-life-command.ts` | `isLiveCharacterLifeSessionState(session)` twice (fallen-city test at entry, then the main guard) | `isLiveCharacterLifeSessionState(next)` at the end | `player`, `profiles` |
| `world-npc.ts` `executeWorldNpcCityCommand` | `isTileTrialState(city)`, `isWorldNpcList`, `isWorldSessionState` (outside) | — | `npcs`, `outside` |
| `tile-trial.ts` `executeTileTrialCommand` | `isTileTrialState(state)` | `isTileTrialState(next)` | whole city |
| `society-week.ts` | — | — | society up to 3 times (`resolveSocietyWeek`, `resolveTraining`, `resolveDebt`) |
| `npc-life-week.ts` | — | — | each NPC's `life` |

The city is validated four times on the way in and twice on the way out. CPU profiles in P7-A and Mansion R2/R3 put session validation at about two-thirds of the dispatcher samples, and whole-state cloning next.

## Approach (chosen: A)

| | Approach | Trade-off | Decision |
|---|---|---|---|
| **A** | Remove repeated checks and copies **inside one command**: validate the input once at the dispatcher, copy once, run the inner steps on that copy without re-checking, validate the final result once. | Keeps every safety rule. Moderate gain, likely enough for a median under 50 ms. | **Chosen** ("Duyệt cách A") |
| B | A, plus a lighter final check that only re-checks the parts that changed. | Faster, but every new system must remember to extend the check list; easy to miss an invariant (LAW-04). | Not chosen |
| C | Check only on Load and Import; trust the in-memory session per command. | Fastest; removes the per-command safety net. | Rejected |

## Design (A)

1. **One input check, one output check per command.** `executeCharacterLifeCommand` validates the incoming session once (the fallen-city test reuses that result) and validates the finished `next` once, exactly as strictly as today. A command that fails either check changes nothing (LAW-04 all-or-nothing).
2. **Trusted inner path.** The End Week path calls internal variants of `executeWorldNpcCityCommand` and `executeTileTrialCommand` that skip the input re-check and the tile-trial output re-check, because the dispatcher already covers both. The exported functions keep their own checks unchanged: the UI (`packages/ui/src/world-session.ts`) and 28 test files call them directly with untrusted input.
3. **One copy per piece of state.** Each part of the session (city, outside, npcs, player, profiles) is copied once per command; later steps write into that copy. Inner copies that only duplicate an existing copy are removed where the Step 0 profile shows a cost. The input session is never mutated (tests already guard this).
4. **Same results.** For the same save and commands, every End Week report and resulting session must be byte-identical to `main` (LAW-03). No ruleset bump, no save format change, no save upgrade, no change to game rules, numbers or UI.
5. **Other commands** (BUILD, SET_WORKERS, items, purse, Mansion, acquisition) may use the same single-check path where it falls out naturally; the target and measurement are End Week only.

## Measurement (Step 0 and acceptance)

- **Step 0 (before any change):** a CPU profile of End Week at 100 NPCs on `main`, attributing time to validation, copies and game logic. If validation and copies are not the main cost, HOLD and report to the owner.
- **Method:** fresh processes, 100 adult NPCs, full Mansion, Normal and Easy; paired alternating runs (main vs head) with a matched main-vs-main control. The decision uses the **control's noise band**, not a single earlier run (lesson from Mansion R3/R4).
- **Pass:** head median End Week under 50 ms on Normal and Easy, **and** head faster than main by more than the control's noise band. First End Week after load and p95 are reported, not gated.
- **Golden:** a fixed seed run over many weeks with byte-identical sessions and reports at head and `main`.
- Only the Claude Tester and the Builder run measurements on a quiet machine (mean CPU ≤ 15 %, ports free).

## Goals, non-goals, anti-goals

- **Goals:** median End Week < 50 ms at 100 NPCs; same results; same safety.
- **Non-goals:** first-load End Week and p95 under 50 ms; R-031 (storage preview cost in the UI); R-033 (bundle); new caching or worker threads.
- **Anti-goals (count as failure even if faster):** any weaker check at Load, Import or per command; any change in game results; a raised budget or relaxed test; a new dependency.

## Constraints

LAW-02 (core and simulation stay pure TypeScript), LAW-03 (determinism), LAW-04 (all-or-nothing, no negative stocks), LAW-06 (saves untouched), LAW-08 (no CI weakening). One PR. Builder Codex Sol 6.1 xhigh, Reviewer Astra 6.2 high, Claude Tester; only dot or Tân merges.

## Left to the Builder (within the plan)

Names of the internal variants, how the trusted path is passed (separate internal function or a module-private flag), and which inner copies to drop once Step 0 shows their cost.
