# D2 RED/GREEN plan — no execution in Step 0

Code base: 2d606fadaad33a3de147bddddb2e682a2e7ff289. Plan: b2c998e3e6bd9b09b30ee115ba06431dda26de22. Every row is a proposed test, not an observed PASS/FAIL. Resolve STEP0-HOLD owner choices before final assertions for those choices.

## Fixtures and execution policy

Use real Character Life sessions, seeded adult female NPCs, the existing acquisition fixture, complete Hall/home/manager slots, funded city and long contracts. Reset new-test condition with freshCondition so generated past wear is not mistaken for weekly wear. A body-step fixture has input.week=W+1 and the old paid action log at W. For command tests use the real dispatcher and both portable codec and record-store reload.

Double only the random primitive for exact edges, retaining real rules, state validation and dispatcher. Six harassment draws are explicit even when a later field is unused. Fixed RNG branches use values 0, just below the threshold, at threshold, and 0.999999. No timeout/threshold assertion is relaxed.

## D2.1 load, wear and marks

File: packages/simulation/src/__tests__/npc-body-week.test.ts (new).

| Plan RED bullet | Named test(s) | Fixture → exact expected result |
|---|---|---|
| :186 wear arithmetic | D2_W01 wear40 table | (wear40; load0/rest true)→38; (load0, rest false due to other-part harassment)→40; load2→40; load3→43; load10→64; one part harassment/load0→50; load10+one→74. load becomes0, careWeek preserved. |
| :187 high/permanent/clamp | D2_W02 worn recovery and bounds | wear80/rest→79; permanent75/rest→75; wear99/load10→100. Include wear0/rest→0, huge safe load→100 without non-finite arithmetic. |
| :188 four touched weeks | D2_W03 permanent sequence; D2_W04 untouch reset | Start wear75/load2, four closures→worn1,2,3,0 with permanent false,false,false,true. Third only warn row; fourth only permanent transition row. An untouched/rest week resets worn0; all-NPC harassment elsewhere prevents wear recovery but does not make an untouched part “touched”. |
| :189 Player and NTR load | D2_W05 player paths; D2_W06 encounter load | Voluntary, accepted request and successful forced Intimacy: part load old+2, old+3 iff established extra succeeds. Same for resolved NTR Encounter. Closed body consumes it once; all five loads0 afterward. Ordinary NTR harassment is +10 wear, not actLoad. Stopped/cancelled events add neither. |
| :190 forced marks | D2_W07 force date and intimacy; D2_W08 FIFO and expiry | Successful forced Date and Intimacy each add one deterministic mark, region from seven allowed regions; failed force/refusal add none. Six marks with differing insertion/expiry order evict first inserted, not shortest duration. vagina harassment marks leg; never vagina. With untilWeek=W keep through W and remove before save W+1. Seeded duration inclusive2,3,4 with untilWeek=W+duration−1. |
| :191 deterministic/reload | D2_W09 replay and ownership | seeds 0,1,42,2026; identical commands twice and save-before-End-Week→same state/report bytes. Reverse roster/profiles and compare canonical per-id output without sorting storage. Alias condition.parts/marks between two NPCs in the source and deep-freeze input; new writes detach each NPC and preserve original bytes. |

## D2.2 everyday harassment

File: npc-body-week.test.ts; report rows in packages/ui/src/__tests__/report-letters.test.ts.

| Plan RED bullet | Named test(s) | Fixture → exact expected result |
|---|---|---|
| :198 percentages | D2_H01 formula; D2_H02 2000 seeded weeks | Corruption0→10%,50→15%,100→20%; D2 ignores all clothes/perfume/condition scent. Cap60 tested on explicitly synthetic arithmetic input (e.g. Corruption500) or a copied test catalog; never claim a valid D2 save reaches it. Seeds0..1999, closedWeek10, id npc_w1_guild_0, one independent eligible week per seed, 20%→340..460 hits inclusive out of2000. No seed searching/cherry-picking. |
| :199 effects | D2_H03 four parts and roads | Mock part draw at 0,.25,.5,.75→mouth,breast,vagina,ass. Start wear40/load0, other parts40: target50, other parts40 because any harassment blocks whole-NPC rest. Stress20/Mind39 or59→23; Mind60→21. harassed-part counter old+1. Complete ntr lanes/regulars/sharing/discovery/cards and body bytes unchanged. |
| :200 exclusions | D2_H04 work matrix and draw count | Mansion; no worked; omitted worked; opening not working; orderedRest; active training; absent due Encounter/skip; paused/demolished; NTR harassment resolved→zero everyday stream instantiations. For opening-working then life exhaustion, opening worked still controls. For opening-resting then intent recovery, no retroactive roll. Active failed-operation case awaits decision5. |
| :201 aggregate row | D2_H05 names; D2_UI01 body report grouping | Three eligible NPCs named A,B,C, mocked hits→exactly [{npcId:null,line:'harassment',text:'Men bothered A, B and C at work this week.'}]. Test one/two/three name grammar and stable id ordering/reversed roster. Report helper produces one Household group, warn/permanent under each NPC, body absent/empty behavior unchanged. Freeze rows and array; no self-relief/stray row. |

Everyday harassment tests call the actual body step. For isolated probabilities reset stress/arousal/neglect between independent trials so unrelated exhaustion, NTR, contracts or straying do not contaminate the denominator.

## D2.3 horny rule and gate

File: packages/simulation/src/__tests__/npc-horny-week.test.ts (new).

| Plan RED bullet | Named test(s) | Fixture → exact expected result |
|---|---|---|
| :208 band edges | D2_Y01 bands | Arousal79→null; Arousal80/affection81,80,40,39→loyal,asks,asks,drifts. The pure helper classifies numbers; home/letGo guards belong to its consumers. |
| :209 loyal | D2_Y02 relief and request | Final Arousal90,affection81,neglect20,Hall→Arousal45, self-relief+1, zero new wear/load/body, one eligible request. No stray stream. Arousal91→45 final integer. Mansion/letGo untouched by this rule. |
| :210 priorities | D2_Y03 one place; D2_Y04 notices and normal intent | Two slots already allocated; loyal beats asks beats normal despite lower score; equal band uses old score/id. Existing renewal/lifelong/request notice skips duplicate. Locked/letGo remain ineligible. Drifts adds no horny candidate; preserve an ordinary seekPlayer candidate if the old scoring already chose it. Preserve old intent/tie draws and chosen intent result; do not invent a new IntentId. |
| :211 probability/suppression | D2_Y05 neglect table; D2_Y06 exclusions | Neglect5→no roll;6→30%;7→35%;14,20→70%. Use paired 0.299999/.30 etc. Omit roll for actual closed-week Encounter, Mansion, letGo. Test entry5→updated6 in real runInteractionWeek; a stopped Encounter does not falsely populate encounters. |
| :212 silent outcome | D2_Y07 one stray, with full regulars; D2_Y08 output unchanged | Hall,bond20,Arousal90,neglect6,StrangersLive0/core0; force hit/venue/part→strayed true, Live6/core1, Arousal0, needs.intimacy100, part body base act Strangers/cheating+1, sex.part.outsider+1, strayed+1, one dated history entry “Went looking for a man at the Tavern” for venue draw selecting Tavern. Light shame+5; Dark shared city gain+1 subject to remaining cap. load2 before wear under recommended decision2A; load0 after body. No new regular/discovery/card/report/plan generated by the stray itself. Full regular list unchanged. Next-week-plan collision expected value awaits decision3. Compare full W production/absence reports against same opening no-stray case. |
| :213 gate/clear | D2_Y09 strayed gate and persistence; D2_Y10 floor and clearing | Bond20+strayed=true in Hall accepts planned event through both codecs and core validator; Mansion still rejects route. Tier losses may lower affection and never raise it. every Live24+actual completed W attention clears flag; one Live25 or no attention keeps it; Light parity counter0 without attention must not clear. When clearing removes final eligibility, planned/choice null. Include exactly-bond39/40 and strayed false controls. |
| :214 high-affection planner | D2_Y11 500 seeds and allowed lane; D2_Y12 due80 still resolves | Seeds0..499, Curious lane, affection81: zero newly planned non-approved Encounter; allowing that selected lane's Encounter permits it without requiring a minimum rate. Keep five ntr-plan draws. Due Encounter planned at affection80 still resolves even if current affection81. Owner decision4 must resolve 81 entry becoming80 before planner; do not move boundary to82. |
| :215 Review Focus1 | D2_Y13 Mansion move in/out | Through existing move commands: due harassment, due Encounter, strayed state moved into Mansion→no outcome/relief/harassment/stray, no stale plan/choice. Move out and assign an eligible opening post→normal outside rules resume; no invented cooldown. |

## D2.4 balance and guard

| Requirement | Named test/run | Seeds, fixture, acceptance and expected elapsed time |
|---|---|---|
| 200 NPCs×104 weeks, harassment only | npc-body-balance.test.ts: D2_B01 rate10; D2_B02 rate50 | NPC seeds0..199, W1..104, fresh initial parts, no act load, no NTR/horny, one eligible post per independent NPC history. Average over mouth/breast/vagina/ass across the200 final records:10% strictly<10;50% within30..55 inclusive. 50% comes from a test-only copied catalog base, with exposure0/scent-none; do not change production data. Execute actual harassment/wear path, not a second implementation of formulas. Budget estimate 800–2,500ms combined on TUF; not measured in Step0. Keep default5,000ms; if exceeded, inspect fixture/allocation cost before any change, never raise timeout. |
| 500-seed guard bot | Existing guard-bot.test.ts deep mode; D2_B03 invokes new condition check coverage | Seeds1000..1499,104 weeks,both normal/easy, using existing command selection. GUARD_BOT_SEEDS=500; FIRST_SEED=1000; WEEKS=104; OUT under delivery. Add isNpcCondition per step while retaining the independent validCondition oracle. Update independent planned gate to Hall&&(bond>=40||strayed). Existing DEEP_TIMEOUT=3,600,000ms at :36; this is an existing external evidence run, not one new5,000ms unit case. Expected duration is unmeasured; do not claim the500-seed full campaign fits5s. |
| Full 100-NPC speed | Existing npc-interaction-simple.test.ts:390 across60 measurement branch and fixtures/p7e-e2-path-diff.ts:132 measurePinnedMain | Reuse S1/S12/B input capture,32 warmups,200 samples/checkpoint,median<50ms. Run outside normal unit timing as plan:220 requires; collect raw samples/script/input hashes/node/head/tree. Historical TUF E3b S1/S12/B medians21.5454/28.86235/25.74025ms are prior evidence at349a776e, not D2 results. Existing benchmark lives in a600,000ms test at :470; do not transplant its performance assertion into new balance units. |

Observed machine metadata: Intel Core i7-11800H @2.30GHz,16 logical processors. No benchmark was run while collecting this metadata.

Additional rate test expected elapsed: D2_H02 100–700ms; 500-seed planner D2_Y11 100–900ms. These are workload-based estimates, not timings taken on this head. End Week measurement previously occupied about24 seconds of script work, with process startup outside it. Step0 explicitly forbids execution; actual machine timings must be recorded during the authorized RED/GREEN turn and compared to the unchanged limits.

## Regression release and future runner commands

BEFORE-AFTER.md and SOURCE-PINS.json list existing assertions. Start RED with new tests and only released assertion updates, against MAIN_AFTER_D1C. Do not rewrite old immutable fixtures to manufacture a red/green transition. The Orchestrator independently dry-runs RED before product edits.

```text
R red:d2-body-red -- npx vitest run packages/simulation/src/__tests__/npc-body-week.test.ts packages/simulation/src/__tests__/npc-horny-week.test.ts packages/ui/src/__tests__/report-letters.test.ts
R run:d2-body-green -- npx vitest run packages/simulation/src/__tests__/npc-body-week.test.ts packages/simulation/src/__tests__/npc-horny-week.test.ts packages/simulation/src/__tests__/npc-body-balance.test.ts packages/ui/src/__tests__/report-letters.test.ts
R commit:d2-load C:/Users/ADMIN/.t3/local-drafts/p7desc-d2/commit-d2-1.txt
R commit:d2-harass C:/Users/ADMIN/.t3/local-drafts/p7desc-d2/commit-d2-2.txt
R commit:d2-horny C:/Users/ADMIN/.t3/local-drafts/p7desc-d2/commit-d2-3.txt
R commit:d2-balance C:/Users/ADMIN/.t3/local-drafts/p7desc-d2/commit-d2-4.txt
```

These are unexecuted draft commands, with the requested umbrella config. If decision1 splits the PR, the Orchestrator supplies two exact bases/branches/allowlists and splits the RED file/tests at those task boundaries before execution. R denotes the existing shared haven-run.cjs plus config; no wrapper was written.

GREEN regressions use run:, never red:. After committed-head gates1–7, full CI=1 smoke, deep guard and approved timing, collect §6 evidence on the docs branch before G5. E2e coverage includes1280/1600 and existing320/375 cases, with exact Household/body rows and silent History/counter semantics; no screen/tab rename in D2. No test or runner command in this document ran in Step0.
