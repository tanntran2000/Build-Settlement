const fs=require('node:fs'),path=require('node:path'),e=require('./engines/camp.cjs'),C=e.core,S=e.sim,P=e.pers;
const count=+(process.argv[2]??500),filterMode=process.argv[3],filterCrime=process.argv[4],modes=filterMode?[filterMode]:['own','hospital50','hospital80','hospital100','both50','both80'];
const outputPrefix=filterMode?`pace-${filterMode}${filterCrime?'-'+filterCrime:''}`:'pace';
fs.writeFileSync(path.join(__dirname,`measurements/${outputPrefix}-meta.txt`),`UTC ${new Date().toISOString()}\nHEAD ${e.__sourceHead}\nTREE ${e.__sourceTree}\nSEEDS ${count}\nMODE ${filterMode??'all'}\nCRIME ${filterCrime??'20,60'}\n`,'utf8');
function fixture(seed,mode,crime){
 let s=e.tnpc.withNpcs(C.createCharacterLifeSession(seed,{...C.DEFAULT_PLAYER_DRAFT,currentName:'Recovery Keeper'}).value,e.tnpc.NPC_TEST_KEYS);
 const soc=s.city.society;soc.wallRing=2;soc.classes.free=200;soc.classes.luminaries.common=40;s.city.world.settlements[s.city.world.activeSettlementId].cohorts[0].count=C.societyPopulation(soc);
 Object.assign(s.city.world.settlements[s.city.world.activeSettlementId].inventory,{gold:1e8,food:1e8,wheat:1e8,wood:1e8,iron:1e8});
 soc.stocksMilli.herbs=1e7;soc.order.crime=crime;s.player.purse.moneyMilli=120000;s.player.purse.levyPercent=20;
 for(const [id,type,level] of [['service-1','hospital',2],['service-2','military-barracks',2],['service-3','tavern',2]])s.city.tiles.find(t=>t.id===id).building={typeId:type,level,workers:C.buildingWorkerCap(type,level),enabled:true};
 for(const n of s.npcs){Object.assign(n.character.relationshipToPlayer,{affection:80,attraction:80,trust:80,resentment:0});n.household.contract.weeksLeft=999;n.life.stress=0;}
 const id=s.npcs[0].character.id,doctor=s.npcs[1];doctor.postTileId='service-1';doctor.postLead=true;doctor.character.skills.medical=mode.endsWith('100')?100:mode.endsWith('80')?80:50;
 S.takeNpc(s,id);s.camp.held[0].npc.raiders.hold=80;S.returnNpc(s,id,null);
 for(let i=0;i<40;i++)soc.items.inventory.push({id:soc.items.nextItemId++,defId:'common-ring'});
 if(!C.isCharacterLifeSessionState(s)){console.log('fixture guards',{city:C.isTileTrialState(s.city),npcs:C.isWorldNpcList(s.npcs,s.city),camp:C.isCamp(s.camp,s.city,s.npcs),home:C.hasCampHomeProof(s),staff:['hospital','military-barracks','tavern'].map(t=>[t,C.societyStaff(t),C.buildingWorkerCap(t,2)]),classes:soc.classes});throw Error('invalid recovery fixture');}
 return {s,id};
}
const raw=['seed\tmode\tcrime\tweeks\trecovered\traidBetrayal\tallBetrayal\tcalls\tminCrime\tmaxCrime\townHealed\thospitalHealed\tfailure'];
const totals=[];let errors=0;
for(const mode of modes)for(const crime of filterCrime?[+filterCrime]:[20,60]){
 let weeks=[],raids=0,all=0,calls=0,failures=0,censored=0;
 for(let seed=0;seed<count;seed++){
  let {s,id}=fixture(seed,mode,crime),raid=false,betray=false,call=0,w=0,min=crime,max=crime,own=0,hospital=0,failure='';
  const npc=()=>s.npcs.find(n=>n.character.id===id);
  const act=f=>{const before=JSON.stringify(s),r=S.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f});if(r.success)s=r.next;else {if(JSON.stringify(s)!==before)throw Error('mutation');if(r.error.code==='EXECUTION_ERROR')throw Error('EXECUTION_ERROR '+f.type);}return r;};
  try{
   if(mode!=='own'){const r=act({type:'ADMIT_NPC',npcId:id,tileId:'service-1'});if(!r.success)throw Error('ADMIT '+r.error.code);}
   while(npc()?.raiders.hold>0&&w<60){
    const card=s.city.society.pendingCard;if(card){const stock=s.city.world.settlements[s.city.world.activeSettlementId].inventory;const option=C.crisisOptions(card.kind,{population:C.societyPopulation(s.city.society),goldMilli:stock.gold,security:s.city.society.order.security,promisePending:s.city.society.crisis.promise!==null}).find(o=>o.available);if(!option)throw Error('no crisis answer');act({type:'CHOOSE_CARD_OPTION',cardId:card.id,option:option.option});}
    if(s.player.purse.robbery){const r=act({type:'ANSWER_ROBBERY',option:'let-go'});if(!r.success)throw Error('robbery '+r.error.code);}
    if(s.player.scene?.answer===null)act({type:'ANSWER_SCENE',answer:'silent'});
    if(s.player.actions.pending)act({type:'ANSWER_REFUSAL',choice:'accept'});
    if(s.camp.call){call++;act({type:'ANSWER_CALL',npcId:s.camp.call.npcId,answer:'stop'});}
    for(const n of [...s.npcs]){
     for(const c of n.ntr.confrontations)act({type:'NTR_CONFRONT',npcId:n.character.id,confrontationId:c.id,answer:'plead'});
     if(n.household.notice)act({type:'ANSWER_NOTICE',npcId:n.character.id,choice:n.household.notice==='renewal'?'renew':'decline'});
    }
    if(mode==='own'||mode.startsWith('both'))for(const action of ['talk','gift','date']){
     const n=npc();if(!n)break;const before=n.raiders.hold,item=s.city.society.items.inventory.find(i=>i.defId==='common-ring');
     const r=act({type:'NPC_ACTION',npcId:id,action,...(action==='gift'?{itemId:item?.id??-1}:{})});
     if(r.success)own+=before-(npc()?.raiders.hold??before);if(s.player.actions.pending)act({type:'ANSWER_REFUSAL',choice:'accept'});
    }
    const before=npc()?.raiders.hold, r=act({type:'END_WEEK',expectedWeek:s.city.world.week});if(!r.success)throw Error('END_WEEK '+r.error.code);
    w++;const report=r.report;if(report?.crimeEvent?.betrayer){betray=true;if(report.crimeEvent.event?.kind==='raid')raid=true;}
    if(before!==undefined&&npc())hospital+=Math.max(0,before-npc().raiders.hold);
    min=Math.min(min,s.city.society.order.crime);max=Math.max(max,s.city.society.order.crime);
    const next=act({type:'NEXT_WEEK'});if(!next.success)throw Error('NEXT_WEEK '+next.error.code);
    const save=P.serializeCharacterLifeSave(s);if(!save.success||!P.deserializeCharacterLifeSave(save.text).success)throw Error('save');
   }
  }catch(err){failure=err.message;errors++;failures++;}
  const recovered=!!npc()&&npc().raiders.hold===0&&!failure;
  if(recovered)weeks.push(w);else censored++;
  raids+=raid?1:0;all+=betray?1:0;calls+=call;
  raw.push([seed,mode,crime,w,recovered,raid,betray,call,min,max,own,hospital,failure].join('\t'));
  if(seed%10===0)fs.writeFileSync(path.join(__dirname,`measurements/${outputPrefix}-raw.tsv`),raw.join('\n')+'\n');
  if(failure){console.log('FAIL',seed,mode,crime,failure);break;}
 }
 weeks.sort((a,b)=>a-b);totals.push([mode,crime,count,weeks.length,censored,failures,weeks[0]??'',weeks[Math.floor(weeks.length/2)]??'',weeks.at(-1)??'',weeks.length?weeks.reduce((a,b)=>a+b,0)/weeks.length:'',raids,all,calls]);
 fs.writeFileSync(path.join(__dirname,`measurements/${outputPrefix}-raw.tsv`),raw.join('\n')+'\n');
 fs.writeFileSync(path.join(__dirname,`measurements/${outputPrefix}-summary.tsv`),'mode\tstartingCrime\tseeds\trecovered\tcensored\tfailures\tminWeeks\tmedianWeeks\tmaxWeeks\tmeanWeeks\traidBetrayals\tanyBetrayals\tcalls\n'+totals.map(r=>r.join('\t')).join('\n')+'\n');
 console.log(totals.at(-1).join('\t'));if(errors)break;
}
process.exitCode=errors?1:0;
