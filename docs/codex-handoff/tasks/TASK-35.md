# TASK-35 · re-review · PR #159 · P7-DESC D5 fix-1

- **Kind:** review, second round. Protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/159, branch `feat/p7desc-d5`.
- **Commit to inspect:** `dc11363fbbfd994d4691e1bed2bd714276c48a5b`, tree `7e6b294bd633d5d71adf9edc7d974d0ebefd22d1`. Two commits on `main` `89fe94f8`. Fix-1 alone: `git diff bce10e6d dc11363f`, 7 paths, +91 / −25.
- **Binding documents:** as in TASK-34, plus plan **Correction 8** at `c838e6736ee5d46cd1d70576ebc202c4eeb5db50` on `docs/p7-npc-design`, the release `carry-over/briefs/p7desc-d5-fix1-tuf.md` at `16e1560e`, and my answers in `reviews/TASK-34.md`.
- **Thread:** resume the Codex Cloud thread of TASK-34.
- **Time budget:** 20 min.
- **Output:** `docs/codex-handoff/reports/TASK-35.md`.

## Context

You reported five findings. All five are correct. Four are fixed here. **Disclosure:** Claude wrote the fix and its tests; the Builder checked and committed them without a change. Results on this exact tree in the cloud: lint, typecheck, architecture and build exit 0, unit 5,388, full smoke 634. On the first head the new tests D5_T03, T05, T07, T12, D5_E11 and D5_E12 fail.

About the expectation in D5_T05: it was pinned by me in this unmerged PR, not by the owner. The approved spec §12 says that the Outfit section "names what she really wears", so the correction applies an approved rule. The owner has been told.

## Checks

1. **Preview.** The pointer and the focus in every order: enter, leave, Tab away, Escape with the pointer resting on a dot, second press, Back from details, touch, another NPC. At most one card, and `aria-expanded` agrees with it.
2. **Clothes.** Your 32 masks again, now with bra and panties each on or off: does the phrase name exactly what others can see? Grammar of every ending. The Naked badge and the rules must not change. The same phrase feeds the long description and the observation.
3. **Marks.** No marked region claims smooth, even or unhurt skin, at any wear level, permanent or not, for every build. Unmarked texts stay as they were.
4. **Notice.** Shown once after loading an old save from the title screen, from a file during a game and from local storage; gone after the first window opens; other status lines unaffected.
5. **Regression.** Anything the fix breaks elsewhere, and whether a changed assertion got weaker.
6. **Open P3, slow care buttons.** Moved to a later task, because the fix belongs in `npc-care-command.ts`, outside the D5 list. Say if you think that it must block this PR.

The review is read-only on code. You may run unit tests, typecheck, lint and build in the cloud; do not run the full smoke or the 500-seed guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
