import { readFileSync, readdirSync } from 'node:fs';
import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
import { expect, it } from 'vitest';
import { bodyFromCounters, createCharacterLifeSession, DEFAULT_PLAYER_DRAFT, isCharacterLifeSessionState, type WorldNpc } from '@haven/core';
import { executeCharacterLifeCommand } from '@haven/simulation';
import { deserializeCharacterLifeSave, serializeCharacterLifeSave } from '../character-life-save.js';
import { sessionToRecords, recordsToSession, StoreRecordError } from '../session-records.js';
import { createMemoryGameStore } from '../memory-store.js';
const root = new URL('./fixtures/', import.meta.url);
for (const version of readdirSync(root)) {
  for (const file of readdirSync(new URL(`${version}/`, root)).filter(f => f.startsWith('life-'))) {
    it(`round trips fixture ${version}/${file}`, () => {
      const s = JSON.parse(readFileSync(new URL(`${version}/${file}`, root), 'utf8')).state;
      const before = serializeCharacterLifeSave(s);
      const decoded = recordsToSession(sessionToRecords('main', s));
      const after = serializeCharacterLifeSave(decoded);
      if (version === 'society-v14' || version === 'society-v15' || version === 'society-v16' || version === 'society-v17' || version === 'society-v18' || version === 'society-v19' || version === 'society-v20' || version === 'society-v21' || version === 'society-v22' || version === 'society-v23') {
        const upgraded = deserializeCharacterLifeSave(readFileSync(new URL(version + '/' + file, root), 'utf8'));
        expect(before.success).toBe(false);
        expect(upgraded.success).toBe(true);
        if (!upgraded.success) throw Error(upgraded.error.message);
        expect(decoded).toStrictEqual(upgraded.state);
        expect(after).toEqual(serializeCharacterLifeSave(upgraded.state));
        expect(serializeCharacterLifeSave(recordsToSession(sessionToRecords('main', decoded)))).toEqual(after);
        return;
      }
      if (version === 'society-v24') {
        expect(before.success).toBe(true); expect(after.success).toBe(true);
        if (!before.success || !after.success) throw Error('Current fixture must serialize successfully');
        expect(after.text).toBe(before.text);
      } else {
        expect(decoded).toEqual(s);
        expect(before).toEqual({ success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } });
      }
      expect(after).toEqual(before);
    });
  }
}

it('rebuilds detached v11 item rows for refusal while preserving every stored row', () => {
  const bytes = readFileSync(new URL('society-v11/life-new-game.json', root), 'utf8');
  const state = JSON.parse(bytes).state;
  const npcId = state.npcs[0].character.id;
  state.city.society.items.nextItemId = 2;
  state.city.society.items.equipped[npcId] = { necklace: { id: 1, defId: 'rare-necklace' } };
  const staged = structuredClone(state);
  staged.city.society.rulesetId = 'tile-society-15';
  const rows = sessionToRecords('main', staged);
  const meta = rows.find(row => row.table === 'meta')!.value as { rulesetId: string };
  const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string } };
  meta.rulesetId = state.city.society.rulesetId;
  city.society.rulesetId = state.city.society.rulesetId;
  const before = structuredClone(rows);
  expect(rows.filter(row => row.table === 'items')).toStrictEqual([
    { slotId: 'main', id: 'item:1', table: 'items', schemaVersion: 1, value: { defId: 'rare-necklace', place: 'equipped:' + npcId + ':necklace' } },
  ]);
  const decoded = recordsToSession(rows);
  expect(decoded).toStrictEqual(state);
  expect(serializeCharacterLifeSave(decoded)).toStrictEqual({
    success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' },
  });
  expect(rows).toStrictEqual(before);
  expect(readFileSync(new URL('society-v11/life-new-game.json', root), 'utf8')).toBe(bytes);
});
it('rebuilds v12 detached rows with household NPCs and refuses the checkpoint without altering rows', () => {
  const current = session();
  const npcId = current.npcs[0].character.id;
  current.city.society!.items.nextItemId = 2;
  current.city.society!.items.equipped[npcId] = { necklace: { id: 1, defId: 'rare-necklace' } };
  const rows = sessionToRecords('main', current).filter(row => !(row.table === 'world' && (row.id === 'bonds' || row.id === 'camp')));
  const meta = rows.find(row => row.table === 'meta')!.value as { rulesetId: string };
  const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string; items: object; acquisition?: unknown; difficulty?: unknown; mansion?: unknown } };
  Reflect.deleteProperty(city.society.items, 'drugShelf');
  meta.rulesetId = 'tile-society-12';
  city.society.rulesetId = 'tile-society-12';
  delete city.society.acquisition;
  delete city.society.difficulty;
  delete city.society.mansion;
  Reflect.deleteProperty(city.society, 'garrison');
  const playerRow = rows.find(row => row.table === 'characters' && row.id === 'player')!.value as { player: { purse?: unknown; needs?: unknown; actions?: unknown; road?: unknown; prints?: unknown; scene?: unknown } };
  Reflect.deleteProperty(playerRow.player, 'wander');
  const { purse, needs, actions, road, prints, scene, ...historicalPlayer } = playerRow.player;
  playerRow.player = historicalPlayer;
  const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, ntr, body, condition, postLead, raiders, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; });
  const npcRows = rows.filter(row => row.table === 'characters' && row.id !== 'player');
  npcRows.forEach((row, index) => { (row.value as { npc: unknown }).npc = historicalNpcs[index]; });
  const before = structuredClone(rows);
  const decoded = recordsToSession(rows);
  expect(decoded.npcs).toStrictEqual(historicalNpcs);
  expect(decoded.city.society!.items.equipped).toStrictEqual(current.city.society!.items.equipped);
  expect(Object.hasOwn(decoded.city.society!, 'acquisition')).toBe(false);
  expect(serializeCharacterLifeSave(decoded)).toStrictEqual({
    success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' },
  });
  expect(rows).toStrictEqual(before);
});
const newGame = () => { const r = createCharacterLifeSession(0, { ...structuredClone(DEFAULT_PLAYER_DRAFT), currentName: 'Ana' }); if (!r.success) throw Error(r.error.message); return r.value; };
const session = () => withNpcs(newGame(), NPC_TEST_KEYS);
it('New Game writes only the Player character record', () => expect(sessionToRecords('main', newGame()).filter(r => r.table === 'characters').map(r => r.id)).toEqual(['player']));
it('Player and 3 owned NPCs give 4 character records', () => expect(sessionToRecords('main', session()).filter(r => r.table === 'characters')).toHaveLength(4));
it('corrupt character identifies the offending record', () => {
  const rows = sessionToRecords('main', session()); const npc = rows.find(r => r.id === 'npc_w1_guild_0')!; npc.value = null;
  try { recordsToSession(rows); throw Error('Expected invalid record rejection'); } catch (e) { expect(e).toBeInstanceOf(StoreRecordError); expect((e as StoreRecordError).ref).toBe('characters:npc_w1_guild_0'); }
});

function expectRecordRef(rows: ReturnType<typeof sessionToRecords>,ref: string) {
  let error: unknown;
  try { recordsToSession(rows); } catch (caught) { error = caught; }
  expect(error).toBeInstanceOf(StoreRecordError);
  expect((error as StoreRecordError).ref).toBe(ref);
}
it.each(['rulesetId','revision','phase'] as const)('fix1 F4: inconsistent meta %s identifies meta:session',field=>{
  const rows=sessionToRecords('main',session()),meta=rows.find(r=>r.table==='meta')!.value as Record<string,unknown>;
  meta[field]=field==='rulesetId'?'tile-society-06':field==='revision'?1:'report';
  expectRecordRef(rows,'meta:session');
});
it.each(['object shape','invalid inventory'] as const)('fix1 F4: malformed city %s identifies city:city',kind=>{
  const rows=sessionToRecords('main',session()),city=rows.find(r=>r.table==='city')!;
  if(kind==='object shape')city.value={};
  else {const value=city.value as ReturnType<typeof session>['city'];value.world.settlements[value.world.activeSettlementId!].inventory.gold=-1;}
  expectRecordRef(rows,'city:city');
});
it.each(['object shape','invalid actors'] as const)('fix1 F4: malformed world %s identifies world:outside',kind=>{
  const rows=sessionToRecords('main',session()),world=rows.find(r=>r.table==='world')!;
  if(kind==='object shape')world.value={};else (world.value as ReturnType<typeof session>['outside']).actors=['unknown'];
  expectRecordRef(rows,'world:outside');
});

it.each(['npc','player','npc profile','player record profile','player embedded profile'] as const)('fix2 F2: malformed %s identifies its character record',kind=>{
 const rows=sessionToRecords('main',session()),npc=kind==='npc'||kind==='npc profile',id=npc?'npc_w1_guild_0':'player';
 const value=rows.find(r=>r.table==='characters'&&r.id===id)!.value as Record<string,unknown>;
 if(kind==='npc')value.npc={character:{id}};
 else if(kind==='player')value.player={character:{id}};
 else if(kind==='player embedded profile')(value.player as {profile:unknown}).profile={id};
 else value.profile={id};
 expectRecordRef(rows,npc?'characters:npc_w1_guild_0':'characters:player');
});

function c15StoredSession(part: 'hand' | 'mouth') {
  const state = session(), npc = state.npcs[0];
  Object.assign(npc.character.relationshipToPlayer, { affection: 80, attraction: 80 });
  npc.ntr.planned = { week: state.city.world.week, kind: 'harassment', laneId: 'strangers', venue: 'post', part, absent: false };
  npc.ntr.choice = 'peek'; npc.life.history.counters = { 'withPlayer.hand': 2, 'sex.mouth.outsider': 3 };
  npc.body = bodyFromCounters(npc.life.history.counters);
  const compatible = structuredClone(state); compatible.npcs[0].ntr.planned!.part = 'mouth';
  expect(isCharacterLifeSessionState(compatible), 'C15 otherwise valid stored fixture').toBe(true);
  return state;
}
function freezeRecords(value: unknown): void {
  if (value === null || typeof value !== 'object') return;
  for (const child of Object.values(value)) freezeRecords(child);
  Object.freeze(value);
}
it.each(['hand', 'mouth'] as const)('C15_F2 stored main slot loads harassment part %s without rewriting source rows', async part => {
  const state = c15StoredSession(part), rows = sessionToRecords('main', state), before = structuredClone(rows), bytes = JSON.stringify(rows);
  const store = createMemoryGameStore(); await store.replaceSlot('main', rows);
  const stored = (await store.read('main'))!; expect(stored).toStrictEqual(before); freezeRecords(stored);
  let restored: ReturnType<typeof recordsToSession> | undefined, failure: unknown;
  try { restored = recordsToSession(stored); } catch (error) { failure = error; }
  expect(stored).toStrictEqual(before); expect(JSON.stringify(stored)).toBe(bytes);
  expect(await store.read('main')).toStrictEqual(before);
  expect(failure, 'C15_F2 target: otherwise valid incompatible stored plan loads through recordsToSession').toBe(undefined);
  if (!restored) throw Error('Stored checkpoint did not return a session.');
  const expected = structuredClone(state);
  if (part === 'hand') { expected.npcs[0].ntr.planned = null; expected.npcs[0].ntr.choice = null; }
  expect(restored).toStrictEqual(expected); expect(isCharacterLifeSessionState(restored)).toBe(true);
  if (part === 'hand') {
    const result = executeCharacterLifeCommand(restored,
      { type: 'END_WEEK', expectedRevision: restored.city.revision, expectedWeek: restored.city.world.week });
    expect(result.success).toBe(true); if (!result.success) throw Error(result.error.message);
    expect(result.next.city.world.week).toBe(state.city.world.week + 1);
    expect(result.next.npcs[0].body).toStrictEqual(state.npcs[0].body);
    expect(restored).toStrictEqual(expected);
  }
  expect(rows).toStrictEqual(before); expect(JSON.stringify(rows)).toBe(bytes); expect(await store.read('main')).toStrictEqual(before);
});
it('C15_F2_CONTROL incompatible stored plan with a second malformed field still rejects unchanged rows', async () => {
  const state = c15StoredSession('hand'), rows = sessionToRecords('main', state), npcId = state.npcs[0].character.id;
  (rows.find(row => row.table === 'characters' && row.id === npcId)!.value as { npc: WorldNpc }).npc.ntr.caught = 4;
  const before = structuredClone(rows), bytes = JSON.stringify(rows), store = createMemoryGameStore();
  await store.replaceSlot('main', rows); const stored = (await store.read('main'))!; freezeRecords(stored);
  let failure: unknown;
  try { recordsToSession(stored); } catch (error) { failure = error; }
  expect(failure).toBeInstanceOf(StoreRecordError);
  const error = failure as StoreRecordError;
  expect({ name: error.name, message: error.message, ref: error.ref }).toStrictEqual({ name: 'StoreRecordError',
    message: 'Invalid store record: characters:' + npcId, ref: 'characters:' + npcId });
  expect(stored).toStrictEqual(before); expect(JSON.stringify(stored)).toBe(bytes);
  expect(rows).toStrictEqual(before); expect(await store.read('main')).toStrictEqual(before);
});
