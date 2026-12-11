P7-C C3 Builder: release of the RED HOLD, then GREEN (Task C3.1 Steps 3–4) and C3.2 gates.

Claude's dry-run at base b4f9e6e (your RED files in place, nothing else changed): npc-actions-view.test.ts 30 failed / 2 passed. 16× "NPC actions view is required", 7× "NPC request view is required", 3× "interactionReportGroups export is required", 3 sheet-field failures, and A016 at the codec (affection 60.5 is not an integer since C1, core/src/world/npc.ts:75). Your e2e log: 24/24 failing on missing UI; nav 4 expected About failures / 12 controls. Typecheck clean. Base first download 198,142 B (headroom 1,858 B).

Owner (Tân), verbatim, 2026-12-10: "Sửa A016 + viết lại report, rồi GREEN (Recommended)". The option he chose reads: A016 uses an integer value (61) and is renamed "keeps imported values and random streams untouched"; every other assertion unchanged; re-run to see it fail at "NPC actions view is required". The Builder rewrites RED-REPORT from the runner logs (no other test re-run), then starts GREEN.

Same runner and config (SHA-256 bff3925e3e4411822c9df9713888cb94101f6772355e26e508cb967a79844f44, 18 paths). Labels never reused.
PowerShell note: never assign to automatic variables ($error, $input, $args, $_, $host, $matches …); use names like $msg. Evidence written in parts, each command under about 8 KB.

1. Rename the partial report to delivery/RED-REPORT-partial.md (keep it). Write a new delivery/RED-REPORT.md from the existing runner logs: base first download; every A/E/nav row with predicted vs observed first failure and match; the nav edit diff and after-hash; file SHA-256; phases with exits. Mark A016 "mismatch (fixture not integer), fixed per owner".
2. A016 only: affection 60.5 → 61, test name → "keeps imported values and random streams untouched"; nothing else in the file. RUN red:red-view-2 -- npx vitest run packages/ui/src/__tests__/npc-actions-view.test.ts → expect 30 failed / 2 passed with A016 now at "NPC actions view is required". Append the result to RED-REPORT.md.
3. GREEN per Step 0 §§1–12 and Correction 10 (18 paths only). The two simulation files get behaviour-preserving guard exports only; dispatchers call the same guards; no math, roll, effect, error-precedence or save change. UI dispatches commands only. Focus continuations: exact saved-element equality, no body exception. No BOM/CR changes in touched files.
4. RUN run:green-build -- npm run build ; RUN run:green-first-download -- npx playwright test tests/e2e/first-download.spec.ts --reporter=line (must pass under 200,000 B; record gzip and delta from 198,142 B). If over budget: HOLD with the measured breakdown, do not move other code.
5. RUN run: the view unit file, npc-actions.spec.ts, character-life-navigation-accessibility.spec.ts, npc-sheet.spec.ts, household.spec.ts, ledger.spec.ts, the simulation tests for npc-interaction (consent, week, simple) and household-week; typecheck; npm test. All must pass.
6. `commit:c3-1`, message `feat(ui): npc actions panel, refusal and request cards`, body with every owner quote of Correction 10 and this brief. Write delivery/runner/tested-head.json (head, tree, base b4f9e6e, branch).
7. Then quiet, gates, smoke, push at that head (as in C2). Any failing phase is a HOLD; no retry; no `git stash`; never weaken or skip a test.
8. GREEN-REPORT.md: diff stat per file, the guard-extraction diff for the two simulation files, first-download before/after, the three 1280 screenshots (paths + SHA-256), phases, unit and smoke totals, pushed remote head.

Reply with the model and effort used, the phase table, the first-download size, unit and smoke totals and the pushed remote head (or the HOLD).
