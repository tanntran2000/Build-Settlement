const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const mode=process.argv[2],out=process.argv[3],runtime=process.argv[4],started=new Date().toISOString();
const main=require(path.join(runtime,'main-engine.cjs')),trial=require(path.join(runtime,'trial-engine.cjs'));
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

if(mode==='timing'){
 const b=fixture(trial.core,42,100);b.city.world.week=2;b.player.actions=trial.core.createPlayerActionLog(2);const samples={main:[],trial:[]};
 b.player.wander.known=Array.from({length:3},(_,slot)=>({id:'npc_w1_city_'+slot,nameSalt:0,place:'streets',husband:{name:trial.core.NPC_NTR.regulars.names[slot],socialClass:'free'},
  likes:'company',affection:55,trust:10,suspicion:0,lastMetWeek:1,awayUntil:null,askFrom:null,payments:0,warned:false,card:false,intimacy:{},lipstick:null}));
 assert(trial.core.isCharacterLifeSessionState(b));const a=structuredClone(b);assert(main.core.isCharacterLifeSessionState(a));assert.equal(b.city.society.rulesetId,'tile-society-22');assert.equal(hash(a),hash(b));
 const run=(engine,input)=>{const state=structuredClone(input),raw={type:'END_WEEK',expectedRevision:state.city.revision,expectedWeek:state.city.world.week};
  const start=performance.now(),r=engine.execute(state,raw),ms=performance.now()-start;assert(r.success);assert.equal(r.next.npcs.length,100);return ms;};
 for(let i=0;i<32;i++){run(main,a);run(trial,b);}
 for(let i=0;i<200;i++)for(const variant of i%2?['trial','main']:['main','trial'])samples[variant].push(run(variant==='main'?main:trial,variant==='main'?a:b));
 const stats=Object.fromEntries(Object.entries(samples).map(([key,values])=>{const s=[...values].sort((a,b)=>a-b);return[key,{median:(s[99]+s[100])/2,p95:s[190],max:s[199]}];}));
 const saved=trial.persistence.serializeCharacterLifeSave(b);assert(saved.success);const saveBytes=Buffer.byteLength(saved.text);assert(saveBytes<=1048576);
 const mainSaved=main.persistence.serializeCharacterLifeSave(a);assert(mainSaved.success);const mainSaveBytes=Buffer.byteLength(mainSaved.text);
 fs.writeFileSync(path.join(out,'timing.json'),JSON.stringify({npcs:100,knownWomen:3,saveBytes,mainSaveBytes,saveBudget:1048576,warmups:32,pairs:200,order:'alternating AB / BA',stats,samples,mainInputHash:hash(a),trialInputHash:hash(b),identicalInputs:JSON.stringify(a)===JSON.stringify(b)},null,2)+'\n');
 console.log(JSON.stringify(stats));
}else if(mode==='timing-city'){
 const original=fixture(trial.core,42,0);original.city.world.week=20;original.player.actions=main.core.createPlayerActionLog(20);
 const b=original;const used=new Set();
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
 const a=structuredClone(b);assert.equal(b.city.society.rulesetId,'tile-society-22');assert.equal(hash(a),hash(b));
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
   baselineAdapter:'No adapter: both ruleset 22 variants receive the same city NPC source, ids and input state. All city residents are 30..49.',stats,samples,mainInputHash:hash(a),trialInputHash:hash(b)},null,2)+'\n');
  console.log(JSON.stringify(stats));
 }
}else throw Error('Unknown timing mode');
const file=path.join(out,mode+'.json'),data=JSON.parse(fs.readFileSync(file,'utf8'));
assert.equal(data.mainInputHash,data.trialInputHash);assert.equal(data.warmups,32);assert.equal(data.pairs,200);
for(const values of Object.values(data.samples)){assert.equal(values.length,200);assert(values.every(value=>Number.isFinite(value)&&value>0));}
const engines=Object.fromEntries(['main','trial'].map(variant=>[variant,JSON.parse(fs.readFileSync(path.join(runtime,'engine-'+variant+'.json'),'utf8'))]));
Object.assign(data,{"sourceScriptSHA256":"245294db3e1c2b4a5d8781295ab449449d1cea4ca82b57b895b0720aaae692a2","fixtureSHA256":"97c8243891b2153a553a79bc0843d9db94c1b051616b145468ca40d4a9a1bb73","referenceTrialInputHashes":{"timing":"2dd896a009b0b3f912cc87dcec3c5c64bd7e1aff2dcd37226a9eafd155d36106","timing-city":"4a45c9efcc80eb2b08859c4c691b1a2cad329934111d47cbf3f9417a380b52e6"},"methodChanges":"Both engines now use ruleset 22 and byte-identical input states. Removed the v21 upgrade and the city-to-guild/id baseline adapter. Fixture constructor, 32 warmups per variant, 200 alternating AB/BA pairs, clone outside timer, timer boundaries and statistics are unchanged. Thresholds are reported, not optimized."}, {head:engines.trial.head,tree:engines.trial.tree,mainHead:engines.main.head,mainTree:engines.main.tree,engines,
 node:process.version,measurementUTC:started,ruleset:'tile-society-22',identicalInputs:true,headSaveBytes:data.saveBytes,
 referenceTrialInputHash:{"timing":"2dd896a009b0b3f912cc87dcec3c5c64bd7e1aff2dcd37226a9eafd155d36106","timing-city":"4a45c9efcc80eb2b08859c4c691b1a2cad329934111d47cbf3f9417a380b52e6"}[mode],matchesReferenceTrialInput:data.trialInputHash==={"timing":"2dd896a009b0b3f912cc87dcec3c5c64bd7e1aff2dcd37226a9eafd155d36106","timing-city":"4a45c9efcc80eb2b08859c4c691b1a2cad329934111d47cbf3f9417a380b52e6"}[mode],
 atOrAbove50ms:data.stats.trial.median>=50,medianChangePercent:(data.stats.trial.median/data.stats.main.median-1)*100});
fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({mode,main:data.stats.main,trial:data.stats.trial,identicalInputs:true,referenceInputMatches:data.matchesReferenceTrialInput,medianChangePercent:data.medianChangePercent}));
