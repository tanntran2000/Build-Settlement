P7-D D2 Builder: Task D2.0 Step 0 preflight only (weekly drives and intents, NPC bonds week, request rule change, leaving drops bonds, report fields). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-D Builder (Sol 6.1 xhigh, fast). Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. D1 is merged: PR #131, main = e74dc8f7f7536ffe18bacd183664d4e6b359028c (tree eb22728923ca732157586b8293f89ea8c009100a), main CI run 49080782637 green (193 unit files, smoke 506). Ruleset is tile-society-17; D2 does not change it.

Owner (Tân), verbatim: spec G1 "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D"; plan approval "Duyệt plan, giao D1"; D2 Step 0 "Giao Step 0 D2 đi" (2026-12-13).

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at e74dc8f (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state. Write Step 0 output only to C:/Users/Admin/.t3/local-drafts/p7d-prD2/ (new folder for D2; the D1 folder p7d-prD1 is closed evidence, do not change it).

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-plan-88c88e1.md (SHA-256 7a63554281853aae714cbd43593a3b0eed3ec0f4889f2d65e9792e188f6fb191) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at 88c88e1 on docs/p7-npc-design. D2 = Tasks D2.0–D2.3, Decisions 1 (intents, outcomes, bonds, drives), 4 (salts), 6 (End Week order, D2 steps), 7 (requests), 8 (leaving), 9 (report, D2 fields), allowlist "PR D2", Review Focus 2 and 3, Global Constraints. Corrections 1–16 are D1 history; read them for the patterns that went wrong.
- Spec: C:/Users/Admin/.t3/local-drafts/p7d-prD2/binding-spec-4881a19.md (SHA-256 93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf).
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task D2.0: list, each with file:line and current text (pin each with `git show origin/main:<file> | sed -n`):
1. END_WEEK order: `runInteractionWeek` (simulation/src/npc-interaction-week.ts) and its call at character-life-command.ts (~140); every step today, in order; exactly where drives (b), intents, requests and the bond step go per Decision 6; every test that pins step order, report order or End Week output for NPCs.
2. Requests (P7-C C2): the `requests.arousalMin` / `affectionMin` rule in npc-interaction.json, its validator, catalog type, every test and pin on those values or on request creation; what replaces it (seekPlayer intent, cap 3, score then id, none while another notice is open, rest in `unasked`).
3. `ANSWER_NOTICE` decline (household-week.ts): where `lastRefusedWeek = week` and sadness + `sadnessOnRefusal` go; every decline test.
4. npc-life-week.ts Stress at home: current Stress math and tests; how friend halving and rival +1 read last week's bonds; exact order of integer ops (one final rounding).
5. Leaving: every path that removes an NPC (household-week.ts:87 leave, npc-acquisition.ts:135 sell/release, and any other you find) and every test on them; where `dropNpcBonds` is called; Review Focus 3.
6. Report: `InteractionReport` in trial/types.ts, every place that builds, validates, saves, compares or snapshots it (core, simulation, persistence, UI letters, golden), and the optional `unasked` and `bonds` fields (omitted when empty).
7. Tick budget: the existing 100 NPC × 60 week test (P7-C C1 HOLD 6 history), its timeout and setup; how D2's new steps stay under 50 ms per tick; the plan forbids a new per-test timeout without the owner.
8. Determinism: every new draw and its salt (Decision 4: `intent:<week>:<npcId>`, `bond-meet:<week>`, `lovers:<week>:<a>:<b>`); proof that no existing draw sequence, generator output, hash or golden byte changes unless listed.
9. Data: the `npc-bonds.json` fields D2 first reads (drives, intents, outcomes, factorLabels, venues, bonds) and whether D1's validator already covers them; any change to npc-interaction.json and its validator.
10. Every existing test, fixture, pin, digest, golden, structuredClone count, stored-record count, key-order oracle, hand-built state projection, e2e expectation or literal D2 changes, with before → after (exact after-bytes, or "byte-identical").
11. Files outside the "PR D2" allowlist that D2 must touch, each with its reason. Include every .svelte file or UI module that holds or rebuilds session or report state.
12. The RED tests you will write first for D2.1 and D2.2: file, test name, assertions with the plan's exact values (including Review Focus 2 and 3, the boundary pairs 49/50, 59/60, 39/40, 79/80, 2/3), and the failure you expect for each on e74dc8f. Claude dry-runs these before you start RED, so be exact.

Lessons from D1 (each cost a HOLD or an Astra round; Step 0 must find these up front):
- Inventory hand-built state projections in tests, exact key-order oracles, `structuredClone` call-count pins, stored-record counts (unit and e2e), and UI .svelte files that hold session state in separate variables.
- Search the whole repo (all packages and tests/e2e), not only the allowlist, for every literal, key and count you change.
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known. Prove a diagnostic test with a mutation probe.
- Literal fields of typed records in fixtures use `as const` where the type needs a literal.
- Integer math through one final rounding step; tests use the shipped data values, not substitutes.
- A saved state that normal play cannot produce must still behave correctly when imported through the real codec.
- All-or-nothing: a refused command or rejected load leaves the serialized state byte-identical.
- No EOF blank line; keep each file's BOM and line-ending state.
- Gates later run at the exact head on a quiet machine through C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs only; never write a new wrapper or runner; never edit any file while the smoke runs.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7d-prD2/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
