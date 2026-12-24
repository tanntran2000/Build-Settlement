# Orchestrator release: P6-C PR C2 (weekly rules), RED and GREEN in one turn, new Builder thread "P6-C C2"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Binding documents,** on `docs/p7-npc-design` at `f19bba60bb11fa7cc9629c1b4734219448c59de1`: plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` with Corrections 1 to 3 ("Duyệt plan, làm C1"), and spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` ("Duyệt spec P6-C"). Scope here: Tasks C2.1, C2.2 and C2.3 only. The owner added one product file, verbatim: "Duyệt thêm 1 file" (`simulation/src/household-week.ts`). All NPCs are adult women; texts stay evocative and never graphic; no image is added.

**What C2 does.** Worn toys, piercings, sensual underwear and keepsakes now act each week: Arousal, Stress, obedience, long wear, Lust, the smell of desire, taking off, and the gag rules. Boredom is coded but stays switched off until C3. No new command, no new state key, no ruleset change, no text or screen change.

## Files, under `docs/codex-handoff/carry-over/p6c-c2-local/`, both made against main `c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004`

- `p6c-c2-tests.patch`: 7 test files. Tree with this patch alone: `910d04ead3f8902d0cc96ee56c6e5752aac5e0ed`.
- `p6c-c2-product.patch`: 10 product files, on top of it. Tree with both: `709d595c5b3f08ce76ab44be87d27d1b1488d754`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint, typecheck, architecture and build exit 0; unit **5,576 of 5,576** in 236 files; full smoke **635 of 635**; End Week with 14 worn pieces 39 ms; 1,000 bot runs with worn items, 0 failures. First download 226,341 B gzip (limit 250,000).

## Steps

1. The worktree `p6c-c1` is merged work. List the worktrees and reuse it: when its content is clean and its head is `6250e515`, switch it to a new branch `feat/p6c-c2` from main `c19d4a18` and run `npm ci`. If it is not clean, create `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c2` instead and report why. Leave the other worktrees alone. Delivery folder: `<T3>/local-drafts/p6c-c2/`.
2. **Step 0:** read both patches against the plan. All reasons for touched existing test files:
   - `npc-interaction-consent.test.ts` C033: one fixture line sets `condition.lustOpen` to the Lust the test gave her, because the old setup left them different and the approved pheromone rule then answers. No expected value changes; the file also passes on main.
   - `guard-bot/properties.ts`: one more independent check (`checkGear`), no existing check changes.
   - `guard-bot-self.test.ts` and `report-letters.test.ts`: new rows only.

   Any other changed existing assertion, or a product file outside the C2 list of the plan and Correction 3, is a HOLD: list all such lines in one packet.
3. **RED:** apply the tests patch, check the tree, run only these six files: `gear`, `npc-gear-week`, `npc-gear-balance`, `guard-bot-self`, `npc-interaction-consent`, `report-letters`. Exactly **44 failed, 248 passed (292)**: 22 in `gear`, 16 in `npc-gear-week`, 6 rows of C2_GUARD_GEAR. Do not run the whole suite here: the new bot check also fails `guard-bot.test.ts` on main, as it should. Typecheck fails too.
4. Commit `test: P6-C C2 weekly rules of worn items`.
5. **GREEN:** read the product patch critically, apply it, check the tree, run the six files and then gates 1–7 (unit **5,576** in 236 files). If you find a real gap, add a named test and give the new totals; say why the tree differs.
6. Commit `feat: weekly effects of worn intimate items`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. Do not open the PR; the Orchestrator does it after the Tester pass.
8. After the push, on an otherwise idle PC, run `node end-week-timing.mjs <worktree> <out.json>` twice (script in the same folder, about 30 s each) and send both files. The limit is a median below 50 ms for each of the three cases. A miss is a finding to report, not a reason to change code.
9. **No browser run and no full smoke on TUF.** The cloud Tester runs the full smoke at the exact head.
10. Report and delivery files into `carry-over/p6c-c2-local/` as before, without email addresses or secrets.

Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). A cut-off because the PC or the T3 app goes offline is not a failed attempt.
