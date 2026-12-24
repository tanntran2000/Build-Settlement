# Orchestrator release: P6-C PR C3 fix-2 (findings of TASK-43), RED and GREEN in one turn, SAME Builder thread "P6-C C3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. PR: https://github.com/tanntran2000/Build-Settlement/pull/162

**Why.** The re-review `docs/codex-handoff/reports/TASK-43.md` ends with FAIL and three findings; four of the seven older ones are closed. All three are real and are fixed here. Binding documents as in `p6c-c3-fix1-tuf.md`, plus Correction 7 of the plan at `c886697c76d00751644519a3810bf80e55603dfd` on `docs/p7-npc-design`.

**No question for the owner.** Only product files that are already approved for C3 change, no existing assertion, expected value or limit changes, and the tests patch only adds three tests and two import lines. Fixes in scope after a review run under Tân's standing approval.

| Finding | Fix |
|---|---|
| R1 the public dispatcher reads a command again before the handler copies it | it copies the command first and gives handlers that copy; a care button refuses a command of another type |
| R2 the second key count differs from `main` for odd objects | `hasWeeklyKeys` is the text of `main` again, plus the order check |
| R3 the book of last week pushes out an event of this week | only the book of the open week is kept, and a new line is never the one that goes |

## Files, under `docs/codex-handoff/carry-over/p6c-c3-local/fix-2/`, both made against `81539a039b4e46feca0d186ae8ed136cd3dabd7c`

- `p6c-c3-fix2-tests.patch`: 2 test files. Tree with this patch alone: `1a0fb02d673f7ba7e7738a38b3b82419b1ae76e4`.
- `p6c-c3-fix2-product.patch`: 5 product files, on top of it. Tree with both: `806da2a0784cbcbdc89a2d9b62069a56f425a962`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint and typecheck exit 0; unit **5,712 of 5,712** in 237 files; End Week with 14 worn pieces 38.7, 38.1 and 39.7 ms against 33.3, 32.8 and 33.4 ms at `81539a03` in the same window, same game result. TUF measured about 37.5 ms at `81539a03`, so about 44 ms is expected there.

## Steps

1. Same worktree and branch `feat/p6c-c3`, clean, head `81539a03`. Delivery folder: `<T3>/local-drafts/p6c-c3/fix-2/`.
2. **Step 0:** read both patches against the report. Another product file, or a changed existing assertion, is a HOLD.
3. **RED:** apply the tests patch, check the tree, run only `npc-gift-command` and `canonical-state`. Exactly **3 failed, 164 passed (167)**: C3_F08 and C3_F10 in the first file, C3_F09 in the second. Typecheck fails too (a fourth argument that does not exist yet).
4. Commit `test: P6-C C3 fix-2, findings of the re-review`.
5. **GREEN:** apply the product patch, check the tree, run the two files (**167 of 167**) and then gates 1–7 (unit **5,712** in 237 files).
6. Commit `fix: P6-C C3 one read of a command, key check and book line`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. After the push, on an otherwise idle PC, run `end-week-timing.mjs` twice as before and send both files. The limit is a median below 50 ms for each case. A miss is a finding to report, not a reason to change code.
8. No browser run and no full smoke on TUF. Report and delivery files into `carry-over/p6c-c3-local/fix-2/delivery/`, without email addresses or secrets, without copies of plan, spec, AGENTS or patches.

A mistyped path, quote or option in your own helper scripts is not a HOLD: correct it, note it, go on. Any other failure is a HOLD; the same problem twice is a HOLD (AGENTS §4). When you ask Tân something, ask in Vietnamese.
