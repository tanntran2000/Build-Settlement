# TASK-01 · PR #142 · P7-E E2a

Inspected `c193d314f9c03c854d1d1f10d9296b952f863578` · tree `274795d22491d62886f135b426f5f7fa67074b8e` · 2026-12-18 UTC · GPT-6 (Codex Cloud)

## Sweep A · NPC route eligibility

| Path | Location under `packages/simulation/src/` unless noted | Before final validation | Status |
|---|---|---|---|
| `ANSWER_NOTICE` request decline or accept | `household-week.ts:139–152` | Decline lowers affection. Both paths check `onRoute` and clear `planned` and `choice` together if closed. | COVERED |
| `ANSWER_REFUSAL` successful force on servant | `npc-interaction-command.ts:139–149,156–162` | No cleanup after −5 affection. Intimacy can close the gate. Date adds at least 5 first. | FIXED-BY-C15 |
| `ANSWER_REFUSAL` other outcomes | `npc-interaction-command.ts:79–83,133–155` | Accept and failed force leave both inputs alone. Successful force on slave skips the penalty. No cleanup needed. | COVERED |
| `NPC_ACTION` date or gift | `npc-interaction-command.ts:47–51,187–203` | No cleanup. Date and gift cannot lower affection with current multipliers. Other actions leave gate inputs alone. | COVERED |
| `ANSWER_SECRET` | `npc-secret-command.ts:26–40,47`, `packages/core/src/data/npc-bonds.json:52–55` | Dynamic relationship write. Only debtor/accept affects the gate (+5 affection). No cleanup needed. | COVERED |
| `END_WEEK` unpaid servant wages | `household-week.ts:32–40`, `character-life-command.ts:82–94,148,198` | No immediate clear. The internal city step bypasses intermediate NPC validation. `npc-interaction-week.ts:80` calls `npc-ntr-week.ts:97–99,111` to clear both and skip replanning if closed. | COVERED |
| `END_WEEK` expired request | `npc-interaction-week.ts:60–65,80` | Affection falls before the same two-field clear at `npc-ntr-week.ts:97–99`. | COVERED |
| `END_WEEK` room effects | `character-life-command.ts:172`, `mansion-week.ts:27–32` | After NTR, Mansion residents only, +1 affection. No valid Hall plan can be affected. | COVERED |
| `ANSWER_NOTICE` lifelong or renewal | `household-week.ts:157–180` | Lifelong changes status only. Renewal changes contract. Valid Hall plan stays. | COVERED |
| `SET_ROLE` wife | `mansion-command.ts:87–99`, `packages/core/src/mansion/rules.ts:87` | Servant becomes lifelong in Mansion only. No valid plan on entry. | COVERED |
| `MOVE_NPC_HOME` to Mansion or `MOVE_TO_ROOM` | `world-npc.ts:36–41`, `mansion-command.ts:20–31,100–107` | Shared room move explicitly clears both fields. Room-only command requires Mansion residence. | COVERED |
| `MOVE_NPC_HOME` to Hall | `world-npc.ts:37–46` | Capacity checked. Hall-to-Hall preserves eligibility. Mansion-to-Hall starts without a plan. | COVERED |
| City building changes | `world-npc-apply.ts:13–19`, `tile-trial-apply.ts:115` | Occupied home replacement refused. Upgrade, enablement and post changes leave the home type intact. | COVERED |
| Exit or admission | `npc-acquisition.ts:105–113,126–142,160,181`, `household-week.ts:54–57,73–87,159`, `character-life-command.ts:117–125,141–146` | Sell, release, departure or wife sacrifice removes the NPC. Buy and winning bid initialize a new NPC. No surviving stale plan. | COVERED |

## Sweep B · v18 loads

| Entry | Location under `packages/ui/src/` or `packages/persistence/src/` | C14.4 before strict validation | Status |
|---|---|---|---|
| Title and in-game JSON import | `CharacterLifeApp.svelte:56–57`, `TileManagement.svelte:245–251` → `character-life-save.ts:51–67` | Yes. Probe a known incompatible part on decoded data, validate the rest strictly, then clear only the pair. | COVERED |
| Legacy localStorage JSON, empty slot | `character-life-session.ts:102–113,122–123` | Yes via the JSON decoder before conversion to rows. | COVERED |
| Title Continue and in-game Continue, IndexedDB or memory | `CharacterLifeApp.svelte:23–28,45–48`, `TileManagement.svelte:264–272`, `character-life-session.ts:80–86,96–97` → `session-records.ts:190–204` | No. `recordsToSession` validates the raw candidate at line 196. | FIXED-BY-C15 |
| Migration transaction returns a slot another tab filled | `character-life-session.ts:121–123,82`, `session-records.ts:196` | Same record reader. A competing slot bypasses legacy JSON recovery. | FIXED-BY-C15 |
| Direct raw Character Life object | `character-life-session.ts:43–55` | No. Strict at 51. The game passes decoded results at `TileManagement.svelte:214,251,272`. | UNCOVERED |
| Direct raw NPC-world object | `world-npc-session.ts:9–18` | No. Strict at 14, then 18. Normal caller at `character-life-session.ts:52` already checked the full state. | UNCOVERED |
| World-only and historical formats | `world-session-save.ts:61–79`, `world-session.ts:8–15`, `upgrade-v17.ts:18–24,43–55` | No existing v18 NPC plan in these inputs. World-only carries city and outside. The v17 upgrade creates empty NTR state. | COVERED |

## Findings

**P3 · UNCOVERED for direct callers only.** `packages/ui/src/character-life-session.ts:51` and `packages/ui/src/world-npc-session.ts:14` reject raw objects previously accepted by both functions at the base. Both accept recovered input. I found no third player-facing load path bypassing the two decoders. Hold any UI scope expansion for owner review under C15.3. If raw compatibility is required, reuse narrow recovery on detached v18 captures before these guards. Otherwise document that callers must supply recovered v18 objects.

Minimal regression sketch for both functions, exercised in memory with a valid Planning Hall fixture and a compatible control. The base accepts both raw inputs. Both success assertions fail on the inspected head.

```ts
const raw = structuredClone(live)
raw.npcs[0].ntr.planned = { week: raw.city.world.week, kind: 'harassment',
  laneId: 'strangers', venue: 'post', part: 'hand', absent: false }
raw.npcs[0].ntr.choice = 'peek'
const world = ({ city, outside, npcs, bonds }) => ({ city, outside, npcs, bonds })
expect(prepareCharacterLifeLoad(live, raw, live.city.revision).success).toBe(true)
expect(prepareNpcWorldSessionLoad(world(live), world(raw), live.city.revision).success).toBe(true)
```

**P2 · C15.1 reproduced.** `packages/simulation/src/npc-interaction-command.ts:146,160`. Seed 42, week 2, seq 0, Hall servant at 40/40, force roll 43 below chance 90. With a plan and `peek`, the dispatcher returns `EXECUTION_ERROR`. Removing only that pair yields `forced` and affection 35. Share the C14.1 cleanup after the complete outcome and before validation.

**P2 · C15.2 reproduced.** `packages/persistence/src/session-records.ts:196`. The base reads the same stored rows. The head throws `Invalid store record: characters:npc_w1_guild_0` and Continue reports damage. Reuse C14.4 on detached NPC data before the first list check. Keep strict rejection of a second malformed field and preserve the source rows.

## Evidence and scope

`FIXED-BY-C15` means addressed in the plan at `d9960503d697a8cd6059e6f0e590a5681f0afd61`, still failing here. Both C14 operations are inline at this head. `packages/core/src/ntr/rules.ts:16–19` requires a Retainers’ Hall and floor((affection + attraction) / 2) ≥ 40. See `packages/core/src/world/npc.ts:87–95`. Status influences effects indirectly. No post-admission attraction write was found.

- `git diff --check e762c9d...HEAD` exited 0. Vitest 4.1.12 via `startVitest` against detached sources, filters `npc-ntr`, `session-records.test`, `character-life-session.test`, `world-npc-session.test`, `npc-interaction-consent.test`, `household-week.test`. 10 files, 574 passed, 8.29 s, exit 0.
- In-memory Node probes using `mainFixture('hall-39', 1)` exited 0 with the above failures observed. Unpaid wages reached 35, expiry and decline reached 37, all cleared both fields. Hall transfer and lifelong retained both. Mansion transfer cleared both. Input snapshots remained unchanged.
- JSON and legacy migration cleared only the pair. JSON then advanced `END_WEEK`. A second fault (`absent = 1`) returned `INVALID_SAVE_STATE`. Direct raw and stored comparisons used base `e762c9d0ca3025347f17b38caba02ae9addec0d8`. Storage probes used memory. IndexedDB and the migration race were traced statically. No full smoke or later Builder revision tested.

Inspected commit `c193d314f9c03c854d1d1f10d9296b952f863578`.

VERDICT: FAIL
