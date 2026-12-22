# TASK-20 · review · PR #151 · re-review after fix-2 (TASK-19 P3)

- Kind: review. This is the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/151, branch `feat/p7e-e4b-ntr-body-history`.
- Commit to inspect: `0121cd446496a01f951627108728a29890161e1d`, tree `7c3e2345fe551ff73133d1595e79b4342507a4c8`. It is the pushed PR head: one commit on top of `cf39bd46`, the head you reviewed in TASK-19. It changes 2 paths, +23 / −1.
- Base: `main` `a098d4d962e27c52c590fdae30a208ff6441e96b`.
- Binding: the same as TASK-18, plus the fix release `carry-over/briefs/e4b-fix2-tuf.md` (`b588243f`).
- Thread: the PR #151 thread `6b29bd5a-45bc-83ec-ad78-42aeb189a0a0` (resume).
- Time budget: 30 min.
- Output: `docs/codex-handoff/reports/TASK-20.md`.

## Context

TASK-19 (`25a98e1d`) closed the three earlier findings and returned FAIL on one new P3: `white-space: nowrap` also applied to the number cells, so a long count painted over the partner text. Claude reproduced it in the full app (99 px in a 64 px cell at 1280).

Fix-2 ran under the owner's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". It changes two things:
1. In `NpcBodyHistory.svelte`, the column width stays, and `nowrap` applies to `thead th:nth-child(2)` only.
2. In `npc-ntr.spec.ts`, the new case `E4B_FIX2_COUNT` records a count of 1,000,000,000. At the desktop width, 375 and 320 it requires the number to fit its cell and to end before the partner text starts.

Claude's cloud check before release: only the new case failed on the old CSS; with the fix, unit 56/56 and browser 144/144. The Builder's results at this head are in the relay under `carry-over/p7e-e4b-local/delivery/`, once it is committed.

## Checks

1. **Scope.** `git diff --stat cf39bd46 0121cd44` shows exactly the two files. No existing assertion is changed.
2. **P3 closed.** Rerun your TASK-19 layout measurement at 320, 375 and 1280. The long count stays inside its cell.
3. **Header.** The Count header still renders on one line.
4. **New test.** `E4B_FIX2_COUNT` measures the visible cells and would fail on the `cf39bd46` CSS.
5. **No regression.** Every TASK-18 and TASK-19 check that passed still holds.

The review is read-only on code. Do not run the full smoke. Report P1/P2/P3 findings with `file:line`, a reproduction and a fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
