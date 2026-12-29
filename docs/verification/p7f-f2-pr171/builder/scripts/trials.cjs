const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks');
const f1=require('./f1-engine.cjs'),f2=require('./f2-engine.cjs'),{town,workingTown,nextCommand,stock,stats}=require('./towns.cjs');
const mode=process.argv[2],lines=[];
function line(text){lines.push(text);console.log(text);}
function run(engine,s,raw){const r=engine.execute(s,raw);assert(r.success,r.success?'':r.error.code+': '+r.error.message);return r;}
function supplied(s){s=structuredClone(s);for(const key of Object.keys(stock(s)))if(key!=='gold')stock(s)[key]=100000000;for(const key of Object.keys(s.city.society.stocksMilli))s.city.society.stocksMilli[key]=100000000;s.city.goodsStock.amountMilli=100000000;return s;}
function counts(s,stage){for(const t of s.city.tiles){const g=s.city.society.garrison[t.id];if(!g)continue;const recruits=g.recruits.reduce((a,n)=>a+n,0),guards=t.building.workers-g.soldiers-recruits;assert(guards>=0);assert.equal(guards+recruits+g.soldiers,t.building.workers);}assert(f2.core.isLiveCharacterLifeSessionState(s),stage);if(s.city.phase==='planning')assert(f2.core.isCharacterLifeSessionState(s),stage+' planning checkpoint');}
if(mode==='same'){
  let weeks=0;
  for(let seed=1;seed<=40;seed++){
    let a=town(f1,seed,3);a.city.society.classes.free=150;a.city.world.settlements[a.city.world.activeSettlementId].cohorts[0].count=f1.core.societyPopulation(a.city.society);
    a.city.tiles.find(t=>t.id==='service-1').building={typeId:'military-barracks',level:1,workers:4,enabled:true};
    a.city.tiles.find(t=>t.id==='slum-1').building={typeId:'watch-house',level:1,workers:2,enabled:true};
    const slots=f1.core.managerSlotTileIds(a.city).filter(id=>!['military-barracks','watch-house'].includes(a.city.tiles.find(t=>t.id===id).building.typeId));
    a.npcs.forEach((n,i)=>{n.postTileId=slots[i];n.postLead=true;});assert(f1.core.isCharacterLifeSessionState(a));
    for(const n of a.npcs)if(['military-barracks','watch-house'].includes(a.city.tiles.find(t=>t.id===n.postTileId)?.building?.typeId)){n.postTileId=null;n.postLead=false;}
    let b=structuredClone(a),done=0;
    for(let attempts=0;done<30&&attempts<200;attempts++){
      const raw=nextCommand(f1,a);if(raw.type==='END_WEEK'){a=supplied(a);b=supplied(b);}
      const ra=run(f1,a,raw),rb=run(f2,b,raw);assert.deepEqual(rb,ra,`seed ${seed}, week ${done+1}, ${raw.type}`);a=ra.next;b=rb.next;
      if(raw.type==='END_WEEK'){done++;weeks++;}
    }
    assert.equal(done,30);line(`sameness seed=${seed} weeks=${done} equal=true`);
  }
  let a=workingTown(30,true),b=structuredClone(a);
  // The imported F1 city already has full guard-only Barracks and working NPC leads.
  const raw={type:'END_WEEK',expectedRevision:a.city.revision,expectedWeek:a.city.world.week};
  const ra=run(f1,a,raw),rb=run(f2,b,raw);assert(rb.report.garrison?.some(r=>r.volunteers>0));
  const projected=structuredClone(rb);projected.next.city.society.garrison={};delete projected.report.garrison;
  assert.deepEqual(projected,ra,'Only training labels and report rows differ in the first week after F1');
  line(`sameness total=${weeks}/1200; first F1 week: training starts, no other delta; exit=0`);
}
if(mode==='random'){
  let commands=0,ticks=0,raids=0,releases=0;const accepted={};
  for(let seed=1;seed<=200;seed++){
    let s=workingTown(30,true,seed),random=f2.core.createSeededRandom(seed);
    // A smaller fed city still has enough staff for the Tester's three full camps.
    for(const id of ['service-1','service-2','service-3'])s.city.society.garrison[id]={soldiers:3,recruits:[1,1,1,0]};
    for(let step=0;step<12;step++){
      const id=['service-1','service-2','service-3'][Math.floor(random()*3)],t=s.city.tiles.find(t=>t.id===id);
      let raw;
      if(s.city.phase==='report')raw={type:'NEXT_WEEK',expectedRevision:s.city.revision};
      else if(step%4===3)raw=nextCommand(f2,s);
      else {const kind=Math.floor(random()*4);raw={type:kind===0?'SET_WORKERS':kind===1?'SET_ENABLED':kind===2?'REPLACE':'UPGRADE',tileId:id,expectedRevision:s.city.revision,...(kind===0?{workers:Math.floor(random()*9)}:kind===1?{enabled:!t.building.enabled}:kind===2?{typeId:'military-barracks'}:{})};}
      const before=JSON.stringify(s),r=f2.execute(s,raw);commands++;
      if(r.success){
        const people=f2.core.societyPopulation(s.city.society),npcCount=s.npcs.length,entry=s.city.society.garrison[id];
        const allowed=raw.type==='END_WEEK'?(r.report.immigration?.arrivals??0)-(r.report.crimeEvent.event?.soldiersKilled??0):0;
        assert.equal(f2.core.societyPopulation(r.next.city.society)-people,allowed);
        assert.equal(r.next.npcs.length-npcCount,raw.type==='END_WEEK'?0-(r.report.household?.left.length??0)-Number(!!r.report.crimeEvent.wifeSaved):0);
        if(raw.type==='UPGRADE')assert.deepEqual(r.next.city.society.garrison[id],entry);
        if(raw.type==='REPLACE'||raw.type==='SET_ENABLED'&&!raw.enabled)assert.equal(r.next.city.society.garrison[id],undefined);
        accepted[raw.type]=(accepted[raw.type]??0)+1;s=r.next;if(raw.type==='END_WEEK')ticks++;
      }else assert.equal(JSON.stringify(s),before);
      counts(s,`seed=${seed} step=${step} ${raw.type}`);
    }
    s=structuredClone(s);s.city.society.order.crime=100;const beforePeople=f2.core.societyPopulation(s.city.society),draws=[0,0.85];
    const event=f2.crime(s.city,new Set(),()=>draws.shift()).event;raids++;counts(s,`seed=${seed} raid`);
    assert.equal(f2.core.societyPopulation(s.city.society),beforePeople-(event?.soldiersKilled??0));
    s=structuredClone(s);s.city.society.classes.free=0;s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=f2.core.societyPopulation(s.city.society);f2.release(s.city);releases++;counts(s,`seed=${seed} release`);
    line(`random seed=${seed} invariants=true`);
  }
  line(`towns=200 commands=${commands} EndWeek=${ticks} raids=${raids} releases=${releases}; accepted=${JSON.stringify(accepted)}; headcount budgets conserved; exit=0`);
}
if(mode==='security'){
  const facts=['level,combat,drill,week,opening_population,closing_population,wall_ring,opening_stress_penalty,raw_security_target,slum_other,corruption'];
  line('level,combat,drill,week,Security,Crime,target,trained,workers,leadWorking,raidDead');
  for(const level of [1,2])for(const combat of [0,50,70])for(const drill of [false,true]){
    let s=workingTown(1,false);
    for(const t of s.city.tiles)if(t.building)t.building.workers=0;
    Object.assign(s.city.society.classes,{free:80,makers:{common:10,elite:0},luminaries:{common:10,elite:0},merchants:{common:10,elite:0}});
    s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=f2.core.societyPopulation(s.city.society);
    for(const n of s.npcs){n.postTileId=null;n.postLead=false;}
    for(const t of s.city.tiles)if(t.building?.typeId==='military-barracks')t.building=null;
    s.city.tiles.find(t=>t.id==='service-1').building={typeId:'military-barracks',level,workers:level===1?4:8,enabled:true};
    for(const n of s.npcs)if(!s.city.tiles.find(t=>t.id===n.postTileId)?.building){n.postTileId=null;n.postLead=false;}
    if(combat){const n=s.npcs.find(n=>n.postTileId===null);n.postTileId='service-1';n.postLead=true;n.character.skills.combat=combat;}
    if(drill)s.city.society.research.completed.push('barracks-drill');
    let done=0;
    while(done<52){const raw=nextCommand(f2,s);if(raw.type==='END_WEEK')s=supplied(s);const opening=s,r=run(f2,s,raw);s=r.next;if(raw.type==='END_WEEK'){
      done++;const b=s.city.tiles.find(t=>t.id==='service-1').building,team=f2.core.buildItemWeekContext(opening).posts['service-1'];
      line([level,combat,Number(drill),done,s.city.society.order.security,s.city.society.order.crime,r.report.order.targets.security,s.city.society.garrison['service-1']?.soldiers??0,b.workers,Number(!!team?.members.some(n=>n.lead)),r.report.crimeEvent.event?.soldiersKilled??0].join(','));
      const shared=f2.orderFacts(opening.city,new Set(f2.operation(opening.city,f2.core.buildItemWeekContext(opening)).fundedTileIds));
      facts.push([level,combat,Number(drill),done,f2.core.societyPopulation(opening.city.society),f2.core.societyPopulation(s.city.society),opening.city.society.wallRing,f2.core.stressPenalty(opening.player.needs,opening.player.character.emotions.stress,opening.city.world.week),f2.core.securityTarget(shared),shared.slumOther,shared.corruption].join(','));
    }}
  }
  fs.writeFileSync(path.join(__dirname,'security-facts.csv'),facts.join('\n')+'\n');
}
if(mode==='timing'){
  const s=workingTown(100,true);
  assert.equal(s.npcs.filter(n=>n.postTileId).length,100);
  for(const n of s.npcs)for(const skill of Object.keys(n.character.skills))n.character.skills[skill]=100;
  for(const id of ['service-1','service-2','service-3'])s.city.society.garrison[id]={soldiers:0,recruits:[2,2,2,2]};
  const raw={type:'END_WEEK',expectedRevision:s.city.revision,expectedWeek:s.city.world.week};
  const time=engine=>{const copy=structuredClone(s),start=performance.now();const r=engine.execute(copy,raw),ms=performance.now()-start;assert(r.success);return ms;};
  for(let i=0;i<8;i++){time(f1);time(f2);}
  const a=[],b=[];line('sample,F1_ms,F2_ms');
  for(let i=0;i<100;i++){let x,y;if(i%2){y=time(f2);x=time(f1);}else{x=time(f1);y=time(f2);}a.push(x);b.push(y);line(`${i+1},${x},${y}`);}
  line(`F1 ${JSON.stringify(stats(a))}`);line(`F2 ${JSON.stringify(stats(b))}`);assert(stats(b).median<50);
  const save=f2.persistence.serializeCharacterLifeSave(s);assert(save.success);assert(Buffer.byteLength(save.text)<=1048576);line(`100 posted NPC save bytes=${Buffer.byteLength(save.text)}; posted=100; full training Barracks=3; exit=0`);
}
fs.writeFileSync(path.join(__dirname,`${mode}.txt`),lines.join('\n')+'\nExit: 0\n');
