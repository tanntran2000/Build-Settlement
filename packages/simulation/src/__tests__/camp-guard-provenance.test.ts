import {expect,it} from 'vitest';
import {emptyRaiders} from '@haven/core';
import {startSession} from './guard-bot/run.js';
import {checkNtrInvariants} from './guard-bot/properties.js';

function town(){return startSession({seed:42,difficulty:'normal',weeks:20,preparedPosts:true,preparedCamp:false});}
it('refuses a leader lane on an NPC without raiders',()=>{
  const s=town(),npc=s.npcs[0];expect(npc.raiders).toBeNull();expect(checkNtrInvariants(s)).toBeNull();
  npc.ntr.lanes.push({id:'leader',live:0,core:0});
  expect(checkNtrInvariants(s)).toMatchObject({property:'P1',message:'NTR invariant failed.'});
});
it('allows the leader lane on an NPC with raiders',()=>{
  const s=town(),npc=s.npcs[0];npc.raiders=emptyRaiders();npc.ntr.lanes.push({id:'leader',live:0,core:0});
  expect(checkNtrInvariants(s)).toBeNull();
});
