const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {performance} = require('node:perf_hooks');
const {createHash} = require('node:crypto');
const main = require('./main-engine.cjs'), f1 = require('./trial-engine.cjs');
main.execute=main.executeCharacterLifeCommand;f1.execute=f1.executeCharacterLifeCommand;f1.persistence=f1;
const out = __dirname, mode = process.argv[2];
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
function write(name, data) {
  fs.writeFileSync(path.join(out, name + '.txt'), JSON.stringify(data, null, 2) + '\n');
  console.log(JSON.stringify(data));
}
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
function cityTown() {
  const s = town(main,42,0);
  s.city.world.week = 20;
  s.player.actions = main.core.createPlayerActionLog(20);
  const used = new Set();
  for (let met=1; met<20 && s.npcs.length<100; met++) for (let slot=0; slot<main.core.NPC_INTERACTION.actionPointsMax && s.npcs.length<100; slot++) {
    let nameSalt=0;
    while(used.has(main.core.cityNpcName(42,met,slot,nameSalt)))nameSalt++;
    const row={id:`npc_w${met}_city_${slot}`,place:'streets',nameSalt,husband:{name:main.core.NPC_NTR.regulars.names[s.npcs.length%main.core.NPC_NTR.regulars.names.length],socialClass:'free'},
      likes:'company',affection:80,trust:10,suspicion:0,lastMetWeek:20,awayUntil:null,askFrom:null,payments:0,warned:false,card:false,intimacy:{},lipstick:null};
    const made=main.core.joinNpc(s,row,s.npcs.length<50?'estate-2':'house-5',null),age=main.core.npcAge(made.npc.life,20);
    if(age<30||age>49)continue;
    made.npc.character.age=age; made.npc.household.boughtWeek=met;
    made.npc.life.history.recent.forEach(event=>{event.week=Math.min(event.week,met);});
    used.add(made.npc.character.name);s.npcs.push(made.npc);s.profiles.push(made.profile);
  }
  assert.equal(s.npcs.length,100);assert(main.core.isCharacterLifeSessionState(s));return s;
}
function upgrade(s) {
  const result=f1.persistence.upgradeV23Session(s,s.city.world.week);
  assert(result);return result;
}
function project(value) {
  const copy=structuredClone(value);
  function walk(v) {
    if (!v || typeof v!=='object') return;
    delete v.postLead; delete v.garrison;
    for (const key of Object.keys(v)) {
      if ((key==='rulesetId'||key==='cityRulesetId')&&v[key]==='tile-society-23')v[key]='tile-society-22';
      else walk(v[key]);
    }
  }
  walk(copy);return copy;
}
function nextCommand(engine,s) {
  const base={expectedRevision:s.city.revision},soc=s.city.society;
  if(s.city.phase==='report')return{...base,type:'NEXT_WEEK'};
  if(soc.pendingCard){
    const option=engine.core.crisisOptions(soc.pendingCard.kind,{population:engine.core.societyPopulation(soc),goldMilli:stock(s).gold,security:soc.order.security,promisePending:soc.crisis.promise!==null}).find(row=>row.available);
    assert(option);return{...base,type:'CHOOSE_CARD_OPTION',cardId:soc.pendingCard.id,option:option.option};
  }
  if(s.player.purse.robbery)return{...base,type:'ANSWER_ROBBERY',option:'let-go'};
  const notice=s.npcs.find(n=>n.household.notice==='renewal'||n.household.notice==='lifelong');
  if(notice)return{...base,type:'ANSWER_NOTICE',npcId:notice.character.id,choice:notice.household.notice==='renewal'?'renew':'decline'};
  return{...base,type:'END_WEEK',expectedWeek:s.city.world.week};
}
function workingTown(count, full) {
  const s=upgrade(town(main,42,count)),core=f1.core,soc=s.city.society;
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
function stats(samples) {
  const sorted=[...samples].sort((a,b)=>a-b),n=sorted.length;
  return {median:(sorted[Math.floor((n-1)/2)]+sorted[Math.ceil((n-1)/2)])/2,p95:sorted[Math.min(n-1,Math.ceil(n*.95)-1)],max:sorted[n-1]};
}
function timed(engine,input) {
  const s=structuredClone(input),raw={type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week};
  const start=performance.now(),result=engine.execute(s,raw),ms=performance.now()-start;
  assert(result.success,JSON.stringify(result));assert.equal(result.next.npcs.length,input.npcs.length);return ms;
}



module.exports={town,workingTown,nextCommand,stock,stats,main,trial:f1};
