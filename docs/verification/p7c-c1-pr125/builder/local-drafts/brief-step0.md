P7-C C1 Builder: Task C1.0 Step 0 preflight only (action points, simple actions, ruleset 16). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-C C1 Builder (Sol 6.1 xhigh, fast). Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. main = 4f31c51572b889b0630cf0df0eef57ce7ff08d65 (tree be983c000db1429967ddd187a25c2629ff3b284b), main CI run 47749507414 green (3,720 unit in 180 files, 473 smoke; 154 architecture). Ruleset today: tile-society-15. P7-A, P7-B and Mansion R1–R4 are merged; P7-C has no code yet.

Owner (Tân), verbatim, 2026-12-07: G0 answers "khi ép tỉ lệ thành công dựa trên mind và obedience hoặc các yếu tố nào liên quan đến cảm tính và tâm trí. Càng cao càng khó nhưng nếu như quan hệ giữa NPC và Player cao thì có thể tăng tỉ lệ thành công"; "Mind không ảnh hưởng"; "Slave và servant"; "Như trên + khóa cả tuần"; "Cố định 5, nguồn tăng làm sau (Recommended)"; "Dùng cả bảng (Recommended)"; "A. Chạy ngay (Recommended)"; spec G1 "Duyệt P7-C"; plan approval "Duyệt, giao C1".

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at 4f31c51 (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state.

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7c-prC1/binding-plan-5b7bae0.md (SHA-256 bd2d28fc44e9ad1857172ec7f0def7803f3e280198fbb2baca71e4834d651858) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at 5b7bae0 on docs/p7-npc-design. C1 = Tasks C1.0–C1.3, Decisions 1–4, 8–11 (C1 parts), allowlist "PR C1", Review Focus 2 and 3, Global Constraints.
- Spec: C:/Users/Admin/.t3/local-drafts/p7c-prC1/binding-spec-75bee8f.md (SHA-256 385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014) = docs/superpowers/specs/2026-12-07-p7c-npc-player-design.md v0.1, G1 approved.
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task C1.0: list, each with file:line and current text:
1. Every place that fixes the `WorldNpc` key list or order (`household` as last key today) and every test or fixture that pins it; how `interaction` becomes the new last key.
2. `isNpcHousehold` / `isHistoricalNpcHousehold` notice rules (`world/npc-household.ts`), the rule that slaves hold `notice = null`, every consumer of `notice` (UI `HouseholdNotice.svelte`, `answerNotice` at `household-week.ts:102`, observation), and the tests pinning them; what changes when `'request'` is allowed (slaves may hold only `'request'` or null). C1 adds the value only; the request behaviour is C2.
3. The `player` key list of `CharacterLifeSessionState` (`character/types.ts`, `character/validate.ts`, Mansion `player.needs`) and every test pinning it; where `player.actions` goes.
4. Ruleset 15 → 16: every literal (`trial/society.ts:20`, `data/tuning.json`, `data/validate.ts`), every fixture folder and test with `tile-society-15`, the old-checkpoint regexes in `session-records.ts`, and how `upgrade-v14.ts` is chained at `session-records.ts:202`; the exact chain you will build (v14 → v15 → v16) and the fixtures `society-v16/` you will generate.
5. The golden: path, current digest, the Mansion R1 path-diff tooling, and the allowed paths (`player.actions`, `npcs[*].interaction`, ruleset id).
6. `npcCityPostActive` (`mansion/rules.ts:24`): every caller (`npc-life-week.ts:24`, `trial/items.ts:192`, Mansion, UI forecasts in `society-view.ts`, `items-view.ts`, `mansion-projection.ts`) and what each does when `orderedRest` makes it false; confirm the UI forecasts then match End Week.
7. Player training: `SET_TRAINING` for the Player (`mansion-command.ts:47–50`, `player.needs.trainingSkill`), every path that clears it, and the tests; where the `training` log entry is written (join) and how a new week starts with it.
8. Needs scale: for `intimacy` and `recognition`, which end of 0–100 means "met" in today's code (cite the code that grows or reads them).
9. Gift: how a storage item is identified (`ItemInstance` id), its rarity field and the four rarity ids, expiry, and the existing helper (if any) that removes one storage entry all-or-nothing; the codes you will use.
10. Command routing: the union and key checks in `character-life-command.ts` (`hasWeeklyKeys`), the available-command list in `character-life-observation.ts:117`, and any test that pins the command list; where `NPC_ACTION` joins.
11. End Week: the insertion point right after `runHouseholdWeek` (`character-life-command.ts:121`), report freezing, every test that pins the `TileTrialReport` key set, and how `interactions` stays omitted when empty.
12. History: the counter helper (`npc-life-week.ts:9–12`), the `recent` cap of 20, where history line text lives, and the keys from Decision 9.
13. Save size and speed: the existing 100-NPC round-trip ≤ 1 MiB test and the End Week tick-budget test you will extend; expected added bytes per NPC.
14. Every existing test, fixture, pin, digest or literal C1 changes, with before → after (exact after-bytes, or "byte-identical").
15. Files outside the "PR C1" allowlist that C1 must touch, each with its reason.
16. The RED tests you will write first for C1.1 and C1.2: file, test name, assertions with the plan's exact values, and the failure you expect for each on 4f31c51. Claude dry-runs these before you start RED, so be exact.

Lessons from P7-B and Mansion that bind C1 (Astra failed R1 three times, R2 once, R3 twice on these):
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known. Prove a diagnostic test with a mutation probe.
- Integer math through one final rounding step; tests use the shipped data values, not substitutes.
- A saved state that normal play cannot produce must still behave correctly when imported through the real codec (for example a log with a gap in `seq`, 6 entries, a slave with a renewal notice).
- Any UI forecast must use the same inputs End Week uses (item 6).
- Every changed existing expectation is listed with its diff in the evidence README.
- All-or-nothing: a refused command leaves the serialized state byte-identical.
- Gates later run at the exact head on a quiet machine through `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only; never write a new wrapper or runner.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7c-prC1/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
