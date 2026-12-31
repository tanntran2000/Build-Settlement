const fs=require('node:fs'),path=require('node:path');
const lines=['engine\tvalidBefore\tloaded\tendWeek'];
for(const name of ['main','trial']){const e=require('./engines/'+name+'.cjs');let s=e.createCharacterLifeSession(42,{...e.DEFAULT_PLAYER_DRAFT,currentName:'Control Keeper'}).value;
 const save=e.serializeCharacterLifeSave(s);if(!save.success)throw Error('control save');const data=JSON.parse(save.text);data.state.city.world.settlements[data.state.city.world.activeSettlementId].cohorts[0].id='x';
 const loaded=e.deserializeCharacterLifeSave(JSON.stringify(data));const r=loaded.success?e.executeCharacterLifeCommand(loaded.state,{type:'END_WEEK',expectedRevision:loaded.state.city.revision,expectedWeek:loaded.state.city.world.week}):null;
 lines.push([name,e.isCharacterLifeSessionState(s),loaded.success,r?.success?'OK':r?.error.code??'REFUSED'].join('\t'));
}
fs.writeFileSync(path.join(__dirname,'measurements/cohort-control.tsv'),lines.join('\n')+'\n');console.log(lines.join('\n'));
