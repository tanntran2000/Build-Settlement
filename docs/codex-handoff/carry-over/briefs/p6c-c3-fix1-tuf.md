# Orchestrator release: P6-C PR C3 fix-1 (findings of TASK-42), RED and GREEN in one turn, SAME Builder thread "P6-C C3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. PR: https://github.com/tanntran2000/Build-Settlement/pull/162

**Why.** The review `docs/codex-handoff/reports/TASK-42.md` ends with FAIL and seven findings. The Orchestrator checked each one in the code; all seven are real and are fixed here. Binding documents as in `p6c-c3-tuf.md`, plus Correction 6 of the plan at `b9a9f92d6288e3ce044dbd75e4965e95713c6951` on `docs/p7-npc-design`.

**Owner approval for this packet (Tân, 2026-12-24), verbatim:** "Duyệt thêm 3 file", given to the question whether C3 fix-1 may use three more product files: `packages/simulation/src/npc-life-week.ts`, `packages/simulation/src/npc-ntr-week.ts` and `packages/core/src/character/validate.ts`. No further question to him is needed. No existing assertion, expected value or limit changes; the tests patch only adds seven tests and one import name.

| Finding | Fix |
|---|---|
| F1 Love reaches the post of the closing week | `settleLove` works on the opening session, before wages, posts and everything else |
| F2 the faster key check accepts an answer that changes | the keys are counted, and for an ordered check compared, in further looks again |
| F3 a command is read twice; a getter runs | `plainFields` copies the plain data once; button and command use the copy |
| F4 a button misses a number that cannot be counted | `countable` checks the revision, the item number and the last week |
| F5 `condom: undefined` counts as no condom | it is a missing condom: `NO_CONDOM` |
| F6 the book line leaves the history | `addRecent` keeps the book of this week until End Week has read it; every writer uses it |
| F7 a save can hold a condom that does not exist yet | the save check refuses it |

## Files, under `docs/codex-handoff/carry-over/p6c-c3-local/fix-1/`, both made against `3557d60a5d36a8edce3823d46c26b86d5dfb43a0`

- `p6c-c3-fix1-tests.patch`: 2 test files. Tree with this patch alone: `891919873cd83dace44430c7b9a304f915597170`.
- `p6c-c3-fix1-product.patch`: 10 product files, on top of it. Tree with both: `bf41881160fa034bc040d7e4b232e91a252015ec`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint and typecheck exit 0; unit **5,709 of 5,709** in 237 files; End Week with 14 worn pieces 45.4, 48.7 and 46.7 ms against 43.0, 39.3 and 37.6 ms at `3557d60a` in the same window, same game result. TUF measured about 35 ms at `3557d60a`, so about 41 ms is expected there.

## Steps

1. Same worktree and branch `feat/p6c-c3`, clean, head `3557d60a`. Delivery folder: `<T3>/local-drafts/p6c-c3/fix-1/`.
2. **Step 0:** read both patches against the report. Another product file, or a changed existing assertion, is a HOLD.
3. **RED:** apply the tests patch, check the tree, run only `npc-gift-command` and `canonical-state`. Exactly **7 failed, 157 passed (164)**: C3_F01 and C3_F03 to C3_F07 in the first file, C3_F02 in the second. Typecheck fails too (`addRecent` does not exist yet).
4. Commit `test: P6-C C3 fix-1, findings of the review`.
5. **GREEN:** apply the product patch, check the tree, run the two files (**164 of 164**) and then gates 1–7 (unit **5,709** in 237 files).
6. Commit `fix: P6-C C3 love, commands, book line and condom checks`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. After the push, on an otherwise idle PC, run `end-week-timing.mjs` twice as before and send both files. The limit is a median below 50 ms for each case. A miss is a finding to report, not a reason to change code.
8. No browser run and no full smoke on TUF. Report and delivery files into `carry-over/p6c-c3-local/fix-1/delivery/`, without email addresses or secrets. The copies of plan, spec, AGENTS and patches are not needed again.

A mistyped path, quote or option in your own helper scripts is not a HOLD: correct it, note it, go on. Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). When you ask Tân something, ask in Vietnamese.
