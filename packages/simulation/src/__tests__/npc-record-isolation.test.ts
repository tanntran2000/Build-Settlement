import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  actionRoll, consentChance, deepFreeze, hasAcquisitionRosterProof, isCharacterLifeSessionState,
  isLiveCharacterLifeSessionState, isWorldNpcList, type CharacterLifeSessionState, type NpcWorldSessionState,
} from '@haven/core';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '@haven/persistence';
import { executeCharacterLifeCommand } from '../character-life-command.js';
import { executeWorldNpcCityCommand, executeWorldNpcCommand } from '../world-npc.js';
import { stock, town } from './acquisition-fixture.js';

type Session = CharacterLifeSessionState;
type Fields = Record<string, unknown>;
type Fixture = { session: Session; type: string; fields: Fields; direct?: 'npc' | 'city' };
type Family = { name: string; prepare: () => Fixture };
const TIMEOUT = 10_000;
const measured: { name: string; milliseconds: number }[] = [];
let testStarted = 0;
beforeEach(() => { testStarted = performance.now(); });
afterEach(({ task }) => { measured.push({ name: [task.suite?.name, task.name].filter(Boolean).join(' > '), milliseconds: performance.now() - testStarted }); });
afterAll(() => { process.stdout.write('MAINT01_TIMINGS ' + JSON.stringify(measured) + '\n'); });
const world = ({ city, outside, npcs, bonds }: Session): NpcWorldSessionState => ({ city, outside, npcs, bonds });

function valid(session: Session): void {
  expect(isLiveCharacterLifeSessionState(session), 'SETUP: live session').toBe(true);
  expect(hasAcquisitionRosterProof(session.city, session.npcs), 'SETUP: acquired roster proof').toBe(true);
  if (session.city.phase === 'planning') expect(isCharacterLifeSessionState(session), 'SETUP: checkpoint session').toBe(true);
}

function accepted(session: Session, type: string, fields: Fields = {}) {
  const result = executeCharacterLifeCommand(session, { type, expectedRevision: session.city.revision, ...fields });
  expect(result.success, 'SETUP: ' + type + ' accepted: ' + JSON.stringify(result)).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result;
}

function roster(count = 2, source: 'slave-market' | 'guild' = 'slave-market', seed = 42): Session {
  let session = town(seed);
  Object.assign(stock(session), { gold: 1_000_000, food: 1_000_000, wheat: 1_000_000, wood: 1_000_000, iron: 1_000_000 });
  session.city.society!.stocksMilli = { stone: 1_000_000, wool: 1_000_000, cloth: 1_000_000, herbs: 1_000_000 };
  session = accepted(session, 'BUILD', { tileId: source === 'guild' ? 'service-1' : 'slum-1', typeId: source }).next;
  for (let slot = 0; slot < count; slot++) session = accepted(session, 'BUY_NPC', { source, slot, homeTileId: 'estate-2' }).next;
  session.player.actions = { week: session.city.world.week, entries: [], pending: null };
  session.player.road = { light: 0, dark: 0, trait: null };
  for (const npc of session.npcs) {
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    Object.assign(npc.life, { mind: 50, stress: 20, lust: 0, arousal: 0, working: true, hobbies: ['reading', 'cooking'] });
    npc.life.history = { counters: {}, recent: [] };
  }
  valid(session);
  expect(session.npcs).toHaveLength(count);
  const encoded = serializeCharacterLifeSave(session);
  expect(encoded.success, 'SETUP: real codec export').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  const decoded = deserializeCharacterLifeSave(encoded.text);
  expect(decoded).toStrictEqual({ success: true, state: session });
  if (!decoded.success) throw Error(decoded.error.message);
  return decoded.state;
}

function fixture(session: Session, type: string, fields: Fields = {}): Fixture { return { session, type, fields }; }
function pending(choice: 'accept' | 'force'): Fixture {
  let seed = 0;
  while (seed < 65_536 && actionRoll(seed, 1, 0, 'consent') < 5) seed++;
  expect(seed < 65_536, 'SETUP: deterministic refusal seed exists').toBe(true);
  let session = roster(2, 'slave-market', seed);
  const npc = session.npcs[0];
  Object.assign(npc.character.relationshipToPlayer, { affection: 0, attraction: 0, resentment: 0 });
  Object.assign(npc.character.emotions, { shame: 0, jealousy: 0 });
  npc.household.obedience = 0; npc.life.stress = 0;
  expect(consentChance(session, npc, 'intimacy').percent, 'SETUP: minimum consent').toBe(5);
  session = accepted(session, 'NPC_ACTION', { npcId: npc.character.id, action: 'intimacy', part: 'hand' }).next;
  expect(session.player.actions.entries).toStrictEqual([{ seq: 0, action: 'intimacy', npcId: npc.character.id, outcome: 'refused' }]);
  expect(session.player.actions.pending).toStrictEqual({ seq: 0, npcId: npc.character.id, action: 'intimacy', part: 'hand' });
  if (choice === 'accept') {
    session.npcs[0].character.relationshipToPlayer.trust = 40;
    session.npcs[1].character.relationshipToPlayer = session.npcs[0].character.relationshipToPlayer;
  }
  return fixture(session, 'ANSWER_REFUSAL', { choice });
}

function itemFixture(type: 'DESTROY_ITEM' | 'EQUIP_ITEM' | 'UNEQUIP_ITEM'): Fixture {
  let session = roster();
  const items = session.city.society!.items, itemId = items.nextItemId++;
  items.inventory.push({ id: itemId, defId: 'common-ring-npc' });
  const characterId = session.npcs[0].character.id;
  if (type === 'UNEQUIP_ITEM') {
    session = accepted(session, 'EQUIP_ITEM', { itemId, characterId }).next;
    return fixture(session, type, { characterId, slot: 'ring' });
  }
  return fixture(session, type, type === 'EQUIP_ITEM' ? { itemId, characterId } : { itemId });
}

const families: Family[] = [
  ...(['accept', 'force'] as const).map(choice => ({ name: 'site 1 ANSWER_REFUSAL ' + choice, prepare: () => pending(choice) })),
  { name: 'site 2 NPC_ACTION talk', prepare: () => { const s = roster(); return fixture(s, 'NPC_ACTION', { npcId: s.npcs[0].character.id, action: 'talk' }); } },
  { name: 'site 3 direct ASSIGN_NPC', prepare: () => { const s = roster(); return { ...fixture(s, 'ASSIGN_NPC', { npcId: s.npcs[0].character.id, tileId: 'field-1' }), direct: 'npc' }; } },
  { name: 'site 3 UNASSIGN_NPC', prepare: () => { let s = roster(); const npcId = s.npcs[0].character.id; s = accepted(s, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next; return fixture(s, 'UNASSIGN_NPC', { npcId }); } },
  { name: 'site 3 MOVE_NPC_HOME room', prepare: () => { const s = roster(); return fixture(s, 'MOVE_NPC_HOME', { npcId: s.npcs[0].character.id, homeTileId: 'estate-1', roomId: 'room-3' }); } },
  { name: 'site 4 UPGRADE_ROOM', prepare: () => { const s = roster(); expect(s.city.society!.mansion.rooms.find(r => r.id === 'room-3')).toStrictEqual({ id: 'room-3', typeId: 'maids-quarters', level: 1, furniture: [] }); return fixture(s, 'UPGRADE_ROOM', { roomId: 'room-3' }); } },
  { name: 'site 4 SET_TRAINING', prepare: () => { const s = roster(); return fixture(s, 'SET_TRAINING', { npcId: s.npcs[0].character.id, skill: null }); } },
  { name: 'site 5 BUY_NPC', prepare: () => fixture(roster(), 'BUY_NPC', { source: 'slave-market', slot: 2, homeTileId: 'estate-2' }) },
  ...(['SELL_NPC', 'RELEASE_NPC'] as const).map(type => ({ name: 'site 5 ' + type, prepare: () => { const s = roster(3); return fixture(s, type, { npcId: s.npcs[2].character.id }); } })),
  ...(['DESTROY_ITEM', 'EQUIP_ITEM', 'UNEQUIP_ITEM'] as const).map(type => ({ name: 'site 6 ' + type, prepare: () => itemFixture(type) })),
  { name: 'site 7 SET_LEVY', prepare: () => fixture(roster(), 'SET_LEVY', { percent: 5 }) },
  { name: 'site 8 direct world-city SET_ENABLED', prepare: () => ({ ...fixture(roster(), 'SET_ENABLED', { tileId: 'field-1', enabled: false }), direct: 'city' }) },
  { name: 'site 9 Character Life SET_ENABLED', prepare: () => fixture(roster(), 'SET_ENABLED', { tileId: 'field-1', enabled: false }) },
  { name: 'site 9 Character Life ASSIGN_NPC', prepare: () => { const s = roster(); return fixture(s, 'ASSIGN_NPC', { npcId: s.npcs[0].character.id, tileId: 'field-1' }); } },
  { name: 'site 9 Character Life NEXT_WEEK', prepare: () => { const s = roster(); return fixture(accepted(s, 'END_WEEK', { expectedWeek: s.city.world.week }).next, 'NEXT_WEEK'); } },
];

const protectedFamilies: Family[] = [
  { name: 'protected END_WEEK', prepare: () => { const s = roster(); return fixture(s, 'END_WEEK', { expectedWeek: s.city.world.week }); } },
  ...(['accept', 'decline'] as const).map(choice => ({ name: 'protected ANSWER_NOTICE request ' + choice, prepare: () => {
    const s = roster(); s.npcs[0].household.notice = 'request';
    return fixture(s, 'ANSWER_NOTICE', { npcId: s.npcs[0].character.id, choice, ...(choice === 'accept' ? { part: 'hand' } : {}) });
  } })),
  { name: 'protected ANSWER_NOTICE renewal', prepare: () => {
    const s = roster(2, 'guild'); s.npcs[0].household.notice = 'renewal'; s.npcs[0].household.contract!.weeksLeft = 0;
    return fixture(s, 'ANSWER_NOTICE', { npcId: s.npcs[0].character.id, choice: 'renew' });
  } },
  { name: 'protected ANSWER_SECRET', prepare: () => {
    const s = roster(); s.npcs[0].secret = { id: 'spy', sinceWeek: 1, revealed: true, answer: null };
    return fixture(s, 'ANSWER_SECRET', { npcId: s.npcs[0].character.id, answer: 'accept' });
  } },
];

// All setup/acceptance/input assertions precede the deliberately RED isolation assertions.
function runFrozen(prepared: Fixture, sharedLife = false) {
  const session = prepared.session;
  const acceptsRefusal = prepared.type === 'ANSWER_REFUSAL' && prepared.fields.choice === 'accept';
  if (sharedLife) session.npcs[1].life = session.npcs[0].life;
  else session.npcs[1].life.hobbies = session.npcs[0].life.hobbies;
  valid(session);
  const before = structuredClone(session), input = deepFreeze(structuredClone(session));
  const original = input.npcs[0].life.hobbies;
  expect(input.npcs[1].life.hobbies).toBe(original);
  expect(Object.isFrozen(input)).toBe(true);
  expect(Object.isFrozen(original)).toBe(true);
  if (acceptsRefusal) {
    expect(input.npcs[1].character.relationshipToPlayer, 'SETUP: shared refusal relationship').toBe(input.npcs[0].character.relationshipToPlayer);
    expect(input.npcs.map(n => n.character.relationshipToPlayer.trust), 'SETUP: trust below cap').toStrictEqual([40, 40]);
    expect(Object.isFrozen(input.npcs[0].character.relationshipToPlayer)).toBe(true);
  }
  const ids = input.npcs.slice(0, 2).map(n => n.character.id);
  const raw = { type: prepared.type, expectedRevision: input.city.revision, ...prepared.fields };
  const result = prepared.direct === 'city' ? executeWorldNpcCityCommand(deepFreeze(world(input)), raw)
    : prepared.direct === 'npc' ? executeWorldNpcCommand(deepFreeze(world(input)), raw)
    : executeCharacterLifeCommand(input, raw);
  expect(input, 'SETUP: entire frozen input unchanged').toStrictEqual(before);
  expect(input.npcs[0].life.hobbies).toBe(original);
  expect(input.npcs[1].life.hobbies).toBe(original);
  expect(result.success, 'SETUP: tested command accepted: ' + JSON.stringify(result)).toBe(true);
  if (!result.success) throw Error(result.error.message);
  expect(isWorldNpcList(result.next.npcs, result.next.city), 'SETUP: accepted roster structure').toBe(true);
  expect(hasAcquisitionRosterProof(result.next.city, result.next.npcs), 'SETUP: result roster proof').toBe(true);
  const [first, second] = ids.map(id => result.next.npcs.find(n => n.character.id === id)!);
  expect(first !== undefined && second !== undefined, 'SETUP: both alias subjects survive').toBe(true);
  if (acceptsRefusal) expect([first.character.relationshipToPlayer.trust, second.character.relationshipToPlayer.trust], 'only refusal target gains trust').toStrictEqual([42, 40]);
  return { first, second, input, before, original };
}

for (const family of [...families, ...protectedFamilies]) describe(family.name, () => {
  it('owns distinct nested objects', () => {
    const { first, second } = runFrozen(family.prepare());
    expect(first.life.hobbies !== second.life.hobbies).toBe(true);
  }, TIMEOUT);

  it('isolates a write and preserves the frozen input', () => {
    const { first, second, input, before, original } = runFrozen(family.prepare());
    const secondBefore = structuredClone(second.life.hobbies);
    first.life.hobbies[0] = 'maint-01-write-probe';
    // Check the input even when main's shared output makes the final isolation assertion fail.
    expect(input).toStrictEqual(before);
    expect(input.npcs[0].life.hobbies).toBe(original);
    expect(input.npcs[1].life.hobbies).toBe(original);
    expect(second.life.hobbies).toStrictEqual(secondBefore);
  }, TIMEOUT);
});

it('option A Praise changes only the target Mind with a shared life', () => {
  const s = roster();
  const { first, second } = runFrozen(fixture(s, 'NPC_ACTION', { npcId: s.npcs[0].character.id, action: 'praise' }), true);
  expect([first.life.mind, second.life.mind]).toStrictEqual([48, 50]);
}, TIMEOUT);

it('option A post assignment records history only for the target with a shared life', () => {
  const s = roster(), week = s.city.world.week;
  const { first, second } = runFrozen(fixture(s, 'ASSIGN_NPC', { npcId: s.npcs[0].character.id, tileId: 'field-1' }), true);
  expect([first.life.history, second.life.history]).toStrictEqual([
    { counters: { 'post-assigned': 1 }, recent: [{ week, kind: 'post-assigned' }] },
    { counters: {}, recent: [] },
  ]);
}, TIMEOUT);

it('refused SET_LEVY leaves the entire frozen input and its original alias untouched', () => {
  const s = roster(); s.npcs[1].life.hobbies = s.npcs[0].life.hobbies; valid(s);
  const before = structuredClone(s), input = deepFreeze(structuredClone(s)), original = input.npcs[0].life.hobbies;
  const result = executeCharacterLifeCommand(input, { type: 'SET_LEVY', expectedRevision: input.city.revision, percent: 21 });
  expect(result).toStrictEqual({ success: false, error: { code: 'INVALID_AMOUNT', message: 'Enter a whole levy percent from 0 to 20.' } });
  expect(input).toStrictEqual(before);
  expect(input.npcs[0].life.hobbies).toBe(original);
  expect(input.npcs[1].life.hobbies).toBe(original);
  expect(Object.isFrozen(original)).toBe(true);
}, TIMEOUT);
