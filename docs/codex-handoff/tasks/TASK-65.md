# TASK-65 · re-review · PR #169 · P7-H H2 after fix-2

- **Kind:** review, protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/169, branch `feat/wander-screens`.
- **Commit to inspect:** `ed6677e11f9f5de39b3d88326e5405a9fd1ba540`, tree `352bffdcb2c310e243e1ef2b990871dc237cf820`.
- **Changed since TASK-64** (`5d830c68`): two commits, `b8b32922` (tests) and `ed6677e1` (fix): `AcquaintanceCard.svelte`, `CharacterLifeCity.svelte`, `OutingPanel.svelte` and `tests/e2e/outing.spec.ts`; +216 / −22. Nothing else.
- **Base:** `main` `e5a11fbb689f17bc386287d978df66de4a5e9847`, unchanged.
- **Binding documents:** as in TASK-64, and the brief `docs/codex-handoff/carry-over/briefs/p7h-h2-fix-2-tuf.md`. My answer to your findings: `docs/codex-handoff/reviews/TASK-64.md`.
- **Thread:** resume the thread of TASK-64.
- **Time budget:** 25 min.
- **Output:** `docs/codex-handoff/reports/TASK-65.md`.

## Context

All three findings of TASK-64 were confirmed and fixed. Two choices are deliberate: over a new week the open women, the chosen home and the chosen part stay, only results go; and a panel or card that was opened once stays mounted while it is closed, so that its choices survive.

Tester (cloud) at this head: gates 1 to 7 pass, unit 6,528, full smoke 754/754 without a retry, first download 235,241 B. Played by hand: two and three husbands in one week with the panel open and closed, old results after a week, quiet Import, the shared gift. All as wanted. GitHub CI and the End Week timing on TUF are running; do not wait for them.

## Checks

1. Each finding of TASK-64 is closed, with your own reproduction at this head.
2. The fix itself: the effects that open cards, clear results and clear the gift; the order of End Week, report, Plan next week and City; closed but mounted panels (focus, reading order, commands from hidden controls, stale week or woman); a woman who joins, leaves or is replaced; two Imports in a row; a meeting that becomes an acquaintance and later a husband's card.
3. Local state that still outlives its woman, week, item or save anywhere in the three files.
4. The new tests fail when their point is broken; the older tests are unchanged.
5. The rest of H2 as in TASK-64 where the fix can touch it.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that was already present at `5d830c68`, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
