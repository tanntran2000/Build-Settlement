import { expect, it } from 'vitest';
import { applyNpcFurniture, compileFurniture, furnitureForNpc, MANSION_CATALOG, mansionTerms, roomBeds, validateMansionCatalog, type CharacterLifeSessionState } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { command, populate, succeeded, town } from './acquisition-fixture.js';
import * as mansionApi from '@haven/core';

// Missing debit/limit/furniture weekly application must fail these public-boundary cases.
function setup() {
  const s = town(); populate(s, ['estate-1']);
  s.player.purse.moneyMilli = 100000;
  const room = s.city.society!.mansion.rooms.find(r => r.id === s.npcs[0].household.room)!;
  room.typeId = 'bedroom'; room.level = 1; room.furniture = [];
  s.npcs[0].household.contract!.weeksLeft = 100;
  return { s, room };
}
function refusal(s: CharacterLifeSessionState, type: string, fields: Record<string, unknown>, code: string, message: string) {
  const before = JSON.stringify(s);
  expect(command(s, type, fields)).toStrictEqual({ success: false, error: { code, message } });
  expect(JSON.stringify(s)).toBe(before);
}
const prices = [
  ['single-bed', 10000], ['bookshelf', 2000], ['armchair', 4000], ['sofa', 6000], ['sex-toys', 8000],
  ['mini-shrine', 4000], ['cooking-tools', 6000], ['pen-and-quill', 6000], ['incense-jar', 4000],
  ['weapon-rack', 2000], ['medicine-cabinet', 4000], ['tool-bench', 2000], ['lute', 2000],
  ['game-table', 2000], ['telescope', 2000], ['shackles', 4000],
] as const;
it.each(prices)('buys %s with exactly %i milli Money, never city Gold or inventory', (furnitureId, price) => {
  const { s, room } = setup(); s.player.purse.moneyMilli = price;
  const before = JSON.stringify(s), gold = s.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold;
  const result = succeeded(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId });
  expect(result.next.player.purse.moneyMilli).toBe(0);
  expect(result.next.city.society!.mansion.rooms.find(r => r.id === room.id)!.furniture).toStrictEqual([furnitureId]);
  expect(result.next.city.society!.items).toStrictEqual(s.city.society!.items);
  expect(result.next.city.world.settlements[s.city.world.activeSettlementId!].inventory.gold).toBe(gold);
  expect(JSON.stringify(s)).toBe(before);
  s.player.purse.moneyMilli = price - 1;
  refusal(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId }, 'NOT_ENOUGH_MONEY', 'Not enough Money.');
});
it('holds the threatened excess on buy, permits exact held boundary and sale credits', () => {
  const { s, room } = setup();
  s.player.purse.robbery = { id: 'home-robbery-w1', week: 1, excessMilli: 3000 };
  s.player.purse.moneyMilli = 4999;
  refusal(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId: 'bookshelf' }, 'NOT_ENOUGH_MONEY', 'Not enough Money.');
  s.player.purse.moneyMilli = 5000;
  const bought = succeeded(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId: 'bookshelf' }).next;
  expect(bought.player.purse.moneyMilli).toBe(3000);
  const sold = succeeded(bought, 'SELL_FURNITURE', { roomId: room.id, furnitureId: 'bookshelf' }).next;
  expect(sold.player.purse).toStrictEqual({ ...bought.player.purse, moneyMilli: 4000 });
  expect(sold.city.society!.mansion.rooms.find(r => r.id === room.id)!.furniture).toStrictEqual([]);
});
it('enforces unique pieces, slot count and three beds independently at level1', () => {
  const { s, room } = setup(); room.furniture = ['single-bed', 'single-bed', 'single-bed', 'bookshelf', 'armchair'];
  expect(roomBeds(room)).toBe(4);
  refusal(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId: 'bookshelf' }, 'FURNITURE_LIMIT', 'That piece has reached its room limit.');
  refusal(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId: 'single-bed' }, 'FURNITURE_LIMIT', 'That piece has reached its room limit.');
  refusal(s, 'BUY_FURNITURE', { roomId: room.id, furnitureId: 'sofa' }, 'SLOT_FULL', 'That room has no free furniture slot.');
  const upgraded = succeeded(s, 'UPGRADE_ROOM', { roomId: room.id }).next;
  expect(upgraded.city.society!.mansion.rooms.find(r => r.id === room.id)!.furniture).toStrictEqual(room.furniture);
});
it('moves free, sells one occurrence, and refuses removal of an occupied bed atomically', () => {
  const { s, room } = setup(); room.furniture = ['single-bed'];
  const npc = structuredClone(s.npcs[0]); npc.character.id = 'npc-100'; npc.character.name = 'Bed Occupant';
  const profile = structuredClone(s.profiles[0]); profile.id = npc.character.id;
  s.npcs.push(npc); s.profiles.push(profile);
  const destination = s.city.society!.mansion.rooms[0];
  for (const type of ['SELL_FURNITURE', 'MOVE_FURNITURE']) {
    refusal(s, type, type === 'SELL_FURNITURE' ? { roomId: room.id, furnitureId: 'single-bed' }
      : { fromRoomId: room.id, toRoomId: destination.id, furnitureId: 'single-bed' }, 'BED_IN_USE', 'A resident is using that bed.');
  }
  room.furniture.push('bookshelf');
  const moved = succeeded(s, 'MOVE_FURNITURE', { fromRoomId: room.id, toRoomId: destination.id, furnitureId: 'bookshelf' }).next;
  expect(moved.player.purse.moneyMilli).toBe(100000);
  expect(moved.city.society!.mansion.rooms.find(r => r.id === room.id)!.furniture).toStrictEqual(['single-bed']);
  expect(moved.city.society!.mansion.rooms[0].furniture).toStrictEqual(['bookshelf']);
});
it('uses shipped correction19 prices, effects and every room upkeep level', () => {
  expect(Object.values(MANSION_CATALOG.roomTypes).map(r => r.upkeepMilli)).toStrictEqual(Array(8).fill([0, 200, 400]));
  expect(Object.entries(MANSION_CATALOG.furniture).map(([id, p]) => [id, p.priceMoneyMilli])).toStrictEqual(prices);
  expect(['armchair', 'sofa', 'sex-toys', 'cooking-tools', 'pen-and-quill', 'shackles'].map(id =>
    MANSION_CATALOG.furniture[id].effects.map(e => [e.kind, e.amount]))).toStrictEqual([
      [['npcStress', -2]], [['npcStress', -2], ['npcJoy', 1]], [['sexExpGrowth', 2], ['playerArousalRelief', 2]],
      [['nutrition', 1], ['comfort', 2]], [['skillGrowth:negotiation', 2], ['roleBonusBps', 11000]], [['npcObedience', 2]],
    ]);
});
it('rejects the complete invalid cap diagnostic (mutation probe must catch message suffix changes)', () => {
  const raw = structuredClone(MANSION_CATALOG) as Record<string, unknown>; raw.furnitureStatCap = -1;
  let message = '';
  try { validateMansionCatalog(raw); } catch (error) { message = (error as Error).message; }
  expect(message).toBe('mansion.json#furnitureStatCap: must be ≥ 0');
});
it.each([['single-bed','single-bed','single-bed','single-bed'], ['bookshelf','armchair','sofa'], ['bookshelf','bookshelf']])
('codec control refuses impossible furniture %j without changing original bytes', (...furniture) => {
  const { s, room } = setup(), saved = serializeCharacterLifeSave(s);
  if (!saved.success) throw Error(saved.error.message);
  const envelope = JSON.parse(saved.text), original = JSON.stringify(s);
  envelope.state.city.society.mansion.rooms.find((r: { id: string }) => r.id === room.id).furniture = furniture;
  expect(deserializeCharacterLifeSave(JSON.stringify(envelope))).toStrictEqual({ success: false, error: {
    code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.',
  } });
  expect(JSON.stringify(s)).toBe(original);
});
it('applies furniture fit+hobby once, caps signed totals, and leaves room terms outside the cap', () => {
  const { s, room } = setup(); room.level = 3; room.furniture = ['armchair', 'sofa', 'incense-jar', 'lute'];
  s.npcs[0].life.hobbies = ['music', 'reading']; s.npcs[0].life.stress = 60;
  s.npcs[0].character.emotions.joy = 40; s.npcs[0].character.emotions.shame = 20;
  const control = structuredClone(s); control.city.society!.mansion.rooms.find(r => r.id === room.id)!.furniture = [];
  const a = succeeded(control,'END_WEEK',{expectedWeek:s.city.world.week}).next.npcs[0];
  const b = succeeded(s,'END_WEEK',{expectedWeek:s.city.world.week}).next.npcs[0];
  expect(b.life.stress).toBe(a.life.stress - 5);
  expect(b.character.emotions.joy).toBe(a.character.emotions.joy + 4);
  expect(b.character.emotions.shame).toBe(a.character.emotions.shame - 1);
  expect(b.character.relationshipToPlayer.affection).toBe(a.character.relationshipToPlayer.affection);
});
it('compiles per-room structural Comfort and Player relief, off in an unpaid week', () => {
  const { s, room } = setup(); room.typeId = 'maids-quarters'; room.furniture = ['cooking-tools'];
  s.city.society!.mansion.rooms[0].furniture = ['sex-toys', 'medicine-cabinet'];
  const terms = mansionTerms(s)!;
  expect([terms.paid.comfortSupply, terms.plain.comfortSupply, terms.paid.playerArousalRelief,
    terms.plain.playerArousalRelief, terms.paid.playerRegen, terms.plain.playerRegen]).toStrictEqual([3,0,3,0,1,0]);
});
it('boosts only the active Accountant with the Vault Pen, scaling the extra ten percent to fifteen', () => {
  const { s, room } = setup(); s.npcs[0].household.role = 'accountant';
  const vault = { id: 'room-' + s.city.society!.mansion.nextRoomSeq++, typeId: 'vault', level: 1 as const, furniture: ['pen-and-quill'] };
  s.city.society!.mansion.rooms.push(vault);
  const terms = mansionTerms(s)!;
  expect(terms.paid.safeAmount.accountant).toBe(1725);
  expect(terms.plain.safeAmount.accountant).toBe(1000);
  expect(terms.upkeepFactors).toStrictEqual([{source:'Accountant',bps:3790},{source:'Comfort shortfall',bps:15000}]);
  const growth = furnitureForNpc(compileFurniture([vault]),s.npcs[0]);
  s.npcs[0].character.skills.negotiation = 98;
  applyNpcFurniture(s.npcs[0],growth);
  expect(s.npcs[0].character.skills.negotiation).toBe(100);
  expect(room.furniture).toStrictEqual([]);
});
it('writes the shipped Mind, Hope, Nutrition, skill and sexExp paths with clamping and tier carry', () => {
  const { s, room } = setup(), npc = s.npcs[0]; room.level=3;
  room.furniture=['mini-shrine','cooking-tools','bookshelf','medicine-cabinet'];
  npc.life.mind=1; npc.character.emotions.hope=100; npc.character.needs.nutrition=99;
  npc.character.skills.management=99; npc.character.skills.medical=100;
  applyNpcFurniture(npc,furnitureForNpc(compileFurniture([room]),npc));
  expect([npc.life.mind,npc.character.emotions.hope,npc.character.needs.nutrition,
    npc.character.skills.management,npc.character.skills.medical]).toStrictEqual([0,100,100,100,100]);
  room.furniture=['sex-toys'];
  for(const part of Object.values(npc.life.sexExp)) { part.level='novice';part.exp=99; }
  applyNpcFurniture(npc,furnitureForNpc(compileFurniture([room]),npc));
  expect(npc.life.sexExp).toStrictEqual({hand:{level:'professional',exp:1},mouth:{level:'novice',exp:99},
    breast:{level:'novice',exp:99},vagina:{level:'novice',exp:99},ass:{level:'novice',exp:99}});
});
it('sums room Player terms once regardless of residents and reaches active intimate residents from Dungeon', () => {
  const { s, room } = setup();s.npcs[0].household.role='fucktoy';
  const dungeon={id:'room-100',typeId:'dungeon',level:3 as const,furniture:['shackles','sex-toys']};
  s.npcs[0].household.obedience=50;
  applyNpcFurniture(s.npcs[0],furnitureForNpc(compileFurniture([dungeon]),s.npcs[0]));
  expect(s.npcs[0].household.obedience).toBe(53);
  s.npcs[0].household.role=null;
  applyNpcFurniture(s.npcs[0],furnitureForNpc(compileFurniture([dungeon]),s.npcs[0]));
  expect(s.npcs[0].household.obedience).toBe(53);
  expect(roomBeds(room)).toBe(1);
});
it('does not promote an imported tier-cap record when furniture grants zero growth', () => {
  const {s} = setup();
  for (const part of Object.values(s.npcs[0].life.sexExp)) {part.level='novice';part.exp=100;}
  const saved=serializeCharacterLifeSave(s);if(!saved.success)throw Error(saved.error.message);
  const loaded=deserializeCharacterLifeSave(saved.text);if(!loaded.success)throw Error(loaded.error.message);
  const npc=loaded.state.npcs[0],before=structuredClone(npc);
  applyNpcFurniture(npc,{});
  expect(npc).toStrictEqual(before);
});

it('prepares shared furniture deltas with identical full NPC writes and live renewal eligibility', () => {
  const {s,room}=setup();room.level=3;room.furniture=['armchair','sofa','incense-jar','lute'];
  const yard={id:'room-90',typeId:'training-yard',level:3 as const,furniture:['bookshelf','weapon-rack','tool-bench','cooking-tools']};
  s.city.society!.mansion.rooms.push(yard);
  s.npcs[0].life.hobbies=['music','reading'];s.npcs[0].household.training='technical';
  const terms=mansionTerms(s)!;
  expect(typeof terms.npcFurniture).toBe('function');
  for(const renewal of [false,true]){
    const before=structuredClone(s.npcs[0]);
    if(renewal){before.household.notice='renewal';before.household.contract!.weeksLeft=90;before.household.training=null;}
    const expected=structuredClone(before),actual=structuredClone(before);
    applyNpcFurniture(expected,furnitureForNpc(compileFurniture(s.city.society!.mansion.rooms),expected));
    mansionApi.applyNpcFurnitureDeltas(actual,terms.npcFurniture(actual));
    expect(actual).toStrictEqual(expected);
  }
});
