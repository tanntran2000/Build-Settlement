# TASK-19 · review · PR #151 · re-review after fix-1 (TASK-18 findings and one Orchestrator P3)

- Kind: review. This is the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- PR: https://github.com/tanntran2000/Build-Settlement/pull/151, branch `feat/p7e-e4b-ntr-body-history`.
- Commit to inspect: `cf39bd46bfe8eb26fa11356bffcd24ade3039390`, tree `9ec781f99f85c5a2285fad27e0edabee6a35af90`.
  - This is the pushed PR head: one fix commit on top of `fd2034bb`, the head you reviewed in TASK-18.
  - It changes 3 paths, +69 / −3.
- Base: `main` `a098d4d962e27c52c590fdae30a208ff6441e96b`.
- Binding: the same as TASK-18, plus the fix release `carry-over/briefs/e4b-fix1-tuf.md` (`214c2440`).
- Thread: the PR #151 thread (resume).
- Time budget: 45 min.
- Output: `docs/codex-handoff/reports/TASK-19.md`.

## Context

TASK-18 (`12465cbd`) returned FAIL with one P2 and one P3. Claude confirmed both in source. Claude added one P3 of its own from the Builder's 1280 details screenshot: the "Count" column header wrapped to "Cou / nt".

Fix-1 ran under the owner's standing approval, verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". It changes three things:
1. **P2.** In `NpcActionsPanel.svelte`, the NPC/revision reset now also sets `part = 'hand'` and resets `itemId` to the first storage item. New e2e case: `E4B_FIX1_RESET`.
2. **P3.** E04 now requires exactly three named meters (Together, Cheating, Shared) with `aria-valuenow` 0 and a finite zero width.
3. **P3 (Orchestrator).** In `NpcBodyHistory.svelte`, the Count column is `calc(5ch + 16px)` wide with `white-space: nowrap`. New e2e case: `E4B_FIX1_HEADER`.

The Builder's results at `cf39bd46` are in the relay under `carry-over/p7e-e4b-local/delivery/`.

## Checks

1. **Scope.** `git diff --stat fd2034bb cf39bd46` shows exactly `NpcActionsPanel.svelte`, `NpcBodyHistory.svelte` and `npc-ntr.spec.ts`. The test changes only add or strengthen checks; none is weakened.
2. **P2 closed.** Rerun your TASK-18 probe (two storage entries, a built Brothel, a revision increment). After the revision change, `part` must be `'hand'` and `itemId` must be the first storage item. The NPC-change reset must still work. `E4B_FIX1_RESET` must check this while the panel is visible.
3. **P3 closed.** E04 fails if any of the three meters is missing or non-zero.
4. **Header.** The Count header stays on one line. The 320/375 reflow still passes.
5. **No regression.** Every TASK-18 check that passed still holds.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke. Report P1/P2/P3 findings with `file:line`, a reproduction and a fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
