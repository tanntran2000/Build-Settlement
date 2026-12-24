# P6-C C3 fix-2 Step 0

Base: 81539a039b4e46feca0d186ae8ed136cd3dabd7c
Brief/report/patches: 8729d278b174d1822796b3f80bd12ac063de69f8
Plan Correction 7: c886697c76d00751644519a3810bf80e55603dfd
Owner approval via TUF relay: “ok”, specifically authorizing this third fix of TASK-42 F3/F2 under AGENTS §4.

Read TASK-43 and all three findings. Only five approved product paths change. Two test paths add three tests and two import lines; no existing assertion, expected value, timeout, limit or product file list change.

## packages/core/src/domain/__tests__/canonical-state.test.ts

@@ -153,4 +153,8 @@ describe("weekly keys", () => {
After 156:   it("C3_F09 answers as main did for a key that appears late and for a list with a hole", () => {
After 157:     let turn = 0; const mark = Symbol("late"), late = new Proxy({ a: 1, [mark]: 1 }, { ownKeys: () => turn++ ? ["a", mark] : ["a"] });
After 158:     expect(hasWeeklyKeys(late, ["a"])).toBe(false); expect(hasWeeklyKeys({ a: 1 }, Array<string>(1))).toBe(true);
After 159:   });

## packages/simulation/src/__tests__/npc-gift-command.test.ts

@@ -2,7 +2,9 @@ import { afterEach, expect, it, vi } from 'vitest';
After 5: import { executeCharacterLifeCommand } from '../character-life-command.js';
After 7: import { recordNpcLifeEvent } from '../npc-life-week.js';

@@ -300,3 +302,25 @@ it('C3_F07 an open refusal cannot hold a condom that does not exist yet', () =>
After 305: it('C3_F08 the public dispatcher reads a command once, so it buys what the button showed', () => {
After 306:   const s = edit(clinic(), next => { next.player.purse.moneyMilli = 1_000; }), rich = clinic();
After 307:   const shifty = (at: S, target: Record<string, unknown>, key: string, later: unknown) => { let reads = 0; return new Proxy({ expectedRevision: at.city.revision, ...target }, { getOwnPropertyDescriptor: (raw, name) => {
After 308:     const field = Reflect.getOwnPropertyDescriptor(raw, name); return name === key && field && ++reads > 1 ? { ...field, value: later } : field; } }); };
After 309:   const water = { type: 'BUY_DRUG', tileId: SHOP, defId: 'water' };
After 310:   for (const at of [s, rich]) {
After 311:     expect(giftAvailability(at, shifty(at, water, 'defId', 'mindbreak-potion'))).toBeNull(); const r = executeCharacterLifeCommand(at, shifty(at, water, 'defId', 'mindbreak-potion'));
After 312:     expect(r.success && [items(r.next).materials.water, items(r.next).consumables, at.player.purse.moneyMilli - r.next.player.purse.moneyMilli]).toStrictEqual([1, [], core.ITEM_CATALOG.water.basePriceMilli]);
After 313:   }
After 314:   const posted = executeCharacterLifeCommand(rich, shifty(rich, { type: 'ASSIGN_NPC', npcId: id(rich), tileId: SHOP }, 'tileId', HOSPITAL)); expect(posted.success && her(posted.next).postTileId).toBe(SHOP);
After 315:   expect(careAvailability(rich, 'BUY_CARE', { type: 'BUY_DRUG', expectedRevision: rich.city.revision, tileId: SHOP, defId: 'ointment-1' })?.code).toBe('INVALID_COMMAND');
After 316: });
After 317: it('C3_F10 the book of last week gives way, and a new line is never the one that goes', () => {
After 318:   const busy = (s: S) => { let now = s; for (let turn = 0; turn < 10; turn++) now = succeeded(succeeded(now, 'ASSIGN_NPC', { npcId: id(now), tileId: SHOP }).next, 'UNASSIGN_NPC', { npcId: id(now) }).next; return reload(now); };
After 319:   const start = edit(clinic(), next => { hold(next, 'lust-book'); }), week = start.city.world.week, next = busy(end(ok(start, 'GIVE_ITEM', { itemId: items(start).consumables[0].id, npcId: id(start) })).next);
After 320:   expect(her(next).life.history.recent).toStrictEqual(Array.from({ length: 20 }, (_, index) => ({ week: week + 1, kind: index % 2 ? 'post-cleared' : 'post-assigned' })));
After 321:   const book = { week, kind: 'Read the Lust Book' }, full = edit(start, row => { her(row).life.history.recent = Array.from({ length: 20 }, () => ({ ...book })); });
After 322:   const after = her(succeeded(full, 'ASSIGN_NPC', { npcId: id(full), tileId: SHOP }).next).life.history.recent; expect(after).toStrictEqual([...Array.from({ length: 19 }, () => book), { week, kind: 'post-assigned' }]);
After 323:   // End Week itself can clear a post before it has read the book.
After 324:   const lines = [book, ...Array.from({ length: 19 }, (_, index) => ({ week, kind: 'x' + index }))], life = (closing?: boolean) => { const own = structuredClone(her(start).life); own.history.recent = structuredClone(lines); recordNpcLifeEvent(own, week + 1, 'post-cleared', closing); return own.history.recent[0]; };
After 325:   expect([life(true), life()]).toStrictEqual([book, { week, kind: 'x0' }]);
After 326: });

## packages/core/src/domain/canonical-state.ts

@@ -27,21 +27,11 @@ function isDataRecord(value: unknown): value is Record<string, unknown> {

## packages/core/src/world/npc-life.ts

@@ -83,10 +83,11 @@ export function isNpcLife(raw: unknown): raw is NpcLife {

## packages/simulation/src/character-life-command.ts

@@ -13,7 +13,7 @@ import { runMansionWeek, type MansionWeekCharge } from './mansion-week.js';

@@ -28,17 +28,12 @@ export type CharacterLifeCommandResult =

@@ -110,12 +105,12 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha

@@ -124,8 +119,8 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha

## packages/simulation/src/npc-care-command.ts

@@ -83,7 +83,7 @@ export function careAvailability(state: CharacterLifeSessionState, type: CareCom

## packages/simulation/src/npc-life-week.ts

@@ -5,12 +5,13 @@ type EventKind = 'post-assigned' | 'post-cleared' | 'exhausted' | 'recovered' |

Findings mapping: R1 snapshot at the public dispatcher and care type agreement (C3_F08); R2 exact main key semantics plus order (C3_F09); R3 only the unsettled book is protected and a new event survives (C3_F10).
