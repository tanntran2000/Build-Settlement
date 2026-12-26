# TASK-56 · review · PR #166 · lipstick L2: colours, prints, Tsundere, the bath and clue scenes

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/166, branch `feat/lipstick-rules`.
- **Commit to inspect:** `69040c5f698a060c97bb921d1b51b13f57aceda3`, tree `d436ab9babff00319072e566b38fda460e19ff18`: seven commits, 22 product files (+355 / −22), 12 test files (+598 / −9).
- **Base:** `main` `7348716313c78b38fae2b462c83c3c0544944c2e`.
- **Binding documents** on `docs/p7-npc-design` at `279473fc6ed04e15141665ec9e2197f8d7a889ce`: plan `docs/superpowers/plans/2026-12-25-lipstick.md` (Global Constraints, Review Focus, Decisions, the "Decision on the L2 Step 0 packet", Tasks L2.1 to L2.4, the section Text); spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2. Where they differ, the plan wins.
- **Release and delivery:** `carry-over/briefs/lipstick-l2-red-green-tuf.md` (`c80cca51`), `carry-over/lipstick-l2-local/step-0/`, `carry-over/lipstick-l2-local/delivery/` (`fdb7d352`).
- **Thread:** a new thread for this PR.
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-56.md`.

## Context

L2 is rules only. Screens come in L3, so clue scenes ship switched off (`scene.enabled: false`) and tests switch them on. That the Player sees nothing yet is intended, not a finding.

The owner approved, verbatim: "Duyệt kế hoạch son môi" and, for one data file outside the plan's list, three changed existing test files and three open points of the plan, "Duyệt file và test L2".

Results at this head: Tester (cloud) gates 7/7, unit 6,138, full smoke 668/668 without a retry; Builder (TUF) gates 7/7, unit 6,138. 1,539 weeks of random lipstick play with scenes on: no violation. 45 games of 30 weeks without lipstick play the same as `main`; 72 archived saves load the same. End Week on TUF 31.2 ms against 31.5 on `main` (limit 50). The 500-seed guard bot with scenes on and GitHub CI are running.

## Checks

1. **Order inside a week** (Decisions and Review Focus). `closeOpenScene` runs first in End Week; prints and lipstick fade at the right step; every weekly effect counts for the closed week; a gag at that moment stops bonus, cost and print while the weeks still run.
2. **Random** (LAW-03). Every new roll uses its own named stream. No old stream gains, loses or moves a draw, with or without lipstick. The Date's own result is decided before a scene. The consent chance shown to the Player equals the chance that is rolled, with Cherry and with Tsundere.
3. **Tsundere and prints.** At most once a week per NPC; a foreign print wins over her own; Gift never triggers it; an NPC without the trait changes in nothing. The seventh print drops the oldest. A refused or forced action leaves no print.
4. **Clue scenes.** Who can have one, the cooldown, one scene per week over all NPCs; each of the three answers, with untouched, smeared and forgotten lips; `follow` with no action point, and `REFUSAL_OPEN` while any refusal is pending; what happens when she is released, sold, moved to the Mansion or taken off the route while a scene is open. Is there a state in which the Player can neither answer nor end the week?
5. **`SCENE_OPEN`.** Every command of Decision 6 about her, none for another NPC; every refusal leaves the session unchanged (LAW-04). No command reads its input twice.
6. **Saves.** Every state L2 can reach, also with a scene open or answered, passes the L1 validators, saves and reloads equal; `untilWeek` never exceeds their limits.
7. **Speed.** No repeated scan of all NPCs or all prints in End Week or in the shown chances.
8. **Tests and scope.** The three existing tests are as strict as before; the prepared-start game asserts real acceptance; only files of the plan's list plus `npc-lipstick-text.json`; core and simulation stay pure TypeScript; no import circle.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
