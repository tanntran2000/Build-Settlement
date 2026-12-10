P7-C C2 Builder: Task C2.0 Step 0 preflight only (consent, refusal, force, requests, jealousy, neglect). No product or test edit, no commit, push, PR or merge in this turn.

Context: you are the P7-C C2 Builder (Sol 6.1 xhigh, fast), same thread as C1. Claude is Orchestrator and Tester; Astra 6.2 reviews; only dot or the owner merges. PR C1 (#125) is merged: main = 95b4a544a229e2608cf0c3ddf414f57d860bd068 (tree 9b163c847ceaf14fd832550e6858b7b15d60b3ee), main CI run 48094151746 green (3,765 unit in 185 files, 474 smoke; 154 architecture). Ruleset today: tile-society-16. C1 delivered the data, state, action points, the five simple actions, Order rest (with the recovery fix) and `runInteractionWeek` with its C1 steps.

Owner (Tân), verbatim: G0 answers 2026-12-07 "khi ép tỉ lệ thành công dựa trên mind và obedience hoặc các yếu tố nào liên quan đến cảm tính và tâm trí. Càng cao càng khó nhưng nếu như quan hệ giữa NPC và Player cao thì có thể tăng tỉ lệ thành công"; "Mind không ảnh hưởng"; "Slave và servant"; "Như trên + khóa cả tuần"; spec G1 "Duyệt P7-C"; plan "Duyệt, giao C1"; 2026-12-08 "Giữ nguyên (Recommended)" (Correction 4: Order rest then unassign keeps the rest).

Worktree: C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, detached at 95b4a54 (clean). Read only for Step 0: do not switch or create branches or worktrees, install, build, run tests or start servers. `git fetch origin` is fine. Inspect with plain file reads and `git` only; do not write scripts or keep REPL state.

Binding documents (read fully):
- Plan: C:/Users/Admin/.t3/local-drafts/p7c-prC2/binding-plan-74e9807.md (SHA-256 6a27736427ee681d1119dc15ecf0b113cb22d0f11c707a4efe886960f7ac6add) = docs/superpowers/plans/2026-12-07-p7c-npc-player.md at 74e9807 on docs/p7-npc-design. C2 = Tasks C2.0–C2.3, Decisions 1–9 and 11 (C2 parts), allowlist "PR C2", Review Focus 1, 4 and 5, Global Constraints, Corrections 1–4 (Correction 1 items 7 and 8 and Correction 2 apply to C2 too; Correction 4 is new).
- Spec: C:/Users/Admin/.t3/local-drafts/p7c-prC2/binding-spec-75bee8f.md (SHA-256 385d59625d7e384cc9d880a9beb8618942f79f71d0e4f3f68b3f4e24115e2014) = the P7-C spec v0.1, G1 approved.
- AGENTS.md (Hard Laws, §4 anti-loop, §6 evidence).

Task C2.0: list, each with file:line and current text at 95b4a54:
1. Consent and force inputs: every field spec §6.1/§6.2 reads (relationship stats, obedience, Stress, jealousy emotion, status, traits, location for privacy, `lastActionWeek` for novelty), where each lives, its range and type, and how you compute `factors` (three largest absolute terms, plain words). Confirm Mind is not an input to force.
2. Rolls: `npcLifeRandom` signature and stream naming today; the exact streams `act:<week>:<seq>:consent|force` and every End Week stream C2 adds (requests, jealousy), and proof they do not shift any existing stream.
3. `NPC_ACTION` for date and intimacy, and `ANSWER_REFUSAL`: the C1 command code paths you extend, the Tavern operating test (same as the Counting House prerequisite), SexPart ids and the Sex-exp level-up rule, Player Arousal, and the `pending` invariants from C1 (`isPlayerActionLog`).
4. `REFUSAL_OPEN` guard: every command that changes an NPC or spends a point (C1 actions, `SET_TRAINING`, `ANSWER_NOTICE`, `SELL_NPC`, `RELEASE_NPC`, `MOVE_NPC_HOME`, any other in `npc-acquisition.ts`, `world-npc.ts`, `household-week.ts`, Mansion), with file:line and the tests that pin their codes.
5. End Week order: the current `END_WEEK` step order in `character-life-command.ts`, `runHouseholdWeek`, `npc-life-week.ts`, Mansion and P7-B steps, and `runInteractionWeek`'s C1 steps; where each C2 step (Decision 6 order, Decision 7 hooks) goes; the tests that pin the order or the report shape.
6. Cross-step effects (Correction 4 item 3): for every C2 step that writes Stress, `working`, emotions, status, notices or the household, every later step in the same End Week that reads it, and the RED pair you will add for each.
7. Requests: the C1 `'request'` notice value and its `WRONG_NOTICE` refusal, `HouseholdNotice.svelte`, renewal and lifelong notice creation order, term-end replacement, slaves holding only `'request'` or null; the existing tests C2 changes (before → after).
8. Servant renewal: where `runHouseholdWeek` decides renew or leave, the P7-B leave reasons, where `forcedThisTerm` resets, and the tests pinning them.
9. Lazy trait work Stress ×1.5 in `npc-life-week.ts:24` (or its current line): the call, the scaled-multiplier rule (Decision 1), and the tests that pin work Stress values.
10. Report: `InteractionReport.requests` / `expired`, how `interactions` stays omitted when empty, and every test or fixture that pins report bytes.
11. Save: does C2 need any new saved field or ruleset change (expected: none; v16 already holds everything)? If yes, HOLD with options.
12. Speed: the 100 NPCs × 60 weeks determinism test, and the C1 tick script (Claude measures with it; Correction 1 item 7).
13. Every existing test, fixture, pin, digest or literal C2 changes, with before → after (exact after-bytes, or "byte-identical").
14. Files outside the "PR C2" allowlist that C2 must touch, each with its reason.
15. The RED tests you will write first for C2.1 and C2.2: file, test name, assertions with the plan's exact values, and the failure you expect for each on 95b4a54. Include the Correction 4 item 1 case (Order rest, then unassign the NPC in the same week → End Week still applies the rest Stress relief and clears `orderedRest`). Claude dry-runs these before you start RED, so be exact.

Lessons that bind C2 (C1 Astra round 1 failed on two of these; P7-B and Mansion on the rest):
- Whole numbers: every write is `clamp(Math.trunc(old + delta))`, scaled trait terms included; an imported save with a fractional stat still ends integer.
- A step that changes Stress, `working` or status must not leave a later step reading a stale value (C1: Order rest lowered Stress but the NPC stayed off work).
- Exact assertions only: no string-argument `toThrow`, `stringContaining`, `toMatch` on messages, or partial `toMatchObject` where the full value is known. Prove a diagnostic test with a mutation probe.
- A saved state that normal play cannot produce must still behave correctly when imported through the real codec (an open `pending` with a locked NPC, a slave with a request, a request on a servant at term end).
- All-or-nothing: a refused command leaves the serialized state byte-identical.
- No new per-test timeout, threshold or loosened assertion without the owner; a slow test is a HOLD.
- Gates later run at the exact head on a quiet machine through `C:/Users/Admin/.t3/local-drafts/_shared/haven-run.cjs` only; never write a new wrapper or runner.

Then HOLD once with C:/Users/Admin/.t3/local-drafts/p7c-prC2/STEP0-HOLD.md (UTF-8, no `?` in place of non-ASCII characters) plus STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) in the same folder. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop: anything still failing after 2 attempts is a HOLD; a queued message never overrides a HOLD.
