# E2 performance evidence and timeout risks

No test, benchmark, build or server ran in Step0. **Current main e762c9d0 100-NPC End Week time is unmeasured.** Numbers below are committed historical measurements, not a new PASS.

Main source pins and verbatim excerpts: PINNED-CURRENT.md, docs/INTERNAL_PROGRESS_TRACKER.md:111,124,423. Raw historical blobs and SHA-256 values: historical/INDEX.json.

| Evidence | Timed code / revision | Median ms | p95 / max ms |
|---|---|---:|---|
| D3 S1,32warm-ups +200samples | Full executeCharacterLifeCommand END_WEEK at79fca36 |45.03705|85.3544 /115.4111|
| D3 S12,200samples | Same dispatcher,250bonds |47.3904|86.1315 /119.369|
| R-026 Normal / Easy head | Older afcfa57 |29.1084 /29.0718|Cold first-tick medians65.0239 /69.1524|

D3 raw: git show 2ce76a90d93e76806acd8233b3a0b531057b003d:docs/verification/p7d-d3-pr134/claude-tester/tick-79fca36-out/summary.json, lines22–28 and232–238. Its d3-tick.mjs:5–8,78–99,115–118 clones before timing, times the full dispatcher and accepts warmed **medians<50**, not every sample<50. R026 raw is at cd13b3e6084b2ae5f31cfffcc9b73814a1317f1b:docs/verification/r026-pr116/claude-tester/perf/afcfa57/summary.json:34,66,216,248. Main tracker still reports D3; no E1/current-main raw100-NPC tick was found.

Only2.6096ms median headroom remains in the later historical D3 state. A deliberately labeled, **unmeasured engineering allowance of+1–5ms/tick** for bounded NTR work gives about46.04–52.39ms against the historical baseline. Growing body/lanes/card state adds unknown existing clone/validation cost. This range is a planning risk, not evidence of a PASS or an optimization claim. Fresh quiet measurements at pinned main and candidate are necessary after release; if the measured budget fails, HOLD rather than refactor outside scope.

Implementation estimate: 6000NPC-week visits for100NPCs×60weeks, at most24000lane visits, at most5existing bond neighbours per NPC,3regulars and5cards. Reuse one sorted roster / bond index, do not add a full-session or per-NPC structuredClone in the NTR step; the dispatcher already owns detached NPC records. Avoid a new all-pairs gossip scan.

The requested100NPC×60stress case is **not** the current long replay: npc-interaction-simple.test.ts:392 has30Mansion+70Hall NPCs; line396 sets affection50 and default attraction10 stays below route40. Preserve that old replay as a no-route control and extend its existing test with a second variant:50+50Hall residents, affection80/attraction80, then60weeks twice, reload and complete state/report equality. Record timing samples separately from deterministic assertions. The existing test ends at457 with600000ms; no new timeout is proposed. At50ms/tick,60ticks alone cost3seconds, two passes6seconds before other commands and codec work, so a new default5s test is unsafe.

There is no current50ms Vitest timing assertion found by whole-repo search. The historical external harness is the tick-budget check. The owner must resolve its warmed-median criterion versus the literal per-tick wording before later performance acceptance.

| Current test / pin | Deadline unchanged | Risk and plan |
|---|---:|---|
| npc-interaction-simple.test.ts:389–457 |600000ms|Extend existing case, retain old fixture variant; measure100active outside residents, not30Mansion|
| guard-bot.test.ts:30–35 fixed four cases |20000ms each|Full-suite contention and replay/validation overhead; later measure actuals, HOLD on timeout|
| guard-bot.test.ts:33 determinism |10000ms|Needs baseline sibling; keep minimal pair when isolating; no deadline increase|
| guard-bot.test.ts:34 coverage / committed replays |10000ms|Unchanged fixed48command list, no new E3 commands yet|
| guard-bot.test.ts:36 deep |3600000ms|A1 full500-seed two-difficulty104week run took4h17m as10chunks of50, not one invocation; retain chunking|
| catalog-golden.test.ts:13 |20000ms|No NPCs; keep exact golden and deadline unchanged|
| New bounded rules/outcome/Peek tests |Default5000ms|Small fixtures only; long replay stays in existing600s case|

A1 fixed totals13.10–23.20s are entire bot runs, not100-NPC ticks. A1 raw evidence is pinned at25431d909942a2d9c02aca9961933a159fffb209:docs/verification/a1-guard-bot-pr136/README.md:115–131. Per-seed tier counts are report-only; they must add no gameplay or command-generator RNG draws. Keep all existing deadlines and allP1–P6 controls.
