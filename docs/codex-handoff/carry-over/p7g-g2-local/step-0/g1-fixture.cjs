const assert=require('node:assert/strict');
function stock(s) { return s.city.world.settlements[s.city.world.activeSettlementId].inventory; }
// P7-H H1 fixture: identical funding, homes, generator keys and relationship inputs.
function town(engine, seed, count) {
  const made = engine.core.createCharacterLifeSession(seed, {...structuredClone(engine.core.DEFAULT_PLAYER_DRAFT), currentName:'Trial Keeper'});
  assert(made.success);
  const s = made.value;
  for (const key of Object.keys(stock(s))) stock(s)[key] = 100_000_000;
  s.city.society.wallRing = 3;
  for (const id of ['estate-2','house-5']) s.city.tiles.find(t => t.id === id).building = {typeId:'retainers-hall',level:2,workers:0,enabled:true};
  for (let i = 0; i < count; i++) {
    const {npc,profile} = engine.core.generateNpc(seed,1,'guild',i%4,i%8);
    npc.character.id = profile.id = 'trial-' + i;
    npc.character.name += ' ' + i;
    npc.household.home = i < 50 ? 'estate-2' : 'house-5';
    npc.character.relationshipToPlayer.affection = 80;
    npc.character.relationshipToPlayer.attraction = 80;
    s.npcs.push(npc); s.profiles.push(profile);
  }
  assert(engine.core.isCharacterLifeSessionState(s));
  return s;
}
function workingTown(engine, count, full) {
  const s=town(engine,42,count),core=engine.core,soc=s.city.society;
  soc.wallRing=4;
  for(const key of Object.keys(stock(s)))stock(s)[key]=1_000_000_000;
  s.city.goodsStock.amountMilli=1_000_000_000;soc.luxuryStockMilli=1_000_000_000;
  for(const key of Object.keys(soc.stocksMilli))soc.stocksMilli[key]=1_000_000_000;
  Object.assign(soc.classes,{free:2000,makers:{common:1000,elite:0},luminaries:{common:1000,elite:0},merchants:{common:1000,elite:0}});
  s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=core.societyPopulation(soc);
  for(const tile of s.city.tiles){
    const plot=core.outsidePlot(tile.id),inside=core.societyPlot(tile.id);
    if(plot){
      soc.outside[tile.id].wild=false;
      const type=plot.terrain==='fertile'?'farm':plot.terrain==='forest'?'logging':plot.terrain==='ore'?'mine':plot.terrain==='rock'?'quarry':plot.terrain==='pasture'?'sheep-pasture':plot.terrain==='meadow'?'herb-garden':Number(tile.id.split('-')[1])%2?'workshop':'processor';
      tile.building={typeId:type,level:Math.min(2,core.TRIAL_BUILDINGS[type].maxLevel),workers:0,enabled:true};
    }else if(inside && inside.tier!=='housing'&&inside.tier!=='estate'){
      const index=Number(tile.id.split('-')[1]);
      const type=inside.tier==='service'?(index<=3?'military-barracks':index===4?'town-hall':'hospital'):
        inside.tier==='slum'?(index===1?'drug-store':'watch-house'):(index===1?'town-market':'smithy');
      tile.building={typeId:type,level:Math.min(2,core.TRIAL_BUILDINGS[type].maxLevel),workers:0,enabled:true};
    }
    if(tile.building&&core.societyStaff(tile.building.typeId))tile.building.workers=core.buildingWorkerCap(tile.building.typeId,tile.building.level);
  }
  // Market first makes the requested price comparison explicit; then three Barracks,
  // all other manager types, and the remaining tiles in saved map order.
  const slots=core.managerSlotTileIds(s.city);
  const priority=['spec-1','service-1','service-2','service-3',...slots];
  const ordered=[...new Set(priority)].filter(id=>slots.includes(id));
  const places=ordered.flatMap(id=>Array(full?core.postPlaces(s.city.tiles.find(t=>t.id===id).building.typeId,s.city.tiles.find(t=>t.id===id).building.level):1).fill(id));
  s.npcs.forEach((npc,i)=>{npc.postTileId=places[i]??null;npc.postLead=false;});
  core.settlePostLeads(s.npcs,s.city);
  assert(core.isCharacterLifeSessionState(s),'full team town is valid');return s;
}

module.exports={town,workingTown,stock};
