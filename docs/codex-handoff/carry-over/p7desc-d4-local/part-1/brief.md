# Orchestrator release: P7-DESC D4 (ointments, perfume, surgery, sale value, lewd beauty), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D4". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree of D3, reused.

D3 is merged: PR #157 → `main` `238da0e74dd0e2854265969c37d5a853b8b60cd7`, tree `ff81c5c79ebddecbe87cc125e5d7486ef0f5f124` (the tested tree).

Owner (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; "Tăng đẹp bộ Lewd"; and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks **D4.1 and D4.2** of the plan (`docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `d9f5373d` on `docs/p7-npc-design`), Decision 10 (`BUY_CARE`, `APPLY_CARE`, `SURGERY`), **Correction 4** (lewd beauty 2 / 5 / 10 and six details), spec §10 and §11. No save key and no ruleset change. All NPCs are adult women (18+); mechanics only, nothing graphic. The buttons on the NPC sheet that use an ointment or book surgery belong to D5; D4 sells and lists the items.

## Files in this commit, under `carry-over/p7desc-d4-local/`, both patches made against `238da0e7`

| File | Content |
|---|---|
| `d4-tests.patch` | 15 paths, +312 −23: the new tests, and every existing test that changes |
| `d4-product.patch` | 10 paths, +211 −10 |
| `end-week-timing.mjs` | the timing script of D3, unchanged |

Tests patch alone: tree `47cee9067e0dea41196213c5031e5bbf9de26507`. Both: tree `d48f51a05b15e6412b2c0583b9ee3073320a97ff`. Total 556 changed lines.

I wrote the tests as well. Your part is an independent check, not only an apply: compare every RED bullet of D4.1 and D4.2 and every item of Correction 4 with a test that proves it, and read both patches critically. The plan and the spec win over my patches. If a bullet has no test, or a test proves something else, add or correct it and list it with a reason. An approved number, rule or limit never changes: that is a HOLD.

Cloud result with both patches: typecheck, lint, architecture and build exit 0; unit **5,353 of 5,353** in 228 files; browser smoke 613 of 615 on the first draft. The two failures (`home-robbery.spec.ts:90`, which counts three Buy buttons in the region "Potion shop") came from the care items standing in that region. They now have a region of their own, "Care for NPCs", so that test keeps its number; the 63 tests of the affected specs then passed.

## Step 0: existing tests that change, and why

| # | Test | Change | Cause |
|---|---|---|---|
| 1 | `catalog-data.test.ts:162`, `recipes-catalog.test.ts:112` | catalog hashes | 5 items, 3 recipes, 3 beauty values |
| 2 | `items-catalog.test.ts:13, 18` | five care items join the list of consumables | Decision 10, spec §10 |
| 3 | `recipes-catalog.test.ts:72-102, 122` | 59 → 62 recipes, 50 → 52 upgrades, a second fixed recipe; four new malformed rows | the same |
| 4 | `outfit.test.ts:41`, `outfits.test.ts:35`, `items-view.test.ts:144`, `npc-interaction-consent.test.ts:364` | lewd beauty 0 → 2 / 5 / 10; a Date gives 0 / 1 / 2 more | Correction 4.1, the owner's decision |
| 5 | `npc-generator.test.ts:169, 181` | sale of a rested NPC worth 12,000: 7,200 → 7,560 | plan D4.2 |
| 6 | `npc-acquisition.test.ts:73, 85` | the generated slave has mean wear 25–49, so her sale is × 0.95 | the same |
| 7 | `guard-bot-self.test.ts:494, 499`, `guard-bot.test.ts:228, 230`, `guard-bot/commands.ts` | 53 → 56 commands | three new commands |

`items.spec.ts` gains one test and no other change. Any other failing existing test is a HOLD, with its output. No path outside the plan's D4 allowlist is touched, apart from the tests above.

Two tests pass before and after the product patch on purpose: **D4_P03** and **D4_P04** prove that buying prices, shop offers, lots and rivals did not move for 50 seeds.

## Steps

1. **Fetch and pin.** `origin/main` = `238da0e74dd0e2854265969c37d5a853b8b60cd7`; if it moved, HOLD. W clean, then `git switch -c feat/p7desc-d4 origin/main`. New runner config, new empty delivery folder `<T3>/local-drafts/p7desc-d4/`.
2. **RED.** Apply `d4-tests.patch`, tree `47cee906…`. Full unit run: exactly **60 failed, 5,293 passed** (5,353). Typecheck is expected to fail here. A different number is a HOLD, except for tests you added.
3. **GREEN.** Apply `d4-product.patch`. Typecheck, then unit 5,353 of 5,353 (plus your additions).
4. **Commit** `feat: ointments, perfume, surgery and condition in the sale value`, one commit. Tree `d48f51a0…` if you changed nothing.
5. **Gates 1–7 at the committed head, then push at once** to `feat/p7desc-d4`. Never force. Open no PR. Deliver part 1 (steps 1 to 5) through T3 Claude.
6. **After the push, one after the other with nothing beside them:** full `CI=1` smoke (expected **615**); first-download size (D3: 217,793 B; cap 250,000 B); `node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json` (both medians below 50 ms). Deliver as part 2. **No 500-seed guard bot on TUF**: the cloud runs it.
7. **Report** as for D3, relayed by T3 Claude under `carry-over/p7desc-d4-local/`, add/overwrite only, without trace.zip files and without files that hold an email address. If a mailbox push is rejected because the branch moved, fetch, put the commit on top and push again; never force.

Delivery contents: `REPORT.md` (head, tree, base, totals, bytes, remote ref, model and effort, the bullet-to-test table, every difference from my patches), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`, the runner logs and timing evidence.

A mistake in a **test fixture** may be repaired once in the same turn, if no expected value, rule or limit changes; list it. One failure of an evidence or packaging script may be repaired once. Two failed attempts on one issue, or any product failure you cannot trace to a clear slip, is a HOLD.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file.

**New rule:** never use `-ExecutionPolicy Bypass` or any other way around the PowerShell script policy, also not for a read-only check. Write checksum and head checks as Node `.cjs` files and run them with the shared runner.
