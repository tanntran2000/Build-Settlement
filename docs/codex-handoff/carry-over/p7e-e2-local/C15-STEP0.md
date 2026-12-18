# C15 Step 0 — route-gate and v18 load sweep

Builder: gpt-6.1-sol / xhigh. Pinned source head **c193d314f9c03c854d1d1f10d9296b952f863578**, tree **274795d22491d62886f135b426f5f7fa67074b8e**, clean worktree. Correction 15 is fully read from plan commit **d9960503d697a8cd6059e6f0e590a5681f0afd61**, raw SHA-256 **c05a83e9e96f622775e7edd7507882223f3a395d5fc5f660bf4b0e1ec6a104a2**. Owner Tân, verbatim: **"Sửa cả 2, Astra lần 3 (Recommended)"**.

The complete Astra round 2 message was read at [P7-E E2a Astra r2](t3-thread://v2/82f1d24c-48b3-45c2-816a-f3148433510a/mcp:f17ad0c4-d7d9-4c34-9e73-76047c5e508c), final position 81, untruncated. It reports exactly two P2 findings: forced-refusal gate closure and local-record v18 recovery.

**Result: no additional uncovered production route found beyond C15.1 and C15.2. Continue without a new approval.** Strict UI preparation helpers are listed below with all their production callers; their inputs have already passed JSON or stored-record loading. They are not additional raw persistence ingress routes.

No product or test file has been edited for this sweep. Ports 4173/4174 are free at Step 0; they will be checked again by each quiet phase. No branch switch, stash, reset, checkout, clean, install, test, build or server was used for this Step 0. Fetch ran through `run:e2a-c15-fetch` and exited 0.

## Method and source pins

The assigned worktree has no .codegraph directory. codebase-memory was consulted first: index generation 2026-12-08T08:43:42Z, no watcher for this worktree; the NTR files are untracked by that generation, changed files are stale, and test/e2e subtrees are excluded. Graph hits were treated as provisional. Every conclusion below uses current-source searches and reads, including generic relationship writes and every production caller of the load helpers. Whole-repository TS/Svelte searches include all packages, tools and tests/e2e; test injections and fixture builders are distinguished from player-facing load paths.

[C15-STEP0-PINS.json](C15-STEP0-PINS.json) pins 40 complete source blobs with their exact `git show c193d314...:<file>` commands and SHA-256. The raw files in `c15-step0-source/` retain committed bytes; each numbered line below can be reproduced by numbering that pinned Git output. No native text pipe or sed was used. Current files were read as UTF-8; no source rewrite was performed.

## Gate definition

`packages/core/src/ntr/rules.ts:16–19`: `onRoute` reads the home tile's building type `retainers-hall` and `Math.floor((affection + attraction) / 2) >= NPC_NTR.gate.bondMin` (40). `packages/core/src/world/npc.ts:88–89` rejects a pending plan for Mansion home `estate-1` or bond below 40. Household status is not itself a route predicate; its changes are nevertheless inventoried as requested. There is no production command that writes an existing NPC's attraction: it comes from generated initial relationship data or a validated loaded snapshot.

## Commands that write a requested input, and their cleanup

| Command / branch | Pinned file:line and current effect | Existing cleanup or reason no cleanup is required |
|---|---|---|
| `NPC_ACTION` date | `simulation/src/npc-interaction-command.ts:44–51`, positive date affection | Cannot close the gate: current data date affection is +5, hobby multiplier 2, positive roleplay multiplier (`core/src/data/npc-interaction.json:6,21–27`). No pending plan is invented. |
| `NPC_ACTION` gift | `npc-interaction-command.ts:199–203`, rarity affection | Current values +2/+4/+6/+8 (`npc-interaction.json:5`), scaled by positive trait/lord multipliers; cannot close the gate. |
| `ANSWER_REFUSAL` accept / force failure | `npc-interaction-command.ts:79–85,150–157` | Trust/resentment/obedience/lock and log only; no affection/attraction/status/home change. No gate cleanup required for these branches. |
| `ANSWER_REFUSAL` successful force, servant | `npc-interaction-command.ts:139–147`: applies completion, then `relationship.affection = clamp(... + force.success.servantAffection)` | **Uncovered C15.1.** Current value -5; pending plan/choice remain before strict validation at :160. Before → after: rollback `EXECUTION_ERROR` → normal forced outcome, affection 35 in the approved regression, pending refusal settled and NTR planned/choice null. |
| `ANSWER_NOTICE` request decline | `household-week.ts:144–149`, affection decreases | Already covered C14.1: `if (!onRoute(next, npc)) { npc.ntr.planned = null; npc.ntr.choice = null; }` before final validation :152. |
| `ANSWER_NOTICE` request accept, renewal and lifelong answers | `household-week.ts:139–142,168–177` | Accepted request does not reduce affection. Renewal changes contract only; lifelong accept changes servant to lifelong at :174 without changing home/bond. Status is not a gate input in the actual predicate. Notice release delegates roster removal :159–160. |
| `ANSWER_SECRET` | `npc-secret-command.ts:26,34–40`, generic relationship delta writer | Data inspected, not assumed: the only gate-stat delta is debtor/accept affection +5 (`core/src/data/npc-bonds.json:51–55`); no negative affection or attraction delta. Cannot close the gate. |
| `MOVE_NPC_HOME` into Mansion | `world-npc.ts:36–41` delegates `moveNpcToMansionRoom` | Already clears planned/choice at `mansion-command.ts:26–30`, after availability checks. Failed move does not publish a change. |
| `MOVE_NPC_HOME` into another Hall | `world-npc.ts:42–46`, home assignment | Gate stays Hall-based; moving out of Mansion can open it, but a valid Mansion input already has planned null. No close/invalid-plan branch. Capacity/home checks at :37–43. |
| `MOVE_TO_ROOM` | `mansion-command.ts:100–107` | Existing Mansion-only precondition, delegates the same clearing helper; valid input cannot contain a Mansion pending plan. |
| `SET_ROLE` wife | `mansion-command.ts:80–98`, servant becomes lifelong | Residence remains Mansion (role availability enforces it); no affection/attraction change. No new gate closure. Other role/training/furniture commands do not immediately write these inputs. |
| `BUY_NPC` and winning `BID_NPC` | `npc-acquisition.ts:105–113,150–181`, new NPC home and Light-lord affection bonus | New owned NPC only, generated with empty NTR (`core/src/world/npc-generator.ts`); no existing planned record is carried into admission. |
| `SELL_NPC`, `RELEASE_NPC`, notice release | `npc-acquisition.ts:126–144` | Remove the whole NPC, profile and bonds; no surviving NPC route input is changed. |
| `END_WEEK`: unpaid wages | `household-week.ts:34–39`; called by `character-life-command.ts:82–85` | Affection can decrease. Internal `world-npc-apply.ts:8–20` does not strictly revalidate the intermediate NPC list. Existing NTR cleanup runs before final validation (:148,198 in dispatcher; `npc-interaction-week.ts:80`; `npc-ntr-week.ts:97–104`). |
| `END_WEEK`: expired request | `npc-interaction-week.ts:60–65` | Affection decrease precedes `runNtrStep` :80; off-route planned/choice are cleared at `npc-ntr-week.ts:99` before dispatcher validation. |
| `END_WEEK`: contract departures / Wife departure | `household-week.ts:54–87`, dispatcher `character-life-command.ts:117–146` | Entire departed NPC is removed; no dangling plan owner survives. |
| `END_WEEK`: post-NTR Mansion affection | `character-life-command.ts:172`, `mansion-week.ts:28–32` | Mansion residents only (already off-route with planned null); current Mansion catalog's only npcAffection effect is +1 (`core/src/data/mansion.json:392–394`). No gate-closing loss after NTR. |
| `BUILD`, `REPLACE`, `UPGRADE`, `SET_ENABLED` as possible home-type changes | `world-npc-apply.ts:13–14`; `tile-trial-apply.ts:114–115,145–178` | Occupied home replacement rejected `HOME_OCCUPIED`; fixed estate cannot be replaced. Upgrade retains type; enabled flag is not read by onRoute. Building an unoccupied tile cannot close an existing resident's gate. |
| Remaining dispatcher commands | `character-life-command.ts:18–20,39–72`; item command :8–10, purse command :7 | Assignment, unassignment, law/crisis, workforce, next-week, research, clearing, item/equipment/consumable, levy/donation/robbery branches do not write NPC affection, attraction, status or home. Consumables are Player-only (:26 in item command). No additional gate-close route. |

The generic relationship writer in ANSWER_SECRET was checked against every current answer, and every post-NTR affection writer was checked, rather than relying only on direct `.affection =` searches. Initial relationship creation and NPC generation are initialisation, not mutation of an existing planned NPC.

## Every v18 persistence ingress and downstream preparation path

| Entry/path | Pinned file:line | Recovery status |
|---|---|---|
| Character Life JSON decoder | `persistence/src/character-life-save.ts:29–68` | **Already C14.4.** Owned JSON.parse copy :33; narrow known incompatible-part probe :53–65; full strict validation :66; drops only planned/choice :67. This logic will be extracted and reused, not duplicated. |
| Title-screen file import | `ui/src/CharacterLifeApp.svelte:50–57` | Calls that JSON decoder :56; inherits C14 recovery. |
| In-game file import | `ui/src/TileManagement.svelte:235–251` | Decoder :245 precedes prepare/publication :251; inherits C14 recovery. |
| IndexedDB local slot | `ui/src/character-life-session.ts:89–97`, `:80–86`; `ui/src/indexeddb-store.ts:24` | Raw store read → `recordsToSession` :82. **Uncovered C15.2**, same single recovery boundary as below. |
| In-memory fallback local slot | `character-life-session.ts:26–28,94–97`; `persistence/src/memory-store.ts:7` | Same stored-record boundary, not a separate decoder. C15.2 covers it. |
| `recordsToSession` public record loader | `persistence/src/session-records.ts:190–204` | **Uncovered C15.2.** `isWorldNpcList(candidate, city)` :196 precedes any recovery. Before → after: known incompatible harassment part rejected as damaged → detached NPC recovers planned/choice only before the strict list check; all other malformed fields still rejected. Source records must remain unchanged. |
| Title Continue / cached Continue | `CharacterLifeApp.svelte:20–25,45–48` | Cache is populated only from `readLocalCharacterLife`; C15.2 fixes its upstream record loader. No raw unchecked cached-state load. |
| In-game Continue | `TileManagement.svelte:262–272` | `readLocalCharacterLife` :264 before preparation; C15.2 covers upstream record path. |
| Legacy localStorage migration | `character-life-session.ts:102–123` | Current-v18 legacy JSON calls `deserializeCharacterLifeSave` :108; already recovers before :113 records and :123 read. A transaction returning an existing main slot flows through C15.2. |
| `prepareCharacterLifeLoad` | `ui/src/character-life-session.ts:43–55` | Strict second-stage captured snapshot, no own recovery. Whole-repo caller search finds only `TileManagement.svelte:214` in production; its inputs are the recovered decoder/readLocal results above. No independent raw save ingress. |
| `prepareNpcWorldSessionLoad` | `ui/src/world-npc-session.ts:9–18` | Strict second-stage helper; only production caller is `prepareCharacterLifeLoad` :52 after full Character Life validation. Direct raw calls exist in tests only. Inherits upstream C14/C15.2; no separate current NPC JSON file decoder exists. |
| `prepareWorldSessionLoad` and base world JSON | `ui/src/world-session.ts:8–15`; `persistence/src/world-session-save.ts:61–80` | WorldSession is city/outside only; strict keys exclude an NPC roster. No planned field to recover. |
| Tile-only JSON and `LOAD_TRIAL` | `persistence/src/tile-trial-save.ts`; `tile-trial-apply.ts:101–105`; `character-life-command.ts:38` | Tile/city-only data, no NPC roster. Direct LOAD_TRIAL is refused by Character Life; safe preparation supplies only the base city. |
| v14–v17 load chains | `persistence/src/upgrade-v17.ts`, decoder :43–45, records :228–231, UI preparation :47–50 | Historical versions initialise empty v18 NTR via upgrade; current v18 bypasses upgrade and uses the boundaries above. Not an extra v18 raw ingress. |
| E2e storage/fixture helpers | `tests/e2e/storage.helpers.ts:19`, relevant file-import tests | Delegate to recordsToSession/decoder. Test-only direct preparation and regression state injection do not create another production load path. |

Serializers validate exports and do not recover mutated live state; they are not load ingress. IndexedDB and memory store APIs transport records, not sessions, and therefore rely on recordsToSession rather than each inventing recovery.

## Planned implementation, within the approved 21 paths

The C14 cleanup and recovery currently appear inline, not as named shared functions. C15 requires no duplication: extract the existing gate cleanup into a core ntr/rules helper, used by household-week and answerRefusal; extract the existing narrow plan recovery in character-life-save, used by the JSON decoder and session-records before isWorldNpcList. Both extraction locations and callers are already within the 21 approved paths. Each record NPC is detached before any recovery write (R-038/LAW-06).

RED changes only `simulation/src/__tests__/npc-ntr-c14.test.ts` and `persistence/src/__tests__/session-records.test.ts`. Expected two regression failures: successful force returns EXECUTION_ERROR before the fix; stored-slot incompatible plan rejects before the fix. Existing C14 and malformed-save controls remain green. Exact assertions only. No fixture/golden/pin regeneration, dependency, CI, timeout or threshold edit.

The runner config gains exactly npc-interaction-command.ts, session-records.ts and session-records.test.ts (18 → 21). After RED: GREEN, full targeted suite and frozen oracle check, candidate quiet/timing (<50 ms median, full cold/p95/max), commits, quiet/gates 1–7, full CI=1 smoke, exact-head size <250,000 B and normal push with remote confirmation. Any additional route, out-of-scope path or unexpected test/gate failure is HOLD.
