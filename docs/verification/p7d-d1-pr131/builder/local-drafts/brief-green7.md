P7-D D1 Builder: release of HOLD 6 (run:green-c7-record-pin, PowerShell ParserError, no file changed), then finish GREEN, gates, smoke and push.

Claude confirmed no file changed: character-life-session.test.ts:308 still reads `expect(before).toHaveLength(7);`. The runner log shows the -Command string lost its quotes (`$p=C:/Users/...` unquoted).

Owner (Tân), verbatim: "Thử lại bằng cách khác (Recommended)". Runner HOLD released by Claude: HOLD.txt renamed HOLD-6-c7-edit-released.txt. Same runner and config; labels never reused.

1. Apply the Correction 7 edit (line 308, `toHaveLength(7)` → `toHaveLength(8)`, nothing else; CR count and no BOM kept) by a different method: the same method that worked for run:green-c5-clc-fields, or your own file-edit tool, never a quoted string passed through PowerShell -Command. Record the method and the diff in GREEN-REPORT.md. If this edit fails again: HOLD.
2. RUN run:green-ex-ui-character-life-session-2 -- npx vitest run packages/ui/src/__tests__/character-life-session.test.ts
3. Continue: run:green-build -- npm run build; the four e2e specs (one run: label each); run:green-typecheck; run:green-unit (npm test); commit:d1-2 (body adds the Correction 3–7 quotes and this one); quiet:d1, gates:d1, smoke:d1, push:d1 d1 d1; GREEN-REPORT.md.

No retry, no `git stash`, never weaken or skip a test. Do not open the PR. Reply with the model and effort used, the phase table, unit, architecture and smoke totals and the pushed remote head (or the HOLD).
