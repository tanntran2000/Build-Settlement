# P7-DESC D2 Step 0

## Owner decisions (unresolved; recommendations only)

1. **Split at the approved task boundary.** A: D2a = D2.1–D2.2, D2b = D2.3–D2.4; B: keep one oversized D2 PR. **Recommend A.** Estimate 1,950–2,670 changed lines excluding fixtures (580–780 product, 1,370–1,890 tests). Plan Global Constraints:30 requires a split above about 1,500. Branch/config below remain the exact requested D2 umbrella draft; the Orchestrator must issue per-split branches/configs after the owner selects the split.
2. **What is a silent stray's body outcome?** A: exactly one base act and load 2, with P7-E lane gain/XP/shame/Corruption, no extra act; B: the full normal Encounter extra-act chance, therefore sometimes two body entries and load 3. **Recommend A**, matching plan D2.3:212 (“load 2”, “body record +1”). Spec §9:198–201 calls it the P7-E Encounter outcome, whose existing implementation includes an extra at npc-ntr-week.ts:85–86. Neither secretly discard XP nor add an unapproved extra. This decision concerns the gameplay difference, not how to name a random stream.
3. **A stray after the NTR step has already made a next-week plan.** A: keep that independent P7-E plan and warning; “no planned” means the stray itself creates no plan. B: cancel that newly generated plan and its warning for the straying NPC. **Recommend A** to preserve an already legitimate P7-E choice. Plan D2.3:211 says “no planned”, but Decision 6:99 places body after the entire NTR step; npc-ntr-week.ts:197–206 already plans and emits warnings there. A due Encounter from the *closed* week is settled: it suppresses straying by the encounter tally. The unresolved collision is a *new next-week* plan, including an Encounter that already commits next week's absence.

4. **Which affection protects next-week planning?** A: snapshot affection at NTR-step entry, so 81 is protected even if Curious tier loss changes it to 80; B: use affection after tier loss, so that same 81-entry fixture may receive an Encounter. **Recommend A**, matching the explicit 500-seed D2.3:214 acceptance case. Existing tier loss occurs at npc-ntr-week.ts:187 before planning at :201; spec §15 calls for final values but does not settle this protection snapshot. Do not change 81 to 82 to hide the boundary.
5. **What does an active city post mean for everyday harassment?** A: the existing active-post predicate plus an enabled opening building, even if staff/upkeep/material shortages produce no output; B: only a post whose operation actually runs in W. **Recommend A**, using the existing active-post abstraction without adding a new staff threshold or running allocation twice. Plan:99 and spec:176 say “active”/“worked” without defining failed-operation cases. Paused/demolished/rest/absence exclusions are already fixed.

## Points for the Orchestrator

| Point | Required resolution before a RED release |
|---|---|
| Random contract | The four new prefixes do not exist at the base. Existing outcome() creates ntr-extra (two draws); calling it unchanged for a stray adds a legacy invocation and may share a Player-extra salt in the closed week. Keep all existing call sites/draw positions unchanged; extract an outcome application that accepts explicit XP/extra results. The approved stray stream has only happens/venue/part, leaving no independent XP draw. Recommend a dedicated new `stray:<closedWeek>:<npcId>:xp` substream (one draw), plus an extra substream only if owner decision 2B. This is an implementation contract clarification for the Orchestrator, not an owner decision. Do not claim stream proof is complete until this is released and a trace runs. |
| D2 probability reachability | With exposure 0, no scent and valid Corruption 0–100, everyday chance is 10–20%; 60% cannot occur in a valid D2 save. Test cap arithmetic with a clearly synthetic helper input/config; rate 20% uses Corruption 100. Balance 50% needs a test-only catalog copy/injection, not product numbers, clothes or scent. |
| Working snapshot | Capture from the opening state before production/life/household changes and before orderedRest is cleared. Reuse the existing active-post/training predicate and absence result without another random draw. The active-building/failed-operation distinction is owner decision 5; do not invent a positive-worker threshold. The snapshot remains fixed before closing mutations. No retrospective test of closing `working`. |
| Evidence status | Fetch and source reads ran; no product/test edit, tests, build, install, server, runner, branch/worktree change, commit or push ran. All future expectations are proposed, not observed failures or passes. Read-only Step 0 cannot certify the requested 5,000 ms runtime; estimates and historical timing are separated in TEST-PLAN.md. |
| Release discipline | Pin the actual merged main tree against D1c tree a0bd194524911a4f59c968ebda958ca21c7bade8; replace MAIN_AFTER_D1C only on release. Revalidate if D1c changes. Keep immutable old goldens; classify an unexpected failure before changing an assertion. Two failed fix iterations require the repository's stop rule. |

## Item answers

| Brief item | Answer |
|---|---|
| 1 Allowlist | allowlist.json: 11 exact product paths from the D2 row and 19 explicit test paths. BEFORE-AFTER.md gives reasons and distinguishes new tests, authorized pin changes and regression-only extensions. No additional product path is currently required; the core barrel already exports condition/rules. |
| 2 Contracts | CONTRACTS.md contains concrete TypeScript signatures, tally key/value meaning, worked semantics, report shape and every condition/NTR field writer. |
| 3 Order | END-WEEK.md lists both dispatch levels, call locations, old/new value readers, and the unsettled next-plan collision. |
| 4 Random | END-WEEK.md lists all End Week npcLifeRandom stream families and draw counts. SOURCE-PINS.json and SEARCH-EVIDENCE.json preserve base text/negative-search evidence. Static non-collision is proved; future dynamic draw preservation remains a RED/GREEN obligation. |
| 5 Pins | BEFORE-AFTER.md inventories exact pin locations, before → after rules, outside-Mansion working fixtures, high-Arousal cases, UI load shapes, persistence, e2e Stress/Letters/History, frozen goldens/replays and guard/balance. The full successful partitioned searches are retained; an earlier oversized truncated scan is excluded as evidence. |
| 6 Edges | END-WEEK.md contains all requested edge cases, including closed-week due Encounter versus next-week planned Encounter, full regulars, safe-counter overflow and shared cap. |
| 7 Tests | TEST-PLAN.md maps all D2.1–D2.4 bullets to named tests, fixtures, expected values, seeds, bounds and estimated runtime without executing them. |
| 8 Size | 580–780 product; 1,370–1,890 tests; no fixture regeneration anticipated. Total 1,950–2,670 excludes fixtures. Recommend D2a/D2b as decision 1. |
| 9 Config | p7desc-d2-run.json models the delivered D1c config exactly, with the requested branch/delivery/base placeholder. run: is GREEN; red: is expected failure only. Commit messages are UTF-8 LF no-BOM files; the future syntax is R commit:<label> <path>. No command was run. |

## Provenance and limits

Code: 2d606fadaad33a3de147bddddb2e682a2e7ff289; tree a0bd194524911a4f59c968ebda958ca21c7bade8.
Plan/spec: b2c998e3e6bd9b09b30ee115ba06431dda26de22. Brief: c4106205104f2d8dcfd63ceda415ec3ab2a12d4e.
Builder: gpt-6.1-sol, xhigh, TUF, 2026-12-22.

Implementation choices: preserve the existing exhaustion/recovery timing (no new exhaustion pass after body); FIFO mark eviction with insertion order as tie break; integer stat clamp; omit empty body; freeze body rows/array; stable NPC-id iteration; append a Household report group using npcId null; preserve normal intent selection/draws and add horny request priority independently.

The installed codebase-memory skill was read. Its project inventory has no index for this checkout or p7e-e4b; coverage lookup returned “project not found or not indexed”. No index was created or refreshed. All source evidence therefore uses git show/git grep at the pinned commit.

Retained: main checkout for object reads and untouched p7e-e4b for later authorized execution. No storage cleanup; 0 bytes reclaimed.
