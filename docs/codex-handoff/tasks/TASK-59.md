# TASK-59 · re-review · PR #167 · lipstick L3, fix-1

- **Kind:** review, round 2 of the independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/167, branch `feat/lipstick-screens`.
- **Commit to inspect:** `522da51df6def2042e86cfcc77a1994439b922b1`, tree `95d9a2a3856bd8a6e1a9aee50a099aa5fc2082c9`: two commits on the head of TASK-58 (`0769ce2b` tests, `522da51d` fix), 18 files, +301 / −55.
- **Base:** `main` `f017c90aca4c2feecb12281ba915e36e31eb9482`.
- **Binding documents** on `docs/p7-npc-design` at `f928b66103f00d8514388ca6ac53dc4976989be7`: plan `docs/superpowers/plans/2026-12-25-lipstick.md`, now with "Decision on the TASK-58 findings"; spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2. Where they differ, the plan wins.
- **Before this:** `reports/TASK-58.md`, answer `reviews/TASK-58.md`; briefs `docs/codex-handoff/carry-over/briefs/lipstick-l3-fix1-tuf.md` and `lipstick-l3-fix1-resume-tuf.md`; the packet at the root of this branch, `carry-over/lipstick-l3-local/fix-1/`.
- **Thread:** resume the thread of TASK-58.
- **Time budget:** 25 min.
- **Output:** `docs/codex-handoff/reports/TASK-59.md`.

## Context

All three findings were confirmed. The owner approved the fix, the 12 files outside the list and the change of L3_E06, verbatim: "Duyệt sửa 3 lỗi L3". The new test L3_F02 was held under AGENTS §4 because its field could hold no other building; the owner approved the corrected setup, verbatim: "Ok làm đi".

A Tester trial of this same tree in the cloud: lint, typecheck, architecture and build pass, unit 6,199/6,199, full browser suite 709/709, first download 239,801 B (limit 250,000). The official Tester run at this commit and GitHub CI are running.

## Checks

1. **Finding 1.** An allowed man is named in History only when his lane is discovered; draws, meters and old saves stay as they were.
2. **Finding 2.** Choices of a warned event, confrontations, Boundaries and Let her go are blocked with the reason while her scene is unanswered, and the dialog cannot open.
3. **Finding 3.** Secret, Release, Sell, Assign, Unassign, Equip, Unequip, basic set, Move, Move to room, training, role, renewal and lifelong notices, and Replace of her building: the reason shown equals the command's, also with a pending refusal of hers. Is any control about her still missing?
4. **Nothing blocked too much.** Other NPCs, the Lord, Destroy, Claim, buying, other buildings and End Week stay usable; without a scene each reason is the same as on `main`.
5. **After the answer** every control works at once, without a stale message.
6. **Tests and scope.** L3_E06 still proves the unchanged save; no other existing assertion changed; the only simulation change is the History line.

A pending refusal that some of these controls name only after the press is so on `main` too and out of scope. The review is read-only on code; no full smoke and no 500-seed bot. Report findings with `file:line`, severity, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
