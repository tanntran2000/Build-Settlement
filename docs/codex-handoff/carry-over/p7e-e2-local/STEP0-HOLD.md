# P7-E E2 Step 0 — HOLD

## 1. Owner decisions — one consolidated HOLD

Owner Tân,2026-12-17, verbatim: “Duyệt plan, giao E1 (Recommended)” and “Sửa ở đầu E2, E1 gửi merge (Recommended)”. The first covers the four-PR plan; the second authorizes Correction10 at the start ofE2. The following decisions are presented together before RED, as the Step0 brief requires. This HOLD comes from that brief, Decision11 and LAW-01, not a new skill approval rule.

1. **Delivery split. A (Recommended):** split exactly as Decision11: **E2a (gate, lanes, regulars, planning, warnings, outcomes, body record)** and **E2b (tier behaviour, style, cover, gossip, confrontations, absences, distracted cut)**. Estimated combined **2420 changed lines**: E2.1 product410/tests570/fixtures220=1200; E2.2 product360/tests830/fixtures30=1220. C10 and the gate-move prerequisite go first inE2a. **B:** retain one E2 PR despite exceeding the approximately1500-line split point. [Estimate and uncertainty](C:/Users/Admin/.t3/local-drafts/p7e-e2/LINE-ESTIMATE.md).

2. **Exact scope and Mansion move. A (Recommended):** approve the **21-path union** below, including the three flagged product paths: correct the report location to `packages/core/src/interaction/types.ts`; add `packages/core/src/index.ts` for public rules exports; add `packages/simulation/src/mansion-command.ts` to clear planned and choice after successful move eligibility. Retain Core and the strict E1 validator. New/edited test paths also receive Step0 approval; C10 already explicitly allows its persistence-test edit. **B:** return the plan for a scope amendment before RED. Evidence: InteractionReport is at interaction/types.ts:18; simulation/src/trial/types.ts does not exist; core/package.json has no ntr subpath export. core/world/npc.ts:88–89 forbids a planned event in the Mansion. Current moveNpcToMansionRoom:25–29 changes home but leaves planning, so CharacterLife final validation at198 refuses it, while the lower world-NPC action can return an invalid next session. Clearing at the shared successful move protects MOVE_TO_ROOM and MOVE_NPC_HOME, with failed moves unchanged. This explicitly adjusts the literal next-EndWeek cancellation timing instead of testing invalid input. [Exact paths and reasons](C:/Users/Admin/.t3/local-drafts/p7e-e2/allowlist.json).

3. **No-route byte contract. A (Recommended):** complete byte identity against pinned main for **quiescent no-route saves** (emptyNtr/no pending event, nonempty Mansion/Hall-bond39/mixed rosters, old body/history included). For closed-gate historical Live>Core or a pending plan, permit only the specified ntr settling/cancellation fields to differ; legacy fields, body and report remain exact. **B:** demand whole-result equality for every no-route save and first amend the conflicting rules. Why a decision is needed: spec:80 mandates closed-gate settling and ReviewFocus1 mandates cancellation, while plan:26/spec:76 promise unrestricted no-route equality. No comparison will strip fields from a quiescent baseline or derive expected results from E2 code.

4. **Event-free absence and deterministic contract. A (Recommended):** retain the E1 save shape; derive independent Corrupted/letGo skip-only absence from the approved ntr-skip stream in a shared pure post helper even with planned null; mirror absent only when a real event exists. Never fabricate an event after its plan roll failed. Ratify the explicit week/draw positions and conservative post/familiar-face/Peek interpretations in [DETERMINISM.md](C:/Users/Admin/.t3/local-drafts/p7e-e2/DETERMINISM.md): resolve workW, planW+1, retain old step arguments, use existing Slum class weights for post harassment and the actual post/Hall name. No new salt, number, catalog field or save key. **B:** clarify these contracts in binding plan/data first and refresh Step0 if scope changes. Why needed: the independent25percent skip even with no event has no planned.absent record, and classWeights has no post entry although harassment uses post.

5. **Performance criterion and test placement. A (Recommended):** explicitly retain the historically accepted **quiet warmed median<50ms** full-dispatcher criterion, disclose p95/max/cold samples, and measure pinned main then100-active-NPC candidate after release. Extend the existing600000ms replay case, retaining its old no-route variant; no new per-test timeout. Any measured budget failure is a HOLD, not permission for unrelated optimization. **B:** require every sample including cold ticks<50ms and commission a separate performance plan first, since the committed baseline does not meet that interpretation. Current-main100-NPC time is **unmeasured**. Latest historical D3 medians45.03705/47.3904ms predate E1; p9585–86ms and maxima115–119ms exceed50. [Evidence and unchanged deadline risks](C:/Users/Admin/.t3/local-drafts/p7e-e2/PERFORMANCE.md).

## Verified state and bindings

Prepared UTC **2026-12-17T23:13:45.676012+00:00**. Builder **gpt-6.1-sol**, effort **xhigh**. Single requested Step0 HOLD; a queued message does not release it.

| Pin | Value |
|---|---|
|Fetched origin/main|`e762c9d0ca3025347f17b38caba02ae9addec0d8`|
|Main tree|`3a986f020969da8e5793260ae29d3a55758a3dbc`|
|Retained HEAD/branch|`0b47ce4481e83d96a7af7a8eb988fb042a55e136`, feat/p7e-e1-ntr-state|
|Worktree|C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01, clean|
|Plan c10|SHA-256525883f7f92824874d227bf97f9045d569699333664aad45ce17ad6c8a606757; exact blob at2ce76a9|
|Spec v0.9|SHA-25641587bdb4fe722339035f7acf488858dcb3b150f46aac957d2d133b96b98cd27; exact blob atd4be643|
|Executions|Git fetch and read-only source/data analysis only; no project/test/build/server run|
|Changes|No product/test edits, branch/worktree creation or switch, commit, push, PR or merge|

Both bindings and the mandatory AGENTS sections were read fully. Codebase-memory was consulted first. Its Dec8index is stale; tests are excluded, new modules untracked and coverage responses bounded. Generic offset parameters did not advance two coverage page requests; no further graph retries were made. All material findings instead use direct committed-source fallback and whole-repository git grep, so completeness does not depend on graph paging. No .codegraph directory exists.

## Current text and before → after inventory

[PINNED-CURRENT.md](C:/Users/Admin/.t3/local-drafts/p7e-e2/PINNED-CURRENT.md) contains **50 numbered verbatim excerpts**, committed SHA-256 values and requested git-show/sed reference ranges. Sed commands were not executed; authoritative excerpts use subprocess git show and numbered selection. [SOURCE-INVENTORY.json](C:/Users/Admin/.t3/local-drafts/p7e-e2/SOURCE-INVENTORY.json) and main-source preserve committed bytes, rather than checkout CRLF. [BEFORE-AFTER.md](C:/Users/Admin/.t3/local-drafts/p7e-e2/BEFORE-AFTER.md) lists the current text, intended edit and unchanged controls for every material category.

- Current order: life→household→interaction; inside interaction drives→intents→bonds→arcs→secrets→lock clear. Insert NTR after secrets and before clearing. Existing order/arc/secret exact assertions remain; add explicit NTR order coverage.
- Clone pin at end-week-checks.test.ts:96,100,110 is15+3=**18→18**, unchanged. world-npc-apply.ts:18 already gives every NPC its own clone before writes. Add no full-session/per-NPC structuredClone in runNtrStep; direct helper tests provide owned inputs. The validator-call array at line42 stays[2,1,0,0].
- InteractionReport gets optional ntr only when populated; append its key last, freeze every row/array and preserve old field order. One identified seeded raw report literal changes: W002 at npc-interaction-week.test.ts:38 adds exact warning rows for ids[0] andids[4] under the proposed calendar. Original requests/unasked remain exact. BEFORE-AFTER supplies the proposed full object and separately labeled static PRNG arithmetic, not an observed E2 result.
- Post paths items.ts:192 and workshop-operation.ts:15 omit absent skills/traits this work week; floor letGo effective skills to70percent when working. Current exhausted-context{},Player context, technical-band/crafted3/queue3 and ordinary post trait pins stay exact. Add separate exact absence/distracted cases for both context forms in the new behaviour file.
- Correction10 replaces line278 with the letGo=false successful round-trip for both pending cases; loaded still contains the exact letGo=true rejection. No edit has been applied.
- GuardP1–P6,48command types,4fixed baselines,count*2deep records,replay versions and deadlines stay. Add independent NTR/body checks and per-seed reached-tier diagnostics through work week40, with observedThroughWeek for early falls. Diagnostic collection draws no gameplay/bot random numbers. E3 adds commands later.
- Existing3catalog scenarios and10v18save fixtures have zeroNPCs: **no regeneration; old path diff must be empty**. Keep seeds0/42/20261028, crime2/5/4, crisis/outside60each and committed golden hash695495bf10edcb354247ef19af45352e08d851501c090c1961bc752adc455b03. [Fixture/UI/e2e audit](C:/Users/Admin/.t3/local-drafts/p7e-e2/research/fixtures-audit.md) records exact current pins and fixture hashes.
- Existing UI group/line counts stay; E2 raw ntr is not rendered untilE4. character-life-navigation.helpers.ts:651–652 full-report equality remains strict; no stripping ntr. Current inspected helper callers are no-route. NPC action/bond on-route browser fixtures are first-tick cases, preserving existing intent/bond/arc fields and rendered lines before any warned event resolves.

```ts
// loaded above was decoded from letGo=true. Replace line278 only with this control.
ntr.letGo = false;
expect(persistence.deserializeCharacterLifeSave(encode(state, 18))).toStrictEqual({ success: true, state });
expect(loaded).toStrictEqual(INVALID);
```

## Whole-repository search and byte proof

The whole tracked tree produced644EndWeek/report/post/tick matches. Six all-packages/e2e searches cover121EndWeek-related files,313report/assertion files,29post/workshop files,200order/clone files,258route-setup files and317golden/fixture files. [Assertion inventory](C:/Users/Admin/.t3/local-drafts/p7e-e2/search/ASSERTION-INVENTORY.json) preserves **3068 exact assertion-bearing lines in234test files**; [search index](C:/Users/Admin/.t3/local-drafts/p7e-e2/search/INDEX.json) records queries, exits and paths. These static findings are not a future E2 PASS; unexpected missed pins later require one collected HOLD, not automatic edits.

After release, capture complete main inputs/session/report bytes once **before product edits**, through the runner: zeroNPC, Mansion, Hall bond39 and mixed quiescent rosters, body/history present, multiweek/reload paths. Freeze p7e-e2-main-baseline.json at exact e762c9d0; the proof asserts source commit and a once-only write. Compare complete bytes to that frozen oracle, never current-runtime-versus-current-runtime or a projection that drops fields. Existing no-NPC golden is also protected. Closed-gate historical states test only the separately approved ntr exceptions. New on-route fixtures remain in the new test files, with exact outcome/path expectations; no old golden rewrite or weaker assertion is authorized.

## Determinism and performance

[DETERMINISM.md](C:/Users/Admin/.t3/local-drafts/p7e-e2/DETERMINISM.md) specifies10E2streams and local draw positions. npcLifeRandom hashes its salt into a fresh locally stateful closure; old intent/bond/lovers/secret and act/item/crime/robbery/acquisition/generator factories do not move. Later tests freeze full no-route outputs, exact old-prefix calls, reload/reversal order and sampled old stream values. Intentional active-world changes are distinguished from advancing an old RNG cursor.

No current-main100-NPC tick is measured. Historical S12median47.3904ms leaves2.6096ms. An **unmeasured+1–5ms/tick planning allowance** gives possible46.04–52.39ms totals, excluding growing-state clone overhead. Do not call that PASS.6000NPC-week/24000lane visits must be bounded, with one ordered roster/bond index. Keep the old600000ms replay and extend it with100outside/bond80 NPCs, since its current30Mansion+70Hall/affection50 variant does not stress100route NPCs. No new timeout. Guard20s/determinism10s stay; deep500diagnostics retain10chunks of50(two difficulties,104weeks) under the existing1h per-case deadline. Historical A1whole-run timings are not100-NPC ticks.

The250000B first-download test pin stays exact. E2 later reports delta against e762c9d0; its tree matches the previously measured E1production203469B. This is a historical tree-equivalent reference, not a new Step0 size result.

## Proposed exact file list and unrun runner

| Repo-relative path | Split | State | Scope |
|---|---|---|---|
| `packages/core/src/ntr/rules.ts` | A+B | new | plan E2 |
| `packages/core/src/trial/items.ts` | B | existing | plan E2 |
| `packages/simulation/src/npc-ntr-week.ts` | A+B | new | plan E2 |
| `packages/simulation/src/npc-interaction-week.ts` | A+B | existing | plan E2 |
| `packages/simulation/src/workshop-operation.ts` | B | existing | plan E2 |
| `packages/core/src/interaction/types.ts` | A | existing | OUTSIDE: corrects nonexistent simulation trial/types.ts |
| `packages/core/src/index.ts` | A | existing | OUTSIDE: package public export |
| `packages/simulation/src/mansion-command.ts` | A | existing | OUTSIDE: Review Focus1 prerequisite |
| `packages/simulation/src/__tests__/npc-ntr-week.test.ts` | A | new | new tests per Step0 |
| `packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts` | B | new | new tests per Step0 |
| `packages/simulation/src/__tests__/npc-interaction-week.test.ts` | A+B | existing | edits require Step0 approval |
| `packages/simulation/src/__tests__/npc-interaction-simple.test.ts` | A+B | existing | edits require Step0 approval |
| `packages/simulation/src/__tests__/mansion-command.test.ts` | A | existing | edits require Step0 approval |
| `packages/persistence/src/__tests__/upgrade-v17.test.ts` | A first | existing | Correction10 explicitly approved |
| `packages/simulation/src/__tests__/guard-bot/properties.ts` | B | existing | guard invariants per plan |
| `packages/simulation/src/__tests__/guard-bot/types.ts` | B | existing | guard tier counts per plan |
| `packages/simulation/src/__tests__/guard-bot/run.ts` | B | existing | guard tier counts per plan |
| `packages/simulation/src/__tests__/guard-bot.test.ts` | B | existing | guard tier counts per plan |
| `packages/simulation/src/__tests__/guard-bot-self.test.ts` | B | existing | guard invariant tests per Step0 |
| `packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json` | A | new | new independent baseline per Step0 |
| `packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts` | A+B | new | new proof per Step0 |

[p7e-e2-run.json](C:/Users/Admin/.t3/local-drafts/p7e-e2/p7e-e2-run.json) is modelled on E1, same worktree, basee762c9d0, branchfeat/p7e-e2-end-week, deliveryC:/Users/Admin/.t3/local-drafts/p7e-e2/delivery/runner and the proposed21-path union. **It was not run and does not authorize the scope additions.** After split approval, the Orchestrator issues the approved narrower E2a execution list/E2b base. Step0 creates no branch.

## Delivery/process record

[README.md](C:/Users/Admin/.t3/local-drafts/p7e-e2/README.md), [STATUS.json](C:/Users/Admin/.t3/local-drafts/p7e-e2/STATUS.json) and [SHA256SUMS.txt](C:/Users/Admin/.t3/local-drafts/p7e-e2/SHA256SUMS.txt) index the UTF-8 evidence and every file except the checksum file itself. Existing source BOM/line endings remain in raw committed snapshots; reports use LF and no blank EOF line.

One draft-document writer had an f-string syntax error before any write; this corrected literal-template write is its second attempt. A few initial read-only git-grep display filters used PowerShell pipelines; authoritative range extracts were subsequently obtained without pipes, and no sed/native-pipe edit occurred. No further such display pipeline or graph retry is needed. No source/test byte changed and no project/test command executed.

**Authorized Step0 work complete; HOLD for the single decision section.** Existing C:worktree and D:checkout retained; storage reclaimed0B. Two failed attempts on one issue remain a HOLD. Later gates/full smoke and committed git evidence are execution requirements, not Step0 actions.
