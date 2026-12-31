const e=require('./engines/camp.cjs');let s=e.createCharacterLifeSession(42,{...e.DEFAULT_PLAYER_DRAFT,currentName:'Recovery Keeper'}).value;
Object.assign(s.city.world.settlements[s.city.world.activeSettlementId].inventory,{gold:1e8,wood:1e8,iron:1e8});s.city.society.wallRing=2;
for(const [id,type] of [['service-1','hospital'],['service-2','military-barracks'],['service-3','tavern']]){
 console.log(id,'plot',e.societyPlot(id),'building',e.TRIAL_BUILDINGS[type].maxLevel);
 const r=e.executeCharacterLifeCommand(s,{type:'BUILD',tileId:id,typeId:type,expectedRevision:s.city.revision});console.log('BUILD',type,r.success?'OK':r.error.code);if(r.success)s=r.next;
}
