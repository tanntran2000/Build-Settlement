# P6-C C3 Step 0

Base and origin/main: 560dc75337c1ee9612b3f0593b41c92fa31bdf20
Brief: c857e76e242333342ba3a535ddb6012cf2987260
Plan/spec: 240c8342ef7482fdc3e1a745998bc8fdfe73231c
Owner approval: Duyệt file và test C3

All 12 existing-test files follow Correction 5.10; canonical-state only adds an import and two tests. The guard command generator follows the three commands, condoms and inventory gifts. Product scope: C3.0–C3.3 with Corrections 1–5.

## packages/core/src/__tests__/recipes-catalog.test.ts

```diff
@@ -9,6 +9,9 @@ const slots = ['weapon','earrings','necklace','ring','hand','top','bottom','shoe
+ 12: // P6-C: the slots of its upgrades and the outputs of its own recipes.
+ 13: const intimateFamily = {nipple:'metal',bra:'cloth',panties:'cloth'}, familyOf = (slot:string) => ({...slotFamily,...intimateFamily} as Record<string,string>)[slot];
+ 14: const made = (id:string) => id.startsWith('make-')||Object.hasOwn(intimateFamily,core.ITEM_CATALOG[core.RECIPES[id].output].slot??'');
@@ -69,9 +72,9 @@ it.each([
- 72: it('validates all 62 recipes and recursively freezes both public views', () => {
+ 75: it('validates all 88 recipes and recursively freezes both public views', () => {
- 74:   expect(Object.keys(core.RECIPES)).toHaveLength(62);
+ 77:   expect(Object.keys(core.RECIPES)).toHaveLength(88);
@@ -86,31 +89,38 @@ it('contains eight 2-to-1 same-family one-tier refinements and no Legendary outp
- 89: it('contains 52 upgrades keeping slot and wearer with one matching material', () => {
- 90:   load();const upgrade=Object.entries(core.RECIPES).filter(([,r])=>r.kind==='upgrade');expect(upgrade).toHaveLength(52);
+ 92: it('contains 58 upgrades keeping slot and wearer with one matching material', () => {
+ 93:   load();const upgrade=Object.entries(core.RECIPES).filter(([,r])=>r.kind==='upgrade');expect(upgrade).toHaveLength(58);
- 95:     expect(material.family).toBe(output.slot?slotFamily[output.slot as keyof typeof slotFamily]:'herb');
+ 98:     expect(material.family).toBe(output.slot?familyOf(output.slot):'herb');
- 102:   load();expect(Object.entries(core.RECIPES).filter(([,r])=>r.kind==='fixed')).toEqual([['brew-heal-potion-1',{kind:'fixed',workshops:['hospital','drug-store'],inputs:[{defId:'green-leaf',count:2}],output:'heal-potion-1',feeMilli:1000}],
+ 105:   load();expect(Object.entries(core.RECIPES).filter(([id,r])=>r.kind==='fixed'&&!made(id))).toEqual([['brew-heal-potion-1',{kind:'fixed',workshops:['hospital','drug-store'],inputs:[{defId:'green-leaf',count:2}],output:'heal-potion-1',feeMilli:1000}],
- 106:   load();for(const r of Object.values(core.RECIPES)){
- 107:     const output=core.ITEM_CATALOG[r.output];const family=output.family??(output.slot?slotFamily[output.slot as keyof typeof slotFamily]:'herb');
+ 109:   load();for(const [id,r] of Object.entries(core.RECIPES)){
+ 110:     const output=core.ITEM_CATALOG[r.output];const family=id.startsWith('make-')?core.CRAFT_TRIAL.brews.includes(r.output)?'herb':'other':output.family??(output.slot?familyOf(output.slot):'herb');
- 113:   load();expect(hash(core.RECIPES)).toBe('8c14ae1a6025a0bf54b43fb2065f04ee1ee07069c796ed8dd2de5b8d1ba2bcd5');
+ 116:   load();expect(hash(Object.fromEntries(Object.entries(core.RECIPES).filter(([id])=>!made(id))))).toBe('8c14ae1a6025a0bf54b43fb2065f04ee1ee07069c796ed8dd2de5b8d1ba2bcd5');
+ 117:   const inputs=(id:string)=>core.RECIPES[id].inputs.flatMap(({defId,count})=>Array<string>(count).fill(defId)).join(' + ');
+ 118:   expect(Object.fromEntries(Object.keys(core.RECIPES).filter(made).map(id=>[id,inputs(id)]))).toEqual({
+ 119:     'make-condom':'rubber + rubber','make-purple-paint':'water + purple-powder','make-magic-condom':'purple-paint + condom','make-dildo':'steel + rubber','make-black-paint':'water + black-powder',
+ 120:     'make-buttplug':'black-paint + rubber','make-gem-buttplug':'buttplug + amethyst','make-book':'paper + paper','make-magic-book':'book + amethyst','make-lust-book':'book + dildo','make-perverse-book':'book + buttplug',
+ 121:     'make-nipple-ring':'iron + iron','upgrade-nipple-barbell':'nipple-ring + silver','upgrade-gem-barbell':'nipple-barbell + gold','make-mouth-gag':'rubber + linen','make-bullet-vibrator':'rubber + iron',
+ 122:     'make-lace-bra':'linen + linen','upgrade-satin-bra':'lace-bra + wool','upgrade-silk-bra':'satin-bra + silk','make-lace-panties':'linen + linen','upgrade-satin-panties':'lace-panties + wool','upgrade-silk-panties':'satin-panties + silk',
+ 123:     'make-lust-potion':'red-leaf + red-leaf','make-love-potion':'red-leaf + purple-leaf','make-berserker-potion':'red-leaf + green-leaf + green-leaf','make-mindbreak-potion':'purple-leaf + purple-leaf'});
```

## packages/core/src/condition/__tests__/gear.test.ts

```diff
@@ -3,12 +3,12 @@ import * as core from '../../index.js';
- 6: const trial = vi.hoisted(() => ({ boredom: false }));
+ 6: const trial = vi.hoisted(() => ({ boredom: null as boolean | null }));
- 9:   return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...boredom, get enabled() { return trial.boredom || boredom.enabled; } } } };
+ 9:   return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...boredom, get enabled() { return trial.boredom ?? boredom.enabled; } } } };
- 11: beforeEach(() => { trial.boredom = false; });
+ 11: beforeEach(() => { trial.boredom = null; });
@@ -75,7 +75,7 @@ it('C2_G06 a gag gives obedience and costs 20 negotiation at the posts of the Tr
- 78:   expect(core.NPC_CONDITION.boredom.enabled).toBe(false);
+ 78:   expect(core.NPC_CONDITION.boredom.enabled).toBe(true); trial.boredom = false;
@@ -84,8 +84,8 @@ it.each<[string, readonly string[], number, boolean, [number, number, boolean]]>
- 87: ])('C2_G08 boredom switched on: %s', (_name, ids, mind, bra, [stress, obedience, takesOff]) => {
- 88:   trial.boredom = true; const s = fixture(ids, mind, { rags: true, bra, panties: true }); expect(core.boredomWeek(s, s.npcs[0])).toStrictEqual({ stress, obedience, casual: takesOff });
+ 87: ])('C2_G08 boredom: %s', (_name, ids, mind, bra, [stress, obedience, takesOff]) => {
+ 88:   const s = fixture(ids, mind, { rags: true, bra, panties: true }); expect(core.boredomWeek(s, s.npcs[0])).toStrictEqual({ stress, obedience, casual: takesOff });
```

## packages/core/src/condition/__tests__/npc-condition-data.test.ts

```diff
@@ -32,7 +32,7 @@ const EXPECTED = {
- 35:   boredom: { enabled: false, work: { stress: 2, obedience: -1 }, casual: { stress: 1 }, takeOff: { base: 30, perObedience: 0.2, min: 10 } },
+ 35:   boredom: { enabled: true, work: { stress: 2, obedience: -1 }, casual: { stress: 1 }, takeOff: { base: 30, perObedience: 0.2, min: 10 } },
```

## packages/core/src/domain/__tests__/canonical-state.test.ts

```diff
@@ -1,5 +1,5 @@
- 2: import { isCanonicalGameState, type CanonicalGameState, type CanonicalSettlement } from "../canonical-state.js";
+ 2: import { hasWeeklyKeys, isCanonicalGameState, type CanonicalGameState, type CanonicalSettlement } from "../canonical-state.js";
@@ -132,3 +132,19 @@ describe("canonical weekly world boundary", () => {
+ 135: 
+ 136: describe("weekly keys", () => {
+ 137:   const plain = { a: 1, b: undefined };
+ 138:   it("C3_K01 accepts exactly the given keys, in any order unless the order counts", () => {
+ 139:     expect([hasWeeklyKeys(plain, ["a", "b"]), hasWeeklyKeys(plain, ["b", "a"]), hasWeeklyKeys(plain, ["a", "b"], true), hasWeeklyKeys(plain, ["b", "a"], true)]).toStrictEqual([true, true, true, false]);
+ 140:     expect(hasWeeklyKeys(Object.assign(Object.create(null) as object, plain), ["a", "b"], true)).toBe(true); expect(hasWeeklyKeys({}, [])).toBe(true);
+ 141:     for (const keys of [[], ["a"], ["a", "c"], ["a", "b", "c"], ["a", "toString"]]) expect(hasWeeklyKeys(plain, keys), keys.join()).toBe(false);
+ 142:   });
+ 143:   it("C3_K02 refuses everything that is not a plain record of enumerable data, without running a getter", () => {
+ 144:     let read = 0;
+ 145:     const odd: unknown[] = [null, undefined, 1, "a", [1], () => 1, new Date(), Object.create({ a: 1 }), Object.assign(Object.create({}) as object, { a: 1 }), { a: 1, [Symbol("s")]: 1 }, { [Symbol("s")]: 1 },
+ 146:       Object.defineProperty({}, "a", { value: 1, enumerable: false }), Object.defineProperty({}, "a", { get: () => { read++; return 1; }, enumerable: true }), new Proxy({ a: 1 }, { ownKeys: () => { throw Error("trap"); } })];
+ 147:     for (const [index, value] of odd.entries()) for (const ordered of [false, true]) expect(hasWeeklyKeys(value, ["a"], ordered), String(index)).toBe(false);
+ 148:     expect(read).toBe(0);
+ 149:   });
+ 150: });
```

## packages/core/src/trial/__tests__/adult-items.test.ts

```diff
@@ -42,9 +42,9 @@ it('C1_I01 holds exactly the approved items', () => {
- 45: it('C1_I02 leaves the new goods without a recipe until the shop opens, and fixes their fees', () => {
+ 45: it('C1_I02 gives the new goods 26 recipes and fixes their fees', () => {
- 47:   expect(Object.values(core.RECIPES).filter(r => ids.includes(r.output) || r.inputs.some(i => ids.includes(i.defId)))).toStrictEqual([]);
+ 47:   expect(Object.values(core.RECIPES).filter(r => ids.includes(r.output) || r.inputs.some(i => ids.includes(i.defId)))).toHaveLength(26);
```

## packages/persistence/src/__tests__/upgrade-v19.test.ts

```diff
@@ -130,7 +130,8 @@ it('C1_P10 ends the week for a loaded save whose potion effects run out', () =>
- 133:   // Nothing else moves yet: the potions get their effects in a later step.
+ 133:   // The Love Potion takes its affection back and the Berserker Potion costs Stress; nothing else moves.
+ 134:   base.next.npcs[0].character.relationshipToPlayer.affection -= 10; base.next.npcs[1].life.stress += 15;
```

## packages/simulation/src/__tests__/guard-bot-self.test.ts

```diff
@@ -491,12 +491,12 @@ it('real executor seed 1 normal survives four weeks and replays exactly', () =>
- 494:     'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
+ 494:     'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
- 499:   expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(56);
+ 499:   expect(new Set(commands.ALL_COMMAND_TYPES).size).toBe(59);
```

## packages/simulation/src/__tests__/guard-bot.test.ts

```diff
@@ -225,9 +225,9 @@ if (process.env.GUARD_BOT_SEEDS !== undefined) {
- 228:     it('tries all 56 command types across the four fixed baselines', () => {
+ 228:     it('tries all 59 command types across the four fixed baselines', () => {
- 230:         expect(ALL_COMMAND_TYPES).toHaveLength(56);
+ 230:         expect(ALL_COMMAND_TYPES).toHaveLength(59);
```

## packages/simulation/src/__tests__/guard-bot/commands.ts

```diff
@@ -2,7 +2,7 @@ import {
- 5:   actionPointsLeft, npcLevel, previewLawVote, canMoveToMansionRoom, mansionRoleRefusal, canSpendMoney, CRAFT_TRIAL,
+ 5:   actionPointsLeft, npcLevel, previewLawVote, canMoveToMansionRoom, mansionRoleRefusal, canSpendMoney, CRAFT_TRIAL, NPC_CONDITION,
@@ -14,7 +14,7 @@ export const ALL_COMMAND_TYPES = [
- 17:   'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
+ 17:   'USE_CONSUMABLE', 'BUY_POTION', 'BUY_CARE', 'APPLY_CARE', 'SURGERY', 'BUY_DRUG', 'BUY_SHELF', 'GIVE_ITEM', 'CLAIM_STORED_ITEM', 'PLACE_CRAFT_ORDER', 'CANCEL_CRAFT_ORDER',
@@ -27,6 +27,7 @@ const pick = <T>(values: readonly T[], random: Random, fallback: T): T =>
+ 30: const gifts = [...Object.keys(NPC_CONDITION.potions), 'lust-book', 'perverse-book', 'magic-book'];
@@ -46,6 +47,7 @@ function context(s: S) {
+ 50: const condoms = (c: Context) => c.items.consumables.filter(row => row.defId.endsWith('condom'));
@@ -350,12 +352,12 @@ function fields(s: S, c: Context, type: CommandType, random: Random): Record<str
- 353:         ...(c.items.storage.length ? ['gift'] : []),
+ 355:         ...(c.items.storage.length || c.items.inventory.length || c.items.consumables.length ? ['gift'] : []),
- 356:       const action = pick(actions, random, 'talk');
- 357:       return { npcId, action, ...(action === 'gift' ? { itemId: pick(c.items.storage, random, c.items.storage[0])?.item.id ?? 0 } : {}),
- 358:         ...(action === 'intimacy' ? { part: pick(parts, random, 'hand') } : {}),
+ 358:       const action = pick(actions, random, 'talk'), present = [...c.items.storage.map(row => row.item), ...c.items.inventory, ...c.items.consumables], held = condoms(c);
+ 359:       return { npcId, action, ...(action === 'gift' ? { itemId: pick(present, random, present[0])?.id ?? 0 } : {}),
+ 360:         ...(action === 'intimacy' ? { part: pick(parts, random, 'hand'), ...(held.length ? { condom: pick(held, random, held[0]).id } : {}) } : {}),
@@ -385,8 +387,9 @@ function fields(s: S, c: Context, type: CommandType, random: Random): Record<str
+ 390:       const held = condoms(c);
- 389:         ...(notice === 'request' && choice === 'accept' ? { part: pick(parts, random, 'hand') } : {}) };
+ 392:         ...(notice === 'request' && choice === 'accept' ? { part: pick(parts, random, 'hand'), ...(held.length ? { condom: pick(held, random, held[0]).id } : {}) } : {}) };
@@ -429,6 +432,12 @@ function fields(s: S, c: Context, type: CommandType, random: Random): Record<str
+ 435:     case 'BUY_DRUG': return { tileId: pick(c.buildings.filter(t => ['hospital', 'drug-store'].includes(t.building!.typeId)), random, c.city.tiles[0]).id, defId: pick(NPC_CONDITION.drugStore.always, random, 'condom') };
+ 436:     case 'BUY_SHELF': return { tileId: pick(c.buildings.filter(t => t.building!.typeId === 'drug-store'), random, c.city.tiles[0]).id, offerIndex: c.items.drugShelf.length ? Math.floor(random() * c.items.drugShelf.length) : 0 };
+ 437:     case 'GIVE_ITEM': {
+ 438:       const item = pick(c.items.consumables.filter(row => gifts.includes(row.defId)), random, c.items.consumables[0]);
+ 439:       return { itemId: item?.id ?? 0, npcId, ...(item?.defId === 'magic-book' ? { skill: pick(skills, random, 'combat') } : {}) };
+ 440:     }
@@ -465,6 +474,9 @@ function ready(s: S, c: Context, type: CommandType): boolean {
+ 477:     case 'BUY_DRUG': return money >= 1000 && c.buildings.some(t => ['hospital', 'drug-store'].includes(t.building!.typeId));
+ 478:     case 'BUY_SHELF': return c.items.drugShelf.some(offer => offer.priceMilli <= money) && c.buildings.some(t => t.building!.typeId === 'drug-store');
+ 479:     case 'GIVE_ITEM': return npc && c.items.consumables.some(row => gifts.includes(row.defId));
```

## packages/simulation/src/__tests__/npc-body-week.test.ts

```diff
@@ -337,9 +337,9 @@ const undressed = { naked: [[], { rags: false, bra: false, panties: false }], br
- 340:   ['braless', 39, { stress: 2 }], ['braless', 40, {}], ['braless', 59, {}], ['braless', 60, {}],
- 341:   ['pantieless', 39, { stress: 3 }], ['pantieless', 40, { stress: 2 }], ['pantieless', 59, { stress: 2 }], ['pantieless', 60, { arousal: 5 }],
- 342:   ['both', 39, { stress: 5 }], ['both', 40, { stress: 2 }], ['both', 60, { arousal: 5 }],
+ 340:   ['braless', 39, { stress: 2 }], ['braless', 40, {}], ['braless', 59, {}], ['braless', 60, { stress: 2, obedience: -1 }],
+ 341:   ['pantieless', 39, { stress: 3 }], ['pantieless', 40, { stress: 2 }], ['pantieless', 59, { stress: 2 }], ['pantieless', 60, { stress: 2, obedience: -1, arousal: 5 }],
+ 342:   ['both', 39, { stress: 5 }], ['both', 40, { stress: 2 }], ['both', 60, { stress: 2, obedience: -1, arousal: 5 }],
```

## packages/simulation/src/__tests__/npc-gear-week.test.ts

```diff
@@ -5,15 +5,11 @@ import { executeCharacterLifeCommand } from '../character-life-command.js';
- 8: const mocks = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number), boredom: false }));
+ 8: const mocks = vi.hoisted(() => ({ random: undefined as undefined | ((seed: number, salt: string) => () => number) }));
- 13: vi.mock('../../../core/src/condition/catalog.js', async load => {
- 14:   const real = await load<Pick<typeof import('@haven/core'), 'NPC_CONDITION'>>(), { boredom } = real.NPC_CONDITION;
- 15:   return { ...real, NPC_CONDITION: { ...real.NPC_CONDITION, boredom: { ...boredom, get enabled() { return mocks.boredom || boredom.enabled; } } } };
- 16: });
@@ -55,7 +51,7 @@ function rolls(fixed: Record<string, readonly number[]>): string[] {
- 58: beforeEach(() => { mocks.boredom = false; vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(mocks.random!); });
+ 54: beforeEach(() => { vi.mocked(core.npcLifeRandom).mockReset(); vi.mocked(core.npcLifeRandom).mockImplementation(mocks.random!); });
@@ -107,7 +103,7 @@ it('C2_W06 at 25 % she takes a piece off in 22 to 28 % of 2,000 seeded weeks', (
- 110:   mocks.boredom = true; const always = { bored: [0] }; rolls(always); const s = fixture([...casual, 'buttplug'], { mind: 60 }), r = end(s);
+ 106:   const always = { bored: [0] }; rolls(always); const s = fixture([...casual, 'buttplug'], { mind: 60 }), r = end(s);
```

## packages/simulation/src/__tests__/npc-gift-command.test.ts

```diff
New file: npc-gift-command.test.ts, 257 lines.
```

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

```diff
@@ -136,7 +136,7 @@ it('Talk spends one point and changes exactly familiarity3 trust2', () => {
- 139: it('Gift consumes exactly the selected single storage item at each shipped rarity', () => {
+ 139: it('Gift consumes exactly the selected single item at each shipped rarity', () => {
@@ -154,7 +154,10 @@ it('Gift consumes exactly the selected single storage item at each shipped rarit
- 157:   refuse(inventoryOnly, 'NPC_ACTION', { npcId: inventoryOnly.npcs[0].character.id, action: 'gift', itemId: 1 }, 'NO_ITEM');
+ 157:   expect(act(inventoryOnly, 'gift', { itemId: 1 })).toStrictEqual(expectedDone(inventoryOnly, 'gift', expected => {
+ 158:     expected.npcs[0].character.relationshipToPlayer.affection = 52;
+ 159:     expected.city.society!.items.inventory = [];
+ 160:   }));
```

## packages/ui/src/__tests__/crafting-view.test.ts

```diff
@@ -107,7 +107,7 @@ describe('C1 crafting recipe projection', () => {
- 110:     expect(rows.map(r => [r.recipeId, r.group])).toEqual([['refine-silver', 'Refine'], ['upgrade-rare-ring-player', 'Upgrade']]);
+ 110:     expect(rows.map(r => [r.recipeId, r.group])).toEqual([['refine-silver', 'Refine'], ['upgrade-rare-ring-player', 'Upgrade'], ['make-nipple-ring', 'Brew']]);
```

## packages/ui/src/__tests__/mansion-review-r3.test.ts

```diff
@@ -58,6 +58,6 @@ it.each([
- 61:   expect(model.buttons).toStrictEqual([{label:'Available recipes',disabled:false},{label:'Place Silver',disabled:false},{label:'Cancel order 1',disabled:false}]);
+ 61:   expect(model.buttons).toStrictEqual([{label:'Available recipes',disabled:false},{label:'Place Silver',disabled:false},{label:'Place Nipple Ring',disabled:false},{label:'Cancel order 1',disabled:false}]);
```

## Product allowlist (19 files)

- packages/core/src/condition/gear.ts
- packages/core/src/condition/rules.ts
- packages/core/src/data/npc-condition.json
- packages/core/src/data/recipes.json
- packages/core/src/domain/canonical-state.ts
- packages/core/src/interaction/rules.ts
- packages/core/src/interaction/types.ts
- packages/core/src/trial/items.ts
- packages/core/src/world/npc-life.ts
- packages/simulation/src/character-life-command.ts
- packages/simulation/src/household-week.ts
- packages/simulation/src/index.ts
- packages/simulation/src/npc-body-week.ts
- packages/simulation/src/npc-care-command.ts
- packages/simulation/src/npc-gift-command.ts
- packages/simulation/src/npc-interaction-command.ts
- packages/simulation/src/tile-trial-week.ts
- packages/simulation/src/workshop-operation.ts
- packages/ui/src/npc-body-map-view.ts

p6c-c3-tests.patch: 340 added, 45 removed.

p6c-c3-product.patch: 786 added, 103 removed.

Read-only review: no unapproved existing assertion change or extra product file found. No dependency, ruleset, state-key or image addition. The 62 old recipes keep their existing pin; 26 new recipes have explicit inputs.
