import { withoutV23, withV23, withV23City } from '@haven/core/testing/npcs';
import { readFileSync, readdirSync } from 'node:fs';
import { expect, it } from 'vitest';
import * as core from '@haven/core';
import { withV20, withV20City, withoutV20, withoutV21, withV21 } from '@haven/core/testing/npcs';
import * as persistence from '../index.js';
const D1_CONDITION = {"parts":{"hand":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"mouth":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"breast":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"vagina":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null},"ass":{"wear":0,"worn":0,"permanent":false,"load":0,"careWeek":null}},"marks":[],"perfume":null,"surgeryWeek":null,"basics":{"rags":true,"bra":true,"panties":true}};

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
const E1_NTR = { lanes: [{ id: 'strangers', live: 0, core: 0 }], regulars: [], sharing: { live: 0, core: 0 },
  pleas: 0, caught: 0, lastView: null, planned: null, choice: null, discovered: [], confrontations: [],
  letGo: false, boundaries: {}, lastTier: 'pure', strayed: false , lastSceneWeek: null, doorstep: null };
function earlierBody(counters: Record<string, number>) {
  const body: Record<string, { acts: { earlier: Record<string, number> }; how: { together: number; cheating: number; shared: number } }> = {};
  for (const part of ['hand', 'mouth', 'breast', 'vagina', 'ass']) {
    const strangers = counters['sex.' + part + '.outsider'] ?? 0;
    const player = Object.hasOwn(counters, 'withPlayer.' + part) ? counters['withPlayer.' + part] : counters['sex.' + part + '.player'] ?? 0;
    if (strangers > 0 || player > 0) body[part] = { acts: { earlier: { ...(strangers > 0 ? { strangers } : {}), ...(player > 0 ? { player } : {}) } },
      how: { together: player, cheating: strangers, shared: 0 } };
  }
  return body;
}
const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
const root = new URL('./fixtures/', import.meta.url);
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
  for (const npc of next.npcs) Object.assign(npc, { ntr: structuredClone(E1_NTR), body: earlierBody(npc.life.history.counters), condition: structuredClone(D1_CONDITION) });
  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() } as Session)));
}
function restoreV15(next: core.CharacterLifeSessionState): string {
  return JSON.stringify(v15(next));
}
function exportText(state: unknown): string {
  const encoded = persistence.serializeCharacterLifeSave(state);
  expect(encoded.success, 'Complete current fixture must serialize').toBe(true);
  if (!encoded.success) throw Error(encoded.error.message);
  return encoded.text;
}
it('upgrades each v15 fixture to v17 with only version and appended interaction fields', () => {
  const names = readdirSync(new URL('society-v15/', root)).sort();
  expect(names).toStrictEqual(['life-5-weeks.json', 'life-crime-death.json', 'life-crime-raid.json', 'life-crime-robbery.json', 'life-crime-wound.json', 'life-demand-card.json', 'life-laws.json', 'life-new-game.json', 'life-rebellion-last-week.json', 'new-game.json']);
  for (const name of names.filter(file => file.startsWith('life-'))) {
    const bytes = source(name), old = parse(bytes), before = JSON.stringify(old.state);
    const decoded = persistence.deserializeCharacterLifeSave(bytes);
    expect(decoded.success, name).toBe(true); if (!decoded.success) throw Error(decoded.error.message);
    expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-24');
    const expected = expectedV17(old.state);
    expect(decoded.state).toStrictEqual(expected);
    expect(Object.keys(decoded.state.player)).toStrictEqual(['character', 'profile', 'purse', 'needs', 'actions', 'road', 'prints', 'scene', 'wander']);
    const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-24', state: expected });
    expect(exportText(decoded.state)).toBe(wanted);
    const shelf = `,"drugShelf":${JSON.stringify(expected.city.society!.items.drugShelf)}`;
    const oldFields = JSON.stringify({ ...old, cityRulesetId: 'tile-society-24', state: withoutV23(withoutV21(structuredClone(expected))) });
    expect(Buffer.byteLength(oldFields, 'utf8') - Buffer.byteLength(bytes, 'utf8') - shelf.length).toBe(101);
    expect(restoreV15(decoded.state)).toBe(before);
    expect(JSON.stringify(old.state)).toBe(before); expect(source(name)).toBe(bytes);
    const rows = persistence.sessionToRecords('v15', old.state), rowsBefore = JSON.stringify(rows);
    expect(persistence.recordsToSession(rows)).toStrictEqual(expected);
    expect(JSON.stringify(rows)).toBe(rowsBefore);
  }
  const cityOnly = JSON.parse(source('new-game.json')) as { state: core.TileTrialState };
  const oldWorld = { city: cityOnly.state, outside: parse(source('life-new-game.json')).state.outside };
  const worldText = JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-15', state: oldWorld });
  const world = persistence.deserializeWorldSessionSave(worldText);
  expect(world.success).toBe(true); if (!world.success) throw Error(world.error.message);
  expect(world.state).toStrictEqual({ ...oldWorld, city: withV23City(withV20City({ ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-24' } })) });
  expect(Object.keys(world.state)).toStrictEqual(['city', 'outside']);
  expect(JSON.stringify(oldWorld)).toBe(JSON.stringify({ city: cityOnly.state, outside: parse(source('life-new-game.json')).state.outside }));
});

it('preserves a trained Player and reserves exactly one point when upgrading v15', () => {
  const upgrade = upgrader(), old = parse(source('life-5-weeks.json')).state;
  old.city.tiles.find(tile => tile.building?.typeId === 'mansion')!.building!.level = 2;
  old.city.society!.mansion.rooms.push({ id: 'room-3', typeId: 'training-yard', level: 1, furniture: [] });
  old.city.society!.mansion.nextRoomSeq = 4; old.player.needs.trainingSkill = 'management';
  const before = JSON.stringify(old), actual = upgrade(old, 6);
  expect(actual).toStrictEqual(expectedV17(old));
  expect(Reflect.get(actual!.player, 'actions')).toStrictEqual({ week: 6, entries: [{ seq: 0, action: 'training', npcId: null, outcome: 'done' }], pending: null });
  const left: unknown = Reflect.get(core, 'actionPointsLeft');
  expect(typeof left, 'Missing core export actionPointsLeft').toBe('function');
  expect((left as (s: unknown) => number)(actual)).toBe(4);
  expect(JSON.stringify(old)).toBe(before); expect(restoreV15(actual!)).toBe(before);
  const decoded = persistence.deserializeCharacterLifeSave(envelope(old, 15));
  expect(decoded).toStrictEqual({ success: true, state: actual });
});

it('control: reading a supported v15 source never rewrites its fixture file', () => {
  const before = source('life-new-game.json');
  expect(persistence.deserializeCharacterLifeSave(before).success).toBe(true);
  expect(source('life-new-game.json')).toBe(before);
});

it('control: pre-v14 portable saves remain refused with the complete old-version diagnostic', () => {
  const before = source('life-new-game.json', 13);
  expect(persistence.deserializeCharacterLifeSave(before)).toStrictEqual(OLD);
  expect(source('life-new-game.json', 13)).toBe(before);
});
