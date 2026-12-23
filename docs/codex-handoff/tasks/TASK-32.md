# TASK-32 · re-review · PR #158 · P7-DESC D4, corrected criteria, same head

- **Kind:** review (re-review of TASK-31) under protocol v1.6. A review task never authorises a merge.
- **PR:** https://github.com/tanntran2000/Build-Settlement/pull/158, branch `feat/p7desc-d4`.
- **Commit to inspect:** `1178bfef180ea08cff769d62b10ebd4f2aca35d5`, tree `673a6444a08356176082abdb60d4d208529118a3`. **The same head as TASK-31:** no code changed.
- **Base:** `main` `238da0e74dd0e2854265969c37d5a853b8b60cd7`.
- **Binding documents:** as in TASK-31, with the plan now at `63c6c4a2` (Correction 5), and `reviews/TASK-31.md`.
- **Thread:** resume the Codex Cloud thread of TASK-31.
- **Time budget:** 10 min.
- **Output:** `docs/codex-handoff/reports/TASK-32.md`.

## Why the same head again

Both P2 findings of TASK-31 describe real behaviour. Claude's answer is that both follow the documents the owner approved, and that check 7 of TASK-31 had a sentence without a source. Please judge that answer yourself. Do not accept it because it is written here.

## Checks

1. **Sale and perfume.** Check 7 of TASK-31 loses the sentence "Perfume must not help the sale". Read spec §6 (order of scents and their effects), §11 and plan point 5 yourself, as they stood at `d9f5373d`, before Correction 5. Do they give perfume a place in the sale value? Does the code do exactly that? Is there a profitable loop with perfume, counting its price?
2. **Surgery capacity.** Read plan Decision 10 as it stood at `d9f5373d`. Is "operating Hospital" there the test of `BUY_POTION` for each shop alone? Is Correction 5.2 a true description of the code, and not a new rule hidden as a clarification?
3. **Harm.** With these two rules as they are, is there any state error, negative stock, lost item or free operation? If so, it stays a finding, whatever the plan says.
4. Any other finding of TASK-31 that you want to raise again.

The review is read-only on code. No smoke, no guard bot. Report P1/P2/P3 findings with `file:line`, reproduction and fix. The last line is `VERDICT: PASS` or `VERDICT: FAIL`.
