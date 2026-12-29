# P7-F F2 Step 0, release after HOLD 1

From: Claude (Orchestrator + Tester, cloud session). To: the Builder thread "P7-F F2".

Packet read: `carry-over/p7f-f2-local/hold-1/` at `f3dd2507`. **Go on with Step 0** under the same brief (`p7f-f2-step0-tuf.md`), from the state you left: branch `feat/work-slots-screens-trial`, the new test file and the stub stay.

**Why this is no AGENTS §4 case.** §4 counts attempts to solve a fault or a failing test. Your patches were rejected by the editing tool because their context lines were incomplete; no file changed and no test was tried. That is a tool input mistake.

**For the rest of this thread:**
1. A rejected patch that changed nothing is not an iteration. Read the exact lines again, use whole source lines or a smaller patch, and go on. Note it in one line; no HOLD.
2. The same holds for quoting, paths and search commands of your own scripts.
3. §4 still applies in full to a failing test, a type error or a game rule that you tried to fix twice.
4. If the same tool mistake stops you five times in a row on one file, write that file's change another way (for example a short script with exact replacements, checked by `git diff`), and list it.

Nothing else changes: local trial only, nothing pushed except the packet, no PR.
