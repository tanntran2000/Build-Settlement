const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),e=require('./camp-engine.cjs');
const out=path.join(__dirname,'measurements'),rows=[['field','wrongValue','fileError','storeRecord','sourceUnchanged']];
const base=()=>e.startSession({seed:42,difficulty:'normal',weeks:20,preparedCamp:true});
function test(label,made,route,value,record){const s=made();assert(e.core.isCharacterLifeSessionState(s),'valid baseline '+label);let dst=s;for(const k of route.slice(0,-1))dst=dst[k];dst[route.at(-1)]=value;
  const source=JSON.stringify({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-24',state:s}),copy=source,load=e.deserializeCharacterLifeSave(source);assert.equal(load.success,false,label);assert.equal(load.error.code,'INVALID_SAVE_STATE',label);assert.equal(source,copy);
  const good=made(),records=e.sessionToRecords('camp',good),row=records.find(r=>r.table+':'+r.id===record);assert(row,record);let target=record.startsWith('characters:')?row.value.npc:row.value;
  for(const k of route.slice(record.startsWith('characters:')?2:1,-1))target=target[k];target[route.at(-1)]=value;
  const before=JSON.stringify(records);let error;try{e.recordsToSession(records);}catch(x){error=x;}assert(error,label+' store');assert(error.message.includes(record),label+' '+error.message);assert.equal(JSON.stringify(records),before,label+' changed store');rows.push([label,JSON.stringify(value),load.error.code,record,'yes']);}
for(const [key,value]of [['leader',1],['scouting',4],['ransoms',-1],['ransomWeek',0],['quietUntil',0],['executed',1],['jailed',{}],['caught',{}],['nextPlanWeek',-1],['plan',{npcId:'missing',week:1,guarded:false}],['event',{npcId:'missing',week:1,kind:'quiet'}],['answer',{kind:'unknown'}],['held',{}],['call',{npcId:'missing',week:1}]])test('camp.'+key,base,['camp',key],value,'world:camp');
for(const [key,value]of [['npc',null],['profile',{}],['bonds',[{}]],['week',0],['mistreated',-1],['joined',1]])test('held.'+key,base,['camp','held',0,key],value,'world:camp');
for(const [key,value]of [['hold',101],['haunted',1],['homeWeek',0],['inside',1],['patient',42],['healed',-1],['scars',4],['wornOutUntil',0]])test('held.raiders.'+key,base,['camp','held',0,'npc','raiders',key],value,'world:camp');
for(const [key,value]of [['name',''],['week',0]])test('leader.'+key,base,['camp','leader',key],value,'world:camp');
function planned(){const s=base();s.camp.plan={npcId:s.npcs[0].character.id,week:1,guarded:false};return s;}
for(const [key,value]of [['npcId','missing'],['week',0],['guarded',1]])test('plan.'+key,planned,['camp','plan',key],value,'world:camp');
function event(){const s=base();s.camp.event={npcId:s.camp.held[0].npc.character.id,week:1,kind:'quiet'};return s;}
for(const [key,value]of [['npcId','missing'],['week',0],['kind','unknown']])test('event.'+key,event,['camp','event',key],value,'world:camp');
function attack(){const s=base(),r=e.executeCharacterLifeCommand(s,{type:'CAMP_ANSWER',expectedRevision:s.city.revision,answer:{kind:'attack',guards:4,soldiers:0,npcId:null,sell:[]}});assert(r.success);return r.next;}
for(const [key,value]of [['kind','unknown'],['guards',-1],['soldiers',-1],['npcId','missing'],['sell',['missing']]])test('answer.'+key,attack,['camp','answer',key],value,'world:camp');
function called(){const s=base(),id=s.camp.held[0].npc.character.id;e.returnNpc(s,id,null);s.camp.call={npcId:id,week:1};return s;}
for(const [key,value]of [['npcId','missing'],['week',0]])test('call.'+key,called,['camp','call',key],value,'world:camp');
for(const [key,value]of [['hold',101],['haunted',1],['homeWeek',0],['inside',1],['patient',42],['healed',-1],['scars',4],['wornOutUntil',0]]){const index=called().npcs.length-1,id=called().npcs[index].character.id;
  // Stored NPC rows put the record itself at value.npc, rather than the session's npcs[index].
  const made=()=>{const s=called();s.camp.call=null;return s;};test('resident.raiders.'+key,made,['npcs',index,'raiders',key],value,'characters:'+id);}
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'damaged-fields.tsv'),rows.map(r=>r.join('\t')).join('\n')+'\n');console.log('damaged fields '+(rows.length-1)+' rejected, file/store input unchanged; head '+e.__sourceHead);
