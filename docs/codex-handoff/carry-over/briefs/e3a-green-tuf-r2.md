# Orchestrator release GREEN r2: E3a, clear an EOL-only status after the timing switch, then finish step 5 and steps 6–9

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E3 Step 0". This release applies on top of `e3a-green-tuf.md` (`cdce6ba5`) and r1 (`41862c03`); every rule there still holds except where this release changes it.

Under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". No product, test, assertion or threshold change.

## HOLD (relay `59edc114`)

What is already done:
- GREEN r1 passes: 137 / 137, typecheck 0, lint 0.
- Commit `32946978d08775abaab7c7f78ecbf21d258c4e71`, tree `94f8968bf71bfd3d7ce5ca95e748078d98d964fa`: 18 paths, 603 changed lines.
- Base quiet passed in round 1, and base timing passed. Medians: S1 20.736, S12 25.996, B 25.016 ms.

What failed:
- `timing-worktree.cjs candidate` switched back to the candidate and restored the saved working bytes.
- Its final clean-status assertion then failed. Git showed ` M` for the three new files (`npc-ntr-command.test.ts`, `npc-ntr-hooks.test.ts`, `npc-ntr-command.ts`), while `git diff --stat` printed no content diff, only the "LF will be replaced by CRLF" warning.

Orchestrator reading:
- The three new files were committed from LF working files. `core.autocrlf=true` checks them out as CRLF, and the helper then wrote the LF snapshot back.
- Git's index stat no longer matches, so `status` lists them, but their normalised content equals the committed blobs.
- This is index and EOL state only. Nothing is lost: the committed blobs are the tested artifact.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3a-timing-eol.txt`. Move the current `GREEN-REPORT.md` to `<delivery>/green-hold-2/`.
2. **Check.** In W:
   - HEAD must be `32946978…` and the branch `feat/p7e-e3a-ntr-commands`;
   - `git diff --stat` must print no content diff (warnings are fine);
   - `git diff --cached --stat` must be empty.

   Anything else is a HOLD.
3. **Clear the EOL-only status.**
   - Run `git -C W update-index --refresh`, then `git -C W status --porcelain`.
   - If the three paths still show ` M`, run `git -C W checkout -- packages/simulation/src/__tests__/npc-ntr-command.test.ts packages/simulation/src/__tests__/npc-ntr-hooks.test.ts packages/simulation/src/npc-ntr-command.ts`. This writes the committed blobs back with Git's own EOL, and their content is identical (step 2).
   - Then `git -C W status --porcelain` must be empty, HEAD `32946978…`, and tree `94f8968b…`. Anything else is a HOLD.
   - Record each command, its output and exit code in `<delivery>/runner/e3a-eol-clear.txt`.
4. **Finish step 5.** Re-run the candidate preparation exactly once:

   ```text
   R run:e3a-timing-candidate-prepare-r2 -- node <T3>/local-drafts/p7e-e3a/timing-worktree.cjs candidate W 32946978d08775abaab7c7f78ecbf21d258c4e71
   ```

   It failed before only at its final clean assertion.
   - If it fails again on the same three EOL-only paths, apply step 3 once more and continue. The status is cosmetic, and the measured code is the committed tree.
   - Any other failure is a HOLD.

   Then run candidate quiet and candidate timing exactly as `e3a-green-tuf.md` step 5 says:
   - quiet;
   - `P7E_E2_MEASURE_CANDIDATE = <delivery>/e3a-timing.json`;
   - `P7E_E2_EXPECT_HEAD = 32946978…`;
   - the `across60` command;
   - one rerun allowed.
5. **Continue** with steps 6–9 of `e3a-green-tuf.md`, unchanged: gates, smoke and size, push `feat/p7e-e3a-ntr-commands` with no force, then relay and report.

Note for later releases: do not write LF bytes back over files that Git checks out as CRLF. Let checkout produce the working bytes, and compare committed blob ids, not working bytes.

Anti-loop: this is the first fix for this issue. Any different failure is a HOLD with the exact output.
