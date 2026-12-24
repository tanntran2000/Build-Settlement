# Orchestrator release: P6-C PR C3 (shop, potions, books, condoms), RED and GREEN in one turn, new Builder thread "P6-C C3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**Binding documents,** on `docs/p7-npc-design` at `240c8342ef7482fdc3e1a745998bc8fdfe73231c`: plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` with Corrections 1 to 5, and spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` ("Duyệt spec P6-C"). Scope here: Task C3.0 (Correction 4) and Tasks C3.1, C3.2, C3.3 only. All NPCs are adult women; texts stay evocative and never graphic; no image is added.

**Owner approval for this packet (Tân, 2026-12-24), verbatim:** "Duyệt file và test C3", given to the question whether C3 may use the three extra product files and change the twelve existing test files listed in Correction 5, points 1 and 10. No further question to him is needed for these.

**What C3 does.** End Week gets faster. The Drug Store sells goods and a weekly shelf, Mines can find Steel, 26 recipes can be ordered, potions and books can be given, condoms can be used, gifts may come from the inventory, and boredom of a Dark NPC is on. Three new commands: `BUY_DRUG`, `BUY_SHELF`, `GIVE_ITEM`. No new state key, no ruleset change, no dependency change. New screens come in C4.

## Files, under `docs/codex-handoff/carry-over/p6c-c3-local/`, both made against main `560dc75337c1ee9612b3f0593b41c92fa31bdf20`

- `p6c-c3-tests.patch`: 15 files under `__tests__`. Tree with this patch alone: `435cc1352bedc4a2682d2d9533696bf2fb3dec2e`.
- `p6c-c3-product.patch`: 19 product files, on top of it. Tree with both: `8f316e4940b6428bf0fd767eb54cfc5c26dce5c7`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint and typecheck exit 0; unit **5,702 of 5,702** in 237 files; full smoke **635 of 635**; End Week with 14 worn pieces 40.9, 37.5, 44.0 and 42.4 ms (`main` in the same window 49.3 to 54.6 ms, same game result); balance 60.4 % to 63.0 % (+2.6 points, limit 5); guard bot 200 runs, 233,281 commands, 0 failures; a second bot that gives potions, books and condoms every week 240 runs, 117,794 commands, 5,121 gifts, 0 failures.

## Steps

1. The worktree `p6c-c2` (or `p6c-c1`, whichever you used for C2) is merged work. List the worktrees and reuse it: when its content is clean and its head is `3eaeeb2c`, switch it to a new branch `feat/p6c-c3` from main `560dc753` and run `npm ci`. If it is not clean, create `C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c3` instead and report why. Leave the other worktrees alone. Delivery folder: `<T3>/local-drafts/p6c-c3/`.
2. **Step 0:** read both patches against the plan. Correction 5, points 1 and 10, lists every extra product file and every changed existing test with its rule. `guard-bot/commands.ts` learns the three commands, condoms and gifts from the inventory; `canonical-state.test.ts` only gains two tests. Any other changed existing assertion, or another product file outside the C3 list, is a HOLD: list all such lines in one packet.
3. **RED:** apply the tests patch, check the tree, run only these 13 files: `npc-gift-command`, `npc-body-week`, `npc-gear-week`, `npc-interaction-simple`, `guard-bot-self`, `gear`, `npc-condition-data`, `canonical-state`, `recipes-catalog`, `adult-items`, `upgrade-v19`, `crafting-view`, `mansion-review-r3`. Exactly **20 failed, 670 passed (690)**, and `npc-gift-command.test.ts` cannot load, because `npc-gift-command.ts` does not exist yet. By file: gear 4, npc-body-week 3, recipes-catalog 3, mansion-review-r3 3, and 1 each in npc-gear-week, npc-interaction-simple, npc-condition-data, canonical-state, adult-items, upgrade-v19, crafting-view; `guard-bot-self` passes. Typecheck fails too.
4. Commit `test: P6-C C3 shop, potions, books and condoms`.
5. **GREEN:** read the product patch critically, apply it, check the tree, run the 13 files (**761 of 761**) and then gates 1–7 (unit **5,702** in 237 files). If you find a real gap, add a named test and give the new totals; say why the tree differs.
6. Commit `feat: drug store, potions, books, condoms and faster End Week`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. Do not open the PR; the Orchestrator does it after the Tester pass.
8. After the push, on an otherwise idle PC, run `node end-week-timing.mjs <worktree> <out.json>` twice (script in the same folder, about 30 s each) and send both files. The limit is a median below 50 ms for each of the three cases. A miss is a finding to report, not a reason to change code.
9. **No browser run and no full smoke on TUF.** The cloud Tester runs the full smoke and 500 bot seeds at the exact head.
10. Report and delivery files into `carry-over/p6c-c3-local/` as before, without email addresses or secrets.

A mistyped path, quote or option in your own helper scripts is not a HOLD: correct it, note it, go on. Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). A cut-off because the PC or the T3 app goes offline is not a failed attempt. When you ask Tân something, ask in Vietnamese.
