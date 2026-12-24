# TASK-41 · Independent G4 re-review · PR #161 · P6-C C2 fix-1

| Record | Value |
|---|---|
| Detached head | 3eaeeb2c00ff1d59b58deb992463769be1ec538e |
| Tree | 163e55926a16de267816da47984427733f65e896 |
| Base | c19d4a1889cac0bcc6ce1a8e4c21889c3ec77004 |
| Previous review | 531be7584f855c38418598f672630e1fe44fcd92 · TASK-40 report at 1b7c0b58 and Claude's review |
| Mailbox read and rechecked | 1c5c9d428b9a8f66c8b5873c3383406c4b6c0372 |
| Date / model / launch | 2026-12-24 UTC · GPT-6 Codex Cloud · T3 Claude on TUF, same PR thread, protocol v1.6 |
| Basis | AGENTS §§1,4 · TASK-40 plan and spec at 287ff483 including Corrections 1–4 · C2 and fix-1 briefs · owner approval “Duyệt đổi test C2_W08” |

| Check | Result and evidence |
|---|---|
| F1 · P2 · resolved | In packages/simulation/src/npc-body-week.ts:63 both removal paths now pass the closed week. With full inventory, close week 2, make room via DESTROY_ITEM on separate planning copies and claim each original ID. Seed 42 ring and seed 49 three Casual pieces all succeeded in weeks 3, 4, 5 and failed in week 6 with the rows absent. All had expiresWeek 5. Zero spaces for one and two spaces for three left equipment unchanged. |
| F2 · P2 · resolved | packages/core/src/condition/gear.ts:30 caps matching IDs. Replayed the ring through serialization, load and END_WEEK at 3, max−2, max−1 and max. Results were 4, max−1, max, max with input preserved. Replacing the same kind with another ID reset to 1 in every case. The guard at packages/simulation/src/__tests__/guard-bot/properties.ts:65 accepted correct results and rejected all 16 mutations across the four inputs (missing, one low, one high, wrong ID). Its only changed expectation is saturation. |
| F3 · P3 · resolved | packages/simulation/src/npc-body-week.ts:109 builds the list inside the sorted NPC loop after prior removals. No equipment write intervenes before takeOff, its final consumer. The TASK-40 seed 2 Light ring probe counted one slot enumeration, previously four. Seed 7 with two Light NPCs and one free storage place produced identical items in both roster orders. The lower ID returned item 1, the other kept item 2 and both closing records passed checkGear. |
| Order, rolls and API | Compared 531be758 with fix-1 for seeds 1–64, four NPCs at Mind 39/40/59/60, seven worn items each and free inventory. All 256 gearWeek results matched both with and without the supplied list. Complete body-step states and report rows matched across 64 runs including 23 removals and 154 pheromone rows. Diff retains step order, salt strings, draw conditions and piece order. |
| Whole PR and release | Same 17 paths against main as TASK-40. Fix delta matches the release, two product files +17/−17 and four test files +23/−2. Test-only tree 1b38c254fab62075b028bf821ec07c24243597d2 matches. No additional assertion, dependency, CI, timeout or budget changes. No further defect surfaced through the corrected paths. |

| Independent execution at reviewed head | Exit | Evidence |
|---|---:|---|
| git diff --check c19d4a18 HEAD | 0 | Clean |
| npm test -- /gear.test.ts npc-gear-week npc-gear-balance guard-bot-self npc-interaction-consent report-letters | 0 | 6 files, 293 passed, 8.57 s |
| Node/Vite in-memory probes | 0 | Storage, loaded counts, guard mutations, scan count, competition and prior-head comparisons above |

## Findings

All three TASK-40 findings are closed. No new P1, P2 or P3 findings.

## Limits

C2 ships with boredom disabled. The Casual exercise enabled it only in memory. If enabled, boredomWeek can make a separate underwear lookup for Dark NPCs. The one-scan result applies to the shipped weekly effects path. Automatic departures remain a separate approved work package. No full smoke or 500-seed bot per task. I did not repeat the full suite, build or timing measurements. Review only, no product edits or merge.

VERDICT: PASS
