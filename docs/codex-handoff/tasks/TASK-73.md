# TASK-73 · review · PR #172 · P7-G G1: the rules of the bandit camp

- **Kind:** review, the official independent G4 review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/172, branch `feat/camp-rules`.
- **Commit to inspect:** `a4d0f55691c0b0b48cb0a9f82e8d44359d90ad2d`, tree `adc0324fcc3d323a202fc4ace5f859dc0d205933`: eleven commits, 166 files, +2,077 / −353.
- **Base:** `main` `1c407ef5fab1cb376277cdc62371ad4fa2e4dcab`.
- **Binding documents** on `docs/p7-npc-design` at `cd98444a466f39e80b8bf7890fdef89119718b5f`: plan `docs/superpowers/plans/2026-12-30-p7g-crime-chain.md` (Global Constraints, Review Focus, Tasks G1.1 to G1.5, "Clarifications after G1 Step 0" points 1 to 7); spec `docs/superpowers/specs/2026-12-30-p7g-crime-chain-design.md` v0.3. Where they differ, the clarifications win, then the plan.
- **Packets:** `carry-over/p7g-g1-local/step-0/` (every changed assertion of an existing test, the texts, the measurements) and `delivery/`.
- **Thread:** a new thread for this PR.
- **Time budget:** 40 min.
- **Output:** `docs/codex-handoff/reports/TASK-73.md`.

## Context

G1 of three. Bandits can take an NPC for ransom; the Player can pay, attack or leave her. This PR holds state, save upgrade (`tile-society-23` → `tile-society-24`), rules, two commands (`CAMP_GUARD`, `CAMP_ANSWER`) and the bot. There is no screen, and `NPC_CAMP.enabled` is false in the shipped data: a game started today must play exactly as on `main`. G2 adds treatment, calls and the leader's capture; G3 the screens and the switch. Do not report their absence.

The owner approved, verbatim: "Duyệt spec P7-G", "Duyệt kế hoạch P7-G", "A. Đổi sang ngược đãi", "Duyệt cả gói" and "Duyệt file và test G1" (files, changed existing tests, texts, one PR of about 2,300 lines, points 1 to 7).

## Checks

1. **Switched off.** With `enabled` false no path reads a random number, changes a figure or writes a report line that `main` does not. Saves of ruleset 23 upgrade to the same game; a ruleset 23 save that already holds `camp` or `raiders` is refused.
2. **She is taken.** Every open thing about her is closed: post and lead, training, scene, pending refusal, plan of a lover, Love Potion, carried items, gifts of a post, bed. No reference to an NPC who is away is left where a command or a screen can read it.
3. **Counting people.** Workers, garrison, soldiers out, workforce and population add up after a kidnap, a won and a lost attack, a raid in the same week, a closed or replaced Barracks and a fall of the city. Nobody is lost or counted twice.
4. **Rescue and ransom.** Chances and losses equal the table of the plan. A refused command changes nothing (LAW-04). Money and Food never go below 0. A ransom and a sale happen once.
5. **The hold.** Announced events run a week later; the hold and her Mood lane stay within their limits; what happens in the camp never touches Lust, Arousal, Sex-exp or the body record. Spec v0.3 has only plain mistreatment (beating, hunger, confinement, labour). Report it as P1 if any text, number or name says or implies more.
6. **Worn out.** `isWornOut` is the only place that decides it; no place that puts an NPC back to work was missed.
7. **The NPC who leads an attack** does no post or Mansion work that week but lives her ordinary week; she comes home or is held, never both.
8. **Saves.** Damaged `camp` and `raiders` data are refused with the stored text kept: an NPC in two lists, three held who have not joined, more soldiers out than there are, a wrong price, a wrong week, unknown keys.
9. **`"sideEffects": false`** in core, simulation, persistence and content: is there any module in them that works only by being imported, in the game, in the regression build or in Node?
10. **Tests and scope.** Existing tests changed only as in `step-0/changed-assertions.md`; the ordinary guard bot keeps every draw; new tests fail when their point is broken; no dependency or CI change; first download below 250,000 B.

The review is read-only on code. You may run unit tests, typecheck, lint, build and single browser specs; no full smoke. Report findings with `file:line`, severity, reproduction and fix. For a finding that `main` has too, say so. Please look for all of it in this round. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
