# TASK-70 · review · PR #171 · P7-F F2: the Barracks and all team screens

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/171, branch `feat/work-slots-screens`.
- **Commit to inspect:** `43dfb620c3aff27c9b2b1299ff56af4525931fea`, tree `4aff556a7df4233c63e5967fa792e2a6a213c43b`: 14 commits, 43 files, +941 / −138.
- **Base:** `main` `c1b2e54464e4045b6ee85da7afe7b9322218353f`.
- **Binding documents** on `docs/p7-npc-design` at `7afaf1c0165914746d8570b3b6cb12a8b47cba1f`: plan `docs/superpowers/plans/2026-12-28-p7f-work-slots-barracks.md` (Global Constraints, Review Focus, Decisions, "Clarifications after F2 Step 0" points 18 to 28, Tasks F2.0 to F2.2, Text); spec `docs/superpowers/specs/2026-12-28-p7f-work-slots-barracks-design.md`. Where they differ, the clarifications win, then the plan.
- **Packets:** `carry-over/p7f-f2-local/step-0/` and `delivery/`.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-70.md`.

## Context

F1 (#170) brought teams at work, `society.garrison` and its checks. This PR uses them: End Week trains volunteers in a Barracks that has a working lead, trained soldiers count for Security and save lives in a raid, and all screens for teams and the Barracks appear. The ruleset stays `tile-society-23`.

The owner approved, verbatim: "Duyệt kế hoạch P7-F" and "Duyệt file và test F2" (the changed existing tests of point 26, the files of point 27, the texts of point 24, one PR).

The Tester already knows two small screen points; judge their weight, do not only repeat them:
- `posts-view.ts` `barracksView` takes the reason from Planning, but the next volunteers from the preview of End Week. End Week settles a Love Potion and wages before it reads who works. In a rare week the card says "Training is paused" beside a right number of volunteers.
- `PostTeam.svelte:47`: a stale draft for a post that no longer exists shows an empty line until it is changed.

## Checks

1. **Training.** `garrison-week.ts`: order inside End Week, who may volunteer, the pace with a lead below and from Combat 70, a lead who changes or falls out, unpaid upkeep, several Barracks sharing few idle residents. The population is the same before and after. No path loses or creates a person.
2. **Raids and Security.** Who dies first, how many soldiers save, a raid without dead, the garrison steps and Drill. The random draws of a year equal `main`.
3. **Watch House.** An NPC guard without workers is not idle; exhausted, unpaid or closed it is. Does the crime row on screen equal what End Week then uses?
4. **Sameness.** Without an NPC in a Barracks or Watch House every week equals `main`.
5. **Screens against rules.** Numbers in the Work tab, the team card and the Barracks card equal `teamBonus` and End Week for every building type, also with rivals, an absent lead, a paused or unpaid building, a full post and a stale draft. No game rule is written a second time in the UI (LAW-02).
6. **The weekly preview** in the Barracks card runs once for a session, never changes the session, and never shows an old number after a command.
7. **Close and replace.** The question appears exactly when recruits or soldiers would be lost; Cancel and Escape change nothing; keyboard focus returns; a card that failed to load can be tried again and no command is lost or sent twice.
8. **Letters and report.** One line each for volunteers and new soldiers over all Barracks, one paused line, Security stays in the Captain's letter, new leads by name, old reports without the new fields still read.
9. **Tests and scope.** Existing tests changed only as in point 26 and `delivery/tables/test-changes.md`; the ordinary guard bot keeps every draw; new tests fail when their point is broken; no dependency or CI change; first download at most 2,000 B above F1.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
