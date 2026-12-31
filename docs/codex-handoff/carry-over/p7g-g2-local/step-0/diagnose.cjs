const c = require('./engine.cjs');
const made = c.createCharacterLifeSession(42, { ...c.DEFAULT_PLAYER_DRAFT, currentName: 'Home Keeper' });
const s = c.withNpcs(made.value, c.NPC_TEST_KEYS);
function check(label) { console.log(label, 'city', c.isTileTrialState(s.city), 'npcs', c.isWorldNpcList(s.npcs,s.city), 'camp',c.isCamp(s.camp,s.city,s.npcs),'session',c.isCharacterLifeSessionState(s)); }
check('initial');
s.city.tiles.find(t=>t.id==='service-1').building={typeId:'hospital',level:2,workers:c.buildingWorkerCap('hospital',2),enabled:true};check('hospital');
console.log('staff',c.societyStaff('hospital'),'classes',s.city.society.classes,'workers',c.buildingWorkerCap('hospital',2));
const result=c.executeCharacterLifeCommand({...s,city:{...s.city,tiles:s.city.tiles.map(t=>t.id==='service-1'?{...t,building:{...t.building,workers:0}}:t)}},{type:'SET_WORKERS',tileId:'service-1',workers:c.buildingWorkerCap('hospital',2),expectedRevision:s.city.revision});
console.log('SET_WORKERS',result.success? 'success':result.error);
let guards = c.withNpcs(made.value, c.NPC_TEST_KEYS);
guards.city.society.classes.free = 200;
guards.city.world.settlements[guards.city.world.activeSettlementId].cohorts[0].count = c.societyPopulation(guards.city.society);
Object.assign(guards.city.world.settlements[guards.city.world.activeSettlementId].inventory,{gold:10000000,wood:10000000,iron:10000000});
for (const raw of [{type:'BUILD',tileId:'service-1',typeId:'military-barracks'},{type:'UPGRADE',tileId:'service-1'},{type:'SET_WORKERS',tileId:'service-1',workers:8}]) {
  const r = c.executeCharacterLifeCommand(guards,{...raw,expectedRevision:guards.city.revision});
  if (!r.success) throw Error(raw.type+': '+r.error.code); guards = r.next;
}
console.log('G2.2 command-produced eight guards:',c.isCharacterLifeSessionState(guards),'garrison entry:',Object.hasOwn(guards.city.society.garrison,'service-1'));
