# C15 RED and targeted GREEN

Owner Tân, verbatim: "Sửa cả 2, Astra lần 3 (Recommended)". Binding plan d9960503d697a8cd6059e6f0e590a5681f0afd61; Step 0 accepted. Source base c193d314f9c03c854d1d1f10d9296b952f863578, tree 274795d22491d62886f135b426f5f7fa67074b8e. The lookup HOLD was explicitly released; correct fixture helper read only, hash unchanged.

RED phase red:e2a-c15-contracts-r1 at unchanged C193 with no product edits: 183 total, **2 intended failures / 181 passing controls**, no skip, setup failure, unexpected pass or timeout. Command UTC 12:48:02.974Z → 12:48:09.977Z, 7.003 seconds, test exit 1 as required; runner RED phase exit 0.

| Regression | Expected RED | Actual RED / assertion | Case ms |
|---|---|---|---:|
| C15_F1 dispatcher successful force | Command rolls back with pending plan after bond drops below 40 | `result.success` false vs true at npc-ntr-c14.test.ts:84:92 | 31.3305 |
| C15_F2 stored main slot, harassment hand | Strict NPC-list validation rejects before recovery | StoreRecordError vs undefined at session-records.test.ts:159:109 | 40.9550 |

The compatible mouth-plan slot control and the second-malformed-field caught=4 control passed already, as did every pre-existing case in both files. Raw c15-red-r1.json contains every result; C15-RED-CLASSIFICATION.json records exact failure stacks and UTC/exits. C15-RED-SOURCE-SNAPSHOT.json and c15-red-source/ freeze the RED tests. Their bytes did not change during GREEN.

Implementation: one shared core clearNtrPlanOutsideRoute helper replaces the C14 request-decline inline cleanup and is called by answerRefusal before validation. One shared recoverV18NtrPlans helper extracts the C14 narrow recovery and serves both JSON decoding and stored records. Current stored NPCs are captured as detached plain data before any recovery write; source rows and getters are not mutated/invoked by the capture. Complete strict validation still precedes clearing planned/choice. No body act is invented. Every other malformed shape still rejects.

Targeted GREEN run:e2a-c15-green-r1: **369/369 in seven files**, no failure or skip. UTC 12:50:58.186Z → 12:53:32.140Z, 153.954 seconds, exit 0. This is the uncommitted C15 candidate at HEAD C193; all 21 tested byte pins are recorded, to be compared with the commit. C15-TARGETED-GREEN.json includes the four new case durations. The full no-route comparisons passed and the once-only oracle SHA remains 010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834.

Seven changed files, all inside the 21 approved paths: the two test files, core/ntr/rules.ts, simulation/household-week.ts, simulation/npc-interaction-command.ts, persistence/character-life-save.ts and persistence/session-records.ts. BOM/line endings preserved, no blank EOF line, no fixture/golden/pin/dependency/timeout/threshold edits. Candidate source snapshots are retained in c15-green-source/.

The accepted measurement harness requires a clean committed candidate (lines 163–164). The Orchestrator explicitly released commit-before-timing. Next: commit GREEN → ports/quiet → exact-head 50 ms timing → quiet/gates 1–7 → full CI=1 smoke → size <250,000 B → normal push and remote confirmation. Any test/gate/budget failure is HOLD, no retry.

CURRENT: GREEN candidate committed as 8975226fd3f960b596375a576acec263fcd46045, tree f837c758c9c4b284ebe63e7e1d438ab4d3a4336f (7 files, +127/-26). All 21 targeted candidate byte pins match the commit; raw committed blobs and separate hashes are in C15-COMMITTED-SOURCE.json. Ports 4173/4174 free before quiet. Starting quiet:e2a-c15-timing-quiet-r1, unchanged 12 rounds / mean <=10% / max <=15% / 300 seconds. Timing, gates, smoke, size and push at this new head remain pending.
