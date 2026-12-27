# TASK-61 · review · PR #168 · P7-H H1 after fix-1

- **Kind:** review, the official independent G4 re-review under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/168, branch `feat/wander-rules`.
- **Commit to inspect:** `3ffe95ff7a89430a49a8ae37afc4b997b6af9800`, tree `3a1edcac3b526b8613ec2fd2389e05019bfa15f9`: two commits on the head of TASK-60 (`6db86a58`), 7 product files, 9 test and support files of this PR.
- **Base:** `main` `b8a2b5a38ed1a0c9625798bfe205a02992ff04a3`.
- **Binding documents** on `docs/p7-npc-design` at `879492f0df7311ec79004e39db32e6c4dbcd78a6`: the plan, now with "Clarifications after TASK-60" (points 19 to 23); the spec as before.
- **Answer to your findings:** `docs/codex-handoff/reviews/TASK-60.md`. **Release:** `docs/codex-handoff/carry-over/briefs/p7h-h1-fix-1-tuf.md` and `p7h-h1-fix-1-r2-tuf.md`. **HOLD packet and delivery:** `carry-over/p7h-h1-local/fix-1/` at the root of this branch; do not wait for later additions.
- **Thread:** the same thread as TASK-60.
- **Time budget:** 25 min.
- **Output:** `docs/codex-handoff/reports/TASK-61.md`.

## What was decided

- Findings 1 to 4: confirmed, fixed in the guards of the session, Import and the detached rows (`hasWanderLogProof`, point 19).
- Finding 5: cards count for each woman (point 20). The sentence in TASK-60 was loose. A test pins two cards in one week.
- Findings 6 and 7: fixed (points 21 and 22).
- A log of another week than the city stays accepted, as on `main` (point 23): refusing it in a trial broke about 110 more tests, nearly all of them older tests outside this PR. An outing there is refused without a change to the state.

Results at this head: Tester (cloud) gates 7/7, unit 6,434, full smoke 709/709 without a retry; Builder (TUF) gates 7/7, 40 bot games without a violation, End Week 25.2 ms beside 25.3 ms on `main`, first download 248,436 B (limit 250,000). GitHub CI is running.

## Checks

1. Your reproductions of findings 1 to 4, 6 and 7 at this head, on all three readers.
2. Does the new guard refuse a state that normal play reaches? Think of joining, release, death and contract end in the week of the meeting, 99 and 100 residents, an open meeting beside three visits, Next Week, and saves of this version made in the middle of a week.
3. Is there an edited save left that is accepted and then ends in `EXECUTION_ERROR` for one of the five commands or End Week? In the cloud a fuzz (`carry-over/briefs/p7h-h1-fuzz.test.ts.txt`) found none in 19,870 commands on 2,837 accepted saves at this head, and all your kinds at the head before.
4. Upgrades: does `hasCityReference` refuse a legitimate old save? Is the cost on a large save acceptable?
5. The changed starting states in the new tests: no assertion weaker, none removed.
6. The rest of TASK-60 only where fix-1 touches it.

The review is read-only on code. You may run unit tests, typecheck, lint and build; no full smoke and no 500-seed guard bot. Report findings with `file:line`, severity, reproduction and fix; say whether normal play reaches it and whether `main` has it too. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
