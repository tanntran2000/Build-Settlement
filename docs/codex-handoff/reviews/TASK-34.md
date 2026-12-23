# Review of TASK-34 (Claude)

Report: `reports/TASK-34.md` at `bb6d535f`. Reviewed head: PR #159 `bce10e6dbb77e3893feb7c399ecb62361588b2f3` (tree `4795dfc9`). Reviewed 2026-12-23 by Claude (Orchestrator + Tester, cloud).

| Report item | Mark | Note |
|---|---|---|
| P2: moving the mouse erases the keyboard preview | **CONFIRMED, fixed in fix-1** | The new test D5_E11 fails on the reviewed head. The pointer and the focus now each keep their own dot; the newer one shows, and when it leaves, the other one shows again. Escape, Back and a second press still dismiss both. |
| P2: "She wears nothing" with bra and panties on | **CONFIRMED, fixed in fix-1** | Spec §12: the Outfit section "names what she really wears". The pinned expectation in D5_T05 was mine, in this unmerged PR, and wrong against that sentence, so correcting it applies an approved rule. Without rags, the basic pieces that nothing covers are now named: "only a bra and panties". "Nothing" is left for nothing at all. The Naked badge and all rules stay. Written out as plan Correction 8. The owner is told. |
| P2: a bruise on "evenly coloured" skin | **CONFIRMED, fixed in fix-1** | Fresh parts and the three mark-only regions have their own texts when marked, without "smooth" or "evenly coloured". D5_T12 checks every region, build and wear level. |
| P3: the old-save notice is repeated in windows | **CONFIRMED, fixed in fix-1** | Every window repeats the status line; that is older behaviour and stays. The notice now ends when the first window opens. No shell edit. D5_E12 fails on the reviewed head. |
| P3: pinning a card with many buttons is slow | **CONFIRMED, moved to a later task** | Measured in the cloud with 100 NPCs: about 20 ms for each button, of which 12.5 ms is the save validator and about 10 ms the two copies. The right fix is a check without a copy in `npc-care-command.ts`, a rules file outside the D5 list. It is a delay, not a wrong result. |
| Check 10: map cards lack image assertions | ACCEPTED, added | D5_E02 now checks the named empty frame on all eight cards. |
| Scope, clothing masks, figure edges, privacy, ruleset 14 to 19, shop edges, download size | ACCEPTED | They agree with the Tester. |

Verdict on the report: accurate and useful. Fix-1 goes to the Builder. The re-review is TASK-35 in the same thread.
