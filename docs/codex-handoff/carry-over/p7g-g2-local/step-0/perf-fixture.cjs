const assert=require('node:assert/strict');
const {workingTown,stock}=require('./g1-fixture.cjs');
function full(e){
 let s=workingTown(e,100,true);s.player.purse.moneyMilli=120000;
 const ids=s.npcs.slice(0,3).map(n=>n.character.id),heldIds=s.npcs.slice(-4).map(n=>n.character.id);
 for(const id of ids){e.takeNpc(s,id);s.camp.held.at(-1).npc.raiders.hold=80;e.returnNpc(s,id,null);}
 for(const [i,id] of heldIds.entries()){e.takeNpc(s,id);if(i<2){s.camp.held.at(-1).joined=true;s.camp.held.at(-1).npc.raiders.hold=100;}}
 s.city.world.week=2;s.player.actions=e.createPlayerActionLog(2);
 // Existing week-one offers remain a valid historical shelf after the clock advances.
 const hospital=s.city.tiles.find(t=>t.building?.typeId==='hospital').id;
 // Commands prove admission; the camp fixture engine is used for both timings' saved input.
 for(const id of ids.slice(0,2)){
  const r=e.executeCharacterLifeCommand(s,{type:'ADMIT_NPC',npcId:id,tileId:hospital,expectedRevision:s.city.revision});assert(r.success,'admit '+(r.success?'':r.error.code));s=r.next;
 }
 const n=s.npcs.find(n=>n.character.id===ids[2]);n.ntr.planned=null;n.ntr.choice=null;
 s.camp.call={npcId:ids[2],week:2};
 assert(e.isCharacterLifeSessionState(s),'100 NPC fixture with hospital/call');
 assert.equal(s.npcs.length+s.camp.held.length,100);assert.equal(s.camp.held.length,4);assert.equal(s.npcs.filter(n=>n.raiders?.patient===hospital).length,2);
 return s;
}
module.exports={full,stock};
