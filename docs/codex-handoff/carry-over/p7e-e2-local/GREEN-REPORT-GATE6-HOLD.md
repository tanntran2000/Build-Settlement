# P7-E E2a GREEN delivery — HOLD at gate 6 report pin

## 1. Owner decision required: one test path outside the approved 13

- **A — Recommended:** add exactly packages/simulation/src/__tests__/npc-intents.test.ts as the **14th** E2a path, and release only the two exact expectation updates at line 119 shown below: the complete report gains the two observed NTR warnings, and the exact key list gains ntr as its last entry. Keep request/unasked rankings, the fixture, the freeze check, product code, timeout values and strict matcher kinds unchanged.
- **B:** retain the 13-path scope and keep this HOLD without a repair or rerun.

No proposed change has been applied. C11 and the runner configuration currently allow 13 paths; npc-intents.test.ts is outside them. LAW-01 and the task's scope rule require owner approval for that addition. The latest release also states: **"Any failure: HOLD with the exact output. No other edit or retry."** The Builder stopped after the completed full unit gate. This file and its two report expectations were missed in the Builder's Step 0 inventory.

## Current result and exact source

Builder: **gpt-6.1-sol / xhigh**. Branch feat/p7e-e2a-ntr-week. Head **7f3f844a82b210e9cd01e0350bcfd3e74dda4315**, tree **46b1a40d339031fd2dcc116238575ab90d4598b0**, base **e762c9d0ca3025347f17b38caba02ae9addec0d8**. Worktree clean. Aggregate diff: **13 paths, 970 insertions, 8 deletions**. All 13 source files match the post-typing tested snapshot byte for byte. The frozen main oracle SHA-256 remains **010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834**.

The two released typing fixes passed standalone typecheck and 186/186 targeted cases and were committed. Fresh quiet passed. Gates 1–5 passed. **Gate 6 completed: 4500 passed, 1 failed, 4501 total across 208 files (207 passed, 1 failed). No timeout occurred.** The A1 fixed guard-bot set passed. The sole failed case is an exact report-value assertion, not a timed-out case. Gate 7, full smoke, size and push remain unrun. No source edit, repair, retry, build, Playwright run or push followed this HOLD.

## The missed report pins — exact before → after

Test: **ranks Seek Player requests by score then id with an exact unasked remainder**, N017. File: **packages/simulation/src/__tests__/npc-intents.test.ts:119:168**. The observed failure is the first strict report comparison. A second exact-key assertion on the same line is not reached after that failure; source inspection proves its list also changes. These are **two affected pins in one observed failed test**, not two runtime failures.

The source is pinned to 7f3f844a with git show HEAD:<file>. [Pinned source text and line numbers](MISSED-PIN-SOURCE.txt), [all before/after values](MISSED-PIN.json), [full untruncated gate output](runner/e2a-gates-r2.txt).

Before, current strict report assertion:

```ts
expect(full.report).toStrictEqual({actions:[],requests:want.requests,expired:[],unasked:want.unasked});
```

After, proposed complete expected report; exact comparison retained:

```ts
expect(full.report).toStrictEqual({
  actions: [],
  requests: want.requests,
  expired: [],
  unasked: want.unasked,
  ntr: [
    { line: 'warning', npcId: 'npc_w1_guild_0', text: "Someone keeps lingering near Ardis Frostmere at the Retainers' Hall." },
    { line: 'warning', npcId: 'npc_w5_guild_0', text: "Someone keeps lingering near Caedra Saltglass at the Retainers' Hall." },
  ],
});
```

The request order stays [npc_w2_guild_0,npc_w5_guild_0,npc_w3_guild_0], and unasked stays [npc_w4_guild_0,npc_w1_guild_0,npc_w6_guild_0].

Before, current key assertion on the same line:

```ts
expect(Object.keys(full.report!)).toStrictEqual(['actions','requests','expired','unasked']);
```

After, proposed key assertion:

```ts
expect(Object.keys(full.report!)).toStrictEqual(['actions','requests','expired','unasked','ntr']);
```

The following Object.isFrozen(full.report!.unasked) check stays unchanged. No test edit is applied in this delivery.

Reason: npc-intents.test.ts:21 populates all six residents at estate-2; acquisition-fixture.ts:30–31 constructs a retainers-hall there. The ranking fixture at npc-intents.test.ts:117 sets affection 50/attraction 100, giving a route bond of 75. core/ntr/rules.ts:16–19 gates on the actual home building and mean affection/attraction. The NTR step therefore runs in this fixture, and this seed produces the two next-week warnings observed in the full gate. npc-interaction-week.ts:80 executes the step, and lines84–85 append a nonempty ntr block last. The four old report fields and the ranking assertions remain unchanged.

## Exact failed-test output

Command npm test exited1 at 2026-12-18T05:12:42.931Z. Vitest reported 4500 pass/1 fail and duration205.24s; the command elapsed206.893s. The failed case took 201 ms. Complete stdout, stderr, command, head/tree and UTC times are in the full gate log. The exact stderr follows:

```text

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  packages/simulation/src/__tests__/npc-intents.test.ts > ranks Seek Player requests by score then id with an exact unasked remainder
AssertionError: expected { actions: [], …(4) } to strictly equal { actions: [], …(3) }

- Expected
+ Received

@@ -1,8 +1,20 @@
  {
    "actions": [],
    "expired": [],
+   "ntr": [
+     {
+       "line": "warning",
+       "npcId": "npc_w1_guild_0",
+       "text": "Someone keeps lingering near Ardis Frostmere at the Retainers' Hall.",
+     },
+     {
+       "line": "warning",
+       "npcId": "npc_w5_guild_0",
+       "text": "Someone keeps lingering near Caedra Saltglass at the Retainers' Hall.",
+     },
+   ],
    "requests": [
      "npc_w2_guild_0",
      "npc_w5_guild_0",
      "npc_w3_guild_0",
    ],

 ❯ packages/simulation/src/__tests__/npc-intents.test.ts:119:168


⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯
```

[Active runner HOLD](runner/HOLD.txt). The gates phase exited1 at 05:12:42.934Z. No further phase was started.

## Gates at 7f3f844a

| Gate | Command | Exit | UTC start–end | Result/totals |
|---:|---|---:|---|---|
|1|git diff --check origin/main...HEAD|0|05:07:27.543–05:07:27.626|PASS|
|2|npm run lint|0|05:07:27.626–05:07:47.761|PASS, no lint diagnostics|
|3|npm run typecheck|0|05:07:47.767–05:08:28.935|PASS all workspaces; Svelte 0 errors/0 warnings|
|4|npm run check:architecture|0|05:08:28.936–05:08:37.184|PASS,0 violations/cycles/errors|
|5|npm run test:architecture|0|05:08:37.184–05:09:16.037|154 passed,0 failed/skipped|
|6|npm test|1|05:09:16.038–05:12:42.931|4500 passed, 1 failed;208 files; no timeout|
|7|npm run build|UNRUN|—|Stopped at gate6|

[All gate commands/timings/totals](GATES-RESULTS-R2.json), [full log](runner/e2a-gates-r2.txt). Total gates phase315.589s. Full CI=1 smoke **UNRUN**; first-download actual base/head and delta **UNRUN** (cap 250000 B gzip); push **UNRUN**. No E2a Playwright run occurred, so existing test-results remain untouched. No PR or merge was performed.

The A1 fixed guard bot completed baseline and seeded-reload runs for seed 1/normal: 155 steps, seed 1/easy: 154, seed 2/normal: 133 and seed 2/easy: 145, all 12 weeks. Its seed 1/normal determinism run matched 155 steps and took 6464.7344 ms under its unchanged limit. All records have failure:null. [Complete guard summary](GUARD-FIXED-SUMMARY-R2.json). The MAINT-01 ownership cases also completed in the full suite; [raw timings](MAINT01-TIMINGS-R2.json).

## Released typing repair and commits

The Orchestrator released only the test loader's type import switch to @haven/core (mock target unchanged) and deletion of the redundant success assertion in apply() (failed-result throw unchanged). [Exact two-edit proof](TYPING-FIX-PROOF.json). Standalone typecheck passed every workspace; targeted suite passed 186/186 with no failed/pending tests. Its complete 100-NPC/60-week replay took 161590.6177 ms under the unchanged 600000 ms deadline. The oracle remained unchanged and all four no-route comparisons passed. [Typecheck log](runner/e2a-typecheck-typing-r1.txt), [targeted JSON](green-e2a-typing-r1.json), [targeted log](runner/e2a-green-typing-r1.txt).

1. **8b05f7e7a2f6326abcee9cfcd0f28d5f2883be7c** — feat(simulation): ntr lanes, planning and outcomes.
2. **7f3f844a82b210e9cd01e0350bcfd3e74dda4315** — test(simulation): fix e2a test typing. Exactly 2 paths,1 insertion/2 deletions; [commit log](runner/e2a-typing-fix.txt).

[Committed blob pins for all 13 paths](COMMITTED-SOURCE-TYPING.json), [filesystem pins](SOURCE-SNAPSHOT-TYPING.json), [product identity](PRODUCT-IDENTITY-TYPING.json). Product source at 7f3f844a is identical to the accepted measured candidate 8b05f7e7. No later product edit or optimization occurred.

## Frozen oracle, RED and timing

The once-captured oracle at main e762c9d0 has28 complete dispatcher results across zero NPCs, Mansion, Hall bond 39 and mixed rosters. All four complete byte comparisons passed both targeted GREEN runs and the full suite. No fields are projected away; old body/history are included. [Capture proof](BASELINE-PROOF.json), [evidence copy](p7e-e2-main-baseline.json). No fixture or golden was regenerated.

The released RED rerun matched 81 intended failures/105 controls, no setup failure, unexpected pass or timeout. Initial targeted GREEN passed 186/186. [RED classification](RED-R2-CLASSIFICATION.json), [initial GREEN](green-e2a-r1.json).

| Checkpoint | Revision measured | Cold ms | Warmed median ms | p95 ms | Max ms |
|---|---|---:|---:|---:|---:|
|S1, week 101|main e762c9d0|71.93140|39.04710|80.18230|182.47730|
|S1, week 101|candidate 8b05f7e7|62.10730|30.17630|49.61200|57.61830|
|S12, week 113|main e762c9d0|53.62790|42.90865|65.20630|94.18020|
|S12, week 113|candidate 8b05f7e7|65.96160|40.96250|45.51010|57.54990|

Both candidate warmed medians pass the strict < 50 ms budget. Observed median deltas are−8.87080/−1.94615 ms. These are independent quiet runs; no optimization is claimed. Both checkpoints have100 on-route NPCs,32 warmups/200 samples/one cold sample. The timer excludes cloning, hashing, validation and artifact writes. Measurement was at 8b05f7e7; unchanged product code at 7f3f844a is pinned, with no timing rerun claimed. [Raw main](main-timing-r2.json), [raw candidate](candidate-timing-r1.json), [all deltas](TIMING-COMPARISON.json), [identity proof](PRODUCT-IDENTITY-TYPING.json).

## Quiet and authorization history

Fresh quiet at 7f3f844a passed round 3, samples[6,1,0,0,14], mean 4.2%, max 14%, no smoke-port listeners. Same mean≤10%/max≤15%,12 rounds and 300-second interval. [Log](runner/e2a-post-typing-quiet.txt), [metadata](QUIET-POST-TYPING.json).

Owner Tân's Step 0 approval was verbatim **"Duyệt cả 5 theo A (Recommended)"**. His later quiet release was verbatim **"Tắt game, chạy lần 3 (Recommended)"**. That third quiet passed round 1 before the old-head typecheck HOLD. The old typecheck output and HOLD are preserved in [its report](GREEN-REPORT-GATE3-HOLD.md), [log](runner/e2a-gates-r1.txt) and [archive](runner/gate-3-typecheck-attempt-1/HOLD.txt); the two released typing edits resolved that failure. Earlier quiet/HOLD files remain in runner/attempt-1/ and runner/attempt-2/.

Binding plan C11, spec v0.9, DETERMINISM.md and the current13-path runner allowlist remain fixed. This report requests one scope decision; it does not apply that decision. No timeout, matcher kind, request ranking, product code or fixture changed after the two released typing edits. All executions used the shared runner; no new wrapper, git stash/reset/clean, PR or merge. The assigned worktree is retained for the committed task. No storage was deleted or reclaimed. Final README, STATUS, audit and SHA256SUMS are refreshed at this mandatory HOLD.
