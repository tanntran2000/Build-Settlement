# TASK-54 · review · PR #165 · lipstick L1: items, state, the Tsundere trait, ruleset 21

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/165, branch `feat/lipstick-state`.
- **Commit to inspect:** `66b0f15760b4c7b9213cdfcb8b28f4cacf1d97a7`, tree `0aa7bc3110ef9f65646b4f3c6932ec9c939ccb07`: four commits, 37 product files (+377 / −63), 61 test files, 13 fixtures.
- **Base:** `main` `49a294090c3bef92bfc2778b3f812ea4ab4c9601`.
- **Binding documents** on `docs/p7-npc-design` at `576ca86d7b28815cf5deb72566fd058c44bd4df6`: plan `docs/superpowers/plans/2026-12-25-lipstick.md` (Global Constraints, Decisions 1 to 4 and 7, the "Decision on the L1 Step 0 packet", Tasks L1.1 and L1.2); spec `docs/superpowers/specs/2026-12-24-lipstick-design.md` v0.2. Where they differ, the plan wins.
- **Release and delivery:** `carry-over/briefs/lipstick-l1-red-green-tuf.md` (`465b5bb5`), `carry-over/lipstick-l1-local/step-0/`, `carry-over/lipstick-l1-local/delivery/` (`8c935245`).
- **Thread:** a new thread for this PR.
- **Time budget:** 30 min.
- **Output:** `docs/codex-handoff/reports/TASK-54.md`.

## Context

L1 is data and state only. No command uses the new fields yet, no lipstick can be bought, no screen shows anything; rules come in L2, screens in L3. That the fields stay empty in play is intended, not a finding.

The owner approved, verbatim: "Duyệt kế hoạch son môi" and, for six product files outside the plan's list, 63 existing test files, ten new save fixtures and one refreshed golden file, "Duyệt file và test L1".

Results at this head: Tester (cloud) gates 7/7, unit 5,986, full smoke 668/668 without a retry; Builder (TUF) gates 7/7, unit 5,986. 42 games of 30 weeks play the same on `main` and on the head, new fields aside; 126 saves from those games and 63 archived saves of v14 to v20 upgrade with equal old content. GitHub CI is running.

## Checks

1. **Upgrade.** Every path into the game (title Continue, Import, the detached rows, the memory and the browser store) for v14 to v20: complete, equal when done twice, source text unchanged on any refusal (LAW-06). A v20 save with a lipstick anywhere, a `bathe` or `sceneFollow` entry, or any new field is refused, also through the historical guards of `upgrade-v15` to `-v19`.
2. **Validators.** Decision 3 exactly: closed keys, prints (cap 6, regions, colours, weeks), `lipstick`, `smearWeek`, `doorstep`, `lastSceneWeek`, the clue scene with its null rules. An open scene names a present NPC on a lane she has; an answered one may name an NPC who has left. A saved game in the middle of any state L2 can reach must stay valid. Is anything accepted that the plan forbids, or refused that L2 will need?
3. **Random.** `tsundere:<npcId>` is a stream of its own; no existing draw gains, loses or moves a value (shelf, market, weekly find, generator). New, loaded and recruited NPCs get the same answer for the same seed and id.
4. **Data.** Numbers equal Decision 2; validator errors read `<file>#<path>: <rule>`; the lipsticks reach no shop, market, find, recipe or reward in L1.
5. **Tests.** The changed existing tests are only version text, new fields, v21 fixtures and pins of changed data; nothing became weaker. The v21 fixtures equal their v20 twins without the new fields.
6. **Scope.** Only files of the plan's list and the six approved ones; core and simulation stay pure TypeScript.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
