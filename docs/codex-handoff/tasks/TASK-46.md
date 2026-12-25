# TASK-46 · review · PR #163 · P6-C C4, screens for intimate slots, potions, books, condoms and the Drug Store (UI)

- **Kind:** review. This is the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/163, branch `feat/p6c-c4`.
- **Commit to inspect:** `d0071a2da8b84918e6dafcab3c9227ae8aa4d2ce`, tree `a5d269c778130c73ba947c11421e6b0887dae69b`. This is the PR head: four commits on `main`, 33 files, +602 / −73.
- **Base:** `main` `c2611a75fe41a795b359fbc83963e7454a068d58`.
- **Binding documents:**
  - plan `docs/superpowers/plans/2026-12-24-p6c-adult-items.md` at `19585e11` on `docs/p7-npc-design`: section "PR C4: screens", Decisions 1, 3, 10 and 11, Global Constraints, Correction 10;
  - spec `docs/superpowers/specs/2026-12-24-p6c-adult-items-design.md` section 10, same branch. Where they differ, the plan wins;
  - the releases `carry-over/briefs/p6c-c4-tuf.md` and `p6c-c4-part2-tuf.md`.
- **Thread:** a new Codex Cloud thread for this PR (one thread per PR).
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-46.md`.

## Context

All NPCs are adult women (18+). This PR holds screens, numbers and short, non-graphic lines; no image. No simulation file, state key, ruleset, save or dependency changes. **Disclosure:** Claude (Orchestrator) drafted the product code AND most tests. The Builder reviewed the draft, changed one rule of display (`giveReason`), added C4_V14, C4_V15, C4_E10, C4_E11 and C4_E12, and committed. Please do not treat the released tests as proof by themselves.

Results at this head: Tester gates 7/7, unit 5,729; full cloud smoke 658 of 658, no retry; Builder gates 7/7 on Windows; first download 232,036 B gzip.

Known and accepted: the refusal text "Select an item in storage." comes from the simulation, which this PR may not change, although a gift may now come from the inventory. It is a later small task.

Owner decisions (Tân), verbatim: "Duyệt spec P6-C"; "Duyệt plan, làm C1"; "ok đồng ý sửa cả hai" (one Escape per layer); "Duyệt thêm 1 file" (`describe.ts`); "Duyệt thêm 4 file" (`CharacterLifeCharacters.svelte`, `CharacterLifeCity.svelte`, `lazy-panel.ts`, `WorkshopPanel.svelte`); "Duyệt sửa 9 file test" (Correction 10.4).

## Checks

1. **Scope.** Only the plan's C4 list and the five files above. Each changed existing assertion has its reason in Correction 10.4. No dependency, CI, timeout or threshold change.
2. **LAW-02.** The screens read pure functions and dispatch commands. They write no game state and hold no rule of their own. A button is refused exactly when the command would refuse, with the same text: give, buy, shelf, Intimacy with part and condom, accept of a request.
3. **Six slots.** Only for an NPC. The Player, filters, item cards and the storage still behave as before. An item in a slot shows its weekly effect on this NPC, and the numbers equal what End Week does (`gearWeek`, `takeOffPercent`), also with several pieces, the cap, a risen piercing and a Dark NPC.
4. **Body map.** What she wears per region, the warnings in the third and from the fourth week against the real count in `condition.gear`, also after the piece is taken off or changed.
5. **Escape.** One press closes one layer: a tooltip, then the region card, then the window. With a dialog open, with the map hidden, and with focus elsewhere.
6. **Potions and books.** Names, numbers and refusals; two of one kind; the last one given; the skill choice when the NPC changes or the skill is at 100; focus after giving.
7. **Condoms.** "No condom" is the default. A chosen condom that is used, sold or destroyed is never sent and never silently replaced. NPC or week change. Two panels open at once.
8. **Drug Store.** Disabled, Hospital, robbery hold, full inventory, not enough Money, empty shelf, double click, focus after buying.
9. **Gifts.** Two groups, the preselected item, an item that disappears, an empty inventory.
10. **Text.** Every new line is true, plain English, non-graphic and fits an adult woman; numbers carry the right sign; no line promises what the rules do not do.
11. **Access.** Names, `aria-disabled` with a description, 44 px targets, 320 and 375 px without sideways scrolling, keyboard only.
12. **Budgets.** First download below 250,000 B gzip; the new panels load lazily.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
