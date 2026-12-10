P7-C C2 Builder: release of Step 0 HOLD 1 (unchecked-path read). Still Task C2.0 Step 0 only: read-only, no product or test edit, no commit, push, PR or merge.

Owner (Tân), verbatim, 2026-12-09: "Làm tiếp Step 0 (Recommended)". The option he chose reads: release the HOLD; the Builder finishes the remaining inventory, checks every path exists before reading it, stays read-only; the current files stay as the record.

1. Your partial packet is kept as STEP0-HOLD-1-partial.md in the same folder (Claude's copy). Do not edit that copy.
2. Before reading any path that may not exist, check it with `Test-Path` or `git ls-files`; read only if it exists. Any other tool error of your own is a new HOLD.
3. Finish every open item of brief-step0.md (same folder, same binding plan 74e9807 and spec 75bee8f): complete §6 (cross-step matrix), §13 (byte inventory, before → after), §14 (files outside the PR C2 allowlist), §15 (exact RED tests with predicted failures on 95b4a54, including the Correction 4 item 1 case), and re-check §1–§12 where you stopped.
4. Then HOLD once: rewrite STEP0-HOLD.md as the complete packet (owner decisions in one numbered section at the top, options and your recommendation), STEP0-byte-inventory.json complete, README.md, and SHA256SUMS.txt (LF, every file in the folder except itself and except builder-*-reply.txt files the launcher holds open; list those as UNHASHED).
5. Reply with model and effort, a short summary and the path.
