# City source readers

Trial tree: `5281a6d1c5d6c0bea6f09f1c161178b4e0e63e19`. A source scan of product files found these direct `household.source` readers; the typecheck also covers the expanded `NpcSource` union.

| Reader | City behavior / evidence |
|---|---|
| `core/src/trial/acquisition-replay.ts` | Explicit city branch validates key/name and the admission week; city departures use their own proof and never permit sold. The existing market branch stays separate. The join tests cover week-one residents present/released/dead/returned in weeks 1 and 3 through save/load and detached rows. |
| `core/src/world/npc-price.ts` | npcSellMilli delegates to npcValueMilli; city maps to the Guild base and stays finite. The command rejects a servant sale with NOT_A_SLAVE. Tested in npc-city-source and wander-join. |
| `persistence/src/upgrade-v21.ts` | The historical reader refuses a city source in a claimed v21 payload, while current serialization/records accept the complete validated v22 state. Four upgrade tests and current round trips pass. |
| `simulation/src/household-week.ts` | City-only contract return requires a home outside the Mansion and r1 leading at Willing or Corrupted. Normal renewal behavior is retained for the four other tested conditions. |
| `ui/src/acquisition-view.ts` | The source label reads City from WANDER_TEXT. The observation contains no direct household-source reader and has no diff, as clarified. |

The generator and household validator additionally accept city with the specified adult servant profile. The 1,000-generation test and full typecheck pass. The catalog test confirms all 40 family words are unique and absent from other given names, epithets, rival words and regular names.
