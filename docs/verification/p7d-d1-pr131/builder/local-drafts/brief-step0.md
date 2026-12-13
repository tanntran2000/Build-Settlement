P7-D D1 Builder: Task D1.0 Step 0 preflight only (npc-bonds.json, new NPC/Player/world state, secrets, ruleset 17 and the v16 upgrade). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-D D1 Builder (Sol 6.1 xhigh, fast). Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. main = c0061fe55cccb49171a696103fa358d15d30fe69 (tree 5eff3390c73319153171d5cdcb286860e9c56944, R-037 #130), main CI run 48958005698 green (smoke 506). Ruleset today: tile-society-16 (trial/society.ts:20). P7-C C1–C3 are merged; P7-D has no code yet.

Owner (Tân), verbatim, 2026-12-12: secrets "Giữ 4 loại, 15% là được"; portrait "Chọn A"; "Chọn cách 1"; spec G1 "Duyệt P7-D, NPC-VOICE làm ngay sau P7-D"; plan approval "Duyệt plan, giao D1".

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at c0061fe (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state.

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-plan-dab4006.md (SHA-256 e6c42ead7234b45c7bc3026fa5a77acc7c551b3dccbe69564bb77dcea73954a7) = docs/superpowers/plans/2026-12-12-p7d-intents-bonds.md at dab4006 on docs/p7-npc-design. D1 = Tasks D1.0–D1.3, Decisions 1–5 and the D1 parts of 9, allowlist "PR D1", Review Focus 1, Global Constraints.
- Spec: C:/Users/Admin/.t3/local-drafts/p7d-prD1/binding-spec-4881a19.md (SHA-256 93b6d4264f8ea4e98588826926e2f0a47d0a6db7eb99f36327448f53a065ecdf) = docs/superpowers/specs/2026-12-12-p7d-intents-bonds-design.md v0.1, G1 approved.
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task D1.0: list, each with file:line and current text (pin each with `git show origin/main:<file> | sed -n`):
1. Every place that fixes the `WorldNpc` key list or order (`interaction` is the last key today) and every test or fixture that pins it; how `intent`, `arc`, `secret` become the new last keys in that order.
2. The `NpcInteraction` key list (interaction/types.ts, rules.ts, invariants.ts) and every test pinning it; where `lastRefusedWeek` goes.
3. The `NpcWorldSessionState` key list (`createNpcWorldSession` in world/npc.ts, validators) and the `player` key list of `CharacterLifeSessionState` (character/types.ts, character/validate.ts), and every test pinning them; where `bonds` and `player.road` go.
4. Ruleset 16 → 17: every literal (`trial/society.ts:20`, `data/tuning.json`, `data/validate.ts`), every fixture folder and test with `tile-society-16`, the historical regexes in `session-records.ts:13-15`, `usesDetachedItems` (line 73), the v15 chain at lines 24, 173, 188, 206; and the UI loaders (`ui/character-life-session.ts`, `world-npc-session.ts`, `world-session.ts`). Give the exact chain you will build (v14 → v15 → v16 → v17), how `upgrade-v15.ts` changes (today `cityToV16`/`npcsToV16` end at v16), and the fixtures `society-v17/` you will generate.
5. `generateNpc` (world/npc-generator.ts:83): every draw it makes today, in order, and proof that the secret's own salt `<id>:secret` via `npcLifeRandom` leaves every existing draw, field and hash byte-identical; every generator pin and hash test.
6. The golden: path, current digest, the path-diff tooling used in C1, and the allowed paths from Task D1.2 Step 3.
7. Data: how `npc-interaction.json` is validated and exported today (validator error format, catalog file, `with { type: 'json' }`), and which building ids and hobby ids the `npc-bonds.json` venue and hobby checks will read.
8. Save size and speed: the existing 100-NPC round-trip ≤ 1 MiB test you will extend to 250 bonds; expected added bytes per NPC and per bond.
9. Review Focus 1: how a v15 and a v14 save with NPCs reaches v17 in every load path, and where the load week for `sinceWeek` comes from in each.
10. Every existing test, fixture, pin, digest or literal D1 changes, with before → after (exact after-bytes, or "byte-identical").
11. Files outside the "PR D1" allowlist that D1 must touch, each with its reason.
12. The RED tests you will write first for D1.1 and D1.2: file, test name, assertions with the plan's exact values, and the failure you expect for each on c0061fe. Claude dry-runs these before you start RED, so be exact.

Lessons that bind D1 (Astra failed P7-C and Mansion rounds on these):
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known. Prove a diagnostic test with a mutation probe.
- Integer math through one final rounding step; tests use the shipped data values, not substitutes.
- A saved state that normal play cannot produce must still behave correctly when imported through the real codec (for example a bond to a sold NPC, an answer on an unrevealed secret, a sixth bond).
- Every changed existing expectation is listed with its diff in the evidence README.
- All-or-nothing: a refused command or rejected load leaves the serialized state byte-identical.
- Gates later run at the exact head on a quiet machine through `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only; never write a new wrapper or runner.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7d-prD1/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
