# Orchestrator release: P6-C PR C4 (screens), new Builder thread "P6-C C4"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF.

**The owner wants the Builder in T3 to do C4 (Tân, 2026-12-25).** His words: "sao ko đưa cho đoạn Chat T3 claude trên TUF để giao cho Codex trong T3???". The cloud wrote a draft first, as for C1 to C3. From here the Builder owns the work: read the draft critically and improve it where it is wrong.

**Binding documents,** on `docs/p7-npc-design` at `306a0e2ad56e82bc4e3068d6566f7063cd683a12`: plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` (section "PR C4: screens", Tasks C4.1 and C4.2, and the C4 file list) and spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` section 10. All NPCs are adult women; texts stay evocative and never graphic; no image is added.

**Two parts:**

- **Part 1, Task C4.1: released now.** RED, GREEN, gates and push in one turn.
- **Part 2, Task C4.2: not released yet.** It needs four product files outside the C4 list, and the owner has not answered on them. Do not apply or commit any of it before the Orchestrator sends a release that quotes his answer. You may read the draft patches of part 2 meanwhile.

**Owner approval for part 1 (Tân, 2026-12-25), verbatim:** "Duyệt thêm 1 file", given to the question whether C4 may also change `packages/core/src/character/describe.ts`, so that the outfit text names worn sensual underwear. Every other product file of part 1 is in the C4 list.

## Files, under `docs/codex-handoff/carry-over/p6c-c4-local/`, made against main `c2611a75fe41a795b359fbc83963e7454a068d58`

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`, in this order.

| Patch | Files | Tree after it |
|---|---|---|
| `p6c-c41-tests.patch` | 6 | `22e497652b4b5b21c941f5a9b9a760e979f19876` |
| `p6c-c41-product.patch` | 7 | `77bff95a4294cd00070cc61fd2e518a00565f4cc` |
| `p6c-c42-tests.patch` (draft) | 6 | `f39659662424b83788d0ce476f11f76f20429c66` |
| `p6c-c42-product.patch` (draft) | 17 | `6fb00d11b1629eb32abc588155fda2f2c7f4f98b` |

## Part 1: steps

1. List the worktrees. Reuse the one of C3 when its content is clean and its commits are in `main`: switch it to a new branch `feat/p6c-c4` from main `c2611a75` and run `npm ci`. If it is not clean, say so and stop. Delivery folder: `<T3>/local-drafts/p6c-c4/`.
2. **Step 0,** read-only. Existing tests that change, all because spec section 10 opens six intimate slots for an NPC and none for the Player:
   - `packages/ui/src/__tests__/items-view.test.ts`: locked slots become eight everyday and six intimate slots.
   - `tests/e2e/items.spec.ts`: the slot count.
   - `tests/e2e/character-life-boundary.spec.ts` and `tests/e2e/character-life-navigation.spec.ts` (two places): 3 locked slots become the "Intimate" group with 6.

   Any other changed existing assertion, or a product file outside the C4 list other than `describe.ts`, is a HOLD: list all such lines in one packet.
3. **RED:** apply the tests patch, check the tree, run `items-view`, `npc-gear-view`, `npc-body-map-view`, `npc-descriptions` and `care-items` (all in `packages/ui/src/__tests__`): **7 failed, 38 passed (45)**; the failures are 1 in `items-view` and C4_V01 to V06. The UI typecheck shows 9 errors in those two test files.
4. Commit `test: P6-C C4.1 intimate slots and body map items`.
5. **GREEN:** read the product patch critically, apply it, check the tree, run the 5 files (**45 of 45**), then gates 1–7. The unit total should be 5,720 in 238 files (5,714 on `main` plus the six new tests); this total is calculated, not measured. If you find a real gap, add a named test, give the new totals and say why the tree differs.
6. Commit `feat(ui): intimate slots and body map items`. **Push at once** after the gates. Never force, never amend a pushed commit.

One text goes beyond the spec: from the 4th week in a row the body card says "She has worn it for {count} weeks in a row. This part will not rest until it comes off." The spec asks only for the warning in week 3.

Measured in the cloud for part 1 alone: the 5 files 45 of 45, lint and typecheck exit 0. The browser tests of part 1 passed together with the draft of part 2. The full unit suite, the full smoke and the changed lines in `character-life-boundary.spec.ts` and `character-life-navigation.spec.ts` have **not** been run yet; the cloud Tester runs them on your pushed head.

## Part 2: what is waiting, so that you can read ahead

Four product files outside the C4 list, with the reason:

- `CharacterLifeCharacters.svelte` and `CharacterLifeCity.svelte`: they build the answer to a request, so they must pass on the chosen condom.
- `lazy-panel.ts`: registers the two new panels, which the plan asks to load only when opened.
- `WorkshopPanel.svelte`: shows the group "Make" at the Smithy in place of "Brew", and the effect of a potion before it is brewed.

State of the draft: UI unit files pass, typecheck exit 0, first download 231,886 B (limit 250,000) before a last small edit. Browser tests of the six related files: 107 passed, 5 failed. The causes, all yours to settle in part 2:

1. `npc-items.spec.ts` C4_E07 at two widths: the expected text needs `/^Condom\s*One Intimacy without wear$/`, as the care list test does. The steps after that line have not run yet.
2. `items.spec.ts:120`: most likely because "Not enough Money." now also stands beside the new shop buttons, so the page-wide text is no longer unique. Confirm it first.
3. `npc-sheet.spec.ts:165` at two widths: the row Lust now reads "42, up 2 this week", as spec section 10 asks.

## Rules

- No browser run and no full smoke on TUF. Do not open the PR; the Orchestrator does it after the Tester pass.
- Report and delivery files into `docs/codex-handoff/carry-over/p6c-c4-local/` as before, without email addresses or secrets.
- A mistyped path, quote or option in your own helper scripts is not a HOLD: correct it, note it, go on. Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). A cut-off because the PC or the T3 app goes offline is not a failed attempt. When you ask Tân something, ask in Vietnamese.
