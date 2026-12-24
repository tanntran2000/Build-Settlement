import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { acquisitionNpc, hasAcquisitionRosterProof, mansionResidentRole, mansionTerms, MANSION_CATALOG, type CharacterLifeSessionState, type MansionRole } from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { claimableWeeks, command, populate, stock, succeeded, town, wearWithFullInventory } from './acquisition-fixture.js';

const end = (s: CharacterLifeSessionState) => succeeded(s, 'END_WEEK', { expectedWeek: s.city.world.week });
const nextWeek = (s: CharacterLifeSessionState) => succeeded(s, 'NEXT_WEEK').next;
const roleFields = (s: CharacterLifeSessionState, index: number, role: MansionRole) => ({ npcId: s.npcs[index].character.id, role });
const setRole = (s: CharacterLifeSessionState, index: number, role: MansionRole) => succeeded(s, 'SET_ROLE', roleFields(s, index, role)).next;
const fail = (code: string, message: string) => ({ success: false, error: { code, message } });
const cap = fail('ROLE_CAP', 'That Mansion role is full.');
const wifeGate = fail('WIFE_GATE', 'A Wife needs to be a Concubine with Affection 80 and 2 expert parts.');

function checkpoint(s: CharacterLifeSessionState) {
  const saved = serializeCharacterLifeSave(s);
  if (!saved.success) throw Error(saved.error.message);
  const loaded = deserializeCharacterLifeSave(saved.text);
  if (!loaded.success) throw Error(loaded.error.message);
  expect(serializeCharacterLifeSave(loaded.state)).toStrictEqual(saved);
  return loaded.state;
}

function household(...roles: (MansionRole | null)[]) {
  const s = town();
  populate(s, roles.map(() => 'estate-1'));
  for (const [index, role] of roles.entries()) s.npcs[index].household.role = role;
  return s;
}

function qualifies(s: CharacterLifeSessionState, index: number) {
  const npc = s.npcs[index];
  npc.character.relationshipToPlayer.affection = 80;
  npc.life.sexExp.hand = { level: 'expert', exp: 0 };
  npc.life.sexExp.mouth = { level: 'expert', exp: 0 };
}

it('promotes an active Fucktoy and makes a qualifying servant Wife lifelong atomically', () => {
  let s = setRole(household(null), 0, 'fucktoy');
  s = setRole(s, 0, 'concubine');
  qualifies(s, 0);
  s = checkpoint(s);
  const before = JSON.stringify(s);
  const wife = setRole(s, 0, 'wife');
  expect(wife.npcs[0].household).toStrictEqual({ ...s.npcs[0].household, role: 'wife', status: 'lifelong', contract: null, notice: null });
  expect(wife.npcs[0].character).toStrictEqual(s.npcs[0].character);
  expect(end(checkpoint(wife)).report!.household).toBeUndefined();
  expect(JSON.stringify(s)).toBe(before);
});

it('preserves exact denial diagnostics and input bytes at precursor, gate, and cap boundaries', () => {
  const s = household(null, 'concubine', 'concubine', 'concubine', 'concubine', 'fucktoy');
  const before = JSON.stringify(s);
  expect(command(s, 'SET_ROLE', roleFields(s, 0, 'concubine')))
    .toStrictEqual(fail('INVALID_COMMAND', 'Only a Fucktoy can become a Concubine.'));
  expect(command(s, 'SET_ROLE', roleFields(s, 5, 'concubine'))).toStrictEqual(cap);
  expect(JSON.stringify(s)).toBe(before);
  qualifies(s, 1);
  s.npcs[1].character.relationshipToPlayer.affection = 79;
  const underAffection = JSON.stringify(s);
  expect(command(s, 'SET_ROLE', roleFields(s, 1, 'wife'))).toStrictEqual(wifeGate);
  expect(JSON.stringify(s)).toBe(underAffection);
  s.npcs[1].character.relationshipToPlayer.affection = 80;
  s.npcs[1].life.sexExp.mouth = { level: 'professional', exp: 200 };
  const oneExpert = JSON.stringify(s);
  expect(command(s, 'SET_ROLE', roleFields(s, 1, 'wife'))).toStrictEqual(wifeGate);
  expect(JSON.stringify(s)).toBe(oneExpert);
  qualifies(s, 1);
  const promoted = setRole(s, 1, 'wife');
  const withWife = JSON.stringify(promoted);
  expect(command(promoted, 'SET_ROLE', roleFields(promoted, 2, 'wife'))).toStrictEqual(cap);
  expect(JSON.stringify(promoted)).toBe(withWife);
});

it('admits five eligible residents to the Suite and enforces capacity and role changes', () => {
  let s = household('wife', 'concubine', 'fucktoy', 'fucktoy', 'fucktoy', 'fucktoy', 'maid');
  for (let i = 0; i < 5; i++) {
    s = succeeded(s, 'MOVE_TO_ROOM', { npcId: s.npcs[i].character.id, roomId: 'room-1' }).next;
    expect(s.npcs[i].household.room).toBe('room-1');
  }
  const before = JSON.stringify(s);
  expect(command(s, 'MOVE_TO_ROOM', { npcId: s.npcs[5].character.id, roomId: 'room-1' }))
    .toStrictEqual(fail('ROOM_FULL', 'That room has no free bed.'));
  expect(command(s, 'MOVE_TO_ROOM', { npcId: s.npcs[6].character.id, roomId: 'room-1' }))
    .toStrictEqual(fail('SUITE_ROLE_ONLY', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.'));
  expect(command(s, 'SET_ROLE', roleFields(s, 2, 'guard')))
    .toStrictEqual(fail('SUITE_ROLE_ONLY', 'Move the resident out of the Master Suite before changing her role.'));
  expect(JSON.stringify(s)).toBe(before);
  expect(setRole(s, 2, 'concubine').npcs[2].household.room).toBe('room-1');
});

it.each(['concubine', 'wife'] as const)('reads a codec-valid pending %s as inactive and renews her in the Suite', (role) => {
  const s = role === 'wife'
    ? household('wife', 'concubine') : household('concubine', 'concubine', 'concubine', 'concubine', 'fucktoy');
  const incumbent = s.npcs[0];
  Object.assign(incumbent.household, { room: 'room-1', notice: 'renewal' });
  expect(incumbent.household.contract!.weeksLeft).toBeGreaterThan(0);
  const loaded = checkpoint(s);
  expect(mansionResidentRole(loaded.npcs[0].household)).toBeNull();
  const otherIndex = role === 'wife' ? 1 : 4;
  if (role === 'wife') qualifies(loaded, otherIndex);
  const replacement = setRole(loaded, otherIndex, role);
  expect(replacement.npcs[0].household.role).toBeNull();
  expect(replacement.npcs[otherIndex].household.role).toBe(role);
  const renewed = succeeded(checkpoint(replacement), 'ANSWER_NOTICE', { npcId: incumbent.character.id, choice: 'renew' }).next;
  expect(checkpoint(renewed).npcs[0].household).toStrictEqual({
    ...renewed.npcs[0].household, home: 'estate-1', room: 'room-1', role: null, notice: null,
  });
  expect(setRole(renewed, 0, 'fucktoy').npcs[0].household.role).toBe('fucktoy');
});

it('clears a Suite Concubine when her term reaches zero and counts her bed through Renew', () => {
  const s = household('concubine');
  s.npcs[0].household.room = 'room-1';
  s.npcs[0].household.contract!.weeksLeft = 1;
  const result = end(checkpoint(s));
  expect(result.report!.mansion!.lustPoints).toBe(0);
  const planning = checkpoint(nextWeek(result.next));
  expect(planning.npcs[0].household).toStrictEqual({
    ...s.npcs[0].household, role: null, notice: 'renewal', obedience: 64,
    contract: { ...s.npcs[0].household.contract!, weeksLeft: 0 },
  });
  const renewed = succeeded(planning, 'ANSWER_NOTICE', { npcId: s.npcs[0].character.id, choice: 'renew' }).next;
  expect(checkpoint(renewed).npcs[0].household.role).toBeNull();
  expect(renewed.npcs[0].household.room).toBe('room-1');
});

it.each(['RELEASE_NPC', 'MOVE_NPC_HOME'] as const)('frees the Wife cap through %s', (type) => {
  const s = household('wife', 'concubine');
  qualifies(s, 1);
  const npcId = s.npcs[0].character.id;
  const result = succeeded(checkpoint(s), type, type === 'MOVE_NPC_HOME' ? { npcId, homeTileId: 'estate-2' } : { npcId });
  if (type === 'MOVE_NPC_HOME')
    expect(result.next.npcs[0].household).toStrictEqual({ ...s.npcs[0].household, home: 'estate-2', room: null, role: null, training: null });
  else expect(result.next.npcs.map(npc => npc.character.id)).toStrictEqual([s.npcs[1].character.id]);
  const index = type === 'MOVE_NPC_HOME' ? 1 : 0;
  expect(setRole(result.next, index, 'wife').npcs[index].household.role).toBe('wife');
});

it('makes room for the next Concubine after a named slave sale', () => {
  const s = succeeded(town(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
  const bought = succeeded(s, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
  const concubine = setRole(setRole(bought, 0, 'fucktoy'), 0, 'concubine');
  const sold = succeeded(checkpoint(concubine), 'SELL_NPC', { npcId: concubine.npcs[0].character.id }).next;
  expect(sold.npcs).toStrictEqual([]);
  expect(sold.profiles).toStrictEqual([]);
  expect(sold.city.society!.acquisition.departures).toStrictEqual([
    { kind: 'sold', name: concubine.npcs[0].character.name, id: concubine.npcs[0].character.id },
  ]);
});

it.each([[0, 51], [1, 52], [4, 55]])('adds exactly one regen per active Concubine (%i)', (count, health) => {
  const s = household(...Array<MansionRole>(count).fill('concubine'));
  s.player.character.health = 50;
  const result = end(s);
  expect(result.next.player.character.health).toBe(health);
  expect(result.report!.items.regen).toBe(1 + count);
  expect(result.report!.mansion!.lustPoints).toBe(2 * count);
});

it.each([[1, 1, 3], [2, 2, 3], [3, 2, 2]] as const)('uses Dungeon %i effects only on active intimate residents', (level, obedience, cost) => {
  const s = household('fucktoy', 'maid');
  const mansion = s.city.society!.mansion;
  mansion.rooms.push({ id: 'room-' + mansion.nextRoomSeq++, typeId: 'dungeon', level, furniture: [] });
  s.player.needs.arousal = 60;
  s.player.needs.graceEndsWeek = 100;
  for (const npc of s.npcs) {
    npc.household.obedience = 40;
    npc.character.relationshipToPlayer.fear = 10;
    npc.character.relationshipToPlayer.resentment = 0;
  }
  const control = structuredClone(s);
  control.city.society!.mansion.rooms.pop();
  const ordinary = end(control);
  const affected = end(s);
  const [resident, maid] = affected.next.npcs;
  const dungeonRelief = MANSION_CATALOG.roomTypes.dungeon.effects.filter(row => row.kind === 'playerArousalRelief' && row.level <= level)
    .reduce((sum, row) => sum + row.amount, 0);
  expect(affected.next.player.needs.arousal).toBe(ordinary.next.player.needs.arousal - dungeonRelief);
  expect(resident.household.obedience).toBe(ordinary.next.npcs[0].household.obedience + obedience);
  expect(resident.character.relationshipToPlayer).toStrictEqual({ ...ordinary.next.npcs[0].character.relationshipToPlayer, fear: 10 + cost, resentment: cost });
  expect(maid.character.relationshipToPlayer).toStrictEqual(ordinary.next.npcs[1].character.relationshipToPlayer);
  expect(maid.household.obedience).toBe(ordinary.next.npcs[1].household.obedience);
});

it('raises R2 defensive bonuses with Wife bps and preserves Accountant terms', () => {
  const s = household('wife', 'guard', 'accountant');
  s.npcs[0].household.room = 'room-1';
  s.city.society!.mansion.rooms[0].level = 3;
  const boosted = mansionTerms(s)!;
  const control = structuredClone(s);
  control.npcs[0].household.role = 'fucktoy';
  const ordinary = mansionTerms(control)!;
  expect(boosted.paid.safeAmount).toStrictEqual({ ...ordinary.paid.safeAmount, guard: 1225 });
  expect(boosted.paid.fatalChanceBps).toBe(183);
  expect(boosted.paid.authority).toBe(ordinary.paid.authority);
  expect(boosted.upkeepMilli).toBe(ordinary.upkeepMilli);
});

function crimeFixture(kind: 'death' | 'wound') {
  const serialized = readFileSync(new URL('../../../persistence/src/__tests__/fixtures/society-v15/life-crime-' + kind + '.json', import.meta.url), 'utf8');
  const decoded = deserializeCharacterLifeSave(serialized);
  if (!decoded.success) throw Error(decoded.error.message);
  stock(decoded.state).gold = 1_000_000;
  return decoded.state;
}

function fatalWife(imported: boolean, health: number, kind: 'death' | 'wound' = 'death') {
  let s = crimeFixture(kind);
  if (imported) {
    const { npc, profile } = acquisitionNpc(s.city.world.worldMetadata.worldSeed, 1, 'guild', 0, 0);
    npc.character.id = profile.id = 'adopted-retainer';
    s.npcs.push(npc);
    s.profiles.push(profile);
  } else {
    s = succeeded(s, 'BUILD', { tileId: 'service-1', typeId: 'guild' }).next;
    s = succeeded(s, 'BUY_NPC', { source: 'guild', slot: 0, homeTileId: 'estate-2' }).next;
  }
  Object.assign(s.npcs[0].household, { home: 'estate-1', room: 'room-1', role: 'wife' });
  s.player.character.health = health;
  return checkpoint(s);
}

it.each([[true, 53, 73], [false, 95, 100]] as const)('intercepts the fatal roll and proves death after codec round trip (imported %s)', (imported, health, after) => {
  const s = fatalWife(imported, health);
  const before = JSON.stringify(s);
  const { id, name } = s.npcs[0].character;
  const result = end(s);
  expect(end(checkpoint(s))).toStrictEqual(result);
  expect(result.report!.crimeEvent!.event).toStrictEqual({ kind: 'assassination', severity: 'severe', outcome: 'saved' });
  expect(result.report!.crimeEvent!.wifeSaved).toStrictEqual({ id, name });
  expect(result.report!.crimeEvent!.lordHealthLoss).toBe(0);
  expect(result.report!.items.regen).toBe(0);
  expect(result.next.player.character.health).toBe(after);
  expect(result.next.city.society!.crisis.fallCause).toBeNull();
  expect(result.next.npcs).toStrictEqual([]);
  expect(result.next.profiles).toStrictEqual([]);
  const planning = checkpoint(nextWeek(result.next));
  expect(planning.city.society!.acquisition.departures).toStrictEqual([{ kind: 'died', id, name }]);
  expect(hasAcquisitionRosterProof(planning.city, planning.npcs)).toBe(true);
  expect(JSON.stringify(s)).toBe(before);
});

it('keeps the gear of a Wife who dies for the Player claimable for three planning weeks', () => {
  const s = fatalWife(true, 53), { id, name } = s.npcs[0].character, closed = s.city.world.week;
  const itemId = wearWithFullInventory(s, id);
  const result = end(checkpoint(s));
  expect(result.report!.crimeEvent!.wifeSaved).toStrictEqual({ id, name });
  expect(claimableWeeks(result.next, itemId, 5)).toStrictEqual([closed + 1, closed + 2, closed + 3]);
});

it('does not spend a Wife on a roll that only wounds or avert a lethal wound', () => {
  const s = fatalWife(true, 20, 'wound');
  const result = end(s);
  expect(result.report!.crimeEvent!.event?.outcome).toBe('wounded');
  expect(result.report!.crimeEvent!.wifeSaved).toBeUndefined();
  expect(result.next.player.character.health).toBe(0);
  expect(result.next.city.society!.crisis.fallCause).toBe('wounds');
  expect(result.next.npcs.map(npc => npc.character.id)).toStrictEqual([s.npcs[0].character.id]);
});

it('F1 accepts the lifelong offer of a renewed roleless Suite resident', () => {
  const s = household('concubine');
  Object.assign(s.npcs[0].household, { room: 'room-1', obedience: 100 });
  s.npcs[0].character.relationshipToPlayer.affection = 100;
  s.npcs[0].household.contract!.weeksLeft = 1;
  const npcId = s.npcs[0].character.id;

  const expired = nextWeek(end(checkpoint(s)).next);
  const expiredHousehold = expired.npcs[0].household;
  expect([expiredHousehold.room, expiredHousehold.role, expiredHousehold.notice, expiredHousehold.contract!.weeksLeft])
    .toStrictEqual(['room-1', null, 'renewal', 0]);
  const renewed = succeeded(expired, 'ANSWER_NOTICE', { npcId, choice: 'renew' }).next;
  const renewedHousehold = renewed.npcs[0].household;
  expect([renewedHousehold.room, renewedHousehold.role, renewedHousehold.notice, renewedHousehold.contract!.weeksLeft])
    .toStrictEqual(['room-1', null, null, 20]);
  const offer = checkpoint(nextWeek(end(renewed).next));
  const offered = offer.npcs[0].household;
  expect([offered.status, offered.room, offered.role, offered.notice, offered.contract!.weeksLeft])
    .toStrictEqual(['servant', 'room-1', null, 'lifelong', 19]);

  const before = serializeCharacterLifeSave(offer);
  const accepted = command(offer, 'ANSWER_NOTICE', { npcId, choice: 'accept' });
  expect(serializeCharacterLifeSave(offer)).toStrictEqual(before);
  expect(accepted.success, accepted.success ? '' : JSON.stringify(accepted.error)).toBe(true);
  if (!accepted.success) throw Error(accepted.error.message);
  const expected = structuredClone(offer);
  Object.assign(expected.npcs[0].household, { status: 'lifelong', notice: null, contract: null });
  expected.city.revision++;
  expect(accepted).toStrictEqual({ success: true, next: expected });
  expect(checkpoint(accepted.next)).toStrictEqual(expected);

  const suiteEntry = fail('SUITE_ROLE_ONLY', 'Only a Fucktoy, Concubine or Wife can move into the Master Suite.');
  const bedroom = succeeded(accepted.next, 'MOVE_TO_ROOM', { npcId, roomId: 'room-3' }).next;
  expect(command(bedroom, 'MOVE_TO_ROOM', { npcId, roomId: 'room-1' })).toStrictEqual(suiteEntry);
  const hall = succeeded(accepted.next, 'MOVE_NPC_HOME', { npcId, homeTileId: 'estate-2' }).next;
  expect(command(hall, 'MOVE_NPC_HOME', { npcId, homeTileId: 'estate-1', roomId: 'room-1' })).toStrictEqual(suiteEntry);
  expect(command(accepted.next, 'SET_ROLE', { npcId, role: 'guard' }))
    .toStrictEqual(fail('SUITE_ROLE_ONLY', 'Move the resident out of the Master Suite before changing her role.'));
});

it('F2 rejects two Wife deaths in one acquisition week, including imported identities', () => {
  const opening = fatalWife(true, 53);
  const { id, name } = opening.npcs[0].character;
  const savedWife = nextWeek(end(opening).next);
  const portable = serializeCharacterLifeSave(savedWife);
  if (!portable.success) throw Error(portable.error.message);
  const single = deserializeCharacterLifeSave(portable.text);
  expect(single).toStrictEqual({ success: true, state: savedWife });
  expect(checkpoint(savedWife).city.society!.acquisition.departures)
    .toStrictEqual([{ kind: 'died', id, name }]);

  const invalid = JSON.parse(portable.text);
  invalid.state.city.society.acquisition.departures.push({ kind: 'died', id: 'another-retainer', name: 'Other Retainer' });
  const expected = fail('INVALID_SAVE_STATE', 'Checkpoint must contain a valid complete Character Life session in Planning.');
  expect(deserializeCharacterLifeSave(JSON.stringify(invalid))).toStrictEqual(expected);
  expect(serializeCharacterLifeSave(invalid.state)).toStrictEqual(expected);
});

it('F2 retains exact sold and released roster proof through the portable codec', () => {
  const market = succeeded(town(), 'BUILD', { tileId: 'slum-1', typeId: 'slave-market' }).next;
  const one = succeeded(market, 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-1' }).next;
  const both = succeeded(one, 'BUY_NPC', { source: 'slave-market', slot: 1, homeTileId: 'estate-1' }).next;
  const [first, second] = both.npcs.map(({ character: { id, name } }) => ({ id, name }));
  const sold = succeeded(both, 'SELL_NPC', { npcId: first.id }).next;
  const released = succeeded(sold, 'RELEASE_NPC', { npcId: second.id }).next;
  expect(checkpoint(released).city.society!.acquisition.departures).toStrictEqual([
    { kind: 'sold', ...first }, { kind: 'released', ...second },
  ]);
});

it('F4 a second fatal close falls normally after the saved Wife is gone', () => {
  const s = town(310);
  s.city.society!.order = { security: 0, crime: 100, authority: 50 };
  s.player.character.health = 53;
  const { npc, profile } = acquisitionNpc(310, 1, 'guild', 0, 0);
  npc.character.id = profile.id = 'adopted-retainer';
  Object.assign(npc.household, { home: 'estate-1', room: 'room-1', role: 'wife', status: 'lifelong', contract: null });
  s.npcs.push(npc);
  s.profiles.push(profile);

  const first = end(checkpoint(s));
  const wife = { id: 'adopted-retainer', name: 'Belva Ironbrook' };
  expect(first.report!.crimeEvent).toStrictEqual({
    standingBefore: 50, standingAfter: 50, chancePercent: 52, lordHealthLoss: 0,
    event: { kind: 'assassination', severity: 'severe', outcome: 'saved' }, wifeSaved: wife,
  });
  expect(first.next.player.character.health).toBe(73);
  const planning = checkpoint(nextWeek(first.next));
  expect(planning.city.society!.acquisition.departures).toStrictEqual([{ kind: 'died', ...wife }]);
  expect(planning.npcs).toStrictEqual([]);
  expect(planning.profiles).toStrictEqual([]);

  const second = end(planning);
  expect(second.report!.week).toBe(2);
  expect(second.report!.crimeEvent).toStrictEqual({
    standingBefore: 50, standingAfter: 50, chancePercent: 50, lordHealthLoss: 0,
    event: { kind: 'assassination', severity: 'severe', outcome: 'killed' },
  });
  expect(second.next.city.society!.crisis.stage).toBe('fallen');
  expect(second.next.city.society!.crisis.fallCause).toBe('assassination');
  expect(second.next.npcs).toStrictEqual([]);
  expect(second.next.profiles).toStrictEqual([]);
  expect(second.next.city.society!.acquisition).toStrictEqual({ week: 0, stock: [], lots: [], departures: [] });
});
