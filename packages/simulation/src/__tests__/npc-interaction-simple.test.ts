import { measurePinnedMain } from './fixtures/p7e-e2-path-diff.js';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords } from '@haven/persistence';
import { executeCharacterLifeCommand, type CharacterLifeCommandResult } from '../character-life-command.js';
import { populate, stock, town } from './acquisition-fixture.js';

type Action = 'talk' | 'gift' | 'praise' | 'discipline' | 'orderRest';
interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
interface Log { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
  player: core.PlayerCharacter & { actions: Log };
  npcs: (core.WorldNpc & { interaction: Interaction })[];
};
interface InteractionReport { actions: { npcId: string; action: string; outcome: string }[]; requests: string[]; expired: string[] }
type Report = core.TileTrialReport & { interactions?: InteractionReport };
type Success = Extract<CharacterLifeCommandResult, { success: true }> & { next: Session; report?: Readonly<Report> };
const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null , tsundere: false, noticed: null };
const TEXT: Record<Action, string> = {
  talk: 'You talked with her.', gift: 'You gave her a gift.', praise: 'You praised her.',
  discipline: 'You disciplined her.', orderRest: 'You ordered her to rest.',
};
const FAILURE = {
  NO_ACTION_POINTS: 'No action points remain this week.', NO_ITEM: 'Select an item in storage.',
  REST_USED: 'This NPC is already resting this week.', NO_CITY_POST: 'This NPC has no city post.',
  STALE_COMMAND: 'The plan changed. Refresh the action before retrying.', UNKNOWN_NPC: 'Select a known NPC.',
  BAD_PART: 'Choose a valid part only for Intimacy.', INVALID_COMMAND: 'Choose a supported NPC action and its fields.',
  FORBIDDEN: 'Read the report, then choose Plan next week.', REFUSAL_OPEN: 'Answer the pending refusal first.',
  EXECUTION_ERROR: 'The action failed validation; the original session was preserved.',
  WRONG_NOTICE: 'Choose Accept or Decline for this request.',
} as const;

function fixture(count = 1): Session {
  const state = town(); populate(state, Array<string>(count).fill('estate-2'));
  for (const npc of state.npcs) {
    npc.household.contract!.weeksLeft = 100;
    npc.household.obedience = 50;
    npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    Object.assign(npc.life, { mind: 50, stress: 50, working: true });
    Object.assign(npc.character.relationshipToPlayer, { familiarity: 50, trust: 50, affection: 50, respect: 50, fear: 50, resentment: 50 });
    npc.character.needs.recognition = 40;
    npc.life.history.recent = [];
    npc.arc = { stage: 0, stageWeek: state.city.world.week, road: null };
    npc.secret = null;
  }
  const next = state as Session;
  // populate deliberately changes the fixture clock. Do not add missing product state on base.
  if (next.player.actions) next.player.actions.week = next.city.world.week;
  return next;
}
function ok(state: Session, type: string, fields: Record<string, unknown> = {}): Success {
  const result = executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields });
  const description = `${type}${fields.action ? ' ' + fields.action : ''} must succeed${result.success ? '' : ': ' + result.error.code}`;
  expect(result.success, description).toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result as Success;
}
function act(state: Session, action: Action, fields: Record<string, unknown> = {}): Session {
  return ok(state, 'NPC_ACTION', { npcId: state.npcs[0].character.id, action, ...fields }).next;
}
function points(state: Session): number {
  const fn: unknown = Reflect.get(core, 'actionPointsLeft');
  expect(typeof fn, 'Missing core export actionPointsLeft').toBe('function');
  return (fn as (value: core.CharacterLifeSessionState) => number)(state);
}
function bytes(state: Session): string {
  const encoded = serializeCharacterLifeSave(state);
  expect(encoded.success, 'Fixture must export through the real codec').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  return encoded.text;
}
function imported(state: Session): Session {
  const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state });
  const decoded = deserializeCharacterLifeSave(text);
  expect(decoded.success, 'Valid v17 hand-authored fixture must import through the real codec').toBe(true);
  if (!decoded.success) throw Error(decoded.error.message);
  expect(decoded.state).toStrictEqual(state);
  return decoded.state as Session;
}
function handAuthoredV17(state: Session): Session {
  const next = structuredClone(state);
  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23');
  if (!next.player.actions) next.player.actions = { week: next.city.world.week, entries: [], pending: null };
  for (const npc of next.npcs) if (!npc.interaction) npc.interaction = structuredClone(EMPTY);
  return next;
}
function refuse(state: Session, type: string, fields: Record<string, unknown>, code: keyof typeof FAILURE, message: string = FAILURE[code]) {
  const before = serializeCharacterLifeSave(state), raw = JSON.stringify(state);
  if (state.city.phase === 'planning') expect(before.success, 'Planning refusal fixture exports before dispatch').toBe(true);
  expect(executeCharacterLifeCommand(state, { type, expectedRevision: state.city.revision, ...fields }))
    .toStrictEqual({ success: false, error: { code, message } });
  expect(serializeCharacterLifeSave(state)).toStrictEqual(before); expect(JSON.stringify(state)).toBe(raw);
}
function expectedDone(before: Session, action: Action, mutate: (expected: Session) => void): Session {
  const expected = structuredClone(before), npc = expected.npcs[0], week = expected.city.world.week;
  mutate(expected);
  expected.city.revision += 1;
  expected.player.actions.entries.push({ seq: expected.player.actions.entries.length, action, npcId: npc.character.id, outcome: 'done' });
  npc.interaction.lastActionWeek[action] = week;
  const key = 'player.' + action;
  npc.life.history.counters[key] = (npc.life.history.counters[key] ?? 0) + 1;
  npc.life.history.recent = [...npc.life.history.recent, { week, kind: TEXT[action] }].slice(-20);
  return expected;
}
function gift(state: Session, defId = 'common-ring', count = 1): Session {
  const next = structuredClone(state), items = next.city.society!.items;
  items.storage = Array.from({ length: count }, (_, index) => ({ item: { id: index + 1, defId }, expiresWeek: 4 }));
  items.nextItemId = count + 1;
  return next;
}
function yard(state = fixture()): Session {
  return ok(state, 'BUILD_ROOM', { typeId: 'training-yard' }).next;
}
function end(state: Session): Success {
  return ok(state, 'END_WEEK', { expectedWeek: state.city.world.week });
}

it('Talk spends one point and changes exactly familiarity3 trust2', () => {
  const initial = fixture(), original = bytes(initial);
  let state = act(initial, 'talk');
  expect(state).toStrictEqual(expectedDone(initial, 'talk', expected => {
    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
    expected.npcs[0].character.relationshipToPlayer.trust = 52;
  }));
  expect(points(state)).toBe(4); expect(bytes(initial)).toBe(original);
  for (let index = 1; index < 5; index++) {
    const previous = state; state = act(state, 'talk');
    expect(state).toStrictEqual(expectedDone(previous, 'talk', expected => {
      expected.npcs[0].character.relationshipToPlayer.familiarity += 3;
      expected.npcs[0].character.relationshipToPlayer.trust += 2;
    }));
  }
  expect([state.npcs[0].character.relationshipToPlayer.familiarity, state.npcs[0].character.relationshipToPlayer.trust, points(state)]).toStrictEqual([65, 60, 0]);
  expect(state.player.actions.entries).toStrictEqual(Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: state.npcs[0].character.id, outcome: 'done' })));
  expect(state.npcs[0].life.history.counters['player.talk']).toBe(5);
});

it('Gift consumes exactly the selected single item at each shipped rarity', () => {
  for (const [defId, rarity, affection] of [['common-ring', 'common', 52], ['rare-necklace', 'rare', 54], ['epic-top', 'epic', 56], ['wardens-oath', 'legendary', 58]] as const) {
    const initial = gift(fixture(), defId), before = bytes(initial);
    expect(core.ITEM_CATALOG[defId].rarity).toBe(rarity);
    const next = act(initial, 'gift', { itemId: 1 });
    expect(next).toStrictEqual(expectedDone(initial, 'gift', expected => {
      expected.npcs[0].character.relationshipToPlayer.affection = affection;
      expected.city.society!.items.storage = [];
    }));
    expect(next.city.society!.items.nextItemId).toBe(2); expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
    refuse(next, 'NPC_ACTION', { npcId: next.npcs[0].character.id, action: 'gift', itemId: 1 }, 'NO_ITEM');
  }
  const multiple = gift(fixture(), 'common-ring', 3), next = act(multiple, 'gift', { itemId: 2 });
  expect(next).toStrictEqual(expectedDone(multiple, 'gift', expected => {
    expected.npcs[0].character.relationshipToPlayer.affection = 52;
    expected.city.society!.items.storage = [multiple.city.society!.items.storage[0], multiple.city.society!.items.storage[2]];
  }));
  const inventoryOnly = fixture(); inventoryOnly.city.society!.items.inventory = [{ id: 1, defId: 'common-ring' }]; inventoryOnly.city.society!.items.nextItemId = 2;
  expect(act(inventoryOnly, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(inventoryOnly, 'gift', expected => {
    expected.npcs[0].character.relationshipToPlayer.affection = 52;
    expected.city.society!.items.inventory = [];
  }));
});

it('Praise meets recognition and applies respect3 mind-2', () => {
  const initial = fixture(), before = bytes(initial), next = act(initial, 'praise');
  expect(next).toStrictEqual(expectedDone(initial, 'praise', expected => {
    expected.npcs[0].character.relationshipToPlayer.respect = 53;
    expected.npcs[0].life.mind = 48; expected.npcs[0].character.needs.recognition = 100;
  }));
  expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
});

it('Discipline changes fear5 resentment4 obedience3 mind2', () => {
  const initial = fixture(), before = bytes(initial), next = act(initial, 'discipline');
  expect(next).toStrictEqual(expectedDone(initial, 'discipline', expected => {
    expected.npcs[0].character.relationshipToPlayer.fear = 55;
    expected.npcs[0].character.relationshipToPlayer.resentment = 54;
    expected.npcs[0].household.obedience = 53; expected.npcs[0].life.mind = 52;
  }));
  expect(next.npcs[0].character.emotions).toStrictEqual(initial.npcs[0].character.emotions);
  expect(points(next)).toBe(4); expect(bytes(initial)).toBe(before);
});

it('clamps every affected stat at both legal endpoints', () => {
  for (const high of [false, true]) {
    const talk = fixture(); talk.npcs[0].character.relationshipToPlayer.familiarity = talk.npcs[0].character.relationshipToPlayer.trust = high ? 99 : 0;
    expect(act(talk, 'talk')).toStrictEqual(expectedDone(talk, 'talk', expected => {
      expected.npcs[0].character.relationshipToPlayer.familiarity = high ? 100 : 3;
      expected.npcs[0].character.relationshipToPlayer.trust = high ? 100 : 2;
    }));
    for (const [defId, delta] of [['common-ring', 2], ['rare-necklace', 4], ['epic-top', 6], ['wardens-oath', 8]] as const) {
      const state = gift(fixture(), defId); state.npcs[0].character.relationshipToPlayer.affection = high ? 99 : 0;
      expect(act(state, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(state, 'gift', expected => {
        expected.npcs[0].character.relationshipToPlayer.affection = high ? 100 : delta; expected.city.society!.items.storage = [];
      }));
    }
    const praise = fixture(); praise.npcs[0].character.relationshipToPlayer.respect = high ? 99 : 0; praise.npcs[0].life.mind = high ? 1 : 100;
    expect(act(praise, 'praise')).toStrictEqual(expectedDone(praise, 'praise', expected => {
      expected.npcs[0].character.relationshipToPlayer.respect = high ? 100 : 3; expected.npcs[0].life.mind = high ? 0 : 98;
      expected.npcs[0].character.needs.recognition = 100;
    }));
    const discipline = fixture(), npc = discipline.npcs[0];
    npc.character.relationshipToPlayer.fear = npc.character.relationshipToPlayer.resentment = npc.household.obedience = npc.life.mind = high ? 99 : 0;
    expect(act(discipline, 'discipline')).toStrictEqual(expectedDone(discipline, 'discipline', expected => {
      expected.npcs[0].character.relationshipToPlayer.fear = high ? 100 : 5;
      expected.npcs[0].character.relationshipToPlayer.resentment = high ? 100 : 4;
      expected.npcs[0].household.obedience = high ? 100 : 3; expected.npcs[0].life.mind = high ? 100 : 2;
    }));
  }
  let resting = fixture(); resting.npcs[0].life.stress = 0;
  resting = ok(resting, 'ASSIGN_NPC', { npcId: resting.npcs[0].character.id, tileId: 'field-1' }).next;
  resting = act(resting, 'orderRest'); expect(end(resting).next.npcs[0].life.stress).toBe(0);
});

it('scales greedy Talk and Gift at strength0 50 100', () => {
  for (const [strength, familiarity, trust] of [[0, 3, 2], [50, 2, 1], [100, 1, 1]]) {
    const state = fixture(); state.npcs[0].household.will.flaw = { id: 'greedy', strength };
    expect(act(state, 'talk')).toStrictEqual(expectedDone(state, 'talk', expected => {
      expected.npcs[0].character.relationshipToPlayer.familiarity = 50 + familiarity;
      expected.npcs[0].character.relationshipToPlayer.trust = 50 + trust;
    }));
    const index = strength / 50;
    for (const [defId, deltas] of [['common-ring', [2, 3, 4]], ['rare-necklace', [4, 6, 8]], ['epic-top', [6, 9, 12]], ['wardens-oath', [8, 12, 16]]] as const) {
      const stored = gift(state, defId);
      expect(act(stored, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(stored, 'gift', expected => {
        expected.npcs[0].character.relationshipToPlayer.affection = 50 + deltas[index]; expected.city.society!.items.storage = [];
      }));
    }
  }
});

it('scales tenderness and proud with one final truncation', () => {
  for (const [strength, familiarity, trust, respect, mind, resentment] of [[0, 3, 2, 3, -2, 4], [50, 3, 2, 3, -2, 6], [100, 4, 3, 4, -3, 8]]) {
    const tender = fixture(); tender.npcs[0].household.will.preference = { id: 'tenderness', strength };
    expect(act(tender, 'talk')).toStrictEqual(expectedDone(tender, 'talk', expected => {
      expected.npcs[0].character.relationshipToPlayer.familiarity = 50 + familiarity; expected.npcs[0].character.relationshipToPlayer.trust = 50 + trust;
    }));
    for (const trait of ['tenderness', 'proud']) {
      const state = fixture();
      if (trait === 'tenderness') state.npcs[0].household.will.preference = { id: trait, strength };
      else state.npcs[0].household.will.flaw = { id: trait, strength };
      expect(act(state, 'praise')).toStrictEqual(expectedDone(state, 'praise', expected => {
        expected.npcs[0].character.relationshipToPlayer.respect = 50 + respect; expected.npcs[0].life.mind = 50 + mind;
        expected.npcs[0].character.needs.recognition = 100;
      }));
      expect(act(state, 'discipline')).toStrictEqual(expectedDone(state, 'discipline', expected => {
        expected.npcs[0].character.relationshipToPlayer.fear = 55; expected.npcs[0].character.relationshipToPlayer.resentment = 50 + resentment;
        expected.npcs[0].household.obedience = 53; expected.npcs[0].life.mind = 52;
      }));
    }
  }
  const combined = fixture(); combined.npcs[0].household.will = { preference: { id: 'tenderness', strength: 50 }, flaw: { id: 'proud', strength: 50 } };
  expect(act(combined, 'praise')).toStrictEqual(expectedDone(combined, 'praise', expected => {
    expected.npcs[0].character.relationshipToPlayer.respect = 54; expected.npcs[0].life.mind = 47; expected.npcs[0].character.needs.recognition = 100;
  }));
});

it('Order rest suppresses post once and applies rest5 plus scaled extra15 at End Week', () => {
  for (const [strength, stress] of [[0, 26], [50, 23], [100, 19]]) {
    let state = fixture(); const npcId = state.npcs[0].character.id;
    state.npcs[0].household.will.flaw = { id: 'lazy', strength };
    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
    expect(core.buildItemWeekContext(state).posts['field-1'].members[0].skills).toStrictEqual(state.npcs[0].character.skills);
    const resting = act(state, 'orderRest');
    expect(resting).toStrictEqual(expectedDone(state, 'orderRest', expected => { expected.npcs[0].interaction.orderedRest = true; }));
    expect([resting.npcs[0].life.stress, resting.npcs[0].postTileId, points(resting)]).toStrictEqual([50, 'field-1', 4]);
    expect(core.buildItemWeekContext(resting).posts).toStrictEqual({});
    expect(core.buildItemWeekContext(resting).posts).toStrictEqual({});
    refuse(resting, 'NPC_ACTION', { npcId, action: 'orderRest' }, 'REST_USED');
    const closed = end(resting);
    expect([closed.next.npcs[0].life.stress, closed.next.npcs[0].interaction.orderedRest, closed.next.npcs[0].postTileId]).toStrictEqual([stress, false, 'field-1']);
    expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [], pending: null });
    expect(points(closed.next)).toBe(5);
    expect(core.buildItemWeekContext(closed.next).posts['field-1'].members[0].skills).toStrictEqual(closed.next.npcs[0].character.skills);
    if (strength === 0) expect(end(ok(closed.next, 'NEXT_WEEK').next).next.npcs[0].life.stress).toBe(26);
  }
  const unposted = fixture(); refuse(unposted, 'NPC_ACTION', { npcId: unposted.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
  const mansion = ok(unposted, 'MOVE_NPC_HOME', { npcId: unposted.npcs[0].character.id, homeTileId: 'estate-1', roomId: 'room-3' }).next;
  refuse(mansion, 'NPC_ACTION', { npcId: mansion.npcs[0].character.id, action: 'orderRest' }, 'NO_CITY_POST');
  let trainee = yard(); const npcId = trainee.npcs[0].character.id;
  trainee.npcs[0].character.skills.technical = 50;
  trainee = ok(trainee, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
  trainee = ok(trainee, 'SET_TRAINING', { npcId, skill: 'technical' }).next;
  trainee = ok(trainee, 'SET_TRAINING', { npcId: 'player', skill: 'technical' }).next;
  const closed = end(act(trainee, 'orderRest'));
  expect(closed.next.npcs[0].character.skills.technical).toBe(51);
  expect(closed.report!.mansion!.training).toStrictEqual([{ id: npcId, skill: 'technical', gain: 1 }, { id: 'player', skill: 'technical', gain: 1 }]);
});

it('a sixth action fails without changing any serialized byte', () => {
  let state = fixture(); for (let index = 0; index < 5; index++) state = act(state, 'talk');
  expect(points(state)).toBe(0);
  expect(state.player.actions.entries).toStrictEqual(Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk', npcId: state.npcs[0].character.id, outcome: 'done' })));
  refuse(state, 'NPC_ACTION', { npcId: state.npcs[0].character.id, action: 'talk' }, 'NO_ACTION_POINTS');
});

it('Player Training Yard join spends one point and leaving refunds none', () => {
  const initial = yard(), joined = ok(initial, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
  expect(joined.player.actions).toStrictEqual({ week: initial.city.world.week, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
  expect(points(joined)).toBe(4);
  const replaced = ok(joined, 'SET_TRAINING', { npcId: 'player', skill: 'medical' }).next;
  expect(replaced.player.actions).toStrictEqual(joined.player.actions);
  const held = end(replaced);
  expect(held.next.player.actions).toStrictEqual({ week: replaced.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
  expect(points(held.next)).toBe(4);
  expect(ok(held.next, 'NEXT_WEEK').next.player.actions).toStrictEqual(held.next.player.actions);
  let last = yard(); for (let index = 0; index < 4; index++) last = act(last, 'talk');
  last = ok(last, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
  expect(last.player.actions.entries[4]).toStrictEqual({ seq: 4, action: 'training', npcId: null, outcome: 'done' });
  expect(points(last)).toBe(0);
  const cleared = ok(last, 'SET_TRAINING', { npcId: 'player', skill: null }).next;
  expect(cleared.player.actions).toStrictEqual(last.player.actions); expect(points(cleared)).toBe(0);
  refuse(cleared, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
  const nextWeek = end(cleared);
  expect(nextWeek.next.player.actions).toStrictEqual({ week: cleared.city.world.week + 1, entries: [], pending: null }); expect(points(nextWeek.next)).toBe(5);
  let full = yard(); for (let index = 0; index < 5; index++) full = act(full, 'talk');
  refuse(full, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
  expect(full.player.needs.trainingSkill).toBeNull();
});

it('a valid imported full log cannot refill through clear rejoin or reload', () => {
  const candidate = handAuthoredV17(yard());
  candidate.player.actions = { week: candidate.city.world.week, entries: Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'talk' as const, npcId: candidate.npcs[0].character.id, outcome: 'done' as const })), pending: null };
  const state = imported(candidate), before = bytes(state);
  expect(points(state)).toBe(0);
  refuse(state, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
  expect(bytes(recordsToSession(sessionToRecords('spent', state)) as Session)).toBe(before);
  expect(deserializeCharacterLifeSave(before)).toStrictEqual({ success: true, state });
  const noncanonical = structuredClone(candidate); noncanonical.player.needs.trainingSkill = 'management';
  const training = imported(noncanonical); expect(training.player.actions).toStrictEqual(candidate.player.actions);
  const cleared = ok(training, 'SET_TRAINING', { npcId: 'player', skill: null }).next;
  expect(cleared.player.actions).toStrictEqual(candidate.player.actions);
  refuse(cleared, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'NO_ACTION_POINTS');
});

it('reports exact NPC actions and omits interactions on an empty or training-only week', () => {
  const initial = gift(fixture()), control = end(initial);
  const talked = act(initial, 'talk'), given = act(talked, 'gift', { itemId: 1 }), result = end(given), npcId = given.npcs[0].character.id;
  expect(result.report!.interactions).toStrictEqual({ actions: [{ npcId, action: 'talk', outcome: 'done' }, { npcId, action: 'gift', outcome: 'done' }], requests: [], expired: [] });
  expect(Object.keys(result.report!).sort()).toStrictEqual([...Object.keys(control.report!), 'interactions'].sort());
  const without = structuredClone(result.report!); Reflect.deleteProperty(without, 'interactions');
  expect(without).toStrictEqual(control.report);
  const interactions = result.report!.interactions!;
  expect([Object.isFrozen(result.report), Object.isFrozen(interactions), Object.isFrozen(interactions.actions), Object.isFrozen(interactions.requests), Object.isFrozen(interactions.expired), ...interactions.actions.map(Object.isFrozen)])
    .toStrictEqual([true, true, true, true, true, true, true]);
  expect(Object.hasOwn(control.report!, 'interactions')).toBe(false);
  const training = ok(yard(), 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
  const trained = end(training);
  expect(Object.hasOwn(trained.report!, 'interactions')).toBe(false);
  expect(trained.report!.mansion!.training).toStrictEqual([{ id: 'player', skill: 'management', gain: 1 }]);
});

it('records one safe history increment and one recent line per completed action', () => {
  let state = gift(fixture());
  state = ok(state, 'ASSIGN_NPC', { npcId: state.npcs[0].character.id, tileId: 'field-1' }).next;
  state.npcs[0].life.history.recent = [];
  const past = structuredClone(state.npcs[0].life.history.counters), week = state.city.world.week;
  for (const action of ['talk', 'gift', 'praise', 'discipline', 'orderRest'] as const) state = act(state, action, action === 'gift' ? { itemId: 1 } : {});
  expect(state.npcs[0].life.history.counters).toStrictEqual({ ...past, 'player.talk': 1, 'player.gift': 1, 'player.praise': 1, 'player.discipline': 1, 'player.orderRest': 1 });
  expect(state.npcs[0].life.history.recent).toStrictEqual(['talk', 'gift', 'praise', 'discipline', 'orderRest'].map(action => ({ week, kind: TEXT[action as Action] })));
  const capped = fixture(); const original = Array.from({ length: 19 }, () => ({ week: 1, kind: 'birthday' })); capped.npcs[0].life.history.recent = original;
  const twice = act(act(capped, 'talk'), 'praise');
  expect(twice.npcs[0].life.history.recent).toStrictEqual([...original.slice(1), { week: capped.city.world.week, kind: TEXT.talk }, { week: capped.city.world.week, kind: TEXT.praise }]);
  const wrongCounter = structuredClone(twice); wrongCounter.npcs[0].life.history.counters['player.talk'] = 2;
  expect(() => expect(wrongCounter).toStrictEqual(twice)).toThrowError();
  const wrongRecent = structuredClone(twice); wrongRecent.npcs[0].life.history.recent.pop();
  expect(() => expect(wrongRecent).toStrictEqual(twice)).toThrowError();
  const overflow = fixture(); overflow.npcs[0].life.history.counters['player.talk'] = Number.MAX_SAFE_INTEGER;
  refuse(overflow, 'NPC_ACTION', { npcId: overflow.npcs[0].character.id, action: 'talk' }, 'EXECUTION_ERROR');
});

it('refuses stale revision and invalid payload atomically', () => {
  const initial = fixture(), state = act(initial, 'talk'), npcId = state.npcs[0].character.id;
  refuse(state, 'NPC_ACTION', { npcId, action: 'talk', expectedRevision: initial.city.revision }, 'STALE_COMMAND');
  refuse(state, 'NPC_ACTION', { npcId: 'missing', action: 'talk' }, 'UNKNOWN_NPC');
  for (const action of ['talk', 'gift', 'praise', 'discipline', 'orderRest']) refuse(state, 'NPC_ACTION', { npcId, action, part: 'hand', ...(action === 'gift' ? { itemId: 1 } : {}) }, 'BAD_PART');
  for (const fields of [{ npcId, action: 'talk', extra: 1 }, { npcId, action: 'missing' }, { npcId, action: 'gift' }]) refuse(state, 'NPC_ACTION', fields, 'INVALID_COMMAND');
  for (const raw of [
    Object.defineProperty({ type: 'NPC_ACTION', expectedRevision: state.city.revision, npcId }, 'action', { enumerable: true, get() { throw Error('Command getter invoked'); } }),
    { type: 'NPC_ACTION', expectedRevision: state.city.revision, npcId, action: 'talk', [Symbol('extra')]: 1 },
  ]) {
    const before = bytes(state);
    expect(executeCharacterLifeCommand(state, raw)).toStrictEqual({ success: false, error: { code: 'INVALID_COMMAND', message: 'Command must contain plain data fields.' } });
    expect(bytes(state)).toBe(before);
  }
  const report = end(state).next; refuse(report, 'NPC_ACTION', { npcId, action: 'talk' }, 'FORBIDDEN');
  const candidate = handAuthoredV17(yard(fixture(2)));
  candidate.player.actions = { week: candidate.city.world.week, entries: [{ seq: 0, action: 'date', npcId: candidate.npcs[0].character.id, outcome: 'refused' }], pending: { seq: 0, npcId: candidate.npcs[0].character.id, action: 'date', part: null } };
  const pending = imported(candidate);
  for (const npc of pending.npcs) refuse(pending, 'NPC_ACTION', { npcId: npc.character.id, action: 'talk' }, 'REFUSAL_OPEN');
  refuse(pending, 'SET_TRAINING', { npcId: 'player', skill: 'management' }, 'REFUSAL_OPEN');
});

it('preserves deterministic complete End Week for 100 NPCs across60 weeks', () => {
  const measurement = process.env.P7E_E2_MEASURE_MAIN ?? process.env.P7E_E2_MEASURE_CANDIDATE;
  if (measurement) {
    const expectedHead = process.env.P7E_E2_MEASURE_CANDIDATE ? process.env.P7E_E2_EXPECT_HEAD : undefined;
    if (process.env.P7E_E2_MEASURE_CANDIDATE) expect(typeof expectedHead).toBe('string');
    const report = measurePinnedMain(measurement, expectedHead, process.env.P7E_E2_INPUT_PREFIX);
    expect(report.met, JSON.stringify({ capMedianMs: report.capMedianMs, checkpoints: report.rows.map(row => ({ label: row.label, median: row.median, p95: row.p95, max: row.max, cold: row.cold })) })).toBe(true); return;
  }
  function replay(active = false) {
    let state = town() as Session;
    populate(state, active ? [...Array<string>(50).fill('estate-2'), ...Array<string>(50).fill('house-5')] : [...Array<string>(30).fill('estate-1'), ...Array<string>(50).fill('estate-2'), ...Array<string>(20).fill('house-5')]);
    if (state.player.actions) state.player.actions.week = state.city.world.week;
    for (const npc of state.npcs) {
      npc.household.contract!.weeksLeft = 1000;
      npc.character.relationshipToPlayer.affection = active ? 80 : 50;
      if (active) npc.character.relationshipToPlayer.attraction = 80;
      npc.household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    }
    // Start with a feature assertion; base must fail on unsupported NPC_ACTION, not setup tooling.
    state = act(state, 'talk');
    state.city.society!.wallRing = 4;
    Object.assign(stock(state), { gold: 1000000000, food: 1000000, wheat: 1000000, wood: 1000000, iron: 1000000 });
    state.city.goodsStock!.amountMilli = 1000000;
    const society = state.city.society!;
    society.classes.free = 320;
    society.classes.makers.common = 100;
    const settlement = state.city.world.settlements[state.city.world.activeSettlementId!];
    settlement.cohorts[0].count = core.societyPopulation(society);
    society.stocksMilli = { stone: 1000000, wool: 1000000, cloth: 1000000, herbs: 1000000 };
    society.order = { security: 100, crime: 0, authority: 100 };
    society.corruption = 0; society.desperation = 0; society.tension = 0;
    function prepareBuilding(tileId: string, typeId: string) {
      const building = () => state.city.tiles.find(tile => tile.id === tileId)!.building!;
      if (!building()) state = ok(state, 'BUILD', { tileId, typeId }).next;
      const limit = core.TRIAL_BUILDINGS[typeId].maxLevel;
      while (building().level < limit) state = ok(state, 'UPGRADE', { tileId }).next;
      const workers = core.buildingWorkerCap(typeId, building().level);
      if (building().workers !== workers) state = ok(state, 'SET_WORKERS', { tileId, workers }).next;
    }
    // 32 basic workers: 18 Watch House + 10 Farm + 4 Tavern.
    // 10 Makers staff two level-1 Processors; neither can be upgraded.
    // Housing caps growth at 488 residents, below 20 Food/week production.
    for (let index = 6; index <= 9; index++) prepareBuilding('house-' + index, 'common-housing');
    for (const tileId of ['house-2', 'house-10', 'house-11']) prepareBuilding(tileId, 'makers-rowhouses');
    for (let index = 1; index <= 9; index++) prepareBuilding('slum-' + index, 'watch-house');
    for (const tileId of ['field-1', 'field-2']) prepareBuilding(tileId, 'farm');
    for (const tileId of ['plain-1', 'plain-2']) prepareBuilding(tileId, 'processor');
    prepareBuilding('service-1', 'tavern');
    state = yard(state);
    state = ok(state, 'SET_TRAINING', { npcId: 'player', skill: 'management' }).next;
    // The first Talk is part of the fixed scenario input; begin the replay at its next full log.
    if (active) expect(state.npcs.filter(npc => npc.household.home !== 'estate-1' && Math.floor((npc.character.relationshipToPlayer.affection + npc.character.relationshipToPlayer.attraction) / 2) >= 40)).toHaveLength(100);
    state = ok(end(state).next, 'NEXT_WEEK').next;
    if (active) expect(state.npcs.some(npc => npc.ntr.planned !== null), 'E2A target: on-route replay must exercise next-week NTR plans').toBe(true);
    const reports: Readonly<core.TileTrialReport>[] = [];
    let posted: string | null = null;
    for (let index = 0; index < 60; index++) {
      const card = state.city.society!.pendingCard;
      if (card) state = ok(state, 'CHOOSE_CARD_OPTION', { cardId: card.id, option: 'pay' }).next;
      if (state.player.purse.robbery) state = ok(state, 'ANSWER_ROBBERY', { option: 'pay' }).next;
      if (posted !== null) state = ok(state, 'UNASSIGN_NPC', { npcId: posted }).next;
      posted = state.npcs[30 + index % 50].character.id;
      state = ok(state, 'ASSIGN_NPC', { npcId: posted, tileId: 'field-1' }).next;
      state = act(state, 'talk'); state = act(state, 'praise'); state = act(state, 'discipline');
      state = act(state, 'orderRest', { npcId: posted });
      expect(points(state)).toBe(0);
      const closed = end(state); expect(closed.next.npcs).toHaveLength(100);
      expect(core.isNpcBondList(closed.next.bonds, closed.next.npcs)).toBe(true);
      expect(closed.next.bonds.length <= 250).toBe(true);
      for (const npc of closed.next.npcs) expect(closed.next.bonds.filter(b => b.since === closed.next.city.world.week && (b.a === npc.character.id || b.b === npc.character.id)).length <= 1).toBe(true);
      expect(closed.next.player.actions).toStrictEqual({ week: state.city.world.week + 1, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
      reports.push(closed.report!); state = ok(closed.next, 'NEXT_WEEK').next;
    }
    expect(reports).toHaveLength(60);
    return { finalBytes: bytes(state), reports: JSON.stringify(reports) };
  }
  const activeFirst = replay(true), activeSecond = replay(true);
  expect(activeSecond).toStrictEqual(activeFirst);
  const first = replay(), second = replay();
  expect(second).toStrictEqual(first);
}, 600000);

it('ANSWER_NOTICE on an imported request follows C2 choice rules atomically', () => {
  for (const status of ['servant', 'slave', 'lifelong'] as const) {
    const candidate = handAuthoredV17(fixture());
    if (status === 'slave') {
      candidate.npcs[0].household.source = 'slave-market'; candidate.npcs[0].household.status = 'slave';
      candidate.npcs[0].household.contract = null; candidate.npcs[0].character.legalStatus = 'enslaved';
      const generated = core.generateNpc(candidate.outside.seed, 1, 'slave-market', 0);
      generated.npc.household.home = 'estate-2';
      candidate.npcs = [{ ...generated.npc, interaction: structuredClone(EMPTY) }]; candidate.profiles = [generated.profile];
    } else if (status === 'lifelong') { candidate.npcs[0].household.status = 'lifelong'; candidate.npcs[0].household.contract = null; }
    candidate.npcs[0].household.will = { preference: { id: 'privacy', strength: 0 }, flaw: { id: 'impatient', strength: 0 } };
    candidate.npcs[0].character.relationshipToPlayer.affection = 50;
    Reflect.set(candidate.npcs[0].household, 'notice', 'request');
    const state = imported(candidate), npcId = state.npcs[0].character.id, before = bytes(state);
    refuse(state, 'ANSWER_NOTICE', { npcId, choice: 'accept' }, 'BAD_PART');
    const declined = ok(state, 'ANSWER_NOTICE', { npcId, choice: 'decline' }).next;
    const expected = structuredClone(state);
    expected.npcs[0].character.relationshipToPlayer.affection = 47;
    expected.npcs[0].interaction.lastRefusedWeek = state.city.world.week;
    expected.npcs[0].character.emotions.sadness = 20;
    expected.npcs[0].household.notice = null;
    expected.city.revision += 1;
    expect(declined).toStrictEqual(expected);
    expect(bytes(state)).toBe(before);
    for (const choice of ['renew', 'release']) refuse(state, 'ANSWER_NOTICE', { npcId, choice }, 'WRONG_NOTICE');
  }
});

it('AstraP1: Order rest recovers an exhausted posted NPC exactly once', () => {
  for (const [stress, expectedStress] of [[100, 72], [85, 57]]) {
    let state = fixture();
    const npcId = state.npcs[0].character.id;
    state = ok(state, 'ASSIGN_NPC', { npcId, tileId: 'field-1' }).next;
    Object.assign(state.npcs[0].life, { stress, working: false });
    const opening = imported(state), closed = end(act(opening, 'orderRest'));
    const npc = closed.next.npcs[0];
    expect(npc.life.stress).toBe(expectedStress);
    expect(npc.life.working).toBe(true);
    expect(npc.life.history.counters.recovered).toBe(1);
    expect(npc.life.history.recent.filter(event => event.kind === 'recovered'))
      .toStrictEqual([{ week: closed.next.city.world.week, kind: 'recovered' }]);
    expect(closed.report!.npcLife).toStrictEqual({ exhausted: [], recovered: [npcId], birthdays: [] });
    expect(Object.isFrozen(closed.report!.npcLife)).toBe(true);
    expect(Object.isFrozen(closed.report!.npcLife!.recovered)).toBe(true);
    expect(npc.interaction.orderedRest).toBe(false);
    expect(npc.postTileId).toBe('field-1');
    expect(core.buildItemWeekContext(closed.next).posts['field-1'].members[0].skills).toStrictEqual(npc.character.skills);
  }
});

it('AstraP2: Talk truncates imported fractional familiarity to an integer', () => {
  const candidate = fixture();
  candidate.npcs[0].character.relationshipToPlayer.familiarity = 50.5;
  const state = imported(candidate), before = bytes(state), next = act(state, 'talk');
  expect(next.npcs[0].character.relationshipToPlayer.familiarity).toBe(53);
  expect(Number.isInteger(next.npcs[0].character.relationshipToPlayer.familiarity)).toBe(true);
  expect(next).toStrictEqual(expectedDone(state, 'talk', expected => {
    expected.npcs[0].character.relationshipToPlayer.familiarity = 53;
    expected.npcs[0].character.relationshipToPlayer.trust = 52;
  }));
  expect(bytes(state)).toBe(before);
});

it('control: an empty week already omits the interactions property entirely', () => {
  const state = fixture(), before = bytes(state), result = end(state);
  expect(Object.hasOwn(result.report!, 'interactions')).toBe(false);
  expect(Object.keys(result.report!).includes('interactions')).toBe(false);
  expect(bytes(state)).toBe(before);
});
