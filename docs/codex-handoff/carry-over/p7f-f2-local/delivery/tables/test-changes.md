# Approved changes to existing assertions

All changes are covered by plan points 19, 20, 24 and 26. The supplied patch blob `9b1ef94919f340bd104076563240be726dfa6428` was verified and applied, not transcribed. The complete exact diff is in `release.patch`.

| Existing file / cases | Before | After | Authority |
|---|---|---|---|
| crime-view.test.ts: renders 1, 2, 3 raid deaths | `A gang attacked the garrison: N soldier(s) died.` | `A gang attacked the garrison. N died.` | 24, 26; explicit release addition |
| garrison-view.test.ts: 0, 1, 6 garrison workers | `Soldiers N · Garrison +G Security`; `Garrison: N soldier(s), Security +G.` | `Garrison N · +G Security`; `Garrison: N on duty, Security +G.` | 24, 26 |
| garrison.spec.ts: New Game, Watch House, report, raid | Same former soldier wording | Exact garrison/on-duty/death copy above; numeric/state comparisons retained | 24, 26 |
| crime.spec.ts: raid; New Game forecast | Former raid wording; `Crime events: 10% a week` | Exact new raid copy; `Crime events: 7% a week` from the actual weekly preview | 24, 26; retain Step 0 forecast |
| goods-stock.spec.ts: both widths | `Manager — Farm (field-1)` / Processor (plain-1) / Market (spec-1) | Same tiles, each `2 of 2 places free · leads`; output +0 %, output +0 %, item discount +0 % | 19, 26 |
| world-npc-session.spec.ts: built manager choices | Former Manager labels | Same tile labels with places, role and marginal part: initial Market +2 %, later +0 %; Farm starts 2/2 leads and becomes 1/2 helps | 19, 26 |
| character-life-navigation.spec.ts: stale/full Work; keyboard at both widths | “Unavailable”; only free Farm row; no combobox when all full | Exact tile-named full reason; free Farm plus disabled full Processor; one combobox with both disabled full rows | 19, 26 |
| character-life-navigation.spec.ts: outside Farm summary | First NPC's name | Actual lead `Resident field-1 · 1 helping` | 20, 26 |
| character-life-navigation.spec.ts: unapplied Work draft while Reports open | Hidden selector value asserted | Hidden selector absent; original draft value still asserted after reopening lazy Work | 26; approved Step 0 assertion |
| character-life-boundary.spec.ts: observation/UI parity | Exact old free labels over all options; no combobox if full | Exact free tile order and tile prefix; places/role/part label grammar; full reasons and disabled full rows last | 19, 26 |

The trial's own sole-lead test now expects just her name, replacing the prior `0 helping` suffix (point 20). No game result, digest, limit, refusal assertion or timeout was weakened. The new prepared-play/full-replay test was separated into timed phases after its first whole-suite timeout; all assertions, both 20-week runs and all 20,000 ms limits are retained.
