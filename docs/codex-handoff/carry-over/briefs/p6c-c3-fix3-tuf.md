# Orchestrator release: P6-C PR C3 fix-3 (finding of TASK-44), RED and GREEN in one turn, SAME Builder thread "P6-C C3"

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF. PR: https://github.com/tanntran2000/Build-Settlement/pull/162

**Owner decision for this packet (AGENTS §4 HOLD answered).** The third review found a third variant of "a command is read more than once". Work stopped and Tân was asked, in Vietnamese, in the cloud session on 2026-12-24: "Anh cho sửa tận gốc C3, gồm đổi một dòng kiểm tra trong test cũ, không?" He answered, verbatim: "Sửa tận gốc C3". This releases the HOLD, allows fix-3 and covers the one changed assertion. No further question to him is needed for this packet.

**Why.** `docs/codex-handoff/reports/TASK-44.md`: fix-2 checks a copy of the command but hands the caller's own object to the city and post steps. Now everything gets the one copy, so no second read of the caller's object is left. Binding documents as in `p6c-c3-fix2-tuf.md`, plus Corrections 8 and 9 of the plan at `ffaa789704605fa26d13ae4c81915d4e7f0b7696` on `docs/p7-npc-design`.

## Files, under `docs/codex-handoff/carry-over/p6c-c3-local/fix-3/`, both made against `e82abda49006c22b8aae8a50ff0ef36e7ef86a7a`

- `p6c-c3-fix3-tests.patch`: 2 test files; two new tests (C3_F11, C3_F12) with one import and one helper, and the one approved change `toBe(raw)` → `toEqual(raw)` in `character-life-command.test.ts`. Tree with this patch alone: `cc1bda41076c4923620592321f3882498389f1c3`.
- `p6c-c3-fix3-product.patch`: 1 product file, `packages/simulation/src/character-life-command.ts` (+6 / −5). Tree with both: `cfd0fd1a3561db192dc678c1dc7c854ad5846f9d`.

Decide by Git trees, never by raw file hashes. Apply with `git apply --index`.

Measured in the cloud with the full draft: lint, typecheck and architecture exit 0; unit **5,714 of 5,714** in 237 files; End Week in alternating rounds not clearly different from `e82abda4`, same game result.

## Steps

1. Same worktree and branch `feat/p6c-c3`, clean, head `e82abda4`. Delivery folder: `<T3>/local-drafts/p6c-c3/fix-3/`.
2. **Step 0:** read both patches against the report. Another product file, or any changed existing assertion besides the one above, is a HOLD.
3. **RED:** apply the tests patch, check the tree, run only `npc-gift-command` and `character-life-command` in `packages/simulation/src/__tests__/`. Exactly **2 failed, 89 passed (91)**: C3_F11 and C3_F12. Typecheck passes.
4. Commit `test: P6-C C3 fix-3, one read of every command`.
5. **GREEN:** apply the product patch, check the tree, run the two files (**91 of 91**) and then gates 1–7 (unit **5,714** in 237 files).
6. Commit `fix: P6-C C3 one copy of a command for every step`. **Push at once** after the gates. Never force, never amend a pushed commit.
7. After the push, on an otherwise idle PC, run `end-week-timing.mjs` twice as before and send both files. The limit is a median below 50 ms for each case; it counts on TUF (Correction 8). A miss is a finding to report, not a reason to change code.
8. No browser run and no full smoke on TUF. Report and delivery files into `carry-over/p6c-c3-local/fix-3/delivery/`, without email addresses or secrets, without copies of plan, spec, AGENTS or patches.

A mistyped path, quote or option in your own helper scripts is not a HOLD: correct it, note it, go on. Any other failure is a HOLD. When you ask Tân something, ask in Vietnamese.
