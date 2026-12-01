import {writeFileSync} from 'node:fs';
import {town,populate,stock,succeeded,command} from 'file:///C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/__tests__/acquisition-fixture.ts';
import {societyWorkforce} from 'file:///C:/Users/Admin/.t3/worktrees/Build-Settlement/qa-g6-closeout-01/packages/simulation/src/index.ts';
import {buildingWorkerCap} from '@haven/core';
let s=town();populate(s,['estate-1']);s.player.purse.moneyMilli=2000;
s=succeeded(s,'BUILD_ROOM',{typeId:'training-yard'}).next;
const id=s.npcs[0].character.id;
s=succeeded(s,'MOVE_NPC_HOME',{npcId:id,homeTileId:'estate-2'}).next;
Object.assign(stock(s),{gold:1000000,wood:1000000,iron:1000000});
s=succeeded(s,'BUILD',{tileId:'spec-2',typeId:'smithy'}).next;
const output={workforce:societyWorkforce(s.city.society),classes:s.city.society.classes,
 smithyCapacity:buildingWorkerCap('smithy',1),buildings:s.city.tiles.filter(t=>t.building).map(t=>({id:t.id,...t.building})),
 attempted:{type:'SET_WORKERS',tileId:'spec-2',workers:1},result:command(s,'SET_WORKERS',{tileId:'spec-2',workers:1})};
writeFileSync(process.argv[2],JSON.stringify(output,null,2)+'\n','utf8');console.log(JSON.stringify(output,null,2));
