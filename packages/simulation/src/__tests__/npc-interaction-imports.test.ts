import { withoutV23, withV23 } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { withNpcs, withV20, withoutV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '@haven/persistence';
import { deserializeCharacterLifeSave, recordsToSession, serializeCharacterLifeSave, sessionToRecords, StoreRecordError } from '@haven/persistence';
import { market, populate, succeeded, town } from './acquisition-fixture.js';

interface Entry { seq: number; action: core.LogAction; npcId: string | null; outcome: core.ActionOutcome }
interface ActionLog { week: number; entries: Entry[]; pending: { seq: number; npcId: string; action: 'date' | 'intimacy'; part: core.SexPart | null } | null }
interface Interaction { weeksNeglected: number; consentLocked: boolean; forcedThisTerm: number; orderedRest: boolean; lastActionWeek: Record<string, number>; lastRefusedWeek: number | null }
type Session = Omit<core.CharacterLifeSessionState, 'player' | 'npcs'> & {
  player: core.PlayerCharacter & { actions: ActionLog };
  npcs: (core.WorldNpc & { interaction: Interaction })[];
};
type Upgrade = (raw: unknown, week: number) => core.CharacterLifeSessionState | null;
interface Envelope { format: string; schemaVersion: number; cityRulesetId: string; state: Session }
const EMPTY = { weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {}, lastRefusedWeek: null , tsundere: false, noticed: null };
const EMPTY_INTERACTION = EMPTY;
const INVALID = { success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } };
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
const root = new URL('../../../persistence/src/__tests__/fixtures/', import.meta.url);
const source = (name: string, version = 15) => readFileSync(new URL(`society-v${version}/${name}`, root), 'utf8');
const parse = (text: string) => JSON.parse(text) as Envelope;
const envelope = (state: core.CharacterLifeSessionState, version: number) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: `tile-society-${version}`, state });

function upgrader(): Upgrade {
  const value: unknown = Reflect.get(persistence, 'upgradeV15Session');
  expect(typeof value, 'Missing persistence export upgradeV15Session').toBe('function');
  return value as Upgrade;
}
function v15(state: core.CharacterLifeSessionState): Session {
  const old = withoutV20(withoutV23(withoutV21(structuredClone(state)))) as Session;
  (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-15';
  Reflect.deleteProperty(old.player, 'actions'); Reflect.deleteProperty(old.player, 'road'); Reflect.deleteProperty(old, 'bonds');
  for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key); }
  return withoutV23(withoutV21(old));
}
function expectedV17(old: core.CharacterLifeSessionState): Session {
  const next = structuredClone(old) as Session, week = next.city.world.week;
  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');
  next.player.actions = { week, entries: next.player.needs.trainingSkill ? [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }] : [], pending: null }; Reflect.set(next.player, 'road', { light: 0, dark: 0, trait: null });
  for (const npc of next.npcs) { npc.interaction = structuredClone(EMPTY); Reflect.set(npc, 'intent', null); Reflect.set(npc, 'arc', { stage: 0, stageWeek: week, road: null }); const random = core.npcLifeRandom(next.city.world.worldMetadata.worldSeed, npc.character.id + ':secret'); const id = random() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(random() * 4)] : null; Reflect.set(npc, 'secret', id === null ? null : { id, sinceWeek: week, revealed: false, answer: null }); }
  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() } as Session)));
}
function exportText(state: unknown): string {
  const encoded = persistence.serializeCharacterLifeSave(state);
  expect(encoded.success, 'Complete current fixture must serialize').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  return encoded.text;
}
function occupiedV14(level: number, residents: number) {
  const state = town(); state.city.world.week = 35;
  state.city.tiles.find(tile => tile.id === 'estate-2')!.building!.level = 2;
  const full = withNpcs(state, Array.from({ length: residents + 1 }, (_, index) => ({ week: index + 1, source: 'guild' as const, slot: 0 })));
  full.city.tiles.find(tile => tile.id === 'estate-1')!.building!.level = level;
  const old = v15(full); old.player.purse.moneyMilli = 4567;
  old.npcs.reverse(); old.profiles.reverse();
  old.npcs.forEach((npc, index) => {
    npc.household.home = index === 0 ? 'estate-2' : 'estate-1';
    for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
  });
  Reflect.deleteProperty(old.player, 'needs'); Reflect.deleteProperty(old.city.society!, 'mansion');
  (old.city.society! as { rulesetId: string }).rulesetId = 'tile-society-14';
  return withoutV23(withoutV21(old));
}

const INVALID_SAVE = INVALID;

function saved(state: core.CharacterLifeSessionState): string {
  const result = serializeCharacterLifeSave(state);
  expect(result.success, 'Fixture must export through the real codec').toBe(true);
  if (!result.success) throw Error(result.error.message);
  return result.text;
}

it('allows request for every current status but rejects slave renewal through real imports', () => {
  const slave = core.generateNpc(42, 1, 'slave-market', 0).npc.household;
  expect(core.isNpcHousehold({ ...slave, notice: 'request' }), 'Current slave request notice is valid').toBe(true);
  for (const status of ['slave', 'servant', 'lifelong'] as const) {
    const source = status === 'slave' ? 'slave-market' : 'guild';
    const state = succeeded(market(), 'BUY_NPC', { source, slot: 0, homeTileId: 'estate-2' }).next;
    if (status === 'lifelong') { state.npcs[0].household.status = status; state.npcs[0].household.contract = null; }
    const text = saved(state), original = JSON.stringify(state);
    for (const notice of [null, 'request', 'renewal', 'lifelong']) {
      const candidate = structuredClone(state); Reflect.set(candidate.npcs[0].household, 'notice', notice);
      const valid = notice === null || notice === 'request' || status === 'servant';
      expect(core.isNpcHousehold(candidate.npcs[0].household)).toBe(valid);
      const envelope = JSON.parse(text); envelope.state = candidate;
      const decoded = deserializeCharacterLifeSave(JSON.stringify(envelope));
      if (valid) expect(decoded).toStrictEqual({ success: true, state: candidate });
      else {
        expect(decoded).toStrictEqual(INVALID_SAVE);
        const rows = sessionToRecords('notice', candidate), before = JSON.stringify(rows);
        let error: unknown; try { recordsToSession(rows); } catch (caught) { error = caught; }
        expect(error).toBeInstanceOf(StoreRecordError);
        expect((error as StoreRecordError).ref).toBe(`characters:${candidate.npcs[0].character.id}`);
        expect(JSON.stringify(rows)).toBe(before);
      }
      const { room, role, training, ...historical } = candidate.npcs[0].household;
      expect([room, role, training]).toStrictEqual([null, null, null]);
      if (notice === 'request') expect(core.isHistoricalNpcHousehold(historical)).toBe(false);
    }
    expect(JSON.stringify(state)).toBe(original);
  }
});

it('control: the real codec already rejects a slave renewal without changing stored bytes', () => {
  const state = succeeded(market(), 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-2' }).next;
  const text = saved(state), before = JSON.stringify(state), envelope = JSON.parse(text);
  envelope.state.npcs[0].household.notice = 'renewal';
  expect(deserializeCharacterLifeSave(JSON.stringify(envelope))).toStrictEqual(INVALID_SAVE);
  expect(saved(state)).toBe(text); expect(JSON.stringify(state)).toBe(before);
});
it('chains v14 Mansion conversion into v15 interaction conversion for portable and detached saves', () => {
  for (const name of readdirSync(new URL('society-v14/', root)).filter(file => file.startsWith('life-'))) {
    const bytes = source(name, 14), old = parse(bytes).state;
    const decoded = persistence.deserializeCharacterLifeSave(bytes);
    expect(decoded.success, name).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-24');
    expect(decoded.state.player.needs.graceEndsWeek).toBe(old.city.world.week + 8);
    expect(Reflect.get(decoded.state.player, 'actions')).toStrictEqual({ week: old.city.world.week, entries: [], pending: null });
    const rows = persistence.sessionToRecords('v14', old), before = JSON.stringify(rows);
    expect(persistence.recordsToSession(rows)).toStrictEqual(decoded.state);
    expect(JSON.stringify(rows)).toBe(before); expect(source(name, 14)).toBe(bytes);
  }
  for (const [level, residents, counts] of [[1, 3, [3]], [3, 30, [10, 10, 4, 4, 2]]] as const) {
    const old = occupiedV14(level, residents), before = JSON.stringify(old);
    const actual = persistence.upgradeV14Session(old, 35) as Session | null;
    expect(actual).not.toBeNull(); if (!actual) throw Error('Occupied v14 source must upgrade');
    expect(actual.city.society!.rulesetId).toBe('tile-society-24');
    expect(actual.city.society!.mansion.rooms.slice(2).map(room => actual.npcs.filter(npc => npc.household.room === room.id).length)).toStrictEqual(counts);
    expect(actual.npcs[0].household.room).toBeNull();
    for (const npc of actual.npcs) {
      expect(npc.interaction).toStrictEqual({ ...EMPTY, tsundere: core.drawTsundere(actual.city.world.worldMetadata.worldSeed, npc.character.id) });
      expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']);
    }
    expect(actual.player.actions).toStrictEqual({ week: 35, entries: [], pending: null });
    const restored = v15(actual); (restored.city.society! as { rulesetId: string }).rulesetId = 'tile-society-14';
    Reflect.deleteProperty(restored.city.society!, 'mansion'); Reflect.deleteProperty(restored.player, 'needs');
    for (const npc of restored.npcs) for (const key of ['room', 'role', 'training']) Reflect.deleteProperty(npc.household, key);
    expect(JSON.stringify(restored)).toBe(before); expect(JSON.stringify(old)).toBe(before);
    expect(persistence.recordsToSession(persistence.sessionToRecords('occupied', old))).toStrictEqual(actual);
  }
  const broken = parse(source('life-new-game.json', 14)).state; broken.player.purse.moneyMilli = -1;
  const brokenBefore = JSON.stringify(broken);
  expect(persistence.deserializeCharacterLifeSave(envelope(broken, 14))).toStrictEqual(OLD);
  expect(JSON.stringify(broken)).toBe(brokenBefore);
});

it('refuses forged v15 fields and invalid current logs without repairing or refilling', () => {
  const current = expectedV17(parse(source('life-new-game.json')).state);
  const entries: Entry[] = Array.from({ length: 5 }, (_, seq) => ({ seq, action: 'training', npcId: null, outcome: 'done' }));
  for (const log of [
    { week: 1, entries: [...entries, { ...entries[0], seq: 5 }], pending: null },
    { week: 1, entries: [{ ...entries[0], seq: 0 }, { ...entries[0], seq: 2 }], pending: null },
    { week: 1, entries: [entries[0]], pending: { seq: 0, npcId: 'npc_w1_guild_0', action: 'date', part: null } },
  ]) {
    const candidate = structuredClone(current); candidate.player.actions = log as core.PlayerActionLog;
    const bytes = envelope(candidate, 24), before = JSON.stringify(candidate);
    expect(persistence.deserializeCharacterLifeSave(bytes)).toStrictEqual(INVALID);
    expect(JSON.stringify(candidate)).toBe(before);
    const rows = persistence.sessionToRecords('invalid-log', candidate), rowBytes = JSON.stringify(rows);
    let error: unknown; try { persistence.recordsToSession(rows); } catch (caught) { error = caught; }
    expect(error).toBeInstanceOf(persistence.StoreRecordError);
    expect((error as persistence.StoreRecordError).ref).toBe('characters:player');
    expect(JSON.stringify(rows)).toBe(rowBytes);
  }
  const upgrade = upgrader();
  const owned = v15(succeeded(market(), 'BUY_NPC', { source: 'slave-market', slot: 0, homeTileId: 'estate-2' }).next);
  for (const mutate of [
    (s: Session) => { s.player.actions = { week: 1, entries: [], pending: null }; },
    (s: Session) => { s.npcs[0].interaction = structuredClone(EMPTY); },
    (s: Session) => { s.npcs[0].household.notice = 'renewal'; },
    (s: Session) => { Reflect.deleteProperty(s.player, 'needs'); },
  ]) {
    const old = structuredClone(owned); mutate(old); const before = JSON.stringify(old);
    expect(upgrade(old, old.city.world.week)).toBeNull();
    expect(persistence.deserializeCharacterLifeSave(envelope(old, 15))).toStrictEqual(OLD);
    expect(JSON.stringify(old)).toBe(before);
  }
  current.player.actions = { week: 1, entries, pending: null };
  const text = exportText(current), decoded = persistence.deserializeCharacterLifeSave(text);
  expect(decoded).toStrictEqual({ success: true, state: current });
  expect(exportText(persistence.recordsToSession(persistence.sessionToRecords('spent', current)))).toBe(text);
  const left: unknown = Reflect.get(core, 'actionPointsLeft'); expect(typeof left).toBe('function');
  expect((left as (s: unknown) => number)(current)).toBe(0);
});

it('round-trips 100 NPCs with full histories and interaction state within one MiB', () => {
  for (const offers of [false, true]) {
    let state = town(); populate(state, [...Array<string>(30).fill('estate-1'), ...Array<string>(50).fill('estate-2'), ...Array<string>(20).fill('house-5')]);
    expect(Reflect.get(state.npcs[0], 'interaction'), 'Generated full-history NPC has interaction').toStrictEqual(EMPTY);
    if (offers) {
      for (const [tileId, typeId] of [['service-1', 'guild'], ['spec-2', 'auction-house'], ['slum-1', 'slave-market']]) state = succeeded(state, 'BUILD', { tileId, typeId }).next;
      expect([state.npcs.length, state.city.society!.acquisition.stock.length, state.city.society!.acquisition.lots.length]).toStrictEqual([100, 12, 2]);
    }
    const current = state as Session;
    for (const npc of current.npcs) {
      const oldNpc = withoutV23(withoutV21({ npcs: [structuredClone(npc)] })).npcs[0];
      const before = JSON.stringify(oldNpc), projected = structuredClone(oldNpc); Reflect.deleteProperty(projected, 'interaction');
      expect(Buffer.byteLength(before, 'utf8') - Buffer.byteLength(JSON.stringify(projected), 'utf8')).toBe(139);
      npc.interaction = { weeksNeglected: 12, consentLocked: false, forcedThisTerm: 2, orderedRest: false, lastActionWeek: { talk: 1, gift: 2, date: 3, intimacy: 4, praise: 5, discipline: 6, orderRest: 7 }, lastRefusedWeek: null , tsundere: false, noticed: null };
      for (const key of Object.keys(npc.life.history.counters)) npc.life.history.counters[key] = 1000;
      npc.life.history.recent = Array.from({ length: 20 }, (_, index) => ({ week: index + 1, kind: 'post-cleared' }));
    }
    current.player.actions = { week: current.city.world.week, entries: current.npcs.slice(0, 5).map((npc, seq) => ({ seq, action: 'talk', npcId: npc.character.id, outcome: 'done' })), pending: null };
    const ids = current.npcs.map(npc => npc.character.id).sort();
    const bonds: { a: string; b: string; closeness: number; rivalry: number; lovers: boolean; since: number }[] = [];
    const add = (i: number, j: number) => {
      const [a, b] = [ids[i], ids[j]].sort();
      bonds.push({ a, b, closeness: 10, rivalry: 0, lovers: false, since: 1 });
    };
    for (let i = 0; i < 100; i++) { add(i, (i + 1) % 100); add(i, (i + 2) % 100); }
    for (let i = 0; i < 50; i++) add(i, i + 50);
    bonds.sort((a, b) => a.a < b.a ? -1 : a.a > b.a ? 1 : a.b < b.b ? -1 : a.b > b.b ? 1 : 0);
    expect(bonds.length).toBe(250);
    expect(new Set(bonds.map(bond => bond.a + '|' + bond.b)).size).toBe(250);
    expect(ids.map(id => bonds.filter(bond => bond.a === id || bond.b === id).length)).toStrictEqual(Array<number>(100).fill(5));
    Reflect.set(current, 'bonds', bonds);
    const text = exportText(current);
    expect(Buffer.byteLength(text, 'utf8')).toBeLessThanOrEqual(1048576);
    const decoded = persistence.deserializeCharacterLifeSave(text);
    expect(decoded).toStrictEqual({ success: true, state: current });
    expect(exportText(persistence.recordsToSession(persistence.sessionToRecords('hundred', current)))).toBe(text);
    expect(current.npcs.map(npc => npc.life.history.recent.length)).toStrictEqual(Array<number>(100).fill(20));
  }
}, 60000);
