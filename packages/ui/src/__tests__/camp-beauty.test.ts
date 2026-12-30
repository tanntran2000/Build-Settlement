import { expect, it } from 'vitest';
import { createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, emptyRaiders } from '@haven/core';
import { withNpcs } from '@haven/core/testing/npcs';
import { buildNpcSheetView } from '../npc-sheet-view.js';
import { cardFor } from '../acquisition-view.js';

it('uses the same scar-adjusted Beauty on the sheet and recruitment card',()=>{
  const made=createCharacterLifeSession(42,{...DEFAULT_PLAYER_DRAFT,currentName:'Camp Keeper'}); if(!made.success) throw Error(made.error.message);
  const npc=withNpcs(made.value,[{week:1,source:'guild',slot:0}]).npcs[0];
  npc.life.beauty=80; npc.raiders={...emptyRaiders(),scars:3}; const before=JSON.stringify(npc);
  expect(buildNpcSheetView(npc).beauty).toBe(65); expect(cardFor(npc,1000).beauty).toBe(65); expect(JSON.stringify(npc)).toBe(before);
});
