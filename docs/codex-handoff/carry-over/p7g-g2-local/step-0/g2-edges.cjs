const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),e=require('./engines/camp.cjs'),C=e.core,S=e.sim,P=e.pers;
const rows=['state\tcommand\tresult\tinputUnchanged\tloadable\tpatient\tcall\tinside'];let failures=0;
const run=(s,f)=>S.executeCharacterLifeCommand(s,{expectedRevision:s.city.revision,...f});
const ok=(s,f)=>{const r=run(s,f);if(!r.success)throw Error(f.type+':'+r.error.code);return r.next;};
const start=seed=>e.bot.startSession({seed,difficulty:'normal',weeks:104,preparedCamp:true});
const idOf=s=>s.npcs.find(n=>n.raiders?.hold===80).character.id;
let home=start(42),id=idOf(home);home.player.purse.moneyMilli=120000;
let patient=ok(home,{type:'ADMIT_NPC',npcId:id,tileId:'service-2'});
let called=null,caught=null;
for(let seed=0;seed<100&&(!called||!caught);seed++){
 const s=start(seed);if(!called){let t=ok(ok(s,{type:'END_WEEK',expectedWeek:1}),{type:'NEXT_WEEK'});if(t.camp.call)called=t;}
 if(!caught){let t=ok(s,{type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:4,npcId:null,sell:[]}});t=ok(ok(t,{type:'END_WEEK',expectedWeek:1}),{type:'NEXT_WEEK'});if(t.camp.caught)caught=t;}
}
assert(called,'real End Week produces a call');assert(caught,'real rescue produces caught leader');
const callId=called.camp.call.npcId;
const states=[['home',home,id],['patient',patient,id],['call',called,callId],['caught',caught,caught.npcs[0].character.id]];
const mutations={
 none:s=>s,
 refusal:(s,id)=>{s.player.actions.entries.push({seq:s.player.actions.entries.length,npcId:id,action:'date',outcome:'refused'});s.player.actions.pending={seq:s.player.actions.entries.length-1,npcId:id,action:'date',part:null};return s;},
 scene:(s,id)=>{s.player.scene={npcId:id,kind:'away',laneId:'strangers',week:s.city.world.week,mood:'middle',colour:null,lips:null,act:'kissing',answer:null,view:null};return s;},
 confrontation:(s,id)=>{s.npcs.find(n=>n.character.id===id).ntr.confrontations.push({id:'edge-card',laneId:'strangers',kind:'encounter',week:s.city.world.week});return s;},
 notice:(s,id)=>{const n=s.npcs.find(n=>n.character.id===id);n.household.notice='renewal';n.household.contract.weeksLeft=0;return s;},
 robbery:s=>{s.player.purse.robbery={id:'edge-robbery',week:s.city.world.week,excessMilli:1000};return s;},
 meeting:s=>{for(let i=0;i<5&&!s.player.wander.meeting;i++){const r=run(s,{type:'GO_OUT',place:'streets'});if(!r.success)break;s=r.next;}return s;},
 ap0:s=>{while(C.actionPointsLeft(s)>0){const r=run(s,{type:'GO_OUT',place:'streets'});if(!r.success)break;s=r.next;if(s.player.wander.meeting)s=ok(s,{type:'ANSWER_MEETING',choice:'walk'});}return s;},
 stale:s=>{s.player.actions.week=Math.max(1,s.city.world.week-1);return s;}
};
function test(tag,s,id,f){
 const before=JSON.stringify(s),r=run(s,f),unchanged=JSON.stringify(s)===before;let loaded=false;
 if(r.success){const saved=P.serializeCharacterLifeSave(r.next);loaded=saved.success&&P.deserializeCharacterLifeSave(saved.text).success;if(!loaded&&r.next.city.phase==='report')loaded=C.isLiveCharacterLifeSessionState(r.next);}
 const n=(r.success?r.next:s).npcs.find(n=>n.character.id===id);
 rows.push([tag,f.type+(f.answer?'/'+(typeof f.answer==='string'?f.answer:f.answer.kind):'')+(f.choice?'/'+f.choice:''),r.success?'OK':r.error.code,unchanged,loaded,n?.raiders?.patient??'',(r.success?r.next:s).camp.call!==null,n?.raiders?.inside??false].join('\t'));
 if(!unchanged||r.success&&!loaded||!r.success&&r.error.code==='EXECUTION_ERROR'){console.log('FAIL',tag,f,r.success?'SAVE':r.error);failures++;}
}
for(const [tag,base,id] of states)for(const [extra,mutate] of Object.entries(mutations)){
 const s=mutate(structuredClone(base),id),save=P.serializeCharacterLifeSave(s);if(!save.success){rows.push([tag+'/'+extra,'LOAD','REJECTED'].join('\t'));continue;}
 const loaded=P.deserializeCharacterLifeSave(save.text);assert(loaded.success);
 const commands=[{type:'ADMIT_NPC',npcId:id,tileId:'service-2'},{type:'ADMIT_NPC',npcId:id,tileId:null},{type:'KEEP_INSIDE',npcId:id},...['stop','follow'].map(answer=>({type:'ANSWER_CALL',npcId:id,answer})),...['execute','jail','ransom'].map(choice=>({type:'ANSWER_LEADER',choice}))];
 for(const f of commands)test(tag+'/'+extra,loaded.state,id,f);
}
for(const f of [{type:'SET_ENABLED',tileId:'service-2',enabled:false},{type:'SET_WORKERS',tileId:'service-2',workers:0},{type:'REPLACE',tileId:'service-2',typeId:'military-barracks'},
 {type:'RELEASE_NPC',npcId:id},{type:'SELL_NPC',npcId:id},{type:'MOVE_NPC_HOME',npcId:id,homeTileId:'estate-2'},
 {type:'ASSIGN_NPC',npcId:id,tileId:'field-1'},{type:'SET_POST_LEAD',npcId:id},{type:'SET_TRAINING',npcId:id,skill:'medical'},
 {type:'CAMP_ANSWER',answer:{kind:'attack',guards:4,soldiers:0,npcId:id,sell:[]}}])test('patient/transition',patient,id,f);
let equipped=structuredClone(patient),itemId=equipped.city.society.items.nextItemId++;equipped.city.society.items.inventory.push({id:itemId,defId:'common-ring'});test('patient/equipment',equipped,id,{type:'EQUIP_ITEM',characterId:id,itemId});
const moved=structuredClone(patient),roomId=e.tnpc.seedFixtureMansionBeds(moved.city,1)[0];test('patient/moveMansion',moved,id,{type:'MOVE_NPC_HOME',npcId:id,homeTileId:'estate-1',roomId});
equipped=structuredClone(patient);itemId=equipped.city.society.items.nextItemId++;equipped.city.society.items.inventory.push({id:itemId,defId:'rare-weapon'});test('patient/equipmentNpc',equipped,id,{type:'EQUIP_ITEM',characterId:id,itemId});
let slave=ok(home,{type:'BUILD',tileId:'slum-1',typeId:'slave-market'});slave=ok(slave,{type:'BUY_NPC',source:'slave-market',slot:0,homeTileId:'estate-2'});const slaveId=slave.npcs.at(-1).character.id;
S.takeNpc(slave,slaveId);slave.camp.held.at(-1).npc.raiders.hold=80;S.returnNpc(slave,slaveId,null);slave=ok(slave,{type:'ADMIT_NPC',npcId:slaveId,tileId:'service-2'});test('patient/slaveSale',slave,slaveId,{type:'SELL_NPC',npcId:slaveId});
for(const [tag,base] of [['patient',patient],['call',called],['caught',caught]])for(const [name,change] of Object.entries({
 hospitalGone:s=>{s.city.tiles.find(t=>t.id==='service-2').building=null;},hospitalLower:s=>{const b=s.city.tiles.find(t=>t.id==='service-2').building;b.level=1;b.workers=C.buildingWorkerCap(b.typeId,1);},
 quietAndCall:s=>{s.camp.quietUntil=s.city.world.week+8;},healedNoAction:s=>{s.npcs.find(n=>n.raiders).raiders.healed=1;},insideNoAction:s=>{s.npcs.find(n=>n.raiders).raiders.inside=true;},jailedNoQuiet:s=>{s.camp.caught=null;s.camp.jailed={name:s.camp.leader.name};s.camp.quietUntil=null;}
})){
 const s=structuredClone(base);change(s);const save=P.serializeCharacterLifeSave(s);rows.push([tag+'/'+name,'LOAD',save.success?'ACCEPTED':'REJECTED'].join('\t'));
}
fs.writeFileSync(path.join(__dirname,'measurements/g2-edges.tsv'),rows.join('\n')+'\n');console.log('rows',rows.length-1,'failures',failures);process.exitCode=failures?1:0;
