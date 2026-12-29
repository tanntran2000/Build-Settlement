# TASK-67 · review · PR #170 · P7-F F1: teams at work, rules and state

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/170, branch `feat/work-slots-rules`.
- **Commit to inspect:** `9661b2f926af03709de13b7f0c6d66394d07bd20`, tree `35b3bc74ad157d0fde13cc5a1b5f8322ab7db118`: six commits, 164 files.
- **Base:** `main` `73ec00aa3d04655fdc469fd3f9075d0fc82344fc`.
- **Binding documents** on `docs/p7-npc-design` at `d8fd3643040e6fe490c5c04b655bb9df7b31b02e`: plan `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` (Global Constraints, Review Focus, Decisions, "Clarifications after F1 Step 0" points 1 to 12, "Type errors in F1", "More existing tests in F1", "Browser tests in F1", Tasks F1.1 to F1.3); spec `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md`. Where they differ, the clarifications win, then the plan.
- **Packets:** `carry-over/p7f-f1-local/step-0/` (the approved list of changed tests is §2), `hold-1/`, `hold-2/`, `hold-3/`; `delivery/` follows, do not wait for it.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-67.md`.

## Context

A building now takes two or three NPCs (Watch House one). One leads with her full part, the others help with half; rivals do not add up; friends and rivals at the same post change Stress. The PR also holds the state of recruits and soldiers (`society.garrison`) with its checks, but nothing in F1 creates or uses one: training, soldiers, raids and all screens come with F2. `SET_POST_LEAD` has no button yet. That is the approved cut, not a gap.

The owner approved, verbatim: "Duyệt kế hoạch P7-F", "Duyệt file và test F1", "Cho sửa tiếp F1" (type errors) and "Cho sửa thêm test F1" (existing tests that fail only because of the new fields, the ruleset number or the new command), "Cho sửa 23 test" (four browser test files) and "Cho sửa lượt 3 F1" (one line of their helper).

## Checks

1. **One lead, always.** Every building with NPCs has exactly one, on every path by which an NPC loses a post or leaves: commands, sale, release, a move to the Mansion, a replaced or exhausted building, the end of a contract, a death, a husband who takes her back. Promotion takes the highest own skill, then the lower id, and `report.newLeads` holds only what End Week caused.
2. **Places.** No path puts more NPCs in a building than its level allows; `POST_OCCUPIED` and the free places on screen agree with the command.
3. **The bonus.** `teamBonus` for each of the 16 building types and for Security, Authority, market discount and craft orders; absent lead, rivals in every arrangement, skill below 50, rounding once at the end. Does any reader still take one NPC per building, or count a building twice?
4. **Opening facts.** Attendance, friends, rivals and "they met" follow who worked at the opening of the week, not what End Week changed later.
5. **Sameness.** A city with at most one NPC per building plays exactly as on `main`: numbers, random draws, reports, refusals.
6. **Saves.** 22 to 23 and all older chains, as a file and as records; a v22 save with one of the new fields is refused with its text unchanged; damaged v23 saves (no lead, two leads, too many NPCs, a bad `garrison`) are refused in both forms; the error for one bad row stays as on `main`.
7. **Garrison counts.** `trimGarrison` and `isGarrison` after fewer workers, closing, replacing, upgrading, release after deaths and a raid.
8. **LAW-02, LAW-03, LAW-04.** No game rule in the UI, no unsalted draw, a refused command leaves the session unchanged. No search through all tiles or bonds for each NPC.
9. **Tests and scope.** Existing tests changed only in the approved fields; no number or digest changed; the expected texts of the four browser test files changed only as in `docs/codex-handoff/carry-over/briefs/p7f-f1-browser-tests-tuf.md`; new tests fail when their point is broken; only files of the approved list; no dependency or CI change.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
