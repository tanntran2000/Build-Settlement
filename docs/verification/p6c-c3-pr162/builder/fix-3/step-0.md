# P6-C C3 fix-3 Step 0

Base: e82abda49006c22b8aae8a50ff0ef36e7ef86a7a
Brief/report/patches: 3a1c0c9c123f6523d4985c10dd3e8d7c9f192d68
Plan Corrections 8–9: ffaa789704605fa26d13ae4c81915d4e7f0b7696
Owner approval: “Sửa tận gốc C3”, answering the AGENTS §4 HOLD and authorizing exactly one existing assertion to change.
TUF timing authority: “Lấy TUF làm chuẩn”.

Read TASK-44 and both patches. One product path, two test paths. Added tests C3_F11/C3_F12, one import and one helper. The sole changed existing assertion is character-life-command.test.ts:328, toBe(raw) → toEqual(raw). No other assertion, expected value or existing limit changes. The new C3_F12 timeout is supplied with that new test.

## packages/simulation/src/__tests__/character-life-command.test.ts

@@ -325,7 +325,7 @@ describe('success detaches all five parts', () => {
Before 328:     expect(spy.mock.calls[0][1]).toBe(raw);
After 328:     expect(spy.mock.calls[0][1]).toEqual(raw);

## packages/simulation/src/__tests__/npc-gift-command.test.ts

@@ -7,6 +7,7 @@ import { executeGiftCommand, giftAvailability } from '../npc-gift-command.js';
After 10: import { ALL_COMMAND_TYPES, drawCommand } from './guard-bot/commands.js';

@@ -324,3 +325,25 @@ it('C3_F10 the book of last week gives way, and a new line is never the one that
After 328: // Gives every field once, by descriptor only; any second look at the same thing throws.
After 329: const once = <T,>(raw: T): T => {
After 330:   if (!raw || typeof raw !== 'object') return raw;
After 331:   const seen = new Set<unknown>(), look = <R,>(what: unknown, read: () => R): R => { if (seen.has(what)) throw Error('read twice: ' + String(what)); seen.add(what); return read(); }, never = () => { throw Error('read directly'); };
After 332:   return new Proxy(raw, { get: never, has: never, set: never, getPrototypeOf: target => look('(prototype)', () => Reflect.getPrototypeOf(target)), ownKeys: target => look('(keys)', () => Reflect.ownKeys(target)),
After 333:     getOwnPropertyDescriptor: (target, key) => look(key, () => { const field = Reflect.getOwnPropertyDescriptor(target, key); return field && 'value' in field ? { ...field, value: Array.isArray(field.value) ? field.value : once(field.value as unknown) } : field; }) });
After 334: };
After 335: it('C3_F11 a post with an open refusal stays when the command names another tile the second time', () => {
After 336:   const s = edit(clinic(), next => { her(next).postTileId = 'field-1'; tile(next, 'field-1').building = { typeId: 'farm', level: 1, workers: 2, enabled: true };
After 337:     next.player.actions = { ...core.createPlayerActionLog(next.city.world.week, false), entries: [{ seq: 0, action: 'date', npcId: id(next), outcome: 'refused' }], pending: { seq: 0, npcId: id(next), action: 'date', part: null } }; });
After 338:   const go = (tileId: string, later = tileId) => { const r = executeCharacterLifeCommand(s, new Proxy({ type: 'REPLACE', expectedRevision: s.city.revision, tileId, typeId: 'processor' }, { get: (raw, key) => key === 'tileId' ? later : Reflect.get(raw, key) }));
After 339:     return r.success ? [r.next.city.tiles.find(row => row.id === 'field-1')!.building!.typeId, r.next.city.tiles.find(row => row.id === 'plain-1')!.building!.typeId] : r.error.code; };
After 340:   expect([go('field-1'), go('field-1', 'plain-1'), go('plain-1', 'field-1'), go('plain-1')]).toStrictEqual(['REFUSAL_OPEN', 'REFUSAL_OPEN', ['farm', 'processor'], ['farm', 'processor']]);
After 341: });
After 342: it('C3_F12 no command of any type is read twice, and none answers differently for it', () => {
After 343:   const random = core.createSeededRandom(11), tried = new Set<string>(), accepted = new Set<string>(); let s = clinic(6);
After 344:   const go = (raw: unknown) => { const plain = executeCharacterLifeCommand(s, raw); expect(executeCharacterLifeCommand(s, once(raw)), JSON.stringify(raw)).toStrictEqual(plain);
After 345:     const type = (raw as { type?: string } | null)?.type; if (type) { tried.add(type); if (plain.success) accepted.add(type); } return plain; };
After 346:   for (let step = 0; step < 160; step++) { const r = go(s.city.phase === 'report' ? { type: 'NEXT_WEEK', expectedRevision: s.city.revision } : drawCommand(s, random)); if (r.success) s = r.next; }
After 347:   for (const type of ALL_COMMAND_TYPES) go({ type, expectedRevision: s.city.revision });
After 348:   expect(ALL_COMMAND_TYPES.filter(type => !tried.has(type))).toStrictEqual([]); expect([...accepted]).toEqual(expect.arrayContaining(['ASSIGN_NPC', 'BUILD', 'BUY_DRUG', 'END_WEEK', 'ENACT_LAW', 'NEXT_WEEK', 'REPLACE']));
After 349: }, 30_000);

## packages/simulation/src/character-life-command.ts

@@ -31,9 +31,10 @@ const fail = (code: string, message: string): CharacterLifeCommandResult => ({ s
Before 34:   // A command is read once, here, and its handler gets that plain copy. The older city and post commands below still get the caller's own object.
After 34:   // A command is read once, here. Every step after this line sees the same plain copy, never the caller's own object.
After 37:   if (type === 'ENACT_LAW' && Object.hasOwn(raw, 'lobby')) raw.lobby = plainFields(raw.lobby);

@@ -105,12 +106,12 @@ export function executeCharacterLifeCommand(session: unknown, command: unknown):
Before 108:         ? executeWorldNpcCommand(world, command, session.player.actions.pending.npcId)
Before 109:         : executeWorldNpcCommand(world, command))
Before 110:       : type === 'END_WEEK' ? applyWorldNpcCityCommand(world, command, context,
After 109:         ? executeWorldNpcCommand(world, raw, session.player.actions.pending.npcId)
After 110:         : executeWorldNpcCommand(world, raw))
After 111:       : type === 'END_WEEK' ? applyWorldNpcCityCommand(world, raw, context,
Before 113:       : applyWorldNpcCityCommand(world, command, undefined, 0, undefined);
After 114:       : applyWorldNpcCityCommand(world, raw, undefined, 0, undefined);

Result: every later city/post step receives the validated plain copy; the law lobby is copied once as well. C3_F11 guards a pending post; C3_F12 compares all 59 command types to their plain-command controls.
