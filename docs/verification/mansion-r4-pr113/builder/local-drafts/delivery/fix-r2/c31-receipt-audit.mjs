import {writeFileSync} from 'node:fs';const rows=[];
import {registerHooks} from 'node:module';import {pathToFileURL} from 'node:url';
const root=pathToFileURL(process.cwd()+'/').href;
registerHooks({resolve(s,c,n){if(s==='@haven/core/testing/npcs')return n(pathToFileURL(process.cwd()+'/packages/core/src/__tests__/helpers/npcs.ts').href,c);return n(s,c)}});
const {town,stock,populate,succeeded}=await import(root+'packages/simulation/src/__tests__/acquisition-fixture.ts');const {mansionView}=await import(root+'packages/ui/src/mansion-view.ts');const {serializeCharacterLifeSave,deserializeCharacterLifeSave}=await import(root+'packages/persistence/src/index.ts');
function portable(s){const a=serializeCharacterLifeSave(s);if(!a.success)throw Error(JSON.stringify(a));const b=deserializeCharacterLifeSave(a.text);if(!b.success)throw Error(JSON.stringify(b));return b.state;}
const close=s=>succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week});
const s=town();populate(s,['estate-1']);s.npcs[0].household.role='maid';s.city.society.mansion.rooms[0].furniture=['cooking-tools'];
const classes=s.city.society.classes;classes.free=0;for(const group of [classes.makers,classes.luminaries,classes.merchants])Object.assign(group,{common:0,elite:0});for(const key of ['free','makers','luminaries','merchants'])classes.bound[key]=0;s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=0;for(const tile of s.city.tiles)if(tile.building&&!tile.id.startsWith('estate-'))Object.assign(tile.building,{workers:0,enabled:false});
const assert = (await import('node:assert/strict')).default;
const { difficultyProfile, homeUpkeepMilli, npcBeds } = await import(root+'packages/core/src/index.ts');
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
  const row={gold,wages,operating,homes,householdUpkeep:r.householdUpkeep,mansionPaid:r.mansion.upkeepPaid,quote,closingGold:available};rows.push(row);console.log(JSON.stringify(row));
}
writeFileSync(new URL('c31-comfort-receipts.json',import.meta.url),JSON.stringify(rows,null,2)+'\n');
