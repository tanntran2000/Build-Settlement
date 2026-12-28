const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const mode=process.argv[2],out=__dirname;
const main=require('./main-engine.cjs'),trial=require('./trial-engine.cjs');
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
function fixture(core,seed,count){
 const made=core.createCharacterLifeSession(seed,{...structuredClone(core.DEFAULT_PLAYER_DRAFT),currentName:'Trial Keeper'});assert(made.success);
 const s=made.value,stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;
 for(const key of Object.keys(stock))stock[key]=100_000_000;
 s.city.society.wallRing=3;
 for(const id of ['estate-2','house-5'])s.city.tiles.find(t=>t.id===id).building={typeId:'retainers-hall',level:2,workers:0,enabled:true};
 for(let i=0;i<count;i++){
  const {npc,profile}=core.generateNpc(seed,1,'guild',i%4,i%8);npc.character.id=profile.id='trial-'+i; npc.character.name+=' '+i;
  npc.household.home=i<50?'estate-2':'house-5';npc.character.relationshipToPlayer.affection=80;npc.character.relationshipToPlayer.attraction=80;
  s.npcs.push(npc);s.profiles.push(profile);
 }
 assert(core.isCharacterLifeSessionState(s));return s;
}
const normalise=value=>{
 const copy=structuredClone(value);
 function walk(v){if(!v||typeof v!=='object')return;if(v.player)delete v.player.wander;
  for(const key of Object.keys(v)){if((key==='rulesetId'||key==='cityRulesetId')&&v[key]==='tile-society-22')v[key]='tile-society-21';else walk(v[key]);}}
 walk(copy);return copy;
};
function nextCommand(engine,s){
 const base={expectedRevision:s.city.revision},soc=s.city.society;
 if(s.city.phase==='report')return{...base,type:'NEXT_WEEK'};
 if(soc.pendingCard){const stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;
  const option=engine.core.crisisOptions(soc.pendingCard.kind,{population:engine.core.societyPopulation(soc),goldMilli:stock.gold,security:soc.order.security,promisePending:soc.crisis.promise!==null}).find(r=>r.available);assert(option);
  return{...base,type:'CHOOSE_CARD_OPTION',cardId:soc.pendingCard.id,option:option.option};}
 if(s.player.purse.robbery)return{...base,type:'ANSWER_ROBBERY',option:'let-go'};
 const notice=s.npcs.find(n=>n.household.notice==='renewal'||n.household.notice==='lifelong');
 if(notice)return{...base,type:'ANSWER_NOTICE',npcId:notice.character.id,choice:notice.household.notice==='renewal'?'renew':'decline'};
 return{...base,type:'END_WEEK',expectedWeek:s.city.world.week};
}
if(mode==='digest'){
 const rows=[];for(let seed=0;seed<40;seed++){
  let a=fixture(main.core,seed,3),b=trial.persistence.upgradeV21Session(a,1),weeks=0,steps=0;assert(b);
  const digestA=createHash('sha256'),digestB=createHash('sha256');
  while(weeks<30){const raw=nextCommand(main,a),x=main.execute(a,raw),y=trial.execute(b,raw);assert(x.success,JSON.stringify(x));assert(y.success,JSON.stringify(y));
   assert.deepEqual(normalise(y),x,`seed ${seed}, step ${steps}, ${raw.type}`);digestA.update(JSON.stringify(x));digestB.update(JSON.stringify(normalise(y)));
   a=x.next;b=y.next;steps++;if(raw.type==='END_WEEK')weeks++;
  }
  const old=digestA.digest('hex'),current=digestB.digest('hex');assert.equal(old,current);rows.push({seed,weeks,steps,main:old,trial:current});
 }
 fs.writeFileSync(path.join(out,'digest.json'),JSON.stringify({games:40,weeksPerGame:30,closedWeeks:1200,equal:true,policy:'Funded three-NPC worlds; identical public commands; all fields compared after removing only wander and mapping ruleset 22 to 21',rows},null,2)+'\n');
 console.log('DIGEST: 40 x 30 weeks equal, 1200 complete End Weeks.');
}else if(mode==='guard'){
 const rows=[],coverage={};for(let seed=1000;seed<1040;seed++){
  const r=trial.runGuard({seed,difficulty:'normal',weeks:104},{execute:trial.execute});assert.equal(r.failure,null,JSON.stringify({seed,failure:r.failure}));
  rows.push({seed,weeks:r.weeksPlayed,fallen:r.fallen,steps:r.commands.length});
  for(const [type,value]of Object.entries(r.coverage)){coverage[type]??={tried:0,accepted:0};coverage[type].tried+=value.tried;coverage[type].accepted+=value.accepted;}
 }
 const data={games:40,targetWeeks:104,violations:0,completedWeeks:rows.reduce((a,r)=>a+r.weeks,0),fallen:rows.filter(r=>r.fallen).length,rows,coverage};
 fs.writeFileSync(path.join(out,'guard.json'),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({...data,rows:undefined,coverage:undefined}));
}else if(mode==='timing'){
 const a=fixture(main.core,42,100);a.city.world.week=2;a.player.actions=main.core.createPlayerActionLog(2);
 const b=trial.persistence.upgradeV21Session(a,2);assert(b);const samples={main:[],trial:[]};
 b.player.wander.known=Array.from({length:3},(_,slot)=>({id:'npc_w1_city_'+slot,nameSalt:0,place:'streets',husband:{name:trial.core.NPC_NTR.regulars.names[slot],socialClass:'free'},
  likes:'company',affection:55,trust:10,suspicion:0,lastMetWeek:1,awayUntil:null,askFrom:null,payments:0,warned:false,card:false,intimacy:{},lipstick:null}));
 assert(trial.core.isCharacterLifeSessionState(b));
 const run=(engine,input)=>{const state=structuredClone(input),raw={type:'END_WEEK',expectedRevision:state.city.revision,expectedWeek:state.city.world.week};
  const start=performance.now(),r=engine.execute(state,raw),ms=performance.now()-start;assert(r.success);assert.equal(r.next.npcs.length,100);return ms;};
 for(let i=0;i<32;i++){run(main,a);run(trial,b);}
 for(let i=0;i<200;i++)for(const variant of i%2?['trial','main']:['main','trial'])samples[variant].push(run(variant==='main'?main:trial,variant==='main'?a:b));
 const stats=Object.fromEntries(Object.entries(samples).map(([key,values])=>{const s=[...values].sort((a,b)=>a-b);return[key,{median:(s[99]+s[100])/2,p95:s[190],max:s[199]}];}));
 const saved=trial.persistence.serializeCharacterLifeSave(b);assert(saved.success);const saveBytes=Buffer.byteLength(saved.text);assert(saveBytes<=1048576);
 const mainSaved=main.persistence.serializeCharacterLifeSave(a);assert(mainSaved.success);const mainSaveBytes=Buffer.byteLength(mainSaved.text);
 fs.writeFileSync(path.join(out,'timing.json'),JSON.stringify({npcs:100,knownWomen:3,saveBytes,mainSaveBytes,saveBudget:1048576,warmups:32,pairs:200,order:'alternating AB / BA',stats,samples,mainInputHash:hash(a),trialInputHash:hash(b),normalisedInputsEqual:JSON.stringify(a)===JSON.stringify(normalise(b))},null,2)+'\n');
 fs.writeFileSync(path.join(out,'timing-main-input.json'),JSON.stringify(a)+'\n');console.log(JSON.stringify(stats));assert(stats.trial.median<50);
}else if(mode==='timing-city'||mode==='validate-city'){
 const original=fixture(main.core,42,0);original.city.world.week=20;original.player.actions=main.core.createPlayerActionLog(20);
 const b=trial.persistence.upgradeV21Session(original,20);assert(b);const used=new Set();
 for(let met=1;met<20&&b.npcs.length<100;met++)for(let slot=0;slot<trial.core.NPC_INTERACTION.actionPointsMax&&b.npcs.length<100;slot++){
  let nameSalt=0;while(used.has(trial.core.cityNpcName(42,met,slot,nameSalt)))nameSalt++;
  const row={id:`npc_w${met}_city_${slot}`,place:'streets',nameSalt,husband:{name:trial.core.NPC_NTR.regulars.names[b.npcs.length%trial.core.NPC_NTR.regulars.names.length],socialClass:'free'},
   likes:'company',affection:80,trust:10,suspicion:0,lastMetWeek:20,awayUntil:null,askFrom:null,payments:0,warned:false,card:false,intimacy:{},lipstick:null};
  const generated=trial.core.joinNpc(b,row,b.npcs.length<50?'estate-2':'house-5',null),age=trial.core.npcAge(generated.npc.life,20);
  if(age<30||age>49)continue;
  generated.npc.character.age=age;generated.npc.household.boughtWeek=met;
  generated.npc.life.history.recent.forEach(event=>{event.week=Math.min(event.week,met);});
  used.add(generated.npc.character.name);b.npcs.push(generated.npc);b.profiles.push(generated.profile);
 }
 assert.equal(b.npcs.length,100);assert(trial.core.isCharacterLifeSessionState(b));
 const a=normalise(b);a.npcs.forEach((npc,i)=>{npc.character.id=a.profiles[i].id='baseline-city-'+i;npc.household.source='guild';});
 assert(main.core.isCharacterLifeSessionState(a));
 if(mode==='validate-city'){console.log('100 city residents and the main-compatible counterpart are valid.');}
 else{
  const samples={main:[],trial:[]};
  const run=(engine,input)=>{const state=structuredClone(input),raw={type:'END_WEEK',expectedRevision:state.city.revision,expectedWeek:state.city.world.week};
   const start=performance.now(),result=engine.execute(state,raw),ms=performance.now()-start;assert(result.success);assert.equal(result.next.npcs.length,100);return ms;};
  for(let i=0;i<32;i++){run(main,a);run(trial,b);}
  for(let i=0;i<200;i++)for(const variant of i%2?['trial','main']:['main','trial'])samples[variant].push(run(variant==='main'?main:trial,variant==='main'?a:b));
  const stats=Object.fromEntries(Object.entries(samples).map(([key,values])=>{const sorted=[...values].sort((a,b)=>a-b);return[key,{median:(sorted[99]+sorted[100])/2,p95:sorted[190],max:sorted[199]}];}));
  const saved=trial.persistence.serializeCharacterLifeSave(b);assert(saved.success);const saveBytes=Buffer.byteLength(saved.text);assert(saveBytes<=1048576);
 const mainSaved=main.persistence.serializeCharacterLifeSave(a);assert(mainSaved.success);const mainSaveBytes=Buffer.byteLength(mainSaved.text);
  fs.writeFileSync(path.join(out,'timing-city.json'),JSON.stringify({npcs:100,cityNpcs:100,knownWomen:0,saveBytes,mainSaveBytes,warmups:32,pairs:200,order:'alternating AB / BA',
   baselineAdapter:'Identical resident stats, life, homes and rival lanes; main requires Guild source and portable custom ids because it has no city source. All trial residents are 30..49.',stats,samples,mainInputHash:hash(a),trialInputHash:hash(b)},null,2)+'\n');
  console.log(JSON.stringify(stats));assert(stats.trial.median<50);
 }
}else if(mode==='market'){
 const digest=createHash('sha256');let offers=0,lots=0;
 for(let seed=0;seed<50;seed++)for(const source of ['guild','auction-house','slave-market']){
  for(const slot of [0,1,2,3,...(source==='guild'?[]:['lot'])]){
   const a=JSON.stringify(main.core.generateNpc(seed,1,source,slot)),b=JSON.stringify(trial.core.generateNpc(seed,1,source,slot));assert.equal(a,b);
   digest.update(a);slot==='lot'?lots++:offers++;
  }
 }
 const data={seeds:50,offers,lots,byteEqual:true,sha256:digest.digest('hex')};fs.writeFileSync(path.join(out,'market.json'),JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify(data));
}else throw Error('Unknown measurement');
