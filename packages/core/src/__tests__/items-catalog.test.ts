import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as validation from '../data/validate.js';

const load = () => JSON.parse(readFileSync(new URL('../data/items.json', import.meta.url),'utf8'));
const api = () => import('../trial/items.js');
it('validates every definition and freezes the catalog and TRIAL values', async () => {
  const { ITEM_CATALOG, ITEM_TRIAL } = await api();
  expect(validation.validateItems(load())).toEqual({definitions:ITEM_CATALOG,ITEM_TRIAL});
  const frozen = (v: unknown) => { if(v && typeof v==='object'){expect(Object.isFrozen(v)).toBe(true);Object.values(v).forEach(frozen);} };
  frozen(ITEM_CATALOG); frozen(ITEM_TRIAL);
});
it('contains 76 everyday wearables: 24 Common, 24 Rare, 24 Epic, 4 Legendary; 8 potions and care items first and 15 building materials', async () => {
  const defs=Object.values((await api()).ITEM_CATALOG);
  const worn=defs.filter(d=>!['material','consumable'].includes(d.category)&&!d.intimate);
  expect(worn).toHaveLength(76);
  for(const [r,n] of Object.entries({common:24,rare:24,epic:24,legendary:4}))expect(worn.filter(d=>d.rarity===r)).toHaveLength(n);
  expect(defs.filter(d=>d.category==='consumable').slice(0,8).map(d=>d.name)).toEqual(['Heal Potion I','Heal Potion II','Heal Potion III','Ointment I','Ointment II','Ointment III','Fresh Perfume','Rose Perfume']);
  expect(defs.filter(d=>d.category==='material'&&d.building)).toHaveLength(15);
  expect(defs.filter(d=>d.category==='material').map(d=>d.name)).toEqual(expect.arrayContaining(['Green Leaf','Red Leaf','Purple Leaf']));
});
it('covers every everyday slot with Common and Rare and both kinds, plus sets', async () => {
  const defs=Object.values((await api()).ITEM_CATALOG);
  for(const slot of ['weapon','earrings','necklace','ring','hand','top','bottom','shoes']){
    for(const rarity of ['common','rare'])expect(defs.some(d=>d.slot===slot&&d.rarity===rarity)).toBe(true);
    for(const kind of ['player','npc'])expect(defs.some(d=>d.slot===slot&&d.kind===kind)).toBe(true);
  }
  expect(defs.filter(d=>d.slot==='set').map(d=>d.rarity)).toEqual(['common','rare','common','rare','epic','epic',...Array.from({length:6},()=>['common','rare','epic']).flat()]);
});
it('restricts category slots, kinds, building pools and Legendary traits', async () => {
  const slots={equipment:['weapon'],accessory:['earrings','necklace','ring','hand'],outfit:['top','bottom','shoes','set']};
  for(const d of Object.values((await api()).ITEM_CATALOG)){
    if(d.intimate)continue; // adult-items.test.ts
    if(d.category==='material') { expect(d.slot).toBeUndefined(); if(d.building)expect(d.building.length).toBeGreaterThan(0); }
    else if(d.category==='consumable')expect(d.slot).toBeUndefined();
    else {expect(slots[d.category]).toContain(d.slot);expect(['player','npc']).toContain(d.kind);if(d.rarity==='legendary')expect(d.trait).toBeTruthy();}
  }
});
it('rejects malformed rarity with the precise catalog reference', () => {
  const copy=load();copy.definitions.iron.rarity='mythic';
  expect(()=>validation.validateItems(copy)).toThrow('items.json#iron.rarity: expected one of common|rare|epic|legendary');
});
it.each(['kind','slot','mainStat','basePriceMilli'])('rejects malformed wearable %s', field=>{
  const copy=load();copy.definitions['common-weapon'][field]=field==='basePriceMilli'?-1:'invalid';
  expect(()=>validation.validateItems(copy)).toThrow(validation.CatalogError);
});
