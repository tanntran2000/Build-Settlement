import { describe, expect, it } from 'vitest';
import { withNpcs } from '../../../core/src/__tests__/helpers/npcs.js';
import { ITEM_CATALOG, npcOutfit, outfitWeek, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, type ItemWeekReport, type TileTrialReport } from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { reportLetters } from '../report-letters.js';

async function view() {
  const module = await import('../items-view.js').catch(() => null);
  expect(module, 'item display helpers exist').not.toBeNull();
  return module!;
}
function session() {
  const made = createCharacterLifeSession(12345, {...structuredClone(DEFAULT_PLAYER_DRAFT),currentName:'Ana'});
  if (!made.success) throw Error(made.error.message);
  return withNpcs(made.value, [{ week: 1, source: 'guild', slot: 0 }]);
}
describe('C1 item views', () => {
  it('has eight everyday slots and six open slots for NPCs only', async () => {
    const v = await view();
    expect(v.equipmentSlots('player').map(s => s.id)).toEqual(['earrings','necklace','top','bottom','shoes','ring','weapon','hand']);
    expect(v.equipmentSlots('player').some(s => s.intimate)).toBe(false);
    expect(v.equipmentSlots('npc').filter(s => s.intimate).map(s => s.label)).toEqual(['Nipple','Vagina','Anus','Mouth','Bra','Panties']);
  });
  it('previews replacement and full sets without mutating base skills or inventory', async () => {
    const v = await view(), s = session(), before = JSON.stringify(s);
    const p = v.itemPreview(s,'player',ITEM_CATALOG['common-weapon']);
    expect(p.find(row => row.skill === 'combat')!.after).toBe(Math.min(100,s.player.character.skills.combat+2));
    expect(JSON.stringify(s)).toBe(before);
    expect(v.itemPreview(s,'player',ITEM_CATALOG['common-set']).filter(row => row.after > row.before)).not.toHaveLength(0);
  });
  it('filters kind, slot and category independently', async () => {
    const v = await view(), defs = Object.values(ITEM_CATALOG);
    for (const filter of ['Player','NPC','Equipment','Accessory','Outfit','This slot']) {
      const shown = defs.filter(d => v.matchesItem(d,filter,'ring'));
      expect(shown.length).toBeGreaterThan(0);
      expect(shown.every(d => filter==='Player'?d.kind==='player':filter==='NPC'?d.kind==='npc':filter==='This slot'?d.slot==='ring':d.category===filter.toLowerCase())).toBe(true);
    }
  });
  it('uses rarity labels and frames, with every specified class colour and Exclusive label', async () => {
    const v = await view();
    for (const rarity of ['common','rare','epic','legendary'] as const) {
      expect(v.itemPresentation({...ITEM_CATALOG['rare-weapon'],rarity}).rarity).toBe(rarity[0].toUpperCase()+rarity.slice(1));
    }
    const colours = {makers:'#b78149',luminaries:'#79b8ff',merchants:'#f1ce62',free:'#83c785',slaves:'#c3c3c3'};
    for (const [exclusiveClass,colour] of Object.entries(colours)) {
      expect(v.itemPresentation({...ITEM_CATALOG['rare-weapon'],exclusiveClass})).toMatchObject({colour,exclusive:`Exclusive ${exclusiveClass[0].toUpperCase()+exclusiveClass.slice(1)}`});
    }
    expect(v.itemPresentation(ITEM_CATALOG['common-ring']).colour).toBe('#ff9990');
    expect(v.itemPresentation(ITEM_CATALOG['rare-ring']).colour).toBe('#ffffff');
  });
  it('shows materials with rarity and exact counts without treating them as wearables', async () => {
    const v = await view(), s = session(); s.city.society!.items.materials={'iron':999};
    expect(v.materialRows(s.city.society!.items)).toEqual([{id:'iron',name:ITEM_CATALOG.iron.name,rarity:'Common',count:999}]);
  });
  it('counts Player equipment regen and effective deltas without changing NPC health', async () => {
    const v = await view(), s=session();
    s.city.society!.items.equipped.player={weapon:{id:1,defId:'common-weapon'}};
    expect(v.characterTotals(s,'player').regen).toBe(2);
    expect(v.characterTotals(s,s.npcs[0].character.id).regen).toBeNull();
  });
});

describe('C2 shops, recovery and item letters',()=>{
  it('validates whole digit counts against the available stack before dispatch',async()=>{
    const v=await view();expect(v.parseItemCount).toBeTypeOf('function');
    for(const input of ['','0','-1','1.5','1e2',' 2','9007199254740992'])expect(v.parseItemCount(input,999)).toBeNull();
    expect(v.parseItemCount('7',7)).toBe(7);expect(v.parseItemCount('8',7)).toBeNull();
  });
  it('shows potion sales only at an enabled Drug Store or staffed supplied Hospital',async()=>{
    const v=await view(),s=session();expect(v.potionShop).toBeTypeOf('function');
    s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'hospital',level:1,workers:2,enabled:true};
    s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold=100000;s.city.society!.stocksMilli.herbs=10000;
    expect(v.potionShop(s.city,'service-1')).toBe(true);
    s.city.tiles.find(t=>t.id==='service-1')!.building!.workers=1;expect(v.potionShop(s.city,'service-1')).toBe(false);
    s.city.tiles.find(t=>t.id==='slum-1')!.building={typeId:'drug-store',level:1,workers:0,enabled:true};expect(v.potionShop(s.city,'slum-1')).toBe(true);
    s.city.tiles.find(t=>t.id==='slum-1')!.building!.enabled=false;expect(v.potionShop(s.city,'slum-1')).toBe(false);
  });
  it('formats the exact health line including operating Hospital and gear regen',async()=>{
    const v=await view(),s=session();expect(v.healthLine).toBeTypeOf('function');s.player.character.health=63;
    s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold=100000;s.city.society!.stocksMilli.herbs=10000;
    s.city.tiles.find(t=>t.id==='service-1')!.building={typeId:'hospital',level:1,workers:2,enabled:true};
    s.city.society!.items.equipped.player={weapon:{id:1,defId:'common-weapon'},ring:{id:2,defId:'common-ring'}};
    expect(v.healthLine(s)).toBe('Health 63 / 100 · Regen +4/week');
  });
  const itemReport:ItemWeekReport={materials:[{tileId:'ore-1',materialId:'iron',lost:false},{tileId:'ore-2',materialId:'silver',lost:true}],found:{defId:'rare-ring',stored:false,lost:true},expired:['common-ring'],legendary:{goal:'calm',defId:'wardens-oath'},pendingLegendary:['authority'],hospitalOperated:false,regen:1};
  it('describes every Quartermaster event including both capacity losses and expiration',async()=>{
    const v=await view();expect(v.itemReportRows).toBeTypeOf('function');
    const rows=v.itemReportRows(itemReport,'quartermaster');
    expect(rows).toEqual([
      {label:'Material found',value:'Iron · ore-1',tone:'gain'},
      {label:'Material lost',value:'Silver · ore-2 · stack full (999)',tone:'loss'},
      {label:'Item lost',value:'Fine Ring · inventory and temporary storage full',tone:'loss'},
      {label:'Expired item',value:'Plain Ring',tone:'loss'},
    ]);
    expect(v.itemReportRows({...itemReport,materials:[],expired:[],found:{defId:'rare-ring',stored:true,lost:false}},'quartermaster')).toEqual([{label:'Item found',value:'Fine Ring · temporary storage',tone:'gain'}]);
  });
  it('names only delivered Legendary rewards and tells the Player to make room for pending rewards',async()=>{
    const v=await view();expect(v.itemReportRows).toBeTypeOf('function');
    expect(v.itemReportRows(itemReport,'steward')).toEqual([{label:'Legendary earned',value:"Warden's Oath · Calm city",tone:'gain'},{label:'Reward waiting',value:'Authority 90+ for 4 weeks · Make room in inventory or temporary storage.',tone:'loss'}]);
    expect(v.itemReportRows({...itemReport,legendary:null},'steward').some(r=>r.label==='Legendary earned')).toBe(false);
  });
  it('includes item summary candidates while retaining the four-row cap',()=>{
    const r={items:itemReport,before:{gold:0},after:{gold:0},taxMilli:0,upkeepPaidMilli:0,unpaidUpkeepMilli:0,foodConsumedMilli:0,foodDemandMilli:0,goods:{servedMilli:0,demandMilli:0},happinessBefore:50,happinessAfter:50} as TileTrialReport;
    const letters=reportLetters(r);
    expect(letters.find(l=>l.id==='steward')!.rows.some(row=>row.label==='Legendary earned')).toBe(true);
    expect(letters.find(l=>l.id==='quartermaster')!.rows.some(row=>row.label==='Material lost')).toBe(true);
    for(const letter of letters)expect(letter.rows.length).toBeLessThanOrEqual(4);
  });
});

it.each([['easy', 2], ['normal', 1]] as const)('forecasts %s Hospital recovery using weekly funding', async (difficulty, regen) => {
  const v = await view();
  const made = createCharacterLifeSession(2026, { ...DEFAULT_PLAYER_DRAFT, currentName: 'Ana' }, difficulty);
  if (!made.success) throw Error(made.error.message);
  const session = made.value, { city } = session;
  const tile = (id: string) => city.tiles.find(t => t.id === id)!;
  session.player.character.health = 50;
  city.society!.classes.free -= 10;
  city.society!.classes.luminaries.common += 10;
  city.world.settlements[city.world.activeSettlementId!].inventory.gold = 900;
  city.society!.stocksMilli.herbs = 10000;
  tile('field-1').building!.workers = 1;
  tile('plain-1').building!.workers = 1;
  tile('spec-1').building!.enabled = false;
  for (const [id, typeId] of [['forest-1', 'logging'], ['ore-1', 'mine'], ['forest-2', 'logging']] as const) {
    tile(id).building = { typeId, level: 1, workers: 0, enabled: true };
  }
  tile('service-1').building = { typeId: 'hospital', level: 1, workers: 2, enabled: true };

  const before = structuredClone(session);
  const result = executeCharacterLifeCommand(session, {
    type: 'END_WEEK', expectedRevision: city.revision, expectedWeek: city.world.week,
  });
  if (!result.success) throw Error(result.error.message);
  expect(result.report!.items!.regen).toBe(regen);
  expect(result.next.player.character.health).toBe(50 + regen);
  expect(v.potionShop(city, 'service-1')).toBe(false);
  expect(v.healthLine(session)).toBe('Health 50 / 100 · Regen +' + regen + '/week');
  expect(session).toStrictEqual(before);
});
it('describes NPC outfits on the card and nothing on other items', async () => { // D3_V01
  const v = await view(), lines = (id: string) => v.outfitLines(ITEM_CATALOG[id]);
  expect(lines('epic-top-npc')).toEqual(['Casual outfit', 'Exposure 1 · Comfort 3 · Beauty 10']);
  expect(lines('rare-craft-set')).toEqual(['Work outfit · Craft posts only', 'Exposure 0 · Comfort 0 · Beauty 0']);
  expect(lines('rare-lewd-set')).toEqual(['Lewd outfit', 'Exposure 3 · Comfort 0 · Beauty 5']);
  for (const id of ['common-top', 'common-set', 'common-weapon-npc', 'iron']) expect(lines(id)).toEqual([]);
});
it('lists the basic set of an NPC with her exposure and state', async () => { // D3_V02
  const v = await view(), s = session(), npc = s.npcs[0], line = (rags: boolean, bra: boolean, panties: boolean) => {
    npc.condition.basics = { rags, bra, panties }; return v.basicSet(s, npc.character.id)!.line; };
  expect(v.basicSet(s, 'player')).toBeNull();
  expect(line(true, true, true)).toBe('Exposure 2 of 4');
  expect(v.basicSet(s, npc.character.id)!.pieces).toEqual([{ piece: 'rags', on: true }, { piece: 'bra', on: true }, { piece: 'panties', on: true }]);
  expect(line(true, false, false)).toBe('Exposure 3 of 4 · Braless · Pantieless'); expect(line(false, false, false)).toBe('Exposure 4 of 4 · Naked');
});
it('D5_V01 states what her clothes change each week, beside the missing pieces', async () => {
  const v = await view(), s = session(), npc = s.npcs[0], id = npc.character.id, week = () => v.basicSet(s, id)!.week;
  npc.life.mind = 20; npc.household.status = 'servant'; npc.condition.basics = { rags: true, bra: true, panties: true }; expect(week()).toBeNull();
  npc.household.status = 'lifelong'; npc.condition.basics.panties = false;
  const change = outfitWeek(npc, npcOutfit(s, npc)); expect(change).toEqual({ stress: 3, obedience: 0, arousal: 0, trust: -2, affection: -1 });
  expect(week()).toBe('Each week in these clothes: Stress +3, Trust −2, Affection −1.');
  s.city.society!.items.equipped[id] = { top: { id: 900, defId: 'epic-top-npc' }, bottom: { id: 901, defId: 'epic-bottom-npc' }, shoes: { id: 902, defId: 'epic-shoes-npc' } };
  npc.condition.basics.panties = true; expect(week()).toBe('Each week in these clothes: Stress −3.');
});
it('previews a work set only at a post of its group', async () => { // D3_V03
  const v = await view(), s = session(), npc = s.npcs[0], id = npc.character.id;
  const gain = (defId: string) => v.itemPreview(s, id, ITEM_CATALOG[defId]).find(row => row.skill === ITEM_CATALOG[defId].mainStat)!;
  (npc.postTileId = null, Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId); expect(gain('rare-set').after).toBe(gain('rare-set').before);
  const tile = s.city.tiles.find(row => row.id === 'field-1')!; expect(tile.building!.typeId).toBe('farm'); (npc.postTileId = 'field-1', Reflect.set(npc, 'postLead', npc.postTileId !== null), npc.postTileId);
  expect(gain('rare-set').after).toBe(Math.min(100, gain('rare-set').before + 12)); expect(gain('rare-craft-set').after).toBe(gain('rare-craft-set').before);
});
