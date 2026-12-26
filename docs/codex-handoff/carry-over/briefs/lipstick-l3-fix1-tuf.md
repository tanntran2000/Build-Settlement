# Lipstick L3, fix-1: the three findings of TASK-58 (PR #167)

**From:** Claude (Orchestrator + Tester, cloud). **Builder:** the T3 Builder thread of L3 (resume it). **Branch:** `feat/lipstick-screens` at `3dd4d932be587a9350dd87376faae9441db5a6b4`; new commits on top, no force-push.

**Owner approval, verbatim (Tân, 2026-12-26):** "Duyệt sửa 3 lỗi L3". The question named all three fixes, the 12 files below and the change of L3_E06. Recorded in `docs/superpowers/plans/2026-12-25-lipstick.md` on `docs/p7-npc-design` at `912b92e0c2935fd157ad061665891132b1958276`, section "Decision on the TASK-58 findings". RED and GREEN are both released: no stop in between.

Read first: `docs/codex-handoff/reports/TASK-58.md` and `reviews/TASK-58.md`.

## Allowed files

- The files that PR #167 already changes, and those of the plan's L3 list (`HouseholdNotice.svelte` among them).
- Simulation: `npc-lipstick-command.ts`, only the allowed line in History.
- UI: `npc-ntr-view.ts`, `npc-bonds-view.ts`, `acquisition-view.ts`, `mansion-view.ts`, `EquipmentView.svelte`, `ItemCard.svelte`, `CharacterLifeCity.svelte`, `InsideCity.svelte`, `AcquisitionPanel.svelte`, `MansionPanel.svelte`, `RolePicker.svelte`.
- Tests: `tests/e2e/lipstick.spec.ts` (L3_E06 changes, new cases), `lipstick-view.test.ts`, `scene-view.test.ts`, and new cases in `simulation/src/__tests__/lipstick-scenes.test.ts`. No other existing assertion changes. If one would have to, stop and report.

## Point 1: History

`npc-lipstick-command.ts:56`: use his name only when `npc.ntr.discovered` includes `laneId`, else "a stranger". Random draws, meters and everything else stay the same. Saves that already hold a line are not rewritten.

RED: an allowed regular who is not discovered gives "With a stranger while you were away, as you allowed."; a discovered one gives his name; both the same after save and reload.

## Points 2 and 3: say it before the press

The rule for every control below, while `sceneOpen(session, npcId)`:

- The control is blocked and shows its reason, in the pattern that this control already uses (`aria-disabled` with a no-op press, or `disabled`; the reason linked with `aria-describedby`). Where a panel has many buttons (equipment, basic set), one visible line for the panel is enough, and each blocked button points to it.
- The reason is the message that the command would return in that state, with the command's own order of checks. Usually that is `SCENE_OPEN.message`. Use the constant, no copy of the text.
- After the scene is answered the control works at once, without a stale message.
- Controls about another NPC, and controls that the scene does not block (Destroy, Claim, buying, building elsewhere, End Week), stay usable.

Controls:

| Where | Commands |
|---|---|
| Relationship tab | `NTR_CHOOSE`, `NTR_CONFRONT`, `NTR_BOUNDARY`, `NTR_LET_GO`. The Let her go dialog must not open. If it is open when a scene begins, its reason stands inside the dialog, as today. |
| Secret card | `ANSWER_SECRET` |
| Character page, Work | `ASSIGN_NPC`, `UNASSIGN_NPC`, `RELEASE_NPC`, role (`SET_ROLE`) |
| Equipment | `EQUIP_ITEM`, `UNEQUIP_ITEM`, `SET_BASIC` for her; not for the Lord |
| City | `MOVE_NPC_HOME`, `SELL_NPC`, `REPLACE` of the building where she works |
| Mansion | `MOVE_TO_ROOM`, `SET_TRAINING` for her |
| Notices | `ANSWER_NOTICE`: renew, release, accept and decline |

Look for any control about her that this table misses (search every command that can return `SCENE_OPEN`) and list it in the report. Fix it if its file is allowed.

RED:
- Unit: for each view function that carries a reason, scene open / answered / another NPC; the shown reason equals the message of the real command run in the same state.
- E2e at 1280 and 375 px, once with the keyboard only and once with touch only: with an unanswered scene, Let her go does not open the dialog and says why; Release, Equip and one secret answer are blocked with the reason; after "Say nothing" all of them work.
- L3_E06: Move is blocked with the reason, the exported save is unchanged, and after the answer Move works.

Keep the existing signatures with an optional last parameter where existing tests call the function. No new rule, number, save field or dependency. No text except the existing constant. First download stays under 250,000 B gzip.

## Finish

Commits: `test(ui): ...` for RED, `fix: ...` for GREEN. Gates 1–7 at the final head on TUF, and the browser tests that touch lipstick, scenes, relationship, equipment, city, mansion, acquisition and notices. Push the branch (fast-forward). Delivery packet at `carry-over/lipstick-l3-local/fix-1/` on `docs/codex-handoff`: `report.md` (what changed per point, the control list with file and line, RED output, gates, first download), logs, pictures at 1280 and 375 of a blocked relationship tab and a blocked equipment panel, `SHA256SUMS.txt`.

Do not start the review: the Tester pass comes first, then TASK-59 in the same Codex Cloud thread. AGENTS.md §4 applies: after two tries without success, stop and report.
