# Mansion R4 · Astra’s round-two household Comfort control

**The threshold is 10,000 milli Gold.** End Week pays the Maid **2,000**, then charges **2,000** for the level-2 Retainers’ Hall at `house-5`, then attempts the Mansion’s **6,000**. The original fixture already places `house-5` before the Mansion. The home-upkeep loop charges buildings with NPC beds even when their `enabled` flag is false. Ordinary operating charges in this control total **0**. [Home-upkeep allocation](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/tile-trial-week.ts:153>)

Replayed on Node **v24.19.0**, exit **0**, at `781cff895bc0b5aa82571a995e1e41963fc372bb`, tree `ec67509af2477b8109bfdc4621877559249e2e76`. The worktree contains the Builder’s in-progress tests. The replay imports the committed fixture and product modules directly. It does not invoke those tests.

## Receipts

All amounts are milli Gold. Each row is an independent End Week from a freshly imported Planning save.

| Opening Gold | Wages paid | Operating paid | Earlier Hall paid | Gold at Mansion | Mansion due | Mansion paid | Later Hall paid | Closing Gold | Comfort, panel and report |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 9,999 | 2,000 | 0 | 2,000 | 5,999 | 6,000 | 0 | 2,000 | 3,999 | **2 / 1 · unpaid** |
| 10,000 | 2,000 | 0 | 2,000 | 6,000 | 6,000 | 6,000 | 0 | 0 | **5 / 1 · paid** |
| 10,001 | 2,000 | 0 | 2,000 | 6,001 | 6,000 | 6,000 | 0 | 1 | **5 / 1 · paid** |

The dispatcher reports wages, scheduled operating upkeep, the Mansion receipt, aggregate household upkeep and closing Gold. The per-Hall amounts above are reconstructed from saved map order and catalog dues, then checked against both aggregate household upkeep and closing inventory. The three household **paid / unpaid** totals were **4,000 / 6,000**, **8,000 / 2,000** and **8,000 / 2,000**. Tax, goods revenue, law income, farm Gold, training spend, luxury imports and Gold theft were all zero. The crime event was null in all three rows.

## Fixture and edits in execution order

1. Call `town()` using its default seed **42**. It calls `createCharacterLifeSession` with a cloned default Player draft and current name `Market Keeper`, sets the active settlement’s inventory Gold to 1,000,000, and calls `seedFixtureMansionBeds(city)`. [Starting fixture](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts:5>)
2. Call `populate(s, ['estate-1'])`. It sets wall ring 2 and world week 2. It replaces the building objects **in their existing tile positions**, in assignment order `estate-1` (level-3 Mansion), `estate-2` (level-2 Retainers’ Hall), then `house-5` (level-2 Retainers’ Hall). Each starts enabled with zero workers. It reseeds beds for one Mansion resident, keeping the Master Suite and Throne Room and creating Maids’ Quarters as `room-3`. It generates one guild servant with `acquisitionNpc(s.outside.seed, 1, 'guild', 0, 0)`, sets her home to `estate-1` and room to `room-3`, fills her recent birthday history as in the helper, and appends her and her matching profile. Her generated contract already has 20 weeks left and a 2,000-milli wage, with zero unpaid weeks and stress hits. [Population helper](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts:27>) · [Bed helper](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/core/src/__tests__/helpers/npcs.ts:21>)
3. Set `s.npcs[0].household.role = 'maid'`. Set **`rooms[0].furniture = ['cooking-tools']`**. That is the **Master Suite** (`room-1`). The Throne Room (`room-2`) and the Maid’s own Maids’ Quarters (`room-3`) have empty furniture arrays. All three rooms are level 1 and `nextRoomSeq` is 4.
4. The original probe first read `mansionTerms(s).upkeepMilli` (6,000) and checked opening balances 5,999, 6,000, 6,001 and 0 on the still-populated city. All four reported paid and 5 / 1. Only the probe’s opening Gold was reassigned between calls. Every dispatched next state was discarded.
5. To make the boundary control, set `classes.free = 0`. Set `common` and `elite` to zero for Makers, Luminaries and Merchants. Set the four bound counts (Free, Makers, Luminaries, Merchants) to zero. Set **only** `cohorts[0].count` to zero in the active settlement. That cohort is `weekly_middle`. The named Maid and profile are still present.
6. Iterate the existing city tiles in place. For every tile with a building whose **tile ID does not start with `estate-`**, assign `{workers: 0, enabled: false}` to that building. This includes `house-5`. The estate buildings retain their helper-supplied values. The map order stays canonical throughout. In the resulting map, `service-1` is empty. The three buildings that incur NPC-home upkeep appear in this order:

   | Zero-based map index | Tile | Building | Level | Enabled | Workers | Due |
   |---:|---|---|---:|---|---:|---:|
   | 34 | `house-5` | Retainers’ Hall | 2 | false | 0 | 2,000 |
   | 73 | `estate-1` | Mansion | 3 | true | 0 | 6,000 |
   | 74 | `estate-2` | Retainers’ Hall | 2 | true | 0 | 2,000 |

7. The original probe found the first paid balance by binary search from 0 to 20,000, then replayed it at −1, equality and +1. For **every** trial it sets `stock(s).gold`, calls `serializeCharacterLifeSave(s)`, and passes the returned `text` directly to `deserializeCharacterLifeSave`. It snapshots the imported state as JSON, dispatches `END_WEEK` with the imported week and revision via `succeeded`, and evaluates `mansionView(loaded.city, loaded.npcs, loaded)` on that same imported opening state. It checks quote/report equality and byte-for-byte preservation of the imported state’s JSON before trying the next balance. [Dispatcher fixture helper](<C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts:15>)

## Executable PowerShell reproduction

Run the block from `C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01` using the repository’s installed dependencies. The first part is the original round-two stdin script, including its shared import prelude and binary search. The appended receipt audit prints the three home allocations and asserts them against the real dispatcher results. All state changes in the script are in memory.

```powershell
@'
import {registerHooks} from 'node:module';import {pathToFileURL} from 'node:url';registerHooks({resolve(s,c,n){if(s==='@haven/core/testing/npcs')return n(pathToFileURL(process.cwd()+'/packages/core/src/__tests__/helpers/npcs.ts').href,c);return n(s,c)}});
const {town,stock,populate,succeeded,command}=await import('./packages/simulation/src/__tests__/acquisition-fixture.ts');const {workshopForecast,healthLine}=await import('./packages/ui/src/items-view.ts');const {mansionView}=await import('./packages/ui/src/mansion-view.ts');const {mansionTerms,RECIPES}=await import('@haven/core');const {serializeCharacterLifeSave,deserializeCharacterLifeSave}=await import('@haven/persistence');
function portable(s){const a=serializeCharacterLifeSave(s);if(!a.success)throw Error(JSON.stringify(a));const b=deserializeCharacterLifeSave(a.text);if(!b.success)throw Error(JSON.stringify(b));return b.state;}
const close=s=>succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});
let s=town();populate(s,['estate-1']);s.npcs[0].household.role='maid';s.city.society.mansion.rooms[0].furniture=['cooking-tools'];const u=mansionTerms(s).upkeepMilli;function check(g,show){stock(s).gold=g;const a=portable(s),b=JSON.stringify(a),r=close(a).report.mansion,p=mansionView(a.city,a.npcs,a).summary.comfort;if(p!==r.comfortSupply+' / '+r.comfortNeed||b!==JSON.stringify(a))throw Error('mismatch');if(show)console.log({g,u,p,paid:r.upkeepPaid});return r.upkeepPaid}for(const g of [u-1,u,u+1,0])check(g,true);const classes=s.city.society.classes;classes.free=0;for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});for(const key of ['free','makers','luminaries','merchants'])classes.bound[key]=0;s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=0;for(const tile of s.city.tiles)if(tile.building&&!tile.id.startsWith('estate-'))Object.assign(tile.building,{workers:0,enabled:false});let l=0,h=20000;while(h-l>1){const m=(h+l)>>1;if(check(m,false))h=m;else l=m;}[h-1,h,h+1].forEach(g=>check(g,true));

// Receipt audit added for this handoff. The original probe ends above.
const assert = (await import('node:assert/strict')).default;
const { difficultyProfile, homeUpkeepMilli, npcBeds } = await import('@haven/core');
for (const gold of [9999, 10000, 10001]) {
  stock(s).gold = gold;
  const loaded = portable(s);
  const before = JSON.stringify(loaded);
  const result = close(loaded);
  const r = result.report;
  const quote = mansionView(loaded.city, loaded.npcs, loaded).summary.comfort;
  const wages = r.household.wagesPaidMilli;
  const operating = r.upkeepPaidMilli;
  assert.equal(wages, 2000);
  assert.deepEqual([operating, r.unpaidUpkeepMilli, r.farmBatchGoldMilli,
    r.farmExtraUpkeepMilli, r.taxMilli, r.goods.revenueMilli, r.laws.incomeMilli,
    r.trainingGoldMilli, r.luxuryImportedMilli, r.order.theftMilli.gold ?? 0],
    Array(10).fill(0));
  assert.equal(r.crimeEvent.event, null);

  // The report aggregates homes. Reconstruct the three rows in saved map order
  // using the loaded buildings, catalog dues and dispatched Mansion receipt.
  const upkeepBps = difficultyProfile(loaded.city.society.difficulty).upkeepBps;
  let available = gold - wages - operating;
  const homes = [];
  for (const [index, tile] of loaded.city.tiles.entries()) {
    const b = tile.building;
    if (!b || !npcBeds(b.typeId, b.level)) continue;
    const due = tile.id === 'estate-1' ? r.mansion.upkeepMilli : homeUpkeepMilli(b, upkeepBps);
    const paid = available >= due ? due : 0;
    homes.push({index, id: tile.id, enabled: b.enabled, before: available, due, paid});
    available -= paid;
  }
  assert.deepEqual(homes.map(x => [x.index, x.id, x.enabled, x.due]),
    [[34, 'house-5', false, 2000], [73, 'estate-1', true, 6000], [74, 'estate-2', true, 2000]]);
  assert.equal(homes.reduce((sum, x) => sum + x.paid, 0), r.householdUpkeep.paidMilli);
  assert.equal(homes.reduce((sum, x) => sum + x.due - x.paid, 0), r.householdUpkeep.unpaidMilli);
  assert.equal(available, r.after.gold);
  assert.equal(available, stock(result.next).gold);
  assert.deepEqual([r.mansion.upkeepPaid, r.mansion.comfortSupply, r.mansion.comfortNeed],
    gold === 9999 ? [false, 2, 1] : [true, 5, 1]);
  assert.equal(quote, r.mansion.comfortSupply + ' / ' + r.mansion.comfortNeed);
  assert.equal(JSON.stringify(loaded), before);
  console.log(JSON.stringify({ gold, wages, operating, homes, householdUpkeep: r.householdUpkeep,
    mansionPaid: r.mansion.upkeepPaid, quote, closingGold: available }));
}
'@ | node --disable-warning=ExperimentalWarning --import ./scripts/p7b-road-balance.ts --input-type=module
```
