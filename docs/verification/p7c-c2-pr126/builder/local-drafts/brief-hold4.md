P7-C C2 Builder: release of C2 HOLD 4 (society-stock-integrity.test.ts:134, stale whole-NPC oracle).

Owner (Tân), verbatim, 2026-12-09: "Thêm file vào phạm vi, sửa 1 dòng (Recommended)". The option he chose reads: Claude adds the file to the runner allowlist; the Builder adds exactly the line `interaction: { ...npc.interaction, weeksNeglected: npc.interaction.weeksNeglected + 1 },` to the expectation, keeping the whole-NPC equality; then re-runs the full unit suite, typecheck and commits C2.2; if any other existing test fails for the same reason, HOLD again.

Runner config changed by Claude: allowlist now 17 paths (added packages/simulation/src/__tests__/society-stock-integrity.test.ts). New config SHA-256 f7c293a18168259c9dbe26113c174d068a6fb0d5584bb17c3565bc2d3cdcf849 (the old one is kept as runner-config-before-hold4.json). Check it first.

1. Rename the runner's HOLD.txt to HOLD-<n>-unit-all-released.txt (next free number).
2. Apply exactly your proposed one-line addition at society-stock-integrity.test.ts (after the `household` override line in that oracle). Nothing else; keep the file's line endings. Record the before/after SHA-256 and the diff in GREEN-REPORT.md with this quote.
3. Under new labels: run that file, then `npm test`, typecheck, `commit:c2-2` (message `feat(simulation): interaction week, requests and jealousy`; body mentions the routing fix and this oracle line with both quotes), status, log, GREEN-REPORT.md, HOLD for Claude's diff review. Same rules.
