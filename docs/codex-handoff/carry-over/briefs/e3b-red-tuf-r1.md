# Orchestrator release E3b r1: the exact r4 oracle repair, then baseline and RED

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread "P7-E E3 Step 0". This release applies on top of `e3b-step0-red-tuf.md` (`9724030a`); every rule there still holds except where this release changes it.

This release runs under the owner's standing approval (mailbox v1.6), verbatim: "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy". It is a tooling fix, with no product or test change.

## HOLD (relay `684a29fa`)

- Your Step 0 check is accepted. The allowlist has 15 paths, all in the E3 union, the estimate is about 650 lines, and no owner decision is needed.
- The oracle repair failed because only `git -c core.autocrlf=false checkout -- O` ran. Git considers the CRLF working file clean, so checkout does not rewrite it.
- The approved r4 method (`e2b1-green-tuf-r4.md`, also used in E3a) first removes the working copy of the oracle, then checks it out with `core.autocrlf=false`. It needs both commands. My brief said "as in E3a" without spelling them out; my miss.
- The out-of-order `npm ci` is noted. It installed into the new worktree and changed no tracked file, so no action is needed.

## Steps

1. **Release.** Move `<delivery>/runner/HOLD.txt` to `<delivery>/runner/released/HOLD-e3b-oracle-eol.txt`. Move `RED-REPORT.md`, `RED-RESULTS.json`, `RED.patch` and `RED-EDIT.json` into `<delivery>/setup-hold-1/`.
2. **Check.** In W (`<T3>/worktrees/Build-Settlement/p7e-e3b`):
   - HEAD `2fdff220…`, tree `94f8968b…`, branch `feat/p7e-e3b-ntr-consent-body`;
   - `git status --porcelain` empty;
   - `git ls-files --eol O` shows `i/lf w/crlf`.

   Here O = `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json`. Anything else is a HOLD.
3. **Repair (r4 method).** Run these two commands directly, one at a time, in PowerShell. No `.ps1`.
   - `Remove-Item -LiteralPath (Join-Path W O)`
   - `git -C W -c core.autocrlf=false checkout -- O`

   This removes only the working copy of a tracked file, which the second command restores at once from its committed LF blob. It was owner-approved as the r4 method.
4. **Verify.**
   - `git ls-files --eol O` shows `w/lf`.
   - The SHA-256 of W/O is `010BB061277F8E605B58BE59C5A67B2F909A307BBE10A7A092E4956382070834`.
   - `git status --porcelain` is empty, and HEAD is still `2fdff220…`.

   Record each command, its output and exit code in `<delivery>/runner/e3b-oracle-repair.txt`. Any mismatch is a HOLD.
5. **Continue** with step 4 (baseline and RED) and step 5 (HOLD and relay) of `e3b-step0-red-tuf.md`, unchanged. Your `STEP0-CHECK.md` and `allowlist.json` stand. The worktree and `npm ci` are already in place; do not re-install unless the baseline shows a missing module.

Anti-loop: this is the first repair attempt in E3b. A second failure on the oracle is a HOLD to the owner.
