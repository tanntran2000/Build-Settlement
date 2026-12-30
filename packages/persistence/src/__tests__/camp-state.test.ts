import { describe, expect, it } from 'vitest';
import * as core from '@haven/core';
import { NPC_TEST_KEYS, withNpcs, withoutV23 } from '@haven/core/testing/npcs';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '../character-life-save.js';
import { recordsToSession, sessionToRecords } from '../session-records.js';

function made() {
  const result = core.createCharacterLifeSession(42, { ...core.DEFAULT_PLAYER_DRAFT, currentName: 'Camp Keeper' });
  if (!result.success) throw Error(result.error.message);
  return result.value;
}
function api(name: string) {
  const fn = Reflect.get(core, name);
  expect(fn, name).toBeTypeOf('function');
  return fn;
}
function old(state: core.CharacterLifeSessionState) {
  const copy = structuredClone(state);
  Reflect.deleteProperty(copy, 'camp');
  for (const npc of copy.npcs) Reflect.deleteProperty(npc, 'raiders');
  Reflect.set(copy.city.society!, 'rulesetId', 'tile-society-23');
  return copy;
}
function text(state: unknown, version = 'tile-society-23') {
  return JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: version, state });
}
function held() {
  const state = withNpcs(made(), NPC_TEST_KEYS);
  const npc = state.npcs.shift()!, profile = state.profiles.shift()!;
  Reflect.set(npc, 'raiders', api('emptyRaiders')());
  npc.ntr.lanes.push({ id: 'leader', live: 0, core: 0 });
  const camp = api('emptyCamp')();
  camp.leader = { name: 'Aldric', week: 1 };
  camp.held.push({ npc, profile, bonds: [], week: 1, mistreated: 0, joined: false });
  Reflect.set(state, 'camp', camp);
  return state;
}

describe('G1.1 camp boundary', () => {
  it.each([22,23])('refuses a camp action smuggled into a v%i log', version => {
    const state = old(withNpcs(made(), NPC_TEST_KEYS));
    state.player.actions.entries = [{seq:0,action:'campGuard',npcId:state.npcs[0].character.id,outcome:'done'}];
    if (version === 22) withoutV23(state);
    Reflect.set(state.city.society!,'rulesetId','tile-society-' + version);
    const source = text(state,'tile-society-' + version);
    expect(deserializeCharacterLifeSave(source)).toMatchObject({success:false,error:{code:'INCOMPATIBLE_SAVE'}});
    expect(text(state,'tile-society-' + version)).toBe(source);
  });
  it('checks camp data with a file#path diagnostic', () => {
    const validate = api('validateNpcCamp'), data = structuredClone(Reflect.get(core, 'NPC_CAMP'));
    expect(validate(data)).toEqual(data);
    data.kidnap.fromWeek = 0;
    expect(() => validate(data)).toThrow('npc-camp.json#kidnap.fromWeek: expected integer > 0');
  });
  it('adds ruleset 24 and appends empty camp and raiders on a 100-NPC v23 load', () => {
    const state = made();
    state.city.tiles.find(t => t.id === 'estate-2')!.building!.level = 2;
    state.city.tiles.find(t => t.id === 'house-1')!.building = { typeId: 'retainers-hall', level: 2, workers: 0, enabled: true };
    for (let i = 0; i < 100; i++) {
      const { npc, profile } = core.generateNpc(42, 1, 'guild', i % 4);
      npc.character.id = profile.id = 'resident-' + i;
      npc.character.name = 'Resident ' + i;
      npc.household.home = i < 50 ? 'estate-2' : 'house-1';
      state.npcs.push(npc); state.profiles.push(profile);
    }
    const source = text(old(state)), result = deserializeCharacterLifeSave(source);
    expect(result.success).toBe(true);
    if (!result.success) throw Error(result.error.message);
    expect(result.state.city.society!.rulesetId).toBe('tile-society-24');
    expect(Reflect.get(result.state, 'camp')).toEqual(api('emptyCamp')());
    expect(result.state.npcs.every(n => Reflect.get(n, 'raiders') === null)).toBe(true);
    expect(Object.keys(result.state).at(-1)).toBe('camp');
    expect(Object.keys(result.state.npcs[0]).at(-1)).toBe('raiders');
    expect(text(old(result.state))).toBe(source);
  });
  it.each(['camp', 'raiders'])('refuses a v23 own %s without changing source', key => {
    const state = old(withNpcs(made(), NPC_TEST_KEYS));
    Reflect.set(key === 'camp' ? state : state.npcs[0], key, null);
    const source = text(state), before = JSON.stringify(state);
    expect(deserializeCharacterLifeSave(source)).toMatchObject({ success: false, error: { code: 'INCOMPATIBLE_SAVE' } });
    expect(JSON.stringify(state)).toBe(before);
    expect(source).toBe(text(state));
  });
  it('keeps a held market identity provable through both save boundaries', () => {
    const state = held();
    expect(core.isCharacterLifeSessionState(state)).toBe(true);
    const saved = serializeCharacterLifeSave(state);
    expect(saved.success).toBe(true);
    if (!saved.success) throw Error(saved.error.message);
    expect(deserializeCharacterLifeSave(saved.text)).toEqual({ success: true, state });
    expect(recordsToSession(sessionToRecords('camp', state))).toEqual(state);
  });
  it.each(['duplicate', 'profile', 'three-held', 'scouting', 'sent'])('refuses malformed %s', defect => {
    const state = held(), camp = Reflect.get(state, 'camp');
    if (defect === 'duplicate') { state.npcs.push(camp.held[0].npc); state.profiles.push(camp.held[0].profile); }
    if (defect === 'profile') Reflect.deleteProperty(camp.held[0], 'profile');
    if (defect === 'three-held') for(let i=0;i<2;i++) camp.held.push({ npc: state.npcs.shift()!, profile: state.profiles.shift()!, bonds: [], week: 1, mistreated: 0, joined: false });
    if (defect === 'scouting') Reflect.set(camp, 'scouting', 4);
    if (defect === 'sent') camp.answer = { kind: 'attack', guards: 1, soldiers: 0, npcId: null, sell: [] };
    const source = text(state, 'tile-society-24');
    expect(deserializeCharacterLifeSave(source)).toMatchObject({ success: false, error: { code: 'INVALID_SAVE_STATE' } });
    expect(source).toBe(text(state, 'tile-society-24'));
  });
  it.each([
    ['hold', 101], ['haunted', 1], ['homeWeek', -1], ['inside', 1], ['patient', 2],
    ['healed', 6], ['scars', 4], ['wornOutUntil', -1],
  ])('rejects a damaged raiders.%s field at the file boundary', (field, value) => {
    const state = held(), camp = Reflect.get(state, 'camp');
    Reflect.set(camp.held[0].npc.raiders!, field, value);
    expect(deserializeCharacterLifeSave(text(state, 'tile-society-24'))).toMatchObject({ success: false, error: { code: 'INVALID_SAVE_STATE' } });
  });
});
