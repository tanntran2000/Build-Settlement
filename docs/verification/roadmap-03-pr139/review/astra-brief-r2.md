Round 2, ROADMAP-03 PR #139. Read-only, as before.

The new head is 049f96e55c7ebd44022f12bbc84a897c5e97255a (tree 04e68e3ad1d91b64b61806fbf0f93da8b506e590). It is one commit on top of a597dbb, changing one line in each of the two files.
- **P2 fix.** Done row 16 now reads: "...hidden truths (secrets); intents, bonds, arc and secret on the NPC sheet, the lord road trait on the Player profile".
- **P3 fix.** The handoff source is fixed first, on origin/docs/codex-orchestrator-handoff at 3d0005a: "Four smoke runs failed across A1 heads, with five failed test cases in total, none in a test A1 touches:". The entry was then recopied, so the nine inserted entries should again be byte-identical to the handoff branch at 3d0005a.

Please check:
1. Both fixes are correct.
2. The byte-identity still holds at 3d0005a.
3. Nothing else changed: `git diff a597dbb 049f96e`.

Report findings as before and end with a PASS or FAIL verdict line.
