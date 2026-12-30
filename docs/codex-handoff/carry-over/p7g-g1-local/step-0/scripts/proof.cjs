const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {performance}=require('node:perf_hooks'),{spawnSync}=require('node:child_process'),{gzipSync}=require('node:zlib');
const mode=process.argv[2],out=path.join(__dirname,'measurements');fs.mkdirSync(out,{recursive:true});
const trial=require('./trial-engine.cjs'),camp=require(process.env.CAMP_DEBUG==='1'?'./debug-engine.cjs':'./camp-engine.cjs'),main=require('./main-engine.cjs');
const {town,workingTown,nextCommand,stock,stats}=require('./fed-town.cjs');
const tsv=(name,headers,rows)=>fs.writeFileSync(path.join(out,name+'.tsv'),[headers,...rows].map(r=>r.join('\t')).join('\n')+'\n');
const action=(engine,s,fields)=>{const r=engine.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});assert(r.success,fields.type+': '+r.error?.code+' '+r.error?.message);return r;};
const roundtrip=(engine,s)=>{const a=engine.serializeCharacterLifeSave(s);assert(a.success,a.error?.message);const b=engine.deserializeCharacterLifeSave(a.text);assert(b.success,b.error?.message);assert.deepEqual(b.state,s);return b.state;};
function finish(engine,s,onEnd){let n=0;while(true){assert(n++<30,'week failed to advance');const command=nextCommand({...engine,execute:engine.executeCharacterLifeCommand},s),before=s,r=action(engine,s,command);s=r.next;if(command.type==='END_WEEK'){onEnd?.(before,r);return s;}}}
function metadata(){const r=spawnSync('git',['rev-parse','HEAD'],{shell:false,encoding:'utf8'});assert.equal(r.status,0);assert.equal(r.stdout.trim(),trial.__sourceHead,'measured bundle must match HEAD');assert.equal(camp.__sourceHead,trial.__sourceHead);return trial.__sourceHead;}
function population(s){return s.city.world.settlements[s.city.world.activeSettlementId].cohorts.reduce((n,c)=>n+c.count,0);}
if(mode==='pace'){
  assert.equal(camp.core.NPC_CAMP.enabled,true);const rows=[];let total=0,active=0,warnings=0,crime=0,security=0,fallen=0;
  for(let seed=0;seed<500;seed++){
    let s=town(camp,seed,3),captures=0,weeks=0;const known=new Set();
    while(weeks<100 && s.city.society.crisis.stage!=='fallen'){
      s=finish(camp,s,(_,r)=>{for(const row of r.next.camp.held)if(!known.has(row.npc.character.id)){known.add(row.npc.character.id);captures++;}warnings+=Number(!!r.next.camp.plan);crime+=r.next.city.society.order.crime;security+=r.next.city.society.order.security;});
      weeks++;if(s.city.society.crisis.stage!=='fallen')s=action(camp,s,{type:'NEXT_WEEK'}).next;
    }
    if(s.city.society.crisis.stage==='fallen')fallen++;rows.push([seed,weeks,captures,s.city.society.order.crime,s.city.society.order.security]);total+=captures;active+=weeks;
    if(seed%25===24)console.log('pace '+(seed+1)+'/500');
  }
  tsv('pace-towns',['seed','weeks','kidnaps','closingCrime','closingSecurity'],rows);
  const joins=[];for(const relation of [20,80])for(const word of [false,true])for(let seed=0;seed<500;seed++){
    const s=town(camp,seed,3);camp.takeNpc(s,s.npcs[0].character.id);const row=s.camp.held[0];row.npc.character.relationshipToPlayer.affection=row.npc.character.relationshipToPlayer.trust=relation;
    camp.runCampWeek(s,{week:1,seed,away:[]});let weeks=0;
    while(!row.joined&&weeks<250){weeks++;s.city.world.week++;if(word)s.camp.answer={kind:'word'};camp.runCampWeek(s,{week:s.city.world.week,seed,away:[]});}
    joins.push([relation,word?1:0,seed,weeks,Number(row.joined)]);
  }
  tsv('join-pace',['relationship','word','seed','weeks','joined'],joins);
  const summaries=[];for(const relation of [20,80])for(const word of [0,1]){const a=joins.filter(r=>r[0]===relation&&r[1]===word).map(r=>r[3]);summaries.push([relation,word,a.reduce((a,b)=>a+b,0)/a.length,...Object.values(stats(a))]);}
  tsv('join-summary',['relationship','word','mean','median','p95','max'],summaries);
  tsv('pace-summary',['head','towns','activeWeeks','kidnaps','per100ActiveWeeks','per100ScheduledWeeks','warnings','meanCrime','meanSecurity','fallen'],[[metadata(),500,active,total,100*total/active,total/500,warnings,crime/active,security/active,fallen]]);
  const rescue=[];const s=town(camp,42,3);camp.takeNpc(s,s.npcs[0].character.id);
  for(const crime of [20,60])for(const scouting of [0,3])for(const [guards,soldiers]of [[4,0],[0,4],[0,8]]){s.city.society.order.crime=crime;s.camp.scouting=scouting;const f=camp.core.rescueFacts(s,{kind:'attack',guards,soldiers,npcId:null,sell:[]});rescue.push([crime,scouting,guards,soldiers,f.chance,f.wonDead,f.lostDead,f.leaderChance]);}
  tsv('rescue-table',['crime','scouting','guards','trained','chance','wonDead','lostDead','leaderChance'],rescue);console.log('pace complete '+total+' kidnaps / '+active+' active weeks');
}else if(mode==='random'){
  const C=camp.core,rows=[],coverage={},accepted={},refusals={},mix={attacks:0,closures:0,replacements:0,workerReleaseCommands:0,workersFreed:0};let commands=0,raids=0,dead=0,departures=0,released=0;
  for(let seed=Number(process.env.RANDOM_START??0);seed<Number(process.env.RANDOM_END??200);seed++){
    let s=town(camp,seed,0),reportDeaths=0,recorded=new Set(),rng=C.createSeededRandom(seed^0x93ac17),weeks=0;
    s.city.society.classes.free=320;s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=C.societyPopulation(s.city.society);
    // Custom imported IDs cannot prove a later released market departure. Obtain all nine identities by commands.
    function acquire(fields){commands++;coverage[fields.type]=(coverage[fields.type]??0)+1;s=action(camp,s,fields).next;if(s.city.phase==='planning')s=roundtrip(camp,s);}
    acquire({type:'BUILD',tileId:'service-4',typeId:'guild'});
    for(let w=0;w<3;w++){for(let slot=0;slot<3;slot++)acquire({type:'BUY_NPC',source:'guild',slot,homeTileId:'estate-2'});if(w<2){s=finish(camp,s);acquire({type:'NEXT_WEEK'});}}
    while(s.city.world.week<12){s=finish(camp,s);acquire({type:'NEXT_WEEK'});}assert.equal(s.npcs.length,9);
    for(const key of Object.keys(stock(s)))stock(s)[key]=100000000;
    const initial=new Set(C.allCampNpcs(s).map(n=>n.character.id));
    function check(){if(!C.isLiveCharacterLifeSessionState(s)){fs.writeFileSync(path.join(out,'random-invalid-fixture.txt'),JSON.stringify(s));console.log('RANDOM_INVALID',{seed,week:s.city.world.week,city:C.isTileTrialState(s.city),npcs:C.isWorldNpcList(s.npcs,s.city),camp:C.isCamp(s.camp,s.city,s.npcs),plan:s.camp.plan,event:s.camp.event,held:s.camp.held.map(r=>[r.npc.character.id,r.joined])});}assert(C.isLiveCharacterLifeSessionState(s),'live seed '+seed+' week '+s.city.world.week);const all=[...s.npcs,...s.camp.held.map(r=>r.npc)].map(n=>n.character.id);assert.equal(new Set(all).size,all.length,'duplicate');assert.equal(all.length+recorded.size,initial.size,'lost NPC');for(const id of initial)assert(all.includes(id)||recorded.has(id),'missing '+id);
      const away=C.campAway(s);for(const t of s.city.tiles)if(t.building?.typeId==='military-barracks'){const g=s.city.society.garrison[t.id],labelled=(g?.soldiers??0)+(g?.recruits.reduce((a,b)=>a+b,0)??0),guards=t.building.workers-labelled;assert(guards>=0);assert.equal(guards+labelled,t.building.workers);const a=away.find(r=>r.tileId===t.id);if(a){assert(C.awayCount(a)<=t.building.workers);assert(a.soldiers<=(g?.soldiers??0));a.recruits.forEach((n,i)=>assert(n<=(g?.recruits[i]??0)));assert(a.guards<=guards);}}
      if(s.city.phase==='planning')s=roundtrip(camp,s);
    }
    function cmd(fields,required=false){const before=s,text=JSON.stringify(s),pop=population(s),ids=new Map(s.npcs.map(n=>[n.character.name,n.character.id]));commands++;coverage[fields.type]=(coverage[fields.type]??0)+1;const r=camp.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...fields});assert.equal(JSON.stringify(s),text,'input mutation');if(!r.success){refusals[r.error.code]=(refusals[r.error.code]??0)+1;if(required)fs.writeFileSync(path.join(out,'random-failed-state.txt'),JSON.stringify({seed,fields,state:s}));assert(!required,fields.type+' '+r.error.code+' seed '+seed);return false;}
      accepted[fields.type]=(accepted[fields.type]??0)+1;
      if(fields.type==='CAMP_ANSWER'&&fields.answer.kind==='attack')mix.attacks++;
      if(fields.type==='SET_ENABLED'&&!fields.enabled)mix.closures++;
      if(fields.type==='REPLACE')mix.replacements++;
      if(fields.type==='SET_WORKERS'){const delta=before.city.tiles.find(t=>t.id===fields.tileId).building.workers-r.next.city.tiles.find(t=>t.id===fields.tileId).building.workers;if(delta>0){mix.workerReleaseCommands++;mix.workersFreed+=delta;}}
      s=r.next;let loss=0,arrivals=0;if(fields.type==='END_WEEK'){loss=(r.report.crimeEvent?.event?.soldiersKilled??0)+(r.report.camp?.deaths??0);arrivals=r.report.immigration?.arrivals??0;for(const id of r.report.camp?.sold??[])recorded.add(id);for(const name of r.report.household?.left??[])recorded.add(ids.get(name));if(r.report.crimeEvent?.wifeSaved)recorded.add(r.report.crimeEvent.wifeSaved.id);released+=(r.report.activities??[]).filter(l=>l.includes('released ')).length;}
      if(fields.type==='RELEASE_NPC'||fields.type==='SELL_NPC')recorded.add(fields.npcId);assert.equal(population(s),pop+arrivals-loss,'population budget');reportDeaths+=loss;check();return true;
    }
    for(let i=1;i<=3;i++){cmd({type:'BUILD',tileId:'service-'+i,typeId:'military-barracks'},true);cmd({type:'UPGRADE',tileId:'service-'+i},true);cmd({type:'SET_WORKERS',tileId:'service-'+i,workers:8},true);cmd({type:'ASSIGN_NPC',npcId:s.npcs[i].character.id,tileId:'service-'+i},true);}
    cmd({type:'BUILD',tileId:'slum-1',typeId:'watch-house'},true);cmd({type:'SET_WORKERS',tileId:'slum-1',workers:2},true);
    for(let k=0;k<4;k++){while(s.city.society.pendingCard||s.player.purse.robbery||s.npcs.some(n=>['renewal','lifelong'].includes(n.household.notice)))cmd(nextCommand(camp,s),true);cmd({type:'END_WEEK',expectedWeek:s.city.world.week},true);cmd({type:'NEXT_WEEK'},true);}
    if(!s.camp.held.length)camp.takeNpc(s,s.npcs[0].character.id);check();
    if(seed%4===0){s.camp.held[0].npc.raiders.hold=98;while(s.city.society.pendingCard||s.player.purse.robbery||s.npcs.some(n=>['renewal','lifelong'].includes(n.household.notice)))cmd(nextCommand(camp,s),true);cmd({type:'END_WEEK',expectedWeek:s.city.world.week},true);cmd({type:'NEXT_WEEK'},true);}
    while(weeks<12&&s.city.society.crisis.stage!=='fallen'){
      for(let k=0;k<6;k++){
        const tile='service-'+(1+Math.floor(rng()*3)),pick=Math.floor(rng()*6);
        if(pick===0&&s.camp.held.length){const counts=s.city.tiles.filter(t=>t.building?.enabled&&t.building.typeId==='military-barracks').map(t=>C.barracksCounts(s.city,t.id));const guards=counts.reduce((n,c)=>n+c.guards+c.recruits.reduce((a,b)=>a+b,0),0),soldiers=counts.reduce((n,c)=>n+c.soldiers,0);const kinds=['word','scout','ransom','attack'],kind=kinds[Math.floor(rng()*4)];cmd({type:'CAMP_ANSWER',answer:kind==='attack'?{kind,guards,soldiers,npcId:null,sell:rng()<.1?s.camp.held.slice(0,1).map(r=>r.npc.character.id):[]}:{kind}});}
        else if(pick===1)cmd({type:'SET_WORKERS',tileId:tile,workers:Math.floor(rng()*9)});
        else if(pick===2)cmd({type:'SET_ENABLED',tileId:tile,enabled:rng()<.5});
        else if(pick===3)cmd({type:'REPLACE',tileId:tile,typeId:rng()<.5?'military-barracks':'academy'});
        else if(pick===4&&s.npcs.length>2&&rng()<.2)cmd({type:'RELEASE_NPC',npcId:s.npcs[Math.floor(rng()*s.npcs.length)].character.id});
        else if(s.camp.plan)cmd({type:'CAMP_GUARD',npcId:s.camp.plan.npcId});
      }
      const ctx=C.buildItemWeekContext(s),defenders=C.societySoldiers(C.defendingCity(s.city,ctx.campAway));
      if(defenders>0&&weeks%2===0){const pop=population(s),r=camp.resolveCrimeWeek(s.city,new Set(s.city.tiles.map(t=>t.id)),undefined,ctx,0,{chancePercent:100,event:{kind:'raid',severity:C.crimeSeverity(s.city.society.order.crime)},goldLossMilli:0});assert.equal(population(s),pop-(r.event.soldiersKilled??0));reportDeaths+=r.event.soldiersKilled??0;raids++;check();}
      let guard=0;while(s.city.society.pendingCard||s.player.purse.robbery||s.npcs.some(n=>['renewal','lifelong'].includes(n.household.notice))){assert(guard++<30);cmd(nextCommand(camp,s),true);}
      cmd({type:'END_WEEK',expectedWeek:s.city.world.week},true);weeks++;if(s.city.society.crisis.stage!=='fallen')cmd({type:'NEXT_WEEK'},true);
    }
    dead+=reportDeaths;departures+=recorded.size;rows.push([seed,weeks,reportDeaths,recorded.size,s.npcs.length,s.camp.held.length]);if(seed%20===19)console.log('random '+(seed+1)+'/200');
  }
  tsv('random-towns',['seed','weeks','deaths','recordedDepartures','live','held'],rows);tsv('random-commands',['command','tried','acceptedAfterSetup'],Object.entries(coverage).map(([k,n])=>[k,n,accepted[k]??0]));tsv('random-refusals',['code','count'],Object.entries(refusals));tsv('random-accepted-mix',['kind','count'],Object.entries(mix));
  tsv('random-summary',['head','towns','commands','forcedRaids','deaths','recordedDepartures','automaticReleaseActivities'],[[metadata(),rows.length,commands,raids,dead,departures,released]]);console.log('random complete '+commands+' commands');
}else if(mode==='budget'){
  assert.equal(trial.core.NPC_CAMP.enabled,false);let a=workingTown(100,true),b=structuredClone(a);
  for(let i=0;i<4;i++){trial.takeNpc(b,b.npcs.at(-1).character.id);if(i<2){b.camp.held[i].joined=true;b.camp.held[i].npc.raiders.hold=100;}}
  assert(trial.core.isCharacterLifeSessionState(b));const old=structuredClone(a);delete old.camp;old.npcs.forEach(n=>delete n.raiders);old.city.society.rulesetId='tile-society-23';assert(main.core.isCharacterLifeSessionState(old));
  function timed(engine,s){const copy=structuredClone(s),start=performance.now(),r=engine.executeCharacterLifeCommand(copy,{type:'END_WEEK',expectedRevision:copy.city.revision,expectedWeek:copy.city.world.week}),ms=performance.now()-start;assert(r.success,r.error?.message);return ms;}
  for(let i=0;i<10;i++){timed(main,old);timed(trial,b);}const raw=[];for(let i=0;i<60;i++){raw.push([i,timed(main,old),timed(trial,b)]);}const ma=stats(raw.map(r=>r[1])),tr=stats(raw.map(r=>r[2]));
  const save=trial.serializeCharacterLifeSave(b);assert(save.success);const bytes=Buffer.byteLength(save.text);fs.writeFileSync(path.join(out,'100-npc-4-held.save.txt'),save.text);
  const html=fs.readFileSync('packages/ui/dist/index.html','utf8'),files=[...html.matchAll(/<(script|link)\b[^>]*>/g)].flatMap(([tag])=>{const url=/\s(?:src|href)="\/(assets\/[^" ]+\.(?:js|css))"/.exec(tag)?.[1];return url&&(tag.startsWith('<script')?/\stype="module"/.test(tag):/\srel="(?:modulepreload|stylesheet)"/.test(tag))?[url]:[];});
  const sizes=files.map(f=>[f,gzipSync(fs.readFileSync('packages/ui/dist/'+f)).length]);const gzip=sizes.reduce((n,r)=>n+r[1],0);
  tsv('end-week-raw',['sample','mainMs','trialMs'],raw);tsv('budget',['head','mainMedian','trialMedian','mainP95','trialP95','saveBytes','firstDownloadGzip','baseFirstDownload','gzipDelta'],[[metadata(),ma.median,tr.median,ma.p95,tr.p95,bytes,gzip,239244,gzip-239244]]);tsv('first-download-files',['file','gzipBytes'],sizes);console.log('budget '+JSON.stringify({main:ma,trial:tr,bytes,gzip}));assert(bytes<=1048576);assert(tr.median<50);assert(gzip<250000);
}else if(mode==='money'){
  const C=trial.core,rows=[],summaries=[],adjustments=[];const max=C.PURSE_TRIAL.levyMaxPercent;
  for(const seed of [1,2,3])for(const full of [false,true])for(const levy of [...new Set([0,10,max])]){
    let s=workingTown(30,full),soc=s.city.society;Object.assign(soc.classes,{free:500,makers:{common:100,elite:0},luminaries:{common:100,elite:0},merchants:{common:100,elite:0}});s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=C.societyPopulation(soc);
    const adjusted=structuredClone(s);trial.releaseSocietyWorkers(adjusted.city);
    // The original fed-town defaults over-assign workers at 800 people. Apply today's release policy;
    // prove each resulting building count is reachable by SET_WORKERS before reducing the fixture population.
    let reachable=workingTown(30,full);for(const tile of adjusted.city.tiles){const old=s.city.tiles.find(t=>t.id===tile.id).building;if(old&&old.workers!==tile.building.workers){reachable=action(trial,reachable,{type:'SET_WORKERS',tileId:tile.id,workers:tile.building.workers}).next;if(seed===1&&levy===0)adjustments.push([full?'teams':'one-each',tile.id,old.workers,tile.building.workers]);}}
    for(const tile of s.city.tiles)if(tile.building)tile.building.workers=reachable.city.tiles.find(t=>t.id===tile.id).building.workers;
    for(const k of Object.keys(stock(s)))stock(s)[k]=k==='gold'?5000000:40000;for(const k of Object.keys(soc.stocksMilli))soc.stocksMilli[k]=40000;s.city.goodsStock.amountMilli=40000;soc.luxuryStockMilli=40000;
    const rng=C.createSeededRandom(seed);for(const n of [...s.npcs].sort((a,b)=>a.character.id<b.character.id?-1:1))for(const k of Object.keys(n.character.skills))n.character.skills[k]=60+Math.floor(rng()*36);
    const skill={farm:'management',processor:'management','sheep-pasture':'management','herb-garden':'management',logging:'technical',mine:'technical',quarry:'technical',workshop:'technical',weaver:'technical',smithy:'technical','town-market':'negotiation','town-hall':'negotiation','watch-house':'combat','military-barracks':'combat',hospital:'medical','drug-store':'medical'};
    const slots=s.npcs.map(n=>n.postTileId),left=new Set(s.npcs);for(const n of s.npcs){n.postTileId=null;n.postLead=false;}for(const id of slots){const type=s.city.tiles.find(t=>t.id===id).building.typeId,best=[...left].sort((a,b)=>b.character.skills[skill[type]]-a.character.skills[skill[type]]||(a.character.id<b.character.id?-1:1))[0];left.delete(best);best.postTileId=id;}C.settlePostLeads(s.npcs,s.city);assert(C.isCharacterLifeSessionState(s));
    s=action(trial,s,{type:'SET_LEVY',percent:levy}).next;let first60=null;
    for(let week=1;week<=60;week++){
      while(s.city.society.pendingCard||s.player.purse.robbery||s.npcs.some(n=>['renewal','lifelong'].includes(n.household.notice)))s=action(trial,s,nextCommand(trial,s)).next;
      for(const k of Object.keys(stock(s)))if(k!=='gold')stock(s)[k]=20000;for(const k of Object.keys(s.city.society.stocksMilli))s.city.society.stocksMilli[k]=20000;s.city.goodsStock.amountMilli=20000;
      const r=action(trial,s,{type:'END_WEEK',expectedWeek:s.city.world.week});s=r.next;const available=s.player.purse.moneyMilli-(s.player.purse.robbery?.excessMilli??0);if(first60===null&&available>=60000)first60=week;
      rows.push([seed,full?'teams':'one-each',levy,week,s.player.purse.moneyMilli,available,r.report.purse.levyPaidMilli,s.city.society.order.crime,s.city.society.order.security]);
      if(s.city.society.crisis.stage==='fallen')break;s=action(trial,s,{type:'NEXT_WEEK'}).next;
    }
    summaries.push([seed,full?'teams':'one-each',levy,s.city.world.week-1,s.player.purse.moneyMilli,first60??'never']);
  }
  tsv('money-60-weeks',['seed','layout','levyPercent','week','moneyMilli','spendableMilli','levyPaidMilli','crime','security'],rows);tsv('money-summary',['seed','layout','levyPercent','weeks','closingMoneyMilli','firstRansomWeek'],summaries);tsv('money-fixture-worker-release',['layout','tile','before','after'],adjustments);console.log('money complete '+rows.length+' weekly rows');
}else throw Error('Unknown proof mode');
