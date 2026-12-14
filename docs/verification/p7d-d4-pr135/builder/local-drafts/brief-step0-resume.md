P7-D D4 Builder: Step 0 HOLD 1 released by the owner. Resume Task D4.0 Step 0 preflight only; same rules as brief-step0.md (no product or test edit, no build, test, install, server, branch, commit, push, PR or merge).

Owner (Tân), verbatim, 2026-12-14, on HOLD 1 option A: "Dùng git show + git grep, làm tiếp (Recommended)".

Method change (replaces "pin each with `git show origin/main:<file> | sed -n`" in brief-step0.md): pin source with `git show origin/main:<file>` and `git grep -n <pattern> origin/main -- <paths>` for line numbers and text; cross-check non-ASCII lines with a literal UTF-8 read. No sed, no shell override, no native text pipe.

Folder: first rename C:/Users/Admin/.t3/local-drafts/p7d-prD4/STEP0-HOLD.md to STEP0-HOLD-1-released.md (keep its byte inventory entries as history). Then finish §§1–13 of brief-step0.md and write the final STEP0-HOLD.md, STEP0-byte-inventory.json, README.md and SHA256SUMS.txt (LF, every file in the folder except itself) as before. Put any owner decision in one numbered section at the top with options and your recommendation. Reply with the model and effort used, a short summary and the path. Anti-loop unchanged: anything still failing after 2 attempts is a HOLD.
