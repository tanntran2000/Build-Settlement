P7-D D3 Builder: Task D3.0 Step 0 preflight only (bond arcs and the lord road trait, secret reveal and ANSWER_SECRET). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-D Builder (Sol 6.1 xhigh, fast). Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. D2 is merged: PR #132, main = 5e9c7760ddf411750584b7699532cba99f72f7ea (tree b7ae273b11eb712e7f8d77ce9c0eb75276fdf00f), main CI run 49174016235 green (195 unit files, 3,995 tests, smoke 506). Ruleset is tile-society-17; D3 does not change it.

Owner (Tân), verbatim: spec G1 "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D"; plan approval "Duyệt plan, giao D1"; D3 Step 0 "Giao Step 0 D3 đi" (2026-12-14).

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at 5e9c776 (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state. Write Step 0 output only to C:/Users/Admin/.t3/local-drafts/p7d-prD3/ (new folder for D3; p7d-prD1 and p7d-prD2 are closed evidence, do not change them).

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-plan-e8cb3f1.md (SHA-256 80315d36fde461bf1454e7a212c210c55dffc0f726ecbb9ea7233ee1c82792ef) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at e8cb3f1 on docs/p7-npc-design. D3 = Tasks D3.0–D3.3, Decisions 1 (arcs, road, trait, secrets data), 2 (types), 3 (invariants), 4 (salt `secret-reveal:<week>:<npcId>`), 6 (End Week steps (e) and (f)), 9 (report `arcs`, `trait`, `secrets`), 10 (ANSWER_SECRET), 11 (trait hooks), allowlist "PR D3", Review Focus 4 and 5, Global Constraints. Corrections 1–22 are D1 and D2 history; read them for the patterns that went wrong, above all 19 and 20–22.
- Spec: C:/Users/Admin/.t3/local-drafts/p7d-prD3/binding-spec-4881a19.md (SHA-256 93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf).
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task D3.0: list, each with file:line and current text (pin each with `git show origin/main:<file> | sed -n`):
1. End Week: `runInteractionWeek` at 5e9c776 after D2, every step in order; exactly where (e) arcs and road and (f) secret reveals go; every test that pins step order, report order, report bytes or End Week output for NPCs.
2. Consent (P7-C C2): `consentChance` in core/interaction/rules.ts and every test or pin on its value; where the Dark `slaveConsent × tier` term goes and which existing expectations stay byte-identical with no trait.
3. Praise, Gift, Discipline and force effects (npc-interaction-command.ts): current math, every test; where the Light harsh-resentment hook (others with affection ≥ `harshAffectionMin`, boundary 59/60) and the Dark Praise/Gift multiplier (rounded toward zero) go.
4. Acquisition (npc-acquisition.ts): where a new NPC is created by every source (auction, market, slave market, guild, any other); every test on new-NPC trust and affection; where the Light `newNpcTrust`/`newNpcAffection × tier` bonus goes.
5. Jealousy and neglect: current math in npc-interaction-week.ts (including D2's `jealousyRival.add`), every test; the Dark jealousy multiplier; the Light even-week neglect rule at tier ≥ `slowNeglectAtTier`; the Dark slave obedience gain at End Week.
6. Arcs: every gate value in npc-bonds.json and whether D1's validator already covers it; `arcTemplate` on status change (servant → lifelong keeps the stage, Review Focus 5); Mind road bounds 40/41 and 59/60.
7. Secrets: `secretFor`, the four secret types and their answer effects in data; `wageMilli[0]` and the Money purse (`moneyMilli`) paths ANSWER_SECRET touches; the skill reveal (week ≥ 3, trust 39/40, `negotiation / 4` %), repeatable on reload.
8. Command routing: character-life-command.ts dispatch, the action-type union, `expectedRevision` handling, every routing test and every list or count of command types (unit, observation, UI, e2e) that ANSWER_SECRET changes.
9. Report: `InteractionReport` optional `arcs`, `trait`, `secrets` (omitted when empty); every place that builds, validates, saves, compares or snapshots it (core, simulation, persistence, UI letters, golden).
10. Clones and records: every `structuredClone` site D3 touches and every clone-count pin (end-week-checks.test.ts `POST_TASK1_END_WEEK_CLONES + state.npcs.length` from Correction 22, and any other); D3 must keep each NPC owning its own records (Correction 21) and must not write into the input session; risk R-038 lists five older clone sites that stay out of scope.
11. Tick budget: the 100 NPC × 60 week test; D2 left about 6 ms of headroom under 50 ms; how the arc and reveal steps stay inside it without a new per-test timeout (forbidden without the owner).
12. Determinism: every new draw and its salt; proof that no existing draw sequence, generator output, hash or golden byte changes unless listed.
13. Every existing test, fixture, pin, digest, golden, clone count, stored-record count, key-order oracle, hand-built state projection, e2e expectation or literal D3 changes, with before → after (exact after-bytes, or "byte-identical").
14. Files outside the "PR D3" allowlist that D3 must touch, each with its reason. Include every .svelte file or UI module that holds or rebuilds session, command or report state.
15. The RED tests you will write first for D3.1 and D3.2: file, test name, assertions with the plan's exact values (every gate edge and week minimum, road bounds, tiers 1 and 3 for each hook, reveal 7/8 weeks, each error code with byte-identical state, Review Focus 4 and 5), and the failure you expect for each on 5e9c776. Claude dry-runs these before you start RED, so be exact.

Lessons from D1 and D2 (each cost a HOLD or an Astra round; Step 0 must find these up front):
- D2 missed the End Week clone-count pin (Correction 22) and twice let End Week write into shared NPC records (Corrections 20–21). List every clone-count pin and every place a new step writes NPC fields, and say how each write stays on a record the step owns.
- Inventory hand-built state projections in tests, exact key-order oracles, `structuredClone` call-count pins, stored-record counts (unit and e2e), and UI .svelte files that hold session state in separate variables.
- Search the whole repo (all packages and tests/e2e), not only the allowlist, for every literal, key and count you change.
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known. Prove a diagnostic test with a mutation probe.
- Literal fields of typed records in fixtures use `as const` where the type needs a literal.
- Integer math through one final rounding step; tests use the shipped data values, not substitutes.
- A saved state that normal play cannot produce must still behave correctly when imported through the real codec.
- All-or-nothing: a refused command or rejected load leaves the serialized state byte-identical.
- No EOF blank line; keep each file's BOM and line-ending state.
- Gates later run at the exact head on a quiet machine through C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs only; never write a new wrapper or runner; never edit any file while the smoke runs.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7d-prD3/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
