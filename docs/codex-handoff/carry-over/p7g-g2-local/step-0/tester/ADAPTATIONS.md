# G1 Tester scripts on G2

Source: docs/p7-npc-design at 91b95c2aa97b6c154812b801161af22a8675acb0, docs/verification/p7g-g1-pr172/tester/random/. Originals are unchanged UTF-8 copies.

- Shared engine wrapper passes preparedCamp=true to the existing bot command generator, adding all G2 commands. The ordinary product bot is unchanged.
- Whole-save sweep independently probes KEEP_INSIDE, ADMIT_NPC, ANSWER_CALL and all ANSWER_LEADER choices on each loaded Planning state before its original continuation.
- Graft/starve artificial captures occur only with a free leader. G2 capture/quiet periods are no longer valid manual kidnapping fixtures. Original corruption/load/continuation checks stay.
- Starve imports the shared portable wrapper instead of its old fixed f19on name. LEADER RESTED remains in the original checks and is reported separately as the brief's known wrong expectation.

Supplementary G2 state matrix covers real returned/patient/call/caught/quiet states and new commands; these are not present in every G1 starting fixture.
