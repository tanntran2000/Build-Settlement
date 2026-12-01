import {writeFileSync} from 'node:fs';
import {town,market,succeeded,command} from 'file:///C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts';
import {createMansionState} from '@haven/core';
import {withNpcs,NPC_TEST_KEYS,seedFixtureMansionBeds} from '@haven/core/testing/npcs';
import {serializeCharacterLifeSave,deserializeCharacterLifeSave} from '@haven/persistence';
const cases=[];
{
  const original=town();original.city.society.mansion=createMansionState();
  const s=withNpcs(original,NPC_TEST_KEYS.slice(0,2));seedFixtureMansionBeds(s.city);
  const npcId=s.npcs[0].character.id;s.npcs[0].postTileId='field-1';
  const moved=succeeded(s,'MOVE_NPC_HOME',{npcId,homeTileId:'estate-1',roomId:'room-3'}).next;
  moved.npcs[0].household.role='maid';moved.npcs[0].household.training='management';
  cases.push({name:'mansion-command',state:moved});
}
{
  let s=market();
  s=succeeded(s,'BUY_NPC',{source:'guild',slot:0,homeTileId:'estate-1'}).next;
  s=succeeded(s,'BUY_NPC',{source:'guild',slot:1,homeTileId:'estate-1'}).next;
  Object.assign(s.npcs[0].household,{role:'accountant',training:'management'});
  cases.push({name:'mansion-roles',state:s});
}
const results=cases.map(({name,state})=>{
  const source=JSON.stringify(state),npcId=state.npcs[0].character.id;
  const before={state:structuredClone(state),codec:serializeCharacterLifeSave(state),command:command(state,'MOVE_NPC_HOME',{npcId,homeTileId:'estate-2'})};
  if(JSON.stringify(state)!==source)throw Error('Invalid-source refusal mutated input');
  state.city.tiles.find(tile=>tile.id==='estate-1').building.level=2;
  const mansion=state.city.society.mansion;
  mansion.rooms.push({id:'room-'+mansion.nextRoomSeq++,typeId:'training-yard',level:1,furniture:[]});
  const saved=serializeCharacterLifeSave(state);if(!saved.success)throw Error(JSON.stringify(saved));
  const loaded=deserializeCharacterLifeSave(saved.text);if(!loaded.success)throw Error(JSON.stringify(loaded));
  const result=succeeded(loaded.state,'MOVE_NPC_HOME',{npcId,homeTileId:'estate-2'});
  if(result.next.npcs[0].household.training!==null||result.next.npcs[0].household.role!==null||result.next.npcs[0].household.room!==null)throw Error('Exit failed to clear');
  return {name,before,proposed:{state,codecRoundtrip:true,exitHousehold:result.next.npcs[0].household}};
});
writeFileSync(process.argv[2],JSON.stringify(results,null,2)+'\n','utf8');
console.log(JSON.stringify(results.map(row=>({name:row.name,beforeCodec:row.before.codec.success,beforeCommand:row.before.command.success,
  afterCodec:row.proposed.codecRoundtrip,afterHousehold:row.proposed.exitHousehold})),null,2));
