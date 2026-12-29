const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {performance} = require('node:perf_hooks');
const {createHash} = require('node:crypto');
const main = require(process.env.ENG+'/main-engine.cjs'), f1 = require(process.env.ENG+'/f1-engine.cjs');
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
  const result=f1.persistence.upgradeV22Session(s,s.city.world.week);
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


// A city that feeds itself: people scaled to the food made, stores at a level the storage keeps, skills of trained NPCs.
const C=f1.core,free=Number(process.env.FREE??500),lo=Number(process.env.LO??60),hi=Number(process.env.HI??95),store=Number(process.env.STORE??40_000);
const seeds=(process.env.SEEDS??'1,2,3').split(',').map(Number),log=process.env.LOG;
const HALF=Number(process.env.HALF??20_000),FOOD=Number(process.env.FOOD??20_000);const MK=Number(process.env.MK??100);
for(const seed of seeds)for(const full of [false,true]){
  const s0=workingTown(30,full),soc=s0.city.society;let s=s0;
  Object.assign(soc.classes,{free,makers:{common:MK,elite:0},luminaries:{common:MK,elite:0},merchants:{common:MK,elite:0}});
  s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=C.societyPopulation(soc);
  for(const k of Object.keys(stock(s)))stock(s)[k]=k==='gold'?5_000_000:store;for(const k of Object.keys(soc.stocksMilli))soc.stocksMilli[k]=store;s.city.goodsStock.amountMilli=store;soc.luxuryStockMilli=store;
  const r0=C.createSeededRandom(seed);for(const n of [...s.npcs].sort((a,b)=>a.character.id<b.character.id?-1:1))for(const k of Object.keys(n.character.skills))n.character.skills[k]=lo+Math.floor(r0()*(hi-lo+1));
  // fair start: in both layouts each lead is the best of the 30 for her building, chosen in the same order
  const SK={farm:'management',processor:'management','sheep-pasture':'management','herb-garden':'management',logging:'technical',mine:'technical',quarry:'technical',workshop:'technical',weaver:'technical',smithy:'technical','town-market':'negotiation','town-hall':'negotiation','watch-house':'combat','military-barracks':'combat',hospital:'medical','drug-store':'medical'};
  const slots=s.npcs.map(n=>n.postTileId);const left=new Set(s.npcs);for(const n of s.npcs){n.postTileId=null;n.postLead=false;}
  for(const id of slots){const t=s.city.tiles.find(t=>t.id===id).building.typeId;const best=[...left].sort((a,b)=>b.character.skills[SK[t]]-a.character.skills[SK[t]]||(a.character.id<b.character.id?-1:1))[0];left.delete(best);best.postTileId=id;}
  C.settlePostLeads(s.npcs,s.city);
  if(process.env.DBG){const t=workingTown(30,full);console.log('base',C.isCharacterLifeSessionState(t));const q=structuredClone(t);q.npcs=s.npcs;console.log('npcs',C.isCharacterLifeSessionState(q));const c=structuredClone(t);c.city=s.city;console.log('city',C.isCharacterLifeSessionState(c),C.isTileTrialState(s.city));const by={};for(const x of s.city.tiles)if(x.building){const st=C.societyStaff(x.building.typeId);by[JSON.stringify(st)]=(by[JSON.stringify(st)]??0)+x.building.workers;}console.log(JSON.stringify(by));process.exit();}
  assert(C.isCharacterLifeSessionState(s),'valid');
  let weeks=0,rev=0,served=0,gold0=stock(s).gold,sec=[],hap=[],work=[],price=[],made={};
  const base={};
  while(weeks<52){const raw=nextCommand(f1,s);let was=null;if(raw.type==='END_WEEK'){s=structuredClone(s);const st=stock(s);for(const k of Object.keys(st))if(k!=='gold')st[k]=k==='food'?FOOD:HALF;for(const k of Object.keys(soc.stocksMilli))s.city.society.stocksMilli[k]=HALF;s.city.goodsStock.amountMilli=HALF;assert(C.isCharacterLifeSessionState(s),'supplied');was={...st,...s.city.society.stocksMilli};}
    const before=s,r=f1.execute(s,raw);assert(r.success,JSON.stringify(r));s=r.next;
    if(raw.type==='END_WEEK'){weeks++;const now={...stock(s),...s.city.society.stocksMilli};for(const k of Object.keys(was))if(k!=='gold')made[k]=(made[k]??0)+now[k]-was[k];rev+=r.report.goods.revenueMilli;served+=r.report.goods.servedMilli;sec.push(s.city.society.order.security);hap.push(s.city.happiness);work.push(Object.values(C.buildItemWeekContext(before).posts).reduce((a,t)=>a+t.members.length,0));
      if(log&&weeks%13===0)console.log(seed,full,weeks,'food',stock(s).food,'gold',stock(s).gold,'hap',s.city.happiness,'pop',C.societyPopulation(s.city.society),'sec',s.city.society.order.security,'goods',s.city.goodsStock.amountMilli,'working',work.at(-1),'demand',r.report.foodDemandMilli,'eaten',r.report.foodConsumedMilli,JSON.stringify(stock(s)));}
    for(const m of s.city.society.items.market){const d=C.ITEM_CATALOG[m.defId];price.push(m.priceMilli/({common:5000,rare:15000,epic:40000}[m.defId.split('-')[0]]));}}
  const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
  const row={seed,net:Object.fromEntries(Object.entries(made).map(([k,v])=>[k,Math.round(v/1000)])),layout:full?'teams':'one each',buildings:new Set(slots.filter(Boolean)).size,goldGained:Math.round((stock(s).gold-gold0)/1000),goodsRevenue:Math.round(rev/1000),goodsServed:Math.round(served/1000),priceShare:+mean(price).toFixed(3),security:+mean(sec).toFixed(1),happiness:+mean(hap).toFixed(1),people:C.societyPopulation(s.city.society),workingMean:+mean(work).toFixed(1),workingLast:work.at(-1)};
  console.log(JSON.stringify(row));
}
