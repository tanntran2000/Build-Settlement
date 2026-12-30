# TASK-77 · Independent G4 re-review of PR #172 · P7-G G1 fix-4

| Review detail | Verified value |
| --- | --- |
| UTC date, model, launch | 2026-12-30 · GPT-6 Codex Cloud · T3 Claude on TUF |
| PR ref and feat/camp-rules | 206a61d1d2a629bf2b2d40ef36a1af7093787264 |
| Tree | e1d58980af0192a549f66c28a359b6a7f415fbbb |
| Base main | 1c407ef5fab1cb376277cdc62371ad4fa2e4dcab · 175 files, +2,462/−379 |
| Mailbox read and rechecked | 763be3d4418541b9b4f343177780f7b1e65f0bea · protocol v1.6, TASK-77, TASK-76 response and fix-4 brief |
| Binding design | 931143c34d51f8cff55c27531620612ab14a10b2 · plan through clarification 12 and spec v0.3 |
| Owner release | “Sửa lượt 5 và đặt mốc” |

| Check | Result |
| --- | --- |
| TASK-76 P1 · captive doorstep | Closed. The paid ransom control reloads and completes week 12. Adding the week 11 doorstep to the held NPC fails live validation, serialization, file import and record reconstruction. |
| TASK-76 P2 · excess capture | Closed. A warning with one or two unjoined captives or two joined NPCs fails validation and both loaders. A full camp without a warning loads. The capacity check precedes the capture draw. |
| TASK-76 P2 · stale log | Closed. With the week 2 log in week 1 and an open household notice, guard, word and scout return STALE_COMMAND after either load. Ransom and a four-guard attack succeed. Inputs remain unchanged. |
| Fix-4 scope | Three commits, +42/−3. Only camp/invariants.ts, camp-command.ts, camp-week.ts and the new camp-fix4.test.ts. No tuning, new text, approved expectation, existing test, lockfile or CI change. |
| Whole PR | PASS under point 12. I found no ordinary-play failure or loss or damage to a save. |

## Warning and rescue order

The new restriction in `packages/core/src/camp/invariants.ts:99-105` matches the capacity tests in `packages/core/src/camp/rules.ts:82-86`. Planning queues an attack. Capture happens during resolution. In `packages/simulation/src/camp-week.ts:52-80` the rescue and captive events run before the warning resolves. The old plan is cleared before the next plan is drawn. A captured attack leader can briefly coexist with a different warning target inside the transaction. Neither Report nor Planning exposes that intermediate state.

I enabled the camp in memory and used the seeded draws with three guild NPCs, a staffed Barracks and one joined NPC at week 11. Seeds 608, 1438, 4263 and 5161 generated week 12 warnings. I checked Report validity and round-tripped Planning through JSON and reversed store records before the attack, with the answer queued and after resolution.

- At seed 608 a failed attack led by the other resident and an unguarded warning left one joined NPC and two captives. Guarding the target instead left one joined, one captive and one resident. All three identities were accounted for. No plan survived.
- Sending the warned NPC as leader resulted in a single capture. Guarding her first returned NPC_BUSY on leader selection. Seed 4263 required answering a robbery before ending the week.
- At seed 608, starting one or two captives at hold 99 produced one or two joins, no warning and nextPlanWeek 20. A nonjoined captive prevents a warning at the start, and joining postpones the next draw. Releasing a warned resident before or after guarding also completed the week and reloaded.

## Whole-PR checks and evidence

- With the shipped switch off I compared complete dispatcher results against the pinned main checkout over 100 weeks (seeds 1–20, five weeks each from week 12 with three NPCs, paying open robberies). End Week, Next Week and robbery results matched after removing the verified empty camp and null raiders fields and normalizing tile-society-24 to 23. Every new Planning checkpoint round-tripped through both loaders.
- At test-only 62a115cf, isolated `vitest run camp-fix4 --maxWorkers=1` exited 1 with six failures and one pass as expected. I discarded an initial four-failure run because the shared workspace links resolved core from the fixed checkout.
- At 206a61d1, `vitest run camp- npc-bonds session-records --maxWorkers=3` exited 0 with 521/521 across 25 files, including rescue, sales, equipment, reservations, bonds and persistence. The independent loader, warning, joining and main comparison probes passed.
- Both base and fix-4 `git diff --check` runs passed. `npm run build` exited 0 with Vite's chunk warning. Entry JS and CSS measured 242,868 and 5,859 bytes gzipped, totaling 248,727 B below 249,000 B.

## Edited saves

No additional hand-edited-only finding to defer. The three earlier cases are closed independently of the revised threshold.

## Limits

This focused re-review builds on TASK-73 through TASK-76. The enabled scenarios used prepared fixtures and real command transitions. The main comparison sampled ordinary weeks and did not exhaust every command order. I did not rerun the full unit suite, browser smoke, deep bot or TUF timing gates. The brief defers the long runs. No product changes or merge.

VERDICT: PASS
