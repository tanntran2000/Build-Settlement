# Orchestrator release r4: E2b.2 RED, copy the r3 editor byte-exactly, then r3 steps 2–4

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E2b.2 Step 0". This release applies on top of `e2b2-red-tuf.md` (`85e5d43b`), `e2b2-red-tuf-r2.md` (`e6a541ff`) and `e2b2-red-tuf-r3.md` (`2ce50234`). Every rule in those briefs still holds, except where this release changes it. `R`, W, `<T3>` and `M` keep their meanings.

Owner (Tân), 2026-12-19, verbatim: "Duyệt gửi RED r4 E2b.2".

## HOLD r3 (relay `61cd99fe`)

- Step 1 of r3 was done. The r2 files are in `delivery/r2-hold/`, and the r2 HOLD is in `runner/released/`.
- Step 2 failed before any edit. The script copy used an inline `node -e`. PowerShell dropped its quotes, and the command exited 1 with a SyntaxError.
- The runner was then called anyway and exited 1 (`MODULE_NOT_FOUND`). Line 571 is unchanged. Typecheck, lint and RED did not run.
- Side effect: the relay mirrors `p7e-e2b2/`, so it removed the Orchestrator's `carry-over/p7e-e2b2-local/redfix-r3.cjs` from the mailbox. This release puts it back (same bytes as `2ce50234`).

This was an execution error, not a test result. It is the first attempt on the copy problem. If this release fails at the copy or the hash check, that is a HOLD to the owner (AGENTS.md §4).

## Steps

1. **Release.** Move `<T3>/local-drafts/p7e-e2b2/delivery/runner/HOLD.txt` to `<T3>/local-drafts/p7e-e2b2/delivery/runner/released/HOLD-e2b2-red-copy-r3.txt`. Move the r3 `RED-REPORT.md`, `README.md` and `SHA256SUMS.txt` from `<T3>/local-drafts/p7e-e2b2/delivery/` into `<T3>/local-drafts/p7e-e2b2/delivery/r3-hold/`. W must still be on `feat/p7e-e2b2-ntr-behaviour` at HEAD `000cf9744f44da28df01acddae0e29151889d37e`, with the 8 RED paths changed, nothing staged, and the LF-normalised `npc-ntr-data.test.ts` = `0acc9b0f…`. Any mismatch is a HOLD.
2. **Copy, byte-exact.** Write the script from git, not through a `node -e` or `python -c` string. From a checkout of this repository that has fetched `origin/docs/codex-handoff` (for example your main clone), run this one command exactly:

   ```text
   cmd /c "git show 2ce502341a3015301e9d181dce039f8238956e34:docs/codex-handoff/carry-over/p7e-e2b2-local/redfix-r3.cjs > C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\redfix-r3.cjs"
   ```

   `git show` of a blob prints the stored bytes with no line-ending conversion, and `cmd` redirection writes those bytes as they are. Do not use PowerShell `>` or `Out-File`: they re-encode the text.
3. **Hash check, before any runner call.** Run `(Get-FileHash -Algorithm SHA256 C:\Users\ADMIN\.t3\local-drafts\p7e-e2b2\redfix-r3.cjs).Hash`. It must be `BB088680A48063F583E5C96A8ECFDF9FEA4E1324F472D463C9986202C09E567B`. If the file is missing or the hash is anything else, stop: HOLD, and do not call the runner.
4. **Then r3 steps 2–4, unchanged.** That is `R run:e2b2-redfix-r3 -- node <T3>/local-drafts/p7e-e2b2/redfix-r3.cjs W`, then typecheck and lint with labels `run:e2b2-red-typecheck-r3` and `run:e2b2-red-lint-r3`, then `red:e2b2-red-r3`, size and the HOLD files.
   - Expected: the 84 intended cases fail at their target assertions, and every protected control passes, including C16_DATA_DIVISOR 1 and 100.
   - The report states the r1, r2 and r3 HOLDs and this release.
5. **Relay (T3 Claude on TUF).** Relay `p7e-e2b2/` to `carry-over/p7e-e2b2-local/` as before, but do not delete files that the Orchestrator put there (`redfix-r2.cjs`, `redfix-r3.cjs`). A file missing from the local folder is not a reason to remove it from the mailbox.

Do not add checks that this release does not list. No commit, no push.
