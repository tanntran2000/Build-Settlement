# Orchestrator release: P7-DESC D3 (outfits, exposure, scent, basic set), RED to push in one turn, TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in a NEW thread "P7-DESC D3". Read this whole file before running anything. `<T3>` = your `.t3` folder on TUF, W = the worktree of D2b, reused.

D2b is merged: PR #156 → `main` `9b821f2b10ff5bc981df5609d19ffb99906e62fa`, tree `d416b77031a0d9967ad5642798bb8e6cf267e396` (the tested tree).

Owner (Tân), verbatim: "Duyệt spec v0.2"; "Duyệt plan, giao D1"; and the standing approval: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Scope

Tasks **D3.1 to D3.4** of the plan (`docs/superpowers/plans/2026-12-22-p7desc-body-outfits.md` at `995e5622` on `docs/p7-npc-design`), Decisions 1, 9 and 10 (`SET_BASIC` only), spec §6 and §7. No save key and no ruleset change. All NPCs are adult women (18+); mechanics only, nothing graphic. The one-time notice about loose clothes belongs to D5.

## Files in this commit, under `carry-over/p7desc-d3-local/`, both patches made against `9b821f2b`

| File | Content |
|---|---|
| `d3-tests.patch` | 30 paths, +510 −98: the new tests, and every existing test or fixture that changes |
| `d3-product.patch` | 16 paths, +700 −41, of which 523 added lines are item and recipe data |
| `end-week-timing.mjs` | the timing script of D2b |

Tests patch alone: tree `32e2baf2e6b843fa716327fc0f11d3c4f3e94e9c`. Both: tree `8ca5866e667464f442f28464d43aa5975064affd`. Total 1,349 changed lines, below the 1,500 limit, so D3 stays one PR.

**This time I wrote the tests as well**, because fixture errors cost two HOLDs in D2b. Your part is an independent check, not only an apply: compare every RED bullet of D3.1 to D3.4 with a test that proves it, and read both patches critically. The plan and the spec win over my patches. If a bullet has no test, or a test proves something else, add or correct it and list it with a reason. An approved number, rule or limit never changes: that is a HOLD.

Cloud result with both patches: typecheck, lint, architecture and build exit 0; unit **5,287 of 5,287** in 226 files; `items.spec.ts` 21 of 21. The full smoke of the draft gave 612 of 613; the one failure is the seed change in row 9 below, now repaired. End Week medians with 100 NPCs: 28.2 and 26.8 ms.

## Step 0: existing tests that change, and why

| # | Test or fixture | Change | Cause |
|---|---|---|---|
| 1 | `catalog-data.test.ts:162`, `recipes-catalog.test.ts:105` | catalog hashes | Decision 9 adds 18 sets, 12 recipes and the outfit fields |
| 2 | `items-catalog.test.ts:13-28` | 58 → 76 wearables, 18 → 24 per tier, the list of sets | the same |
| 3 | `recipes-catalog.test.ts:18-83` | 54 → 72, 47 → 59, 38 → 50; seven NPC sets per tier; the "byte for byte" pin covers the 22 of 26 old items that do not change, and the other four (`rare-top`, `rare-bottom`, `rare-shoes`, `rare-set`) are pinned by style and skill | Decision 9, spec §7.2 |
| 4 | `trial/items.test.ts:23` | the work set is read at a farm | a work set helps only at a post of its group |
| 5 | `society.test.ts:14-21, 76-84`, `session.test.ts:15-32`, six files in `fixtures/society-v19/` | Market offers of a new game, and one bought item in two files. Regenerated with the existing `GENERATE_*` switches; nothing else in them changed | the Market draws from the whole catalog, spec §7.2 |
| 6 | `catalog-golden`, `law-week`, `npc-ntr-week`: three mock lines each; `craft-week.test.ts:24-52` moved unchanged to `craft-week-replay.test.ts` | the old replay pins keep their bytes and read the old item pool through `fixtures/legacy-outfits.ts` | proves that D3 changes nothing else in those 60-week replays. The move keeps the 12 new recipes covered by `craft-week.test.ts` |
| 7 | `guard-bot-self.test.ts:488-499`, `guard-bot.test.ts:228-230`, `guard-bot/commands.ts` | 52 → 53 commands | `SET_BASIC` |
| 8 | `npc-body-week.test.ts` D2_H01 (two cases) and D2_H02, `npc-horny-week.test.ts` D2_Y07, `npc-body-balance.test.ts` D2_B01 and D2_B02 | the NPC wears a work set | rags now add 10 points of harassment (spec §8). Rates, bounds and assertions stay. The clause "ignores clothes, perfume and scent" goes; D3_O05 replaces it |
| 9 | `items.spec.ts:75` | new-game seed 82 → 84 | the Market of seed 82 no longer offers the Steward Set |

Any other failing existing test is a HOLD, with its output. No path outside the plan's D3 allowlist is touched, apart from the tests above.

## Rules that the plan leaves open (settled here)

1. **Naked:** no set, no top, no bottom and rags off. Shoes, bra and panties do not count.
2. **Exposure:** with rags on, a partial outfit counts 2. Without rags, only a top or only a bottom counts 3. Braless adds 1; the cap is 4.
3. **Weekly effects** of comfort, missing pieces and a lewd outfit are added together, applied once after wear, and clamped once. They apply wherever she lives. Harassment that week still uses what she wears at End Week.
4. **Lifelong:** trust −2 and affection −1 once, for naked, braless or pantieless. A lewd outfit alone does not count.
5. **Report words:** "naked", "without a bra", "without panties", "without a bra or panties".
6. **Common work sets** have no secondary skill, like the current common items.
7. **Date beauty** is added after the roleplay multiplier. **Intimacy +2** reads the scent before the act and needs her consent; a forced act never gives it.
8. **Perfume** always wins, so a permanent part under rose perfume is alluring.
9. **D3.4 "default play"** (spec, risk "Too much Stress") means the Corruption of a new game, 50. Result: 4.27 points, limit 5. For information, and to be stated in the PR: 3.36 at Corruption 0 and 5.10 at Corruption 100.

## Steps

1. **Fetch and pin.** `origin/main` = `9b821f2b10ff5bc981df5609d19ffb99906e62fa`; if it moved, HOLD. W clean, then `git switch -c feat/p7desc-d3 origin/main`. New runner config, new empty delivery folder `<T3>/local-drafts/p7desc-d3/`.
2. **RED.** Apply `d3-tests.patch`, tree `32e2baf2…`. Full unit run: exactly **142 failed, 5,091 passed** (5,233) in 18 failed files. Typecheck is expected to fail here. A different number is a HOLD, except for tests you added.
3. **GREEN.** Apply `d3-product.patch`. Typecheck, then unit 5,287 of 5,287 (plus your additions).
4. **Commit** `feat: npc outfits, exposure, scent and the basic set`, one commit. Tree `8ca5866e…` if you changed nothing.
5. **At the committed head, one after the other with nothing beside them:** gates 1–7; full `CI=1` smoke (expected **614**); first-download size (D2b: 215,323 B; cap 250,000 B); `node end-week-timing.mjs <worktree> <delivery>/end-week-timing.json` (both medians below 50 ms); `npx vitest run packages/simulation/src/__tests__/npc-body-balance.test.ts --reporter=verbose` once, for the `D2_BALANCE` and `D3_BALANCE` lines. **No 500-seed guard bot on TUF**: the cloud runs it.
6. **Push** to `feat/p7desc-d3`. Never force. Open no PR.
7. **Report** as for D2b, relayed by T3 Claude under `carry-over/p7desc-d3-local/`, add/overwrite only, without trace.zip files and without files that hold an email address.

Delivery contents: `REPORT.md` (head, tree, base, totals, bytes, remote ref, model and effort, the bullet-to-test table, every difference from my patches), `RED.patch`, `FINAL.patch`, `README.md`, `SHA256SUMS.txt`, the runner logs, balance and timing evidence.

A mistake in a **test fixture** may be repaired once in the same turn, if no expected value, rule or limit changes; list it. One failure of an evidence or packaging script may be repaired once. Two failed attempts on one issue, or any product failure you cannot trace to a clear slip, is a HOLD.

Unchanged rules: shared runner only; no `git stash`, `reset` or `clean`; no sed, native text pipes or inline `node -e`/`python -c` in PowerShell; no new timeouts; keep BOM and line endings; no blank line at the end of a file.
