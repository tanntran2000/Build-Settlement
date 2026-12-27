# TASK-60 · review · PR #168 · P7-H H1: wandering women, rules and state

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/168, branch `feat/wander-rules`.
- **Commit to inspect:** `6db86a58f17e957ee232d9e853ecbe010f449081`, tree `df4d40580a624aec6b2b21b228924ae202e73fd1`: nine commits, 40 product files, 55 changed test files, 11 new test files, ten new fixtures.
- **Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`.
- **Binding documents** on `docs/p7-npc-design` at `f709b5a783518deceef2708db1cab1b76ba18523`: plan `docs/superpowers/plans/2026-12-27-p7h-wandering-women.md` (Global Constraints, Review Focus, Points where the plan differs from the spec, Decisions, "Clarifications after Step 0" parts 1 and 2, Tasks H1.1 to H1.5, the section Text); spec `docs/superpowers/specs/2026-12-27-p7h-wandering-women-design.md`. Where they differ, the clarifications win, then the plan.
- **Release:** `docs/codex-handoff/carry-over/briefs/p7h-h1-red-green-tuf.md` (`dc092e71`), and at the root of this branch `carry-over/p7h-h1-local/step-0-r2/` (`e70785be`). The Builder's delivery follows in `carry-over/p7h-h1-local/delivery/`; do not wait for it.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-60.md`.

## Context

H1 is rules and state only. No screen calls the five new commands yet; the buttons come with H2. That no control exists is not a finding.

The owner approved, verbatim: "Duyệt kế hoạch P7-H", and for the clarifications, three product files outside the first list and 55 existing test files, "Duyệt file và test H1".

Results at this head: Tester (cloud) gates 7/7, unit 6,318, full smoke 709/709 without a retry, first download 247,297 B (limit 250,000). GitHub CI is running. The long runs on TUF (500-seed bot, sameness, End Week, pace) are not finished.

## Checks

1. **Five commands:** `GO_OUT`, `ANSWER_MEETING`, `VISIT`, `ANSWER_HUSBAND`, `PERSUADE`. Every refusal leaves the session byte-identical, costs nothing and carries its own reason, never `EXECUTION_ERROR`, for every state that can be reached or imported: pending refusal, no action point, open meeting, open card, weeks off limits, visits used, no bed, roster full.
2. **End Week.** Effects read the closed week, expiry the new one. One card at most in a week; an unanswered card counts as Back off once; weeks off limits do not count toward the six; the order against the household, rivals, lip prints and scenes.
3. **Joining and leaving.** Her generated NPC is the same woman before and after joining (name, body, traits, meters). Joining, release, death, contract end with and without her husband, in the same or a later week, roster 99 and 100: the save loads, the roster proof holds, no one is counted twice (LAW-04).
4. **Validator.** The limits of clarification 12 in the core guard, Import and the detached rows. Is there a state that the game reaches and the validator refuses, or an edited save that passes and then breaks a command or End Week?
5. **Upgrades (LAW-06).** v14 to v21 to 22, with the recovery of old plans; `city` in a v21 save is refused in every place; the source text stays unchanged.
6. **Determinism (LAW-03).** Every roll has its own salt and depends on nothing that a refused command or a reload changes. A game without an outing plays as on `main`, including markets, attention, jealousy and neglect.
7. **Numbers and texts.** Each number of plan and spec stands in `npc-wander.json` and is validated; the rules read it from there. Texts match the plan.
8. **Other readers of the changed types.** Every place that reads the action log, `household.source`, departures, prices, reports or the Player's keys handles the new values: Letters, forecast, acquisition view, household attention, guard code.
9. **Tests and scope.** The 55 existing tests are as strict as before; the new tests fail when their rule is broken; only files of the approved lists.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
