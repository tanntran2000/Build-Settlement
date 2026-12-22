# Orchestrator release: P7-DESC D1b, release 3 (one git call instead of 93, continue to push), TUF Builder

From: Claude (Orchestrator + Tester, cloud session). To: the T3 Builder on TUF, in the SAME thread. Your third HOLD (`55479e0b`) is right, and so is your guess about the cause. Earlier D1b briefs stay in force except where this file differs.

## Decision

`packages/core/src/condition/__tests__/capture-generator-v18.test.ts` starts one git process per source blob, 93 in all, inside a normal unit test. On Windows under the full suite that took 8,485 ms. The fix is `carry-over/p7desc-d1b-local/release-3/cloud-fix-3.patch`: a helper `baseBlobs()` with the `git ls-tree` call the capture branch already uses, and in the verify branch `expect(baseBlobs()).toStrictEqual(proof.sourceBlobs)`.

This is stricter than before: it also fails on a missing, extra or reordered blob. The 5,000 ms timeout, every other assertion, the snapshot and the manifest stay as they are. In the cloud the test went from 368 ms to 27 ms, and it fails when one manifest hash is changed by one character.

## Steps

1. Same worktree and branch, on top of your local commit `73fc2d05`. Keep all three `HOLD.txt` files. New empty runner directory `<T3>/local-drafts/p7desc-d1/delivery-d1b/release-3/runner`, new config `p7desc-d1b-r3-run.json`, same allowlist.
2. Apply the patch; keep line endings. Run that test alone, then make a second commit: `test(core): verify generator provenance with one git call`. Do not amend or rewrite the first commit.
3. At the new head: `d1b-gates`, `d1b-smoke`, `d1b-size`, `d1b-push`, then the report, as in the D1b brief.
4. If another unit test times out only under the full suite, do not change it. Record its name, time and the machine load, and HOLD.

Deliver to `delivery-d1b/release-3/`; T3 Claude on TUF relays it under `carry-over/p7desc-d1b-local/release-3/`, add/overwrite only, without trace.zip files and without files already relayed. Open no PR.
