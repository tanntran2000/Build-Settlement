# TASK-66 · re-review · PR #169 · P7-H H2 after fix-3

- **Kind:** review, protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/169, branch `feat/wander-screens`.
- **Commit to inspect:** `40861c3d0565299fe75cfef54be2fd712291b49e`, tree `8c4a7afd6ff6fa441f2a1bf0fc0b5d1e356ebc87`.
- **Changed since TASK-65** (`ed6677e1`): two commits, `040c9b6f` (tests) and `40861c3d` (fix): `AcquaintanceCard.svelte`, `CharacterLifeCity.svelte`, `OutingPanel.svelte`, `outing-view.ts` (a type) and `tests/e2e/outing.spec.ts`; +129 / −21. Nothing else.
- **Base:** `main` `e5a11fbb689f17bc386287d978df66de4a5e9847`, unchanged.
- **Binding documents:** as in TASK-64; plan point 35 on `docs/p7-npc-design` at `cf5f52630635849413c3fc26a88062d1c57ee118`; the brief `docs/codex-handoff/carry-over/briefs/p7h-h2-fix-3-tuf.md`. My answer to your findings: `docs/codex-handoff/reviews/TASK-65.md`.
- **Thread:** resume the thread of TASK-64 and TASK-65.
- **Time budget:** 25 min.
- **Output:** `docs/codex-handoff/reports/TASK-66.md`.

## Context

Both findings of TASK-65 were confirmed; they had one cause. Closed content now leaves the page, and the choices that last (open women, home, part) are kept outside it, for each save. Result lines and the chosen gift do not outlast a closing, a new week or a save; that is plan point 35. The owner released this third fix under AGENTS §4, verbatim: "Duyệt sửa H2 lượt 3".

Tester (cloud) at this head: gates 1 to 7 pass, unit 6,528, full smoke 767/767 without a retry, first download 235,294 B. All five findings of TASK-64 and TASK-65 replayed by hand: gone, with the retry of all three chunks. A random UI player on these screens (open, close, choose, press, new week, levy, Import, network down and up) made 1,824 steps in 24 games and found nothing; on `5d830c68` and `ed6677e1` the same player finds your earlier defects within 25 steps. GitHub CI and the End Week timing on TUF are running; do not wait for them.

## Checks

1. Both findings of TASK-65 and the three of TASK-64 are closed, with your own reproduction at this head.
2. The memory object: written and read at the right time, one for each save, no entry of a woman who has gone, no stale open state after a week, an Import or a failed load.
3. Focus and order when a card or panel closes and opens again, also right after a new husband arrives.
4. The new tests fail when their point is broken; the older tests are unchanged.
5. The rest of H2 as in TASK-64 where the fix can touch it.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that was already present at `5d830c68` or on `main`, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
