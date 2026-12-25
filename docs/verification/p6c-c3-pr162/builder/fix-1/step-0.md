# P6-C C3 fix-1 Step 0

Base: 3557d60a5d36a8edce3823d46c26b86d5dfb43a0
Brief/report/patches: e9f180347b688d53a200b5623fa4dc7051900b0a
Plan Correction 6: b9a9f92d6288e3ce044dbd75e4965e95713c6951
Owner approval: Duyệt thêm 3 file

Read TASK-42 and all seven findings. Only the approved 10 product paths change. Two test paths add seven tests and one import name; no existing assertion, expected value, timeout or limit changes.

## packages/core/src/domain/__tests__/canonical-state.test.ts

@@ -147,4 +147,10 @@ describe("weekly keys", () => {
After 150:   it("C3_F02 looks at a value as often as before, so an answer that changes is refused", () => {
After 151:     const shifty = (target: object, ...answers: string[][]) => { let turn = 0; return new Proxy(target, { ownKeys: () => answers[Math.min(turn++, answers.length - 1)] }); };
After 152:     expect(hasWeeklyKeys(shifty({ a: 1 }, ["a"], []), ["a"])).toBe(false);
After 153:     expect(hasWeeklyKeys(shifty({ a: 1, b: 2 }, ["a", "b"], ["a", "b"], ["b", "a"]), ["a", "b"], true)).toBe(false);
After 154:     expect(hasWeeklyKeys(shifty({ a: 1, b: 2 }, ["a", "b"]), ["a", "b"], true)).toBe(true);
After 155:   });

## packages/simulation/src/__tests__/npc-gift-command.test.ts

@@ -2,7 +2,7 @@ import { afterEach, expect, it, vi } from 'vitest';
Before 5: import { giftAvailability } from '../npc-gift-command.js';
After 5: import { executeGiftCommand, giftAvailability } from '../npc-gift-command.js';

@@ -255,3 +255,48 @@ it('C3_A01 five checks for a card with 100 NPCs copy nothing and take less than
After 258: 
After 259: const MAX = Number.MAX_SAFE_INTEGER, BROKEN = { code: 'EXECUTION_ERROR', message: 'The action failed validation; the original session was preserved.' };
After 260: it('C3_F01 a Love Potion never reaches the wages or the post of the closing week', () => {
After 261:   const s = succeeded(edit(clinic(), next => {
After 262:     hold(next, 'love-potion'); Object.assign(feels(next), { affection: 35, attraction: 40 }); her(next).character.skills.combat = 80; her(next).ntr.letGo = true;
After 263:     tile(next, 'service-2').building = { typeId: 'watch-house', level: 1, workers: 0, enabled: true };
After 264:   }), 'ASSIGN_NPC', { npcId: id(clinic()), tileId: 'service-2' }).next, dosed = ok(s, 'GIVE_ITEM', { itemId: items(s).consumables[0].id, npcId: id(s) }), plain = edit(s, next => { items(next).consumables = []; });
After 265:   expect([core.onRoute(dosed, her(dosed)), core.onRoute(plain, her(plain)), feels(dosed).affection]).toStrictEqual([true, false, 45]);
After 266:   const a = end(dosed), b = end(plain); expect(a.report).toStrictEqual(b.report); expect(feels(a.closed)).toStrictEqual(feels(b.closed)); expect(a.closed.city.society!.order).toStrictEqual(b.closed.city.society!.order);
After 267: });
After 268: it('C3_F03 a command is read once as plain data, and a getter never runs', () => {
After 269:   const s = clinic(), raw = { type: 'BUY_DRUG', expectedRevision: s.city.revision, tileId: SHOP, defId: 'water' }; let reads = 0, ran = 0;
After 270:   const shifty = new Proxy(raw, { get: (target, key) => key === 'defId' && ++reads > 3 ? 'magic-book' : Reflect.get(target, key) as unknown }), r = executeGiftCommand(s, shifty);
After 271:   expect(r.success && [items(r.next).materials.water, items(r.next).consumables]).toStrictEqual([1, []]);
After 272:   const trap = (type: string) => Object.defineProperty({ expectedRevision: s.city.revision, tileId: SHOP, defId: 'water' }, 'type', { enumerable: true, get: () => { ran++; return type; } });
After 273:   expect([giftAvailability(s, trap('BUY_DRUG'))?.code, careAvailability(s, 'BUY_CARE', trap('BUY_CARE'))?.code, ran]).toStrictEqual(['INVALID_COMMAND', 'INVALID_COMMAND', 0]);
After 274:   for (const odd of [null, undefined, 'x', [raw], Object.create(raw), { ...raw, [Symbol('s')]: 1 }, { ...raw, extra: 1 }]) expect(giftAvailability(s, odd)?.code).toBe('INVALID_COMMAND');
After 275: });
After 276: it('C3_F04 a button refuses what the command could not count', () => {
After 277:   const s = edit(clinic(), next => { hold(next, 'lust-potion', 'berserker-potion', 'ointment-1', 'fresh-perfume'); her(next).condition.parts.hand.wear = 80; }), [lust, berserker, ointment, perfume] = items(s).consumables.map(item => item.id), npcId = id(s);
After 278:   const last = edit(s, next => { items(next).nextItemId = MAX; }), old = { ...s, city: { ...s.city, revision: MAX } }, late = { ...s, city: { ...s.city, world: { ...s.city.world, week: MAX } } };
After 279:   const gift = (at: S, type: string, fields: object) => giftAvailability(at, { type, expectedRevision: at.city.revision, ...fields }), care = (at: S, type: 'BUY_CARE' | 'APPLY_CARE' | 'SURGERY', fields: object) => careAvailability(at, type, { type, expectedRevision: at.city.revision, ...fields });
After 280:   refused(last, 'BUY_DRUG', { tileId: SHOP, defId: 'condom' }, 'EXECUTION_ERROR'); refused(last, 'BUY_CARE', { tileId: SHOP, defId: 'ointment-1' }, 'EXECUTION_ERROR'); ok(last, 'BUY_DRUG', { tileId: SHOP, defId: 'water' });
After 281:   expect(care(last, 'BUY_CARE', { tileId: SHOP, defId: 'ointment-1' })).toStrictEqual(BROKEN);
After 282:   expect([gift(old, 'BUY_DRUG', { tileId: SHOP, defId: 'water' }), gift(old, 'GIVE_ITEM', { itemId: lust, npcId }), care(old, 'APPLY_CARE', { itemId: ointment, npcId, part: 'hand' }), care(old, 'SURGERY', { tileId: HOSPITAL, npcId, part: 'hand' })]).toStrictEqual([BROKEN, BROKEN, BROKEN, BROKEN]);
After 283:   expect([gift(late, 'GIVE_ITEM', { itemId: berserker, npcId }), care(late, 'APPLY_CARE', { itemId: perfume, npcId, part: null }), gift(late, 'GIVE_ITEM', { itemId: lust, npcId })]).toStrictEqual([BROKEN, BROKEN, null]);
After 284: });
After 285: it('C3_F05 a condom field without an id is a missing condom, not an act without one', () => {
After 286:   const s = edit(clinic(), next => { hold(next, 'condom'); her(next).household.notice = 'request'; });
After 287:   refused(s, 'ANSWER_NOTICE', { npcId: id(s), choice: 'accept', part: 'mouth', condom: undefined }, 'NO_CONDOM'); refused(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'mouth', condom: undefined }, 'NO_CONDOM');
After 288:   refused(s, 'ANSWER_NOTICE', { npcId: id(s), choice: 'decline', condom: undefined }, 'INVALID_COMMAND');
After 289: });
After 290: it('C3_F06 the book of this week stays in her history until End Week has read it', () => {
After 291:   rolls({ pheromone: [0.45] }); const start = edit(clinic(), next => { hold(next, 'lust-book'); her(next).life.stress = 0; her(next).life.birthWeek = next.city.world.week + 1 - core.P7A_TRIAL.weeksPerYear * 25; });
After 292:   const read = ok(start, 'GIVE_ITEM', { itemId: items(start).consumables[0].id, npcId: id(start) }), line = her(read).life.history.recent[0]; let busy = read;
After 293:   for (let turn = 0; turn < 12; turn++) busy = succeeded(succeeded(busy, 'ASSIGN_NPC', { npcId: id(busy), tileId: SHOP }).next, 'UNASSIGN_NPC', { npcId: id(busy) }).next;
After 294:   expect(line.kind).toBe('Read the Lust Book'); expect(her(busy).life.history.recent[0]).toStrictEqual(line); expect(her(busy).life.history.recent).toHaveLength(20);
After 295:   const calm = end(read), worked = end(reload(busy)); expect([her(calm.closed).life.lust, her(worked.closed).life.lust]).toStrictEqual([45, 45]); expect([lines(calm, 'pheromone').length, lines(worked, 'pheromone').length]).toStrictEqual([1, 1]);
After 296:   const life = structuredClone(her(busy).life); core.addRecent(life, line.week + 2, 'later'); expect(life.history.recent).not.toContainEqual(line); expect(life.history.recent).toHaveLength(20); expect(life.history.recent[19]).toStrictEqual({ week: line.week + 2, kind: 'later' });
After 297: });
After 298: it('C3_F07 an open refusal cannot hold a condom that does not exist yet', () => {
After 299:   rolls({ act: [0.999] }); const s = edit(clinic(), next => { hold(next, 'condom'); become(next, 'slave'); }), condom = items(s).consumables[0].id, open = ok(s, 'NPC_ACTION', { npcId: id(s), action: 'intimacy', part: 'ass', condom });
After 300:   const ahead = structuredClone(open); ahead.player.actions.pending!.condom = items(ahead).nextItemId; expect(core.isLiveCharacterLifeSessionState(ahead)).toBe(false); expect(serializeCharacterLifeSave(ahead).success).toBe(false);
After 301:   expect(core.isLiveCharacterLifeSessionState(ok(open, 'DESTROY_ITEM', { itemId: condom }))).toBe(true);
After 302: });

## packages/core/src/character/validate.ts

@@ -136,6 +136,9 @@ export function isLiveCharacterLifeSessionState(raw: unknown): raw is CharacterL

## packages/core/src/domain/canonical-state.ts

@@ -27,22 +27,21 @@ function isDataRecord(value: unknown): value is Record<string, unknown> {

## packages/core/src/world/npc-life.ts

@@ -83,6 +83,13 @@ export function isNpcLife(raw: unknown): raw is NpcLife {

## packages/simulation/src/character-life-command.ts

@@ -96,7 +96,7 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha

@@ -152,7 +152,6 @@ export function executeCharacterLifeCommand(session: unknown, raw: unknown): Cha

## packages/simulation/src/household-week.ts

@@ -45,13 +45,14 @@ export function payNpcWages(session: CharacterLifeSessionState): {

@@ -138,9 +139,10 @@ export function answerNotice(session: CharacterLifeSessionState, raw: unknown):

@@ -152,7 +154,7 @@ export function answerNotice(session: CharacterLifeSessionState, raw: unknown):

## packages/simulation/src/npc-care-command.ts

@@ -27,12 +27,29 @@ export function openShops(state: CharacterLifeSessionState): Shop[] {

@@ -53,7 +70,7 @@ const ointment = (part: PartCondition, defId: keyof typeof NPC_CONDITION.care.oi

@@ -62,26 +79,28 @@ function applyRefusal(state: CharacterLifeSessionState, raw: Record<string, unkn

@@ -99,7 +118,7 @@ export function executeCareCommand(state: CharacterLifeSessionState, type: CareC

## packages/simulation/src/npc-gift-command.ts

@@ -1,9 +1,9 @@

@@ -30,7 +30,8 @@ function buyRefusal(state: CharacterLifeSessionState, raw: Record<string, unknow

@@ -47,19 +48,20 @@ function giveRefusal(state: CharacterLifeSessionState, raw: Record<string, unkno

@@ -73,7 +75,7 @@ function drink(npc: WorldNpc, kind: PotionKind, week: number): void {

@@ -94,14 +96,15 @@ function read(npc: WorldNpc, defId: string, skill: keyof Skills, week: number):

## packages/simulation/src/npc-interaction-command.ts

@@ -1,6 +1,6 @@

@@ -56,7 +56,7 @@ function incrementHistory(npc: WorldNpc, key: string): void {

@@ -225,7 +225,8 @@ export function executeNpcInteractionCommand(state: CharacterLifeSessionState, r

## packages/simulation/src/npc-life-week.ts

@@ -1,4 +1,4 @@

@@ -10,7 +10,7 @@ export function recordNpcLifeEvent(life: NpcLife, week: number, kind: EventKind)

## packages/simulation/src/npc-ntr-week.ts

@@ -1,5 +1,5 @@

@@ -92,9 +92,9 @@ export function runStray(session: Session, npc: WorldNpc, week: number, percent:

Findings mapping: F1 opening Love settlement; F2 repeated key observations; F3 plain data snapshot; F4 arithmetic preflight; F5 explicit undefined condom; F6 bounded book history retention; F7 pending id below nextItemId.
