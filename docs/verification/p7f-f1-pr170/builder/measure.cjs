const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {performance} = require('node:perf_hooks');
const {createHash} = require('node:crypto');
const main = require('./main-engine.cjs'), f1 = require('./f1-engine.cjs');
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
if(mode==='sameness'||mode==='sameness-all') {
  const rows=[];
  const placements=[['field-1','farm'],['plain-1','processor'],['forest-1','logging'],['ore-1','mine'],
    ['plain-2','workshop'],['plain-3','weaver'],['pasture-1','sheep-pasture'],['meadow-1','herb-garden'],['rock-1','quarry'],
    ['spec-1','town-market'],['spec-2','smithy'],['service-1','military-barracks'],['service-2','watch-house'],
    ['service-3','hospital'],['service-4','town-hall'],['slum-1','drug-store']];
  for(let seed=0;seed<40;seed++){
    let a=town(main,seed,mode==='sameness-all'?16:3);
    const posts=mode==='sameness-all'?placements:[['field-1','farm'],['service-1','military-barracks'],['service-2','watch-house']];
    for(const [id,typeId]of posts)if(id!=='field-1'&&id!=='plain-1'){
      if(a.city.society.outside[id])a.city.society.outside[id].wild=false;
      a.city.tiles.find(t=>t.id===id).building={typeId,level:1,workers:0,enabled:true};
    }
    a.npcs.forEach((npc,i)=>{npc.postTileId=posts[i][0];});
    assert(main.core.isCharacterLifeSessionState(a));
    let b=upgrade(a),weeks=0,steps=0;const digest=createHash('sha256');
    while(weeks<30){
      const raw=nextCommand(main,a),x=main.execute(a,raw),y=f1.execute(b,raw);
      assert(x.success,JSON.stringify(x));assert(y.success,JSON.stringify(y));
      assert.deepEqual(project(y),x,`seed ${seed}, step ${steps}, ${raw.type}`);
      digest.update(JSON.stringify(x));a=x.next;b=y.next;steps++;if(raw.type==='END_WEEK')weeks++;
    }
    rows.push({seed,weeks,steps,sha256:digest.digest('hex')});
  }
  write(mode,{games:40,weeks:1200,equal:true,posts:mode==='sameness-all'?placements.map(row=>row[1]):['Farm','Barracks','Watch House'],projection:'Delete postLead/garrison only; map ruleset 23 to 22.',rows});
}else if(mode==='timing'||mode==='timing-validate'){
  const a=town(main,42,100),b=upgrade(a);
  // Main now requires log proof for current-week city identities. Keep the
  // P7-H three-known-women load as past encounters at the next Planning week.
  for(const input of [a,b]){input.city.world.week=2;input.player.actions=main.core.createPlayerActionLog(2);}
  const known=Array.from({length:3},(_,slot)=>({id:'npc_w1_city_'+slot,nameSalt:0,place:'streets',husband:{name:main.core.NPC_NTR.regulars.names[slot],socialClass:'free'},likes:'company',affection:55,trust:10,suspicion:0,lastMetWeek:1,awayUntil:null,askFrom:null,payments:0,warned:false,card:false,intimacy:{},lipstick:null}));
  a.player.wander.known=structuredClone(known);b.player.wander.known=structuredClone(known);
  const city=cityTown(),full=workingTown(100,true);
  // Exercise all 250 allowed bond edges and imported labels in three Barracks.
  const ids=full.npcs.map(npc=>npc.character.id).sort(),pairs=new Map();
  const pair=(a,b)=>{const [x,y]=[a,b].sort();pairs.set(x+'|'+y,{a:x,b:y,closeness:60,rivalry:60,lovers:false,since:1});};
  ids.forEach((id,i)=>{pair(id,ids[(i+1)%100]);pair(id,ids[(i+2)%100]);if(i<50)pair(id,ids[i+50]);});
  full.bonds=[...pairs.values()].sort((a,b)=>a.a<b.a?-1:a.a>b.a?1:a.b<b.b?-1:1);
  assert.equal(full.bonds.length,250);
  for(const id of ['service-1','service-2','service-3'])full.city.society.garrison[id]={soldiers:4,recruits:[1,1,1,1]};
  const towns=[['P7-H guild',a,b],['P7-H city',city,upgrade(city)],['Full teams',project(full),full]];
  // Main holds one NPC per building. Its full-team comparator keeps the same 100
  // women and buildings, retaining each team's lead and unposting only helpers.
  const comparator=towns[2][1],seen=new Set();
  comparator.npcs.forEach((npc,i)=>{if(full.npcs[i].postLead)seen.add(npc.postTileId);else npc.postTileId=null;});
  if(mode==='timing-validate'){
    for(const [name,old,current]of towns){
      assert(main.core.isCharacterLifeSessionState(old),name+' main fixture');
      assert(f1.core.isCharacterLifeSessionState(current),name+' F1 fixture');
      for(const [engine,input]of [[main,old],[f1,current]]){
        const result=engine.execute(structuredClone(input),{type:'END_WEEK',expectedRevision:input.city.revision,expectedWeek:input.city.world.week});
        assert(result.success,JSON.stringify(result));assert.equal(result.next.npcs.length,100);
      }
    }
    console.log('All three timing towns, main/F1 boundaries and one End Week are valid; no timing samples recorded.');
    process.exit(0);
  }
  const rows=[];
  for(const [name,old,current] of towns){
    assert(main.core.isCharacterLifeSessionState(old),name+' main valid');assert(f1.core.isCharacterLifeSessionState(current),name+' F1 valid');
    const samples={aloneMain:[],aloneF1:[],alternatingMain:[],alternatingF1:[]};
    for(let i=0;i<32;i++){timed(main,old);timed(f1,current);}
    for(let i=0;i<200;i++)samples.aloneMain.push(timed(main,old));
    for(let i=0;i<200;i++)samples.aloneF1.push(timed(f1,current));
    for(let i=0;i<200;i++)for(const variant of i%2?['f1','main']:['main','f1'])samples[variant==='main'?'alternatingMain':'alternatingF1'].push(timed(variant==='main'?main:f1,variant==='main'?old:current));
    const saved=f1.persistence.serializeCharacterLifeSave(current);assert(saved.success);
    const row={name,npcs:current.npcs.length,posted:current.npcs.filter(n=>n.postTileId!==null).length,bonds:current.bonds.length,barracks:current.city.tiles.filter(t=>t.building?.typeId==='military-barracks').length,saveBytes:Buffer.byteLength(saved.text),warmups:32,pairs:200,stats:Object.fromEntries(Object.entries(samples).map(([key,values])=>[key,stats(values)])),inputHash:hash(current)};
    assert(row.saveBytes<=1048576);assert(row.stats.alternatingF1.median<50);rows.push(row);
  }
  write('timing',{isolated:true,cloningOutsideTimer:true,protocol:'32 warmups; 200 alone per variant; 200 AB/BA pairs. Full-team main comparator keeps leads, unposts helpers.',rows});
}else if(mode==='balance'){
  const rows=[];
  for(const full of [false,true]){
    let s=workingTown(30,full),weeks=0,steps=0,goodsServed=0,revenue=0;
    while(weeks<52){
      const raw=nextCommand(f1,s),result=f1.execute(s,raw);assert(result.success,JSON.stringify(result));s=result.next;steps++;
      if(raw.type==='END_WEEK'){weeks++;goodsServed+=result.report.goods.servedMilli;revenue+=result.report.goods.revenueMilli;}
    }
    assert(Number.isFinite(goodsServed));
    rows.push({mode:full?'full teams':'one per building',weeks,steps,npcs:s.npcs.length,market:s.city.society.items.market.map(row=>({item:row.defId,priceMilli:row.priceMilli})),goldMilli:stock(s).gold,goodsMilli:s.city.goodsStock.amountMilli,goodsServedMilli:goodsServed,goodsRevenueMilli:revenue,security:s.city.society.order.security});
  }
  write('balance',{policy:'30 generated women; identical funded level-2 town; market, 3 Barracks, then map order. No retuning; all weeks use public commands.',rows});
}else if(mode==='guard'){
  const os=require('node:os');
  os.setPriority(0,os.constants.priority.PRIORITY_BELOW_NORMAL);
  const first=Number(process.argv[3]),count=Number(process.argv[4]);
  const engine=JSON.parse(fs.readFileSync(path.join(out,'f1-engine.txt'),'utf8'));
  const checkpoint=path.join(out,'guard-'+first+'.checkpoint.json');
  let rows=[],coverage={};
  if(fs.existsSync(checkpoint)){
    const saved=JSON.parse(fs.readFileSync(checkpoint,'utf8'));
    assert.equal(saved.head,engine.head);assert.equal(saved.engineSha256,engine.sha256);
    assert.equal(saved.first,first);assert.equal(saved.count,count);
    rows=saved.rows;coverage=saved.coverage;
  }
  const done=new Set(rows.map(row=>row.seed+':'+row.difficulty));
  for(let seed=first;seed<first+count;seed++)for(const difficulty of ['normal','easy']){
    if(done.has(seed+':'+difficulty))continue;
    const result=f1.runGuard({seed,difficulty,weeks:104});
    assert.equal(result.failure,null,JSON.stringify({seed,difficulty,failure:result.failure}));
    rows.push({seed,difficulty,weeks:result.weeksPlayed,fallen:result.fallen,steps:result.commands.length});
    for(const [type,value] of Object.entries(result.coverage)){coverage[type]??={tried:0,accepted:0};coverage[type].tried+=value.tried;coverage[type].accepted+=value.accepted;}
    const saved={head:engine.head,engineSha256:engine.sha256,first,count,rows,coverage};
    fs.writeFileSync(checkpoint+'.tmp',JSON.stringify(saved));
    fs.renameSync(checkpoint+'.tmp',checkpoint);
    fs.writeFileSync(path.join(out,'guard-'+first+'.progress.txt'),JSON.stringify({head:engine.head,first,completed:rows.length,target:count*2,lastSeed:seed,lastDifficulty:difficulty})+'\n');
  }
  assert.equal(rows.length,count*2);assert.equal(new Set(rows.map(row=>row.seed+':'+row.difficulty)).size,count*2);
  write('guard-'+first,{firstSeed:first,seeds:count,runs:rows.length,targetWeeks:104,violations:0,weeksPlayed:rows.reduce((sum,row)=>sum+row.weeks,0),fallen:rows.filter(row=>row.fallen).length,coverage});
}else throw Error('Unknown mode');
