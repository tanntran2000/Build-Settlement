P7-C C3 Builder: Astra round 1 FAIL on PR #127 at 749ee1b. Fix P1 + four P2 (C3.3).

Review: C:/Users/Admin/.t3/local-drafts/p7c-prC3/astra-review/astra-round1.md (SHA-256 13cd1dc4534b5c92947c64a0a5401273ab0114d539186da1e7eb5530bfbb3e49). Read it fully first.

Owner (Tân), verbatim, 2026-12-11: "Builder sửa P1 + 4 P2 (Recommended)". The option he chose reads: P1: read the id/item once and reuse it, keep the error order unchanged, add 1 regression test. The four P2 as Astra states, no new file. P3 only noted. Re-check the first-download budget (7 B left); if over, stop and ask the owner under the new rule.
Owner budget rule, verbatim: "nghiên cứu nếu vượt thì xem điều kiện nó mang lại. Nếu tốt cho gameplay thì có thể cho phép vượt". If over: HOLD with the exact overage, what those bytes buy for the player, and the cheapest alternative (e.g. moving the new bytes into the lazy NpcSheet chunk). Never change the threshold yourself.

Claude stopped its own Tester run at 749ee1b during the smoke (gates 1–7 had passed) and killed its leftover processes; the worktree is clean at 749ee1b on feat/p7c-c3-ui. Same runner and config (SHA-256 1e4def52eb0a7b7fa72b9e5aa1137f55037bb44387aea11187542812ff6bb101, 19 paths). Labels never reused. PowerShell: never assign to automatic variables. Evidence written in parts.

1. P1 (simulation/npc-interaction-command.ts, simulation/household-week.ts): capture raw.npcId, raw.itemId (and for notices raw.choice / raw.part) once after the shape checks, pass those captured values to the guard, and apply the effect to exactly the index/item the guard checked (either re-resolve from the captured value or have the guard path return the checked indices internally; the exported guard signature used by the UI stays as it is). Same checks, same order, same codes/messages. Regression tests in the existing simulation test files for npc-interaction / household-week (already in the allowlist? if not, HOLD and name the file): a command object whose npcId getter returns A on first read and B afterwards must either affect A only or fail with the normal result, never throw, input unchanged.
2. P2a: available Date shows "Tavern" next to the enabled action (exact opener name unchanged); extend E04 to assert it.
3. P2b: blocked request Part selector stays keyboard-focusable (aria-disabled pattern like the buttons, no change dispatched while blocked), exact reason as accessible description; extend E08.
4. P2c: E07 compares the mounted notice count with fixed expectations 2 / 2 / 3 by site (roster, sheet, homes); keep uniqueness and full-state checks.
5. P2d: E12 runs the existing audit while each inline picker control is focused, same two widths and thresholds.
6. Build + first-download (sizes recorded), the RED-first rule: write the regression test and the strengthened E04/E07/E08/E12 first and record that they fail at 749ee1b for the right reason, then fix.
7. Targeted runs (view unit, npc-actions.spec, nav + nav-accessibility, consent/week/simple/household-week simulation), typecheck, npm test; commit `fix(simulation,ui): reuse checked ids; Astra r1 P2` with the quote; quiet, gates 1–7, CI=1 smoke, push (no force). Any failing phase is a HOLD; no retry; no git stash.
8. ASTRA-FIX1-REPORT.md: diff per finding, RED evidence, sizes, phases, totals, pushed head.

Reply with the phase table, first-download size, unit and smoke totals and the pushed remote head (or the HOLD).
