# Step 0 — R1 release

{
  "base": "e83a1512ce24fe08d85aaab5c0a4754d6d46a748",
  "briefCommit": "fc3e4534e4ba24f9209824497f9cc474b1909ae1",
  "existingFiles": 60,
  "newFiles": 13,
  "productFiles": 26,
  "addedExcludingFixtures": 1332,
  "removedExcludingFixtures": 272,
  "unreleased": []
}

All changed existing lines were read and mapped to the released reasons below. R1 supersedes HOLD 1; the earlier HOLD was an Orchestrator brief defect, not a failed attempt.
No product file is outside the C1 allowlist. tile-trial-week.ts includes pool isolation plus shelf refresh released by Correction 1.


## packages/core/src/__tests__/catalog-data.test.ts

R5: 33 new definitions; count ordinary definitions with intimate/building/first-eight filters and preserve the old subset hash.
R6: CRAFT_TRIAL slot families, fixed fees, brews and ITEM_TRIAL storage capacity; preserve earlier-part hash.
R7: SOCIETY_TRIAL hash and catalog-golden rows include changed ruleset/data.


packages/core/src/__tests__/catalog-data.test.ts:139 before → packages/core/src/__tests__/catalog-data.test.ts:139 after
- 142:   { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: 'ced0292a589fbec017737b8737f5afbb742ad6110af8461bfa9dce54ece9a857' },
+ 142:   { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: '35a66a6edfcfefda220595104d352406842383abb3507ff976c3453b7dd82780' },

packages/core/src/__tests__/catalog-data.test.ts:159 before → packages/core/src/__tests__/catalog-data.test.ts:159 after
- 162:   expect(catalogHash(ITEM_CATALOG)).toBe('007d918a7f46a0d962125f015a2770d7b8144ccab026634ee92e0f88f64dc35b');
+ 162:   // P6-C adds 33 definitions; everything before them keeps its old hash.
+ 163:   const { NPC_CONDITION }=await import('../condition/catalog.js');
+ 164:   const added=new Set([...Object.keys(ITEM_CATALOG).filter(id=>ITEM_CATALOG[id].intimate||ITEM_CATALOG[id].category==='material'&&!ITEM_CATALOG[id].building),
+ 165:     ...Object.keys(NPC_CONDITION.potions),...Object.keys(NPC_CONDITION.books).filter(id=>id!=='lightStress'),...Object.keys(NPC_CONDITION.stones),'condom','magic-condom']);
+ 166:   expect(added.size).toBe(33);
+ 167:   expect(catalogHash(Object.fromEntries(Object.entries(ITEM_CATALOG).filter(([id])=>!added.has(id))))).toBe('007d918a7f46a0d962125f015a2770d7b8144ccab026634ee92e0f88f64dc35b');
+ 168:   expect(catalogHash(ITEM_CATALOG)).toBe('faa10275a276083c586daa3aa010de09924d0cf5df181dab0625423b9faf84e5');
- 166:   expect(catalogHash(ITEM_TRIAL)).toBe('fcdbbc87ed52f6df25246e044b25e3c6acbd56de98360f31b7a16ec4a3b5e198');
+ 172:   // P6-C: the temporary storage grows from 10 to 20 places.
+ 173:   expect(ITEM_TRIAL.storageCap).toBe(20);
+ 174:   expect(catalogHash({...ITEM_TRIAL,storageCap:10})).toBe('fcdbbc87ed52f6df25246e044b25e3c6acbd56de98360f31b7a16ec4a3b5e198');

## packages/core/src/__tests__/helpers/npcs.ts

R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/core/src/__tests__/helpers/npcs.ts:1 before → packages/core/src/__tests__/helpers/npcs.ts:1 after
+ 1: import { drawDrugShelf } from '../../trial/items.js';

packages/core/src/__tests__/helpers/npcs.ts:97 before → packages/core/src/__tests__/helpers/npcs.ts:98 after
+ 101: 
+ 102: // Exactly what ruleset 20 adds to a ruleset 19 state (docs P6-C plan, Decision 4).
+ 103: export const v20Condition = (lust = 0) => ({ lustOpen: lust, pheromoneUntil: null,
+ 104:   gear: { nipple: null, vagina: null, anus: null, mouth: null },
+ 105:   doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null });
+ 106: type City = { world: { week: number; worldMetadata: { worldSeed: number } }; society?: unknown };
+ 107: type Stated = { city: City; npcs?: unknown[] };
+ 108: type LooseNpc = { life: { lust: number }; condition?: object };
+ 109: // Both edit the given state in place and return it.
+ 110: export function withV20City<T extends City>(city: T): T {
+ 111:   const society = city.society as { items: Record<string, unknown> }, { workshops, ...rest } = society.items;
+ 112:   society.items = { ...rest, drugShelf: drawDrugShelf(city.world.worldMetadata.worldSeed, city.world.week), ...(workshops ? { workshops } : {}) };
+ 113:   return city;
+ 114: }
+ 115: export function withV20<T extends Stated>(state: T): T {
+ 116:   withV20City(state.city);
+ 117:   for (const npc of (state.npcs ?? []) as LooseNpc[]) if (npc.condition) npc.condition = { ...npc.condition, ...v20Condition(npc.life.lust) };
+ 118:   return state;
+ 119: }
+ 120: export function withoutV20<T extends Stated>(state: T): T {
+ 121:   Reflect.deleteProperty((state.city.society as { items: object }).items, 'drugShelf');
+ 122:   for (const npc of (state.npcs ?? []) as LooseNpc[]) if (npc.condition) for (const key of Object.keys(v20Condition())) Reflect.deleteProperty(npc.condition, key);
+ 123:   return state;
+ 124: }

## packages/core/src/__tests__/items-catalog.test.ts

R5: 33 new definitions; count ordinary definitions with intimate/building/first-eight filters and preserve the old subset hash.


packages/core/src/__tests__/items-catalog.test.ts:10 before → packages/core/src/__tests__/items-catalog.test.ts:10 after
- 13: it('contains 76 wearables: 24 Common, 24 Rare, 24 Epic, 4 Legendary; 3 potions, 5 care items and 15 materials', async () => {
+ 13: it('contains 76 everyday wearables: 24 Common, 24 Rare, 24 Epic, 4 Legendary; 8 potions and care items first and 15 building materials', async () => {
- 15:   const worn=defs.filter(d=>!['material','consumable'].includes(d.category));
+ 15:   const worn=defs.filter(d=>!['material','consumable'].includes(d.category)&&!d.intimate);
- 18:   expect(defs.filter(d=>d.category==='consumable').map(d=>d.name)).toEqual(['Heal Potion I','Heal Potion II','Heal Potion III','Ointment I','Ointment II','Ointment III','Fresh Perfume','Rose Perfume']);
- 19:   expect(defs.filter(d=>d.category==='material')).toHaveLength(15);
+ 18:   expect(defs.filter(d=>d.category==='consumable').slice(0,8).map(d=>d.name)).toEqual(['Heal Potion I','Heal Potion II','Heal Potion III','Ointment I','Ointment II','Ointment III','Fresh Perfume','Rose Perfume']);
+ 19:   expect(defs.filter(d=>d.category==='material'&&d.building)).toHaveLength(15);

packages/core/src/__tests__/items-catalog.test.ts:30 before → packages/core/src/__tests__/items-catalog.test.ts:30 after
- 33:     if(d.category==='material') { expect(d.slot).toBeUndefined(); expect(d.building?.length).toBeGreaterThan(0); }
+ 33:     if(d.intimate)continue; // adult-items.test.ts
+ 34:     if(d.category==='material') { expect(d.slot).toBeUndefined(); if(d.building)expect(d.building.length).toBeGreaterThan(0); }

## packages/core/src/__tests__/recipes-catalog.test.ts

R5: 33 new definitions; count ordinary definitions with intimate/building/first-eight filters and preserve the old subset hash.
R6: CRAFT_TRIAL slot families, fixed fees, brews and ITEM_TRIAL storage capacity; preserve earlier-part hash.


packages/core/src/__tests__/recipes-catalog.test.ts:16 before → packages/core/src/__tests__/recipes-catalog.test.ts:16 after
- 19:   const wearables=Object.values(core.ITEM_CATALOG).filter(d=>d.slot&&d.rarity!=='legendary');
+ 19:   const wearables=Object.values(core.ITEM_CATALOG).filter(d=>d.slot&&!d.intimate&&d.rarity!=='legendary');

packages/core/src/__tests__/recipes-catalog.test.ts:59 before → packages/core/src/__tests__/recipes-catalog.test.ts:59 after
- 62:   expect(Object.values(core.ITEM_CATALOG).filter(d=>d.category==='material')).toHaveLength(15);
+ 62:   expect(Object.values(core.ITEM_CATALOG).filter(d=>d.category==='material'&&d.building)).toHaveLength(15);

packages/core/src/__tests__/recipes-catalog.test.ts:111 before → packages/core/src/__tests__/recipes-catalog.test.ts:111 after
- 114:   expect(hash(core.CRAFT_TRIAL)).toBe('587e7927288b57df15e2ffa68b1f3244b8eba3b92b107c0da40e58fcdad7d6b8');
- 115:   expect(core.CRAFT_TRIAL).toEqual({marker:'TRIAL',queueCap:6,skillSteps:[60,80],drugStoreBase:1,slotFamily,fees:{refine:{rare:1000,epic:3000},upgrade:{rare:3000,epic:8000},potion:{'1':1000,'2':2000,'3':4000}}});
+ 114:   // P6-C adds the intimate slots, the fees by output and the brews; the earlier decision keeps its hash.
+ 115:   const intimate={nipple:'metal',vagina:'paper',anus:'paper',mouth:'paper',bra:'cloth',panties:'cloth'};
+ 116:   const fixed={condom:1000,'purple-paint':1000,'magic-condom':3000,dildo:3000,'black-paint':1000,buttplug:1000,'gem-buttplug':10000,book:1000,'magic-book':8000,'lust-book':3000,'perverse-book':3000,
+ 117:     'nipple-ring':1000,'mouth-gag':1000,'bullet-vibrator':1000,'lace-bra':1000,'lace-panties':1000,'lust-potion':2000,'love-potion':2000,'berserker-potion':2000,'mindbreak-potion':8000};
+ 118:   const earlier={marker:'TRIAL',queueCap:6,skillSteps:[60,80],drugStoreBase:1,slotFamily,fees:{refine:{rare:1000,epic:3000},upgrade:{rare:3000,epic:8000},potion:{'1':1000,'2':2000,'3':4000}}};
+ 119:   expect(hash(earlier)).toBe('587e7927288b57df15e2ffa68b1f3244b8eba3b92b107c0da40e58fcdad7d6b8');
+ 120:   expect(core.CRAFT_TRIAL).toEqual({...earlier,slotFamily:{...slotFamily,...intimate},fees:{...earlier.fees,fixed},brews:['lust-potion','love-potion','berserker-potion','mindbreak-potion']});

## packages/core/src/condition/__tests__/npc-condition-data.test.ts

R8: NPC condition data blocks, four texts and their validation cases.


packages/core/src/condition/__tests__/npc-condition-data.test.ts:30 before → packages/core/src/condition/__tests__/npc-condition-data.test.ts:30 after
+ 33:   gear: { arousalCap: 8, piercingEvery: 4, light: { stress: 2, stressCap: 6, underwearStress: 1 }, underwearConsent: 2,
+ 34:     gag: { obedience: 1, negotiation: -20 }, longWeek: 4, wear: 3, wearCap: 74, takeOff: { base: 40, perObedience: 0.3, min: 10 } },
+ 35:   boredom: { enabled: false, work: { stress: 2, obedience: -1 }, casual: { stress: 1 }, takeOff: { base: 30, perObedience: 0.2, min: 10 } },
+ 36:   lust: { longWear: 1, drift: 1, riseMin: 5, percentPerPoint: 10, capPercent: 60, pheromoneWeeks: 2 },
+ 37:   potions: { 'lust-potion': { arousal: 30, lust: 5 }, 'love-potion': { affection: 10, consent: 10 },
+ 38:     'berserker-potion': { combat: 10, weeks: 2, stressAfter: 15 },
+ 39:     'mindbreak-potion': { obedience: 20, mind: 15, trust: -15, resentment: 10, stress: 20 } },
+ 40:   books: { lightStress: 3, 'lust-book': { lust: 5, part: 'vagina', sexExp: 5 }, 'perverse-book': { mind: 5, part: 'ass', sexExp: 5 }, 'magic-book': { skill: 3 } },
+ 41:   condoms: { 'magic-condom': { lust: 1, arousal: 10 } }, stones: { 'rose-quartz': 5, 'maiden-pearl': -5 },
+ 42:   drugStore: { always: ['lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion', 'condom', 'water', 'purple-powder', 'black-powder'],
+ 43:     hospital: ['lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion'], shelf: { common: 2, rare: 1, epic: 1 }, steelBps: 600 },
- 36:     exposed: '{name} spent the week {state}.', stray: 'Went looking for a man at the {venue}' },
+ 47:     exposed: '{name} spent the week {state}.', stray: 'Went looking for a man at the {venue}',
+ 48:     takeOff: '{name} took off her {item}: she hated it.', bored: '{name} took off her Casual clothes: they bored her.',
+ 49:     pheromone: '{name} smells of desire: her Lust rose fast.', berserk: '{name}: the Berserker Potion wore off.' },

packages/core/src/condition/__tests__/npc-condition-data.test.ts:71 before → packages/core/src/condition/__tests__/npc-condition-data.test.ts:84 after
- 74:   'harassment.perExposure', 'harassment.capPercent', 'horny.strayPercent', 'horny.perWeekPercent', 'horny.strayCapPercent'];
+ 87:   'harassment.perExposure', 'harassment.capPercent', 'horny.strayPercent', 'horny.perWeekPercent', 'horny.strayCapPercent',
+ 88:   'gear.takeOff.base', 'gear.takeOff.min', 'boredom.takeOff.base', 'lust.percentPerPoint', 'lust.capPercent'];

packages/core/src/condition/__tests__/npc-condition-data.test.ts:100 before → packages/core/src/condition/__tests__/npc-condition-data.test.ts:114 after
+ 117:   ['takeOff', ['{name}', '{item}']], ['bored', ['{name}']], ['pheromone', ['{name}']], ['berserk', ['{name}']],

packages/core/src/condition/__tests__/npc-condition-data.test.ts:141 before → packages/core/src/condition/__tests__/npc-condition-data.test.ts:156 after
+ 159:   ['gear.wearCap', 75, 'gear.wearCap', 'expected below the last wear level'],
+ 160:   ['gear.takeOff.perObedience', 1.5, 'gear.takeOff.perObedience', 'expected number in [0, 1]'],
+ 161:   ['gear.gag.negotiation', 1, 'gear.gag.negotiation', 'expected integer in [-100, 0]'],
+ 162:   ['boredom.enabled', 1, 'boredom.enabled', 'expected boolean'],
+ 163:   ['books.lust-book.part', 'mouth', 'books.lust-book.part', 'expected vagina'],
+ 164:   ['drugStore.hospital', ['heal-potion-1'], 'drugStore.hospital', 'expected goods of the Drug Store'],
+ 165:   ['drugStore.steelBps', 10001, 'drugStore.steelBps', 'expected integer in [0, 10000]'],
+ 166:   ['drugStore.shelf.rare', 0, 'drugStore.shelf.rare', 'expected integer > 0'],

## packages/core/src/condition/__tests__/npc-condition-state.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/core/src/condition/__tests__/npc-condition-state.test.ts:4 before → packages/core/src/condition/__tests__/npc-condition-state.test.ts:4 after
- 7: const fresh = (): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(p => [p,
+ 7: const fresh = (lust = 0): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(p => [p,
- 9:   marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true } });
+ 9:   marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true },
+ 10:   lustOpen: lust, pheromoneUntil: null, gear: { nipple: null, vagina: null, anus: null, mouth: null },
+ 11:   doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null });

packages/core/src/condition/__tests__/npc-condition-state.test.ts:110 before → packages/core/src/condition/__tests__/npc-condition-state.test.ts:112 after
- 113:     const expected = fresh();
+ 115:     const expected = fresh(row.result.npc.life.lust);

packages/core/src/condition/__tests__/npc-condition-state.test.ts:139 before → packages/core/src/condition/__tests__/npc-condition-state.test.ts:141 after
- 142:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-19');
+ 144:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-20');
+ 146:   Object.assign(state.city.society!.items, { drugShelf: core.drawDrugShelf(state.city.world.worldMetadata.worldSeed, state.city.world.week) });

## packages/core/src/condition/__tests__/npc-gear-state.test.ts

New C1 test/fixture (not an existing assertion).


packages/core/src/condition/__tests__/npc-gear-state.test.ts:0 before → packages/core/src/condition/__tests__/npc-gear-state.test.ts:1 after
+ 1: import { expect, it } from 'vitest';
+ 2: import * as core from '../../index.js';
+ 3: 
+ 4: // Catches a broken intimate record that a save would keep, and a shelf that drifts or offers what it must not.
+ 5: const required = <T>(name: string): T => { const fn: unknown = Reflect.get(core, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T; };
+ 6: const WEEK = 7;
+ 7: const fresh = (lust?: number) => core.freshCondition(lust) as core.NpcCondition;
+ 8: it('C1_S01 starts her record empty and opens the week with her Lust', () => {
+ 9:   expect(core.freshCondition(33)).toMatchObject({ lustOpen: 33, pheromoneUntil: null, gear: { nipple: null, vagina: null, anus: null, mouth: null },
+ 10:     doses: { lust: null, love: null, berserker: null, mindbreak: null }, loveGain: 0, berserkUntil: null, bookWeek: null });
+ 11:   expect(fresh().lustOpen).toBe(0); expect(fresh().gear).not.toBe(fresh().gear); expect(fresh().doses).not.toBe(fresh().doses);
+ 12:   const { npc } = core.generateNpc(42, 1, 'guild', 0); expect(npc.condition.lustOpen).toBe(npc.life.lust);
+ 13: });
+ 14: const change = (path: string, value: unknown) => {
+ 15:   const condition = fresh(), keys = path.split('.'); let cursor: object = condition;
+ 16:   for (const key of keys.slice(0, -1)) cursor = Reflect.get(cursor, key) as object;
+ 17:   Reflect.set(cursor, keys.at(-1)!, value); return condition;
+ 18: };
+ 19: it.each<[string, unknown, boolean]>([
+ 20:   ['lustOpen', 0, true], ['lustOpen', 100, true], ['lustOpen', -1, false], ['lustOpen', 101, false], ['lustOpen', 1.5, false], ['lustOpen', null, false],
+ 21:   ['pheromoneUntil', WEEK, true], ['pheromoneUntil', WEEK + 1, true], ['pheromoneUntil', WEEK - 1, false], ['pheromoneUntil', undefined, false],
+ 22:   ['berserkUntil', WEEK, true], ['berserkUntil', WEEK - 1, false], ['bookWeek', WEEK, true], ['bookWeek', WEEK + 1, false], ['bookWeek', 0, false],
+ 23:   ['doses.lust', 1, true], ['doses.berserker', WEEK, true], ['doses.mindbreak', WEEK + 1, false], ['doses.lust', '1', false], ['doses.extra', null, false],
+ 24:   ['gear.nipple', { itemId: 1, weeks: 1 }, true], ['gear.vagina', { itemId: 0, weeks: 1 }, false], ['gear.anus', { itemId: 1, weeks: 0 }, false],
+ 25:   ['gear.mouth', { itemId: 1 }, false], ['gear.mouth', { itemId: 1, weeks: 1, extra: 1 }, false], ['gear.bra', null, false],
+ 26:   ['loveGain', 1, false], ['loveGain', -1, false],
+ 27: ])('C1_S02 with %s = %j the record is valid: %s', (path, value, valid) => {
+ 28:   expect(core.isNpcCondition(fresh(), WEEK)).toBe(true); expect(core.isNpcCondition(change(path, value), WEEK)).toBe(valid);
+ 29: });
+ 30: it('C1_S03 keeps a Love Potion gain only in the week of the dose and up to its strength', () => {
+ 31:   const dosed = (week: number, gain: number) => { const c = fresh(); c.doses.love = week; c.loveGain = gain; return core.isNpcCondition(c, WEEK); };
+ 32:   expect([dosed(WEEK, 10), dosed(WEEK, 0), dosed(WEEK - 1, 0)]).toStrictEqual([true, true, true]);
+ 33:   expect([dosed(WEEK, 11), dosed(WEEK - 1, 10)]).toStrictEqual([false, false]);
+ 34:   for (const key of ['lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek']) {
+ 35:     const short = fresh(); Reflect.deleteProperty(short, key); expect(core.isNpcCondition(short, WEEK), key).toBe(false);
+ 36:   }
+ 37: });
+ 38: it('C1_S04 remembers the chosen condom of a refused Intimacy, never of a Date', () => {
+ 39:   const log = (action: 'date' | 'intimacy', extra: object) => ({ week: 1, entries: [{ seq: 0, action, npcId: 'npc', outcome: 'refused' }],
+ 40:     pending: { seq: 0, npcId: 'npc', action, part: action === 'intimacy' ? 'hand' : null, ...extra } });
+ 41:   expect(core.isPlayerActionLog(log('intimacy', {}))).toBe(true); expect(core.isPlayerActionLog(log('intimacy', { condom: 5 }))).toBe(true);
+ 42:   expect(core.isPlayerActionLog(log('date', { venue: 'tavern' }))).toBe(true);
+ 43:   for (const raw of [log('date', { condom: 5 }), log('date', { venue: 'tavern', condom: 5 }), log('intimacy', { condom: 0 }), log('intimacy', { condom: '5' }), log('intimacy', { condom: undefined })])
+ 44:     expect(core.isPlayerActionLog(raw)).toBe(false);
+ 45: });
+ 46: it('C1_S05 fills the Drug Store shelf by rarity, the same every time for one seed and week', () => {
+ 47:   const draw = required<(seed: number, week: number) => { defId: string; priceMilli: number }[]>('drawDrugShelf'), seen = new Set<string>();
+ 48:   for (let week = 1; week <= 500; week++) {
+ 49:     const shelf = draw(42, week); expect(draw(42, week)).toStrictEqual(shelf);
+ 50:     expect(shelf.map(offer => [core.ITEM_CATALOG[offer.defId].rarity, offer.priceMilli])).toStrictEqual([['common', 5000], ['common', 5000], ['rare', 15000], ['epic', 40000]]);
+ 51:     for (const offer of shelf) seen.add(offer.defId);
+ 52:   }
+ 53:   expect([...seen].sort()).toStrictEqual(['bullet-vibrator', 'buttplug', 'dildo', 'gem-barbell', 'gem-buttplug', 'lace-bra', 'lace-panties', 'maiden-pearl', 'mouth-gag',
+ 54:     'nipple-barbell', 'nipple-ring', 'rose-quartz', 'satin-bra', 'satin-panties', 'silk-bra', 'silk-panties']);
+ 55:   expect(draw(43, 1)).not.toStrictEqual(draw(42, 1));
+ 56: });
+ 57: it('C1_S06 refuses a shelf with a foreign item, a wrong shape or a fifth offer', () => {
+ 58:   const items = core.createItemsState(42), good = items.drugShelf, check = (drugShelf: unknown) => core.isItemsState({ ...items, drugShelf }, ['player']);
+ 59:   expect(check(good)).toBe(true); expect(check([])).toBe(true); expect(check(good.slice(1))).toBe(true);
+ 60:   for (const defId of ['used-condom', 'magic-condom', 'common-ring', 'steel', 'unknown']) expect(check([{ defId, priceMilli: 5000 }]), defId).toBe(false);
+ 61:   for (const bad of [[...good, good[0]], [{ ...good[0], priceMilli: -1 }], [{ ...good[0], sold: false }], [{ defId: good[0].defId }], null, undefined]) expect(check(bad)).toBe(false);
+ 62:   const { drugShelf: _shelf, ...old } = items; expect(core.isItemsState(old, ['player'])).toBe(false);
+ 63: });

## packages/core/src/mansion/__tests__/shape.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/mansion/__tests__/shape.test.ts:11 before → packages/core/src/mansion/__tests__/shape.test.ts:11 after
- 14:   expect(state.city.society!.rulesetId).toBe('tile-society-19');
+ 14:   expect(state.city.society!.rulesetId).toBe('tile-society-20');

packages/core/src/mansion/__tests__/shape.test.ts:24 before → packages/core/src/mansion/__tests__/shape.test.ts:24 after
- 27:   expect(state.city.society!.rulesetId).toBe('tile-society-19');
+ 27:   expect(state.city.society!.rulesetId).toBe('tile-society-20');

packages/core/src/mansion/__tests__/shape.test.ts:62 before → packages/core/src/mansion/__tests__/shape.test.ts:62 after
- 65:   expect(state.city.society!.rulesetId).toBe('tile-society-19');
+ 65:   expect(state.city.society!.rulesetId).toBe('tile-society-20');

## packages/core/src/trial/__tests__/adult-items.test.ts

New C1 test/fixture (not an existing assertion).


packages/core/src/trial/__tests__/adult-items.test.ts:0 before → packages/core/src/trial/__tests__/adult-items.test.ts:1 after
+ 1: import { createHash } from 'node:crypto';
+ 2: import { readFileSync } from 'node:fs';
+ 3: import { expect, it } from 'vitest';
+ 4: import * as core from '../../index.js';
+ 5: import { validateItems, validateRecipes } from '../../data/validate.js';
+ 6: 
+ 7: // Catches wrong item values, items of this set reaching the Town Market, and pieces lost when worn gear is returned.
+ 8: const read = (name: string) => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url), 'utf8'));
+ 9: const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
+ 10: const required = <T>(name: string): T => { const fn: unknown = Reflect.get(core, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T; };
+ 11: const price = { common: 5000, rare: 15000, epic: 40000 };
+ 12: // id, name, rarity, slot, type, arousal, max or beauty
+ 13: const worn: [string, string, keyof typeof price, string, string, number, number?][] = [
+ 14:   ['nipple-ring', 'Nipple Ring', 'common', 'nipple', 'piercing', 1, 3], ['nipple-barbell', 'Nipple Barbell', 'rare', 'nipple', 'piercing', 1, 4],
+ 15:   ['gem-barbell', 'Gem Barbell', 'epic', 'nipple', 'piercing', 1, 5], ['bullet-vibrator', 'Bullet Vibrator', 'common', 'vagina', 'toy', 2],
+ 16:   ['dildo', 'Dildo', 'rare', 'vagina', 'toy', 3], ['buttplug', 'Buttplug', 'common', 'anus', 'toy', 2],
+ 17:   ['gem-buttplug', 'Gem Buttplug', 'epic', 'anus', 'toy', 4], ['mouth-gag', 'Mouth Gag', 'common', 'mouth', 'toy', 2],
+ 18:   ['lace-bra', 'Lace Bra', 'common', 'bra', 'underwear', 0, 2], ['satin-bra', 'Satin Bra', 'rare', 'bra', 'underwear', 0, 4],
+ 19:   ['silk-bra', 'Silk Bra', 'epic', 'bra', 'underwear', 0, 6], ['lace-panties', 'Lace Panties', 'common', 'panties', 'underwear', 0, 2],
+ 20:   ['satin-panties', 'Satin Panties', 'rare', 'panties', 'underwear', 0, 4], ['silk-panties', 'Silk Panties', 'epic', 'panties', 'underwear', 0, 6],
+ 21: ];
+ 22: const consumables: [string, string, string, number][] = [
+ 23:   ['lust-potion', 'Lust Potion', 'rare', 8000], ['love-potion', 'Love Potion', 'rare', 15000], ['berserker-potion', 'Berserker Potion', 'rare', 8000],
+ 24:   ['mindbreak-potion', 'Mindbreak Potion', 'epic', 40000], ['condom', 'Condom', 'common', 3000], ['magic-condom', 'Magic Condom', 'rare', 8000],
+ 25:   ['lust-book', 'Lust Book', 'rare', 15000], ['perverse-book', 'Perverse Book', 'rare', 15000], ['magic-book', 'Magic Book', 'epic', 30000],
+ 26:   ['rose-quartz', 'Rose Quartz', 'rare', 15000], ['maiden-pearl', 'Maiden Pearl', 'rare', 15000],
+ 27: ];
+ 28: const materials: [string, string, string, string, number][] = [
+ 29:   ['steel', 'Steel', 'rare', 'metal', 3000], ['water', 'Water', 'common', 'paper', 1000], ['purple-powder', 'Purple Powder', 'common', 'paper', 1000],
+ 30:   ['black-powder', 'Black Powder', 'common', 'paper', 1000], ['purple-paint', 'Purple Paint', 'common', 'paper', 1000],
+ 31:   ['black-paint', 'Black Paint', 'common', 'paper', 1000], ['book', 'Book', 'common', 'paper', 1000],
+ 32: ];
+ 33: it('C1_I01 holds exactly the approved items', () => {
+ 34:   const approved: Record<string, unknown> = { 'used-condom': { name: 'Used Condom', category: 'accessory', rarity: 'common', kind: 'npc', slot: 'necklace',
+ 35:     intimate: { type: 'keepsake', arousal: 1 }, basePriceMilli: 0 } };
+ 36:   for (const [id, name, rarity, slot, type, arousal, last] of worn) approved[id] = { name, category: type === 'underwear' ? 'outfit' : 'accessory', rarity, kind: 'npc', slot,
+ 37:     intimate: { type, arousal, ...(type === 'piercing' ? { max: last } : {}) }, ...(type === 'underwear' ? { beauty: last } : {}), basePriceMilli: price[rarity] };
+ 38:   for (const [id, name, rarity, basePriceMilli] of consumables) approved[id] = { name, category: 'consumable', rarity, basePriceMilli };
+ 39:   for (const [id, name, rarity, family, basePriceMilli] of materials) approved[id] = { name, category: 'material', rarity, family, basePriceMilli };
+ 40:   expect(Object.keys(approved)).toHaveLength(33);
+ 41:   for (const [id, definition] of Object.entries(approved)) expect(core.ITEM_CATALOG[id], id).toStrictEqual(definition);
+ 42:   expect(Object.keys(core.ITEM_CATALOG).filter(id => core.ITEM_CATALOG[id].intimate)).toStrictEqual(expect.arrayContaining([...worn.map(row => row[0]), 'used-condom']));
+ 43:   expect(Object.values(core.ITEM_CATALOG).filter(d => d.intimate)).toHaveLength(15); expect(core.ITEM_TRIAL.storageCap).toBe(20);
+ 44: });
+ 45: it('C1_I02 leaves the new goods without a recipe until the shop opens, and fixes their fees', () => {
+ 46:   const ids = [...worn, ...consumables, ...materials].map(row => row[0]);
+ 47:   expect(Object.values(core.RECIPES).filter(r => ids.includes(r.output) || r.inputs.some(i => ids.includes(i.defId)))).toStrictEqual([]);
+ 48:   expect(core.CRAFT_TRIAL.slotFamily).toMatchObject({ nipple: 'metal', bra: 'cloth', panties: 'cloth', vagina: 'paper', anus: 'paper', mouth: 'paper' });
+ 49:   expect(core.CRAFT_TRIAL.fees.fixed['gem-buttplug']).toBe(10000); expect(core.CRAFT_TRIAL.fees.fixed['mindbreak-potion']).toBe(8000);
+ 50:   expect(core.CRAFT_TRIAL.brews).toStrictEqual(expect.arrayContaining(['lust-potion', 'love-potion', 'berserker-potion', 'mindbreak-potion']));
+ 51: });
+ 52: it.each<[string, string, Record<string, unknown>, string]>([
+ 53:   ['a Player item in an NPC slot', 'nipple-ring', { kind: 'player' }, 'kind'],
+ 54:   ['a plain accessory in an NPC slot', 'common-ring-npc', { slot: 'mouth' }, 'slot'],
+ 55:   ['an intimate consumable', 'condom', { intimate: { type: 'toy', arousal: 1 } }, 'intimate'],
+ 56:   ['a toy with a skill', 'dildo', { mainStat: 'medical' }, 'mainStat'],
+ 57:   ['a toy in a piercing slot', 'dildo', { slot: 'nipple' }, 'slot'],
+ 58:   ['underwear with a style', 'lace-bra', { style: 'casual' }, 'style'],
+ 59:   ['underwear with arousal', 'lace-bra', { intimate: { type: 'underwear', arousal: 1 } }, 'intimate.arousal'],
+ 60:   ['a piercing without a maximum', 'nipple-ring', { intimate: { type: 'piercing', arousal: 1 } }, 'intimate.max'],
+ 61: ])('C1_I03 refuses %s', (_name, id, change, field) => {
+ 62:   const data = read('items'); expect(() => validateItems(structuredClone(data))).not.toThrow();
+ 63:   Object.assign(data.definitions[id], change);
+ 64:   expect(() => validateItems(data)).toThrow(`items.json#${id}.${field}:`);
+ 65: });
+ 66: it.each<[string, string, Record<string, unknown>, string]>([
+ 67:   ['two finished items', 'make-dildo', { inputs: [{ defId: 'bullet-vibrator', count: 2 }], output: 'dildo', workshops: ['smithy'], feeMilli: 5000 }, 'inputs'],
+ 68:   ['an output without a fee', 'make-silk-bra', { inputs: [{ defId: 'silk', count: 2 }], output: 'silk-bra', workshops: ['smithy'], feeMilli: 5000 }, 'feeMilli'],
+ 69:   ['a paper good at the Hospital', 'make-dildo', { inputs: [{ defId: 'rubber', count: 2 }], output: 'dildo', workshops: ['hospital'], feeMilli: 5000 }, 'workshops'],
+ 70:   ['a potion at the Smithy', 'make-lust-potion', { inputs: [{ defId: 'red-leaf', count: 2 }], output: 'lust-potion', workshops: ['smithy'], feeMilli: 5000 }, 'workshops'],
+ 71: ])('C1_I04 refuses a recipe with %s', (_name, id, recipe, field) => {
+ 72:   const data = read('recipes'); expect(() => validateRecipes(structuredClone(data))).not.toThrow();
+ 73:   data.recipes[id] = { kind: 'fixed', ...recipe };
+ 74:   expect(() => validateRecipes(data)).toThrow(`recipes.json#${id}.${field}`);
+ 75: });
+ 76: it('C1_I05 draws the same Town Market as before for 200 seeds and ten weeks', () => {
+ 77:   // Both digests were taken on main before this set of items was added.
+ 78:   const isMarketItem = required<(d: core.ItemDefinition) => boolean>('isMarketItem');
+ 79:   const market = Array.from({ length: 200 }, (_, seed) => Array.from({ length: 10 }, (_, week) => core.drawItemMarket(seed, week + 1)));
+ 80:   expect(hash(market)).toBe('96556226a3c3741d080eec63ab173b45702e590bb1b606e7be7958b4fd9245da');
+ 81:   expect(market.flat(2).some(offer => core.ITEM_CATALOG[offer.defId].intimate)).toBe(false);
+ 82:   // The weekly find and the Legendary rewards pick from these lists by position.
+ 83:   const pools = ['common', 'rare', 'epic', 'legendary'].map(rarity => Object.keys(core.ITEM_CATALOG).filter(id => isMarketItem(core.ITEM_CATALOG[id]) && core.ITEM_CATALOG[id].rarity === rarity));
+ 84:   expect(hash(pools)).toBe('83c48a8a627f70ac1cb527bccd3e666b0e88bb86bef0a2bf258c6af87eced7aa');
+ 85: });
+ 86: const wardrobe = ['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc', 'common-hand-npc', 'common-top-npc', 'common-bottom-npc',
+ 87:   'common-shoes-npc', 'nipple-ring', 'dildo', 'buttplug', 'mouth-gag', 'lace-bra', 'lace-panties'];
+ 88: function dressed(inventory: number, storage: number): core.ItemsState {
+ 89:   const items = core.createItemsState(42); let id = 1;
+ 90:   items.equipped.npc = Object.fromEntries(wardrobe.map(defId => [core.ITEM_CATALOG[defId].slot!, { id: id++, defId }]));
+ 91:   items.inventory = Array.from({ length: inventory }, () => ({ id: id++, defId: 'common-ring' }));
+ 92:   items.storage = Array.from({ length: storage }, () => ({ item: { id: id++, defId: 'common-ring' }, expiresWeek: 9 }));
+ 93:   items.nextItemId = id; return items;
+ 94: }
+ 95: it('C1_I06 returns fourteen worn pieces to the inventory first and the rest to the storage', () => {
+ 96:   const items = dressed(45, 0), before = JSON.stringify(items);
+ 97:   expect(core.isItemsState(items, ['player', 'npc'])).toBe(true);
+ 98:   const next = core.returnEquippedToStorage(items, 'npc', 7)!;
+ 99:   expect(next.inventory).toHaveLength(50); expect(next.inventory.slice(0, 5).map(item => item.defId)).toStrictEqual(wardrobe.slice(0, 5));
+ 100:   expect(next.storage).toStrictEqual(wardrobe.slice(5).map((defId, i) => ({ item: { id: i + 6, defId }, expiresWeek: 7 + core.ITEM_TRIAL.storageWeeks })));
+ 101:   expect(next.equipped).toStrictEqual({}); expect(core.isItemsState(next, ['player'])).toBe(true); expect(JSON.stringify(items)).toBe(before);
+ 102: });
+ 103: it('C1_I07 returns nothing at all when one of fourteen pieces has no place', () => {
+ 104:   const full = dressed(50, 7), before = JSON.stringify(full);
+ 105:   expect(core.returnEquippedToStorage(full, 'npc', 7)).toBeNull(); expect(JSON.stringify(full)).toBe(before);
+ 106:   expect(core.returnEquippedToStorage(dressed(50, 6), 'npc', 7)!.storage).toHaveLength(20);
+ 107: });
+ 108: it('C1_I08 lets only an NPC wear the six new slots, and only the matching item', () => {
+ 109:   const items = dressed(0, 0); expect(core.isItemsState(items, ['npc'])).toBe(true);
+ 110:   for (const defId of ['nipple-ring', 'dildo', 'buttplug', 'mouth-gag', 'lace-bra', 'lace-panties', 'used-condom']) {
+ 111:     const slot = core.ITEM_CATALOG[defId].slot!, own = core.createItemsState(42); own.nextItemId = 2;
+ 112:     expect(core.isItemsState({ ...own, equipped: { npc: { [slot]: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(true);
+ 113:     expect(core.isItemsState({ ...own, equipped: { player: { [slot]: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(false);
+ 114:     expect(core.isItemsState({ ...own, equipped: { npc: { weapon: { id: 1, defId } } } }, ['player', 'npc']), defId).toBe(false);
+ 115:   }
+ 116: });

## packages/core/src/trial/__tests__/crime.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/crime.test.ts:4 before → packages/core/src/trial/__tests__/crime.test.ts:4 after
- 7: it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-19',50,null]);});
+ 7: it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-20',50,null]);});

## packages/core/src/trial/__tests__/crisis.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/crisis.test.ts:3 before → packages/core/src/trial/__tests__/crisis.test.ts:3 after
- 6:  expect(s.rulesetId).toBe('tile-society-19');
+ 6:  expect(s.rulesetId).toBe('tile-society-20');

## packages/core/src/trial/__tests__/items.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R9: Previously closed nipple slot becomes open; use an unknown slot for rejection.


packages/core/src/trial/__tests__/items.test.ts:6 before → packages/core/src/trial/__tests__/items.test.ts:6 after
- 9:  expect(createSocietyState().society!.rulesetId).toBe('tile-society-19');
+ 9:  expect(createSocietyState().society!.rulesetId).toBe('tile-society-20');

packages/core/src/trial/__tests__/items.test.ts:14 before → packages/core/src/trial/__tests__/items.test.ts:14 after
- 17: it('applies Exclusive bonuses only to the matching class and ignores closed slots',()=>{
+ 17: it('applies Exclusive bonuses only to the matching class and ignores unknown slots',()=>{
- 20:  expect(api.effectiveSkills(base,[{...d,slot:'nipple'}],'makers')).toEqual(base);
+ 20:  expect(api.effectiveSkills(base,[{...d,slot:'tail' as never}],'makers')).toEqual(base);

## packages/core/src/trial/__tests__/law.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/law.test.ts:9 before → packages/core/src/trial/__tests__/law.test.ts:9 after
- 12:   expect(society.rulesetId).toBe('tile-society-19');
+ 12:   expect(society.rulesetId).toBe('tile-society-20');

## packages/core/src/trial/__tests__/order.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/order.test.ts:30 before → packages/core/src/trial/__tests__/order.test.ts:30 after
- 33:  expect(s.society!.rulesetId).toBe('tile-society-19');
+ 33:  expect(s.society!.rulesetId).toBe('tile-society-20');

## packages/core/src/trial/__tests__/outfits.test.ts

R5: 33 new definitions; count ordinary definitions with intimate/building/first-eight filters and preserve the old subset hash.


packages/core/src/trial/__tests__/outfits.test.ts:11 before → packages/core/src/trial/__tests__/outfits.test.ts:11 after
- 14: const npcOutfits = Object.entries(ITEM_CATALOG).filter(([, d]) => d.category === 'outfit' && d.kind === 'npc');
+ 14: const npcOutfits = Object.entries(ITEM_CATALOG).filter(([, d]) => d.category === 'outfit' && d.kind === 'npc' && !d.intimate);

## packages/core/src/trial/__tests__/outside.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/outside.test.ts:18 before → packages/core/src/trial/__tests__/outside.test.ts:18 after
- 21:  expect(s.rulesetId).toBe('tile-society-19');
+ 21:  expect(s.rulesetId).toBe('tile-society-20');

## packages/core/src/trial/__tests__/society-p7b.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/core/src/trial/__tests__/society-p7b.test.ts:89 before → packages/core/src/trial/__tests__/society-p7b.test.ts:89 after
- 92:   expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-19', 'tile-society-19']);
+ 92:   expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-20', 'tile-society-20']);

## packages/core/src/trial/__tests__/society.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/core/src/trial/__tests__/society.test.ts:5 before → packages/core/src/trial/__tests__/society.test.ts:5 after
- 8:     rulesetId: 'tile-society-19', difficulty: 'normal', standing:50,
+ 8:     rulesetId: 'tile-society-20', difficulty: 'normal', standing:50,

packages/core/src/trial/__tests__/society.test.ts:21 before → packages/core/src/trial/__tests__/society.test.ts:21 after
+ 24:       drugShelf: [
+ 25:         { defId: 'lace-bra', priceMilli: 5000 },
+ 26:         { defId: 'bullet-vibrator', priceMilli: 5000 },
+ 27:         { defId: 'dildo', priceMilli: 15000 },
+ 28:         { defId: 'silk-bra', priceMilli: 40000 },
+ 29:       ],

packages/core/src/trial/__tests__/society.test.ts:83 before → packages/core/src/trial/__tests__/society.test.ts:89 after
+ 92:     drugShelf: [
+ 93:       { defId: 'lace-bra', priceMilli: 5000 },
+ 94:       { defId: 'buttplug', priceMilli: 5000 },
+ 95:       { defId: 'satin-panties', priceMilli: 15000 },
+ 96:       { defId: 'gem-barbell', priceMilli: 40000 },
+ 97:     ],

## packages/core/src/world/__tests__/npc-figure.test.ts

R10: Historical digests project away new fields, retaining original digest constants.


packages/core/src/world/__tests__/npc-figure.test.ts:56 before → packages/core/src/world/__tests__/npc-figure.test.ts:56 after
- 59:       return { npc, profile: { ...profile, appearance } };
+ 59:       // The hash is older than the P6-C fields of the condition.
+ 60:       const { parts, marks, perfume, surgeryWeek, basics } = npc.condition;
+ 61:       return { npc: { ...npc, condition: { parts, marks, perfume, surgeryWeek, basics } }, profile: { ...profile, appearance } };

## packages/core/src/world/__tests__/session.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/core/src/world/__tests__/session.test.ts:29 before → packages/core/src/world/__tests__/session.test.ts:29 after
- 32:   ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-19');
+ 32:   ], drugShelf: seed === 0 ? [
+ 33:     { defId: 'mouth-gag', priceMilli: 5000 },
+ 34:     { defId: 'lace-bra', priceMilli: 5000 },
+ 35:     { defId: 'satin-bra', priceMilli: 15000 },
+ 36:     { defId: 'gem-barbell', priceMilli: 40000 },
+ 37:   ] : [
+ 38:     { defId: 'nipple-ring', priceMilli: 5000 },
+ 39:     { defId: 'lace-bra', priceMilli: 5000 },
+ 40:     { defId: 'dildo', priceMilli: 15000 },
+ 41:     { defId: 'gem-barbell', priceMilli: 40000 },
+ 42:   ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-20');

## packages/persistence/src/__tests__/character-life-save.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/persistence/src/__tests__/character-life-save.test.ts:17 before → packages/persistence/src/__tests__/character-life-save.test.ts:17 after
- 20:   expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-19' });
+ 20:   expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-20' });

packages/persistence/src/__tests__/character-life-save.test.ts:91 before → packages/persistence/src/__tests__/character-life-save.test.ts:91 after
- 94:  expect(value.cityRulesetId).toBe('tile-society-19');
+ 94:  expect(value.cityRulesetId).toBe('tile-society-20');

## packages/persistence/src/__tests__/fixtures/society-v20/life-5-weeks.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"nipple-ring","priceMilli":5000},{"defId":"lace-bra","priceMilli":5000},{"defId":"satin-bra","priceMilli":15000},{"defId":"gem-buttplug","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-crime-death.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"mouth-gag","priceMilli":5000},{"defId":"nipple-ring","priceMilli":5000},{"defId":"maiden-pearl","priceMilli":15000},{"defId":"gem-buttplug","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-crime-raid.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"mouth-gag","priceMilli":5000},{"defId":"lace-panties","priceMilli":5000},{"defId":"maiden-pearl","priceMilli":15000},{"defId":"silk-panties","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-crime-robbery.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"lace-panties","priceMilli":5000},{"defId":"satin-panties","priceMilli":15000},{"defId":"silk-bra","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-crime-wound.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"mouth-gag","priceMilli":5000},{"defId":"nipple-ring","priceMilli":5000},{"defId":"maiden-pearl","priceMilli":15000},{"defId":"gem-buttplug","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-demand-card.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"buttplug","priceMilli":5000},{"defId":"satin-panties","priceMilli":15000},{"defId":"gem-barbell","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-laws.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"buttplug","priceMilli":5000},{"defId":"lace-panties","priceMilli":5000},{"defId":"satin-bra","priceMilli":15000},{"defId":"gem-barbell","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-new-game.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"buttplug","priceMilli":5000},{"defId":"satin-panties","priceMilli":15000},{"defId":"gem-barbell","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/life-rebellion-last-week.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"buttplug","priceMilli":5000},{"defId":"satin-panties","priceMilli":15000},{"defId":"gem-barbell","priceMilli":40000}]}]

## packages/persistence/src/__tests__/fixtures/society-v20/new-game.json

New C1 test/fixture (not an existing assertion).

[{"path":"$.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"bullet-vibrator","priceMilli":5000},{"defId":"dildo","priceMilli":15000},{"defId":"silk-bra","priceMilli":40000}]}]

## packages/persistence/src/__tests__/item-records.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/item-records.test.ts:15 before → packages/persistence/src/__tests__/item-records.test.ts:15 after
- 18:  expect(Object.keys(stored.society.items)).toEqual(['nextItemId','materials','market','goals']);
+ 18:  expect(Object.keys(stored.society.items)).toEqual(['nextItemId','materials','market','goals','drugShelf']);

packages/persistence/src/__tests__/item-records.test.ts:31 before → packages/persistence/src/__tests__/item-records.test.ts:31 after
- 34:  const root=new URL('./fixtures/society-v19/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-'));
+ 34:  const root=new URL('./fixtures/society-v20/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-'));

## packages/persistence/src/__tests__/items-rebuild-order.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/persistence/src/__tests__/items-rebuild-order.test.ts:56 before → packages/persistence/src/__tests__/items-rebuild-order.test.ts:56 after
- 59:   const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state: s });
+ 59:   const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-20', state: s });

## packages/persistence/src/__tests__/npc-life-records.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/persistence/src/__tests__/npc-life-records.test.ts:62 before → packages/persistence/src/__tests__/npc-life-records.test.ts:62 after
- 65:   const current = new URL('./fixtures/society-v19/', import.meta.url), historical = new URL('./fixtures/society-v16/', import.meta.url);
+ 65:   const current = new URL('./fixtures/society-v20/', import.meta.url), historical = new URL('./fixtures/society-v16/', import.meta.url);
- 70:     expect(decoded.state.city.society!.rulesetId).toBe('tile-society-19');
+ 70:     expect(decoded.state.city.society!.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/npc-life-records.test.ts:78 before → packages/persistence/src/__tests__/npc-life-records.test.ts:78 after
- 81:   expect(state.city.society!.rulesetId).toBe('tile-society-19');
+ 81:   expect(state.city.society!.rulesetId).toBe('tile-society-20');

## packages/persistence/src/__tests__/session-records.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/session-records.test.ts:14 before → packages/persistence/src/__tests__/session-records.test.ts:14 after
- 17:       if (version === 'society-v14' || version === 'society-v15' || version === 'society-v16' || version === 'society-v17' || version === 'society-v18') {
+ 17:       if (version === 'society-v14' || version === 'society-v15' || version === 'society-v16' || version === 'society-v17' || version === 'society-v18' || version === 'society-v19') {

packages/persistence/src/__tests__/session-records.test.ts:24 before → packages/persistence/src/__tests__/session-records.test.ts:24 after
- 27:       if (version === 'society-v19') {
+ 27:       if (version === 'society-v20') {

packages/persistence/src/__tests__/session-records.test.ts:69 before → packages/persistence/src/__tests__/session-records.test.ts:69 after
- 72:   const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string; acquisition?: unknown; difficulty?: unknown; mansion?: unknown } };
+ 72:   const city = rows.find(row => row.table === 'city')!.value as { society: { rulesetId: string; items: object; acquisition?: unknown; difficulty?: unknown; mansion?: unknown } };
+ 73:   Reflect.deleteProperty(city.society.items, 'drugShelf');

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/persistence/src/__tests__/society-new-game-fixture.test.ts:5 before → packages/persistence/src/__tests__/society-new-game-fixture.test.ts:5 after
- 8:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v19/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-19',state}),'utf8');
- 9:  const bytes = readFileSync(new URL('./fixtures/society-v19/new-game.json', import.meta.url), 'utf8');
+ 8:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v20/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-20',state}),'utf8');
+ 9:  const bytes = readFileSync(new URL('./fixtures/society-v20/new-game.json', import.meta.url), 'utf8');
- 12:  const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-19', state }) });
+ 12:  const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-20', state }) });

packages/persistence/src/__tests__/society-new-game-fixture.test.ts:22 before → packages/persistence/src/__tests__/society-new-game-fixture.test.ts:22 after
- 25:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v19/life-new-game.json',import.meta.url),encoded.text,'utf8');
- 26:  const bytes = readFileSync(new URL('./fixtures/society-v19/life-new-game.json', import.meta.url), 'utf8');
+ 25:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v20/life-new-game.json',import.meta.url),encoded.text,'utf8');
+ 26:  const bytes = readFileSync(new URL('./fixtures/society-v20/life-new-game.json', import.meta.url), 'utf8');
- 31:  const bytes=readFileSync(new URL('./fixtures/society-v19/life-new-game.json',import.meta.url),'utf8');
+ 31:  const bytes=readFileSync(new URL('./fixtures/society-v20/life-new-game.json',import.meta.url),'utf8');
- 38:  const bytes = readFileSync(new URL('./fixtures/society-v19/life-new-game.json',import.meta.url),'utf8');
+ 38:  const bytes = readFileSync(new URL('./fixtures/society-v20/life-new-game.json',import.meta.url),'utf8');

## packages/persistence/src/__tests__/society-v9-fixture.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/persistence/src/__tests__/society-v9-fixture.test.ts:4 before → packages/persistence/src/__tests__/society-v9-fixture.test.ts:4 after
- 7: it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-19'));
+ 7: it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-20'));

## packages/persistence/src/__tests__/upgrade-v14.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/upgrade-v14.test.ts:1 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:1 after
- 4: import { withNpcs } from '@haven/core/testing/npcs';
+ 4: import { withNpcs, withoutV20 } from '@haven/core/testing/npcs';

packages/persistence/src/__tests__/upgrade-v14.test.ts:15 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:15 after
- 18:   expect(loaded.state.city.society?.rulesetId).toBe('tile-society-19');
+ 18:   expect(loaded.state.city.society?.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/upgrade-v14.test.ts:26 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:26 after
- 29:   expect(city?.society?.rulesetId).toBe('tile-society-19');
+ 29:   expect(city?.society?.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/upgrade-v14.test.ts:39 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:39 after
- 42:   const old = JSON.parse(JSON.stringify(full));
+ 42:   const old = withoutV20(JSON.parse(JSON.stringify(full)));

packages/persistence/src/__tests__/upgrade-v14.test.ts:69 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:69 after
- 72:   const oldFields = JSON.parse(JSON.stringify(upgraded));
+ 72:   const oldFields = withoutV20(JSON.parse(JSON.stringify(upgraded)));

packages/persistence/src/__tests__/upgrade-v14.test.ts:105 before → packages/persistence/src/__tests__/upgrade-v14.test.ts:105 after
- 108:   const current = JSON.parse(readFileSync(new URL('./fixtures/society-v19/life-new-game.json', import.meta.url), 'utf8'));
+ 108:   const current = JSON.parse(readFileSync(new URL('./fixtures/society-v20/life-new-game.json', import.meta.url), 'utf8'));

## packages/persistence/src/__tests__/upgrade-v15.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/upgrade-v15.test.ts:1 before → packages/persistence/src/__tests__/upgrade-v15.test.ts:1 after
+ 4: import { withV20, withV20City, withoutV20 } from '@haven/core/testing/npcs';

packages/persistence/src/__tests__/upgrade-v15.test.ts:39 before → packages/persistence/src/__tests__/upgrade-v15.test.ts:40 after
- 42:   const old = structuredClone(state) as Session;
+ 43:   const old = withoutV20(structuredClone(state)) as Session;

packages/persistence/src/__tests__/upgrade-v15.test.ts:47 before → packages/persistence/src/__tests__/upgrade-v15.test.ts:48 after
- 50:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 51:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');
- 54:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
+ 55:   return withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session);

packages/persistence/src/__tests__/upgrade-v15.test.ts:69 before → packages/persistence/src/__tests__/upgrade-v15.test.ts:70 after
- 72:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-19');
+ 73:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-20');
- 76:     const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-19', state: expected });
+ 77:     const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-20', state: expected });
- 78:     expect(Buffer.byteLength(wanted, 'utf8') - Buffer.byteLength(bytes, 'utf8')).toBe(101);
+ 79:     const shelf = `,"drugShelf":${JSON.stringify(expected.city.society!.items.drugShelf)}`;
+ 80:     expect(Buffer.byteLength(wanted, 'utf8') - Buffer.byteLength(bytes, 'utf8') - shelf.length).toBe(101);

packages/persistence/src/__tests__/upgrade-v15.test.ts:87 before → packages/persistence/src/__tests__/upgrade-v15.test.ts:89 after
- 90:   expect(world.state).toStrictEqual({ ...oldWorld, city: { ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-19' } } });
+ 92:   expect(world.state).toStrictEqual({ ...oldWorld, city: withV20City({ ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-20' } }) });

## packages/persistence/src/__tests__/upgrade-v16.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/upgrade-v16.test.ts:1 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:1 after
+ 4: import { withV20, withoutV20 } from '@haven/core/testing/npcs';

packages/persistence/src/__tests__/upgrade-v16.test.ts:32 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:33 after
- 35:   const old = structuredClone(state);
+ 36:   const old = withoutV20(structuredClone(state));

packages/persistence/src/__tests__/upgrade-v16.test.ts:69 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:70 after
- 72:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 73:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');

packages/persistence/src/__tests__/upgrade-v16.test.ts:78 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:79 after
- 81:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles };
+ 82:   return withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles });

packages/persistence/src/__tests__/upgrade-v16.test.ts:111 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:112 after
- 114:     expect(next?.city.society!.rulesetId).toBe('tile-society-19');
+ 115:     expect(next?.city.society!.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/upgrade-v16.test.ts:130 before → packages/persistence/src/__tests__/upgrade-v16.test.ts:131 after
- 133:   expect(decoded.state.city.society!.rulesetId).toBe('tile-society-19');
+ 134:   expect(decoded.state.city.society!.rulesetId).toBe('tile-society-20');

## packages/persistence/src/__tests__/upgrade-v17.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/persistence/src/__tests__/upgrade-v17.test.ts:1 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:1 after
- 4: import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
+ 4: import { NPC_TEST_KEYS, withNpcs, withoutV20, withV20 } from '@haven/core/testing/npcs';

packages/persistence/src/__tests__/upgrade-v17.test.ts:28 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:28 after
- 31:   Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17');
+ 31:   Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(old);

packages/persistence/src/__tests__/upgrade-v17.test.ts:40 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:40 after
- 43:   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 43:   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');
- 45:   return next;
+ 45:   return withV20(next);

packages/persistence/src/__tests__/upgrade-v17.test.ts:52 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:52 after
- 55:   const result = structuredClone(next); Reflect.set(result.city.society!, 'rulesetId', 'tile-society-17');
+ 55:   const result = withoutV20(structuredClone(next)); Reflect.set(result.city.society!, 'rulesetId', 'tile-society-17');

packages/persistence/src/__tests__/upgrade-v17.test.ts:96 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:96 after
- 99:   expect(loaded.state.city.society!.rulesetId).toBe('tile-society-19');
+ 99:   expect(loaded.state.city.society!.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/upgrade-v17.test.ts:184 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:184 after
- 187:   expect(persistence.deserializeCharacterLifeSave(encode(next, 19))).toStrictEqual(INVALID);
+ 187:   expect(persistence.deserializeCharacterLifeSave(encode(next, 20))).toStrictEqual(INVALID);

packages/persistence/src/__tests__/upgrade-v17.test.ts:209 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:209 after
- 212:   Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17');
+ 212:   Reflect.set(old.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(old);

packages/persistence/src/__tests__/upgrade-v17.test.ts:270 before → packages/persistence/src/__tests__/upgrade-v17.test.ts:270 after
- 273:   const control = encode(state, 19);
+ 273:   const control = encode(state, 20);
- 277:   const invalid = encode(state, 19);
+ 277:   const invalid = encode(state, 20);
- 279:   ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 19))).toStrictEqual({ success: true, state });
+ 279:   ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 20))).toStrictEqual({ success: true, state });

## packages/persistence/src/__tests__/upgrade-v18.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.
R12: D306 maximal new fields and fourteen worn pieces; keep 1 MiB limit.


packages/persistence/src/__tests__/upgrade-v18.test.ts:1 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:1 after
- 4: import { withNpcs } from '@haven/core/testing/npcs';
+ 4: import { v20Condition, withNpcs, withV20, withV20City } from '@haven/core/testing/npcs';

packages/persistence/src/__tests__/upgrade-v18.test.ts:14 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:14 after
- 17: const fresh = (): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(part => [part,
+ 17: const fresh = (lust = 0): core.NpcCondition => ({ parts: Object.fromEntries(parts.map(part => [part,
- 19:   marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true } });
+ 19:   marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true }, ...v20Condition(lust) });
+ 20: const v19Condition = (npc: OldNpc) => { const { parts, marks, perfume, surgeryWeek, basics } = fresh(npc.life.lust); return { parts, marks, perfume, surgeryWeek, basics }; };

packages/persistence/src/__tests__/upgrade-v18.test.ts:28 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:29 after
- 31:   const result = structuredClone(source); result.city.society.rulesetId = 'tile-society-19';
- 32:   for (const npc of result.npcs) { Object.assign(npc.ntr, { strayed: false }); Object.assign(npc, { condition: fresh() }); }
- 33:   return result as unknown as Session;
+ 32:   const result = structuredClone(source); result.city.society.rulesetId = 'tile-society-20';
+ 33:   for (const npc of result.npcs) { Object.assign(npc.ntr, { strayed: false }); Object.assign(npc, { condition: v19Condition(npc) }); }
+ 34:   return withV20(result) as unknown as Session;
- 37: it('D301 upgrades all ten frozen v18 saves with exactly the two version paths', () => {
+ 38: it('D301 upgrades all ten frozen v18 saves with exactly the version paths and the shelf', () => {
- 43:       wanted.rulesetId = 'tile-society-19'; wanted.state.society.rulesetId = 'tile-society-19';
+ 44:       wanted.rulesetId = 'tile-society-20'; wanted.state.society.rulesetId = 'tile-society-20'; withV20City(wanted.state);
- 45:       expect(JSON.stringify({ ...input, rulesetId: 'tile-society-19', state })).toBe(JSON.stringify(wanted));
+ 46:       expect(JSON.stringify({ ...input, rulesetId: 'tile-society-20', state })).toBe(JSON.stringify(wanted));
- 48:       wanted.cityRulesetId = 'tile-society-19'; wanted.state.city.society.rulesetId = 'tile-society-19';
+ 49:       wanted.cityRulesetId = 'tile-society-20'; wanted.state.city.society.rulesetId = 'tile-society-20'; withV20City(wanted.state.city);
- 51:       expect(encode(loaded.state, 19)).toBe(JSON.stringify(wanted));
+ 52:       expect(encode(loaded.state, 20)).toBe(JSON.stringify(wanted));

packages/persistence/src/__tests__/upgrade-v18.test.ts:60 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:61 after
- 63:   for (const npc of next.npcs) { expect(npc.condition).toStrictEqual(fresh()); expect(npc.ntr.strayed).toBe(false); }
+ 64:   for (const npc of next.npcs) { expect(npc.condition).toStrictEqual(fresh(npc.life.lust)); expect(npc.ntr.strayed).toBe(false); }

packages/persistence/src/__tests__/upgrade-v18.test.ts:70 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:71 after
- 73:     const bad = old(); if (key === 'condition') Object.assign(bad.npcs[0], { condition: fresh() }); else Object.assign(bad.npcs[0].ntr, { strayed: false });
+ 74:     const bad = old(); if (key === 'condition') Object.assign(bad.npcs[0], { condition: v19Condition(bad.npcs[0]) }); else Object.assign(bad.npcs[0].ntr, { strayed: false });

packages/persistence/src/__tests__/upgrade-v18.test.ts:81 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:82 after
- 84:       expect(result?.society?.rulesetId).toBe('tile-society-19');
+ 85:       expect(result?.society?.rulesetId).toBe('tile-society-20');
- 87:       if (!result.success) throw Error(result.error.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-19');
+ 88:       if (!result.success) throw Error(result.error.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-20');

packages/persistence/src/__tests__/upgrade-v18.test.ts:98 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:99 after
- 101:   expect(result.state.city.society!.rulesetId).toBe('tile-society-19'); expect(result.state.profiles).toStrictEqual(source.profiles);
- 102:   for (const npc of result.state.npcs) { expect(npc.condition).toStrictEqual(fresh()); expect(npc.ntr.strayed).toBe(false); }
+ 102:   expect(result.state.city.society!.rulesetId).toBe('tile-society-20'); expect(result.state.profiles).toStrictEqual(source.profiles);
+ 103:   for (const npc of result.state.npcs) { expect(npc.condition).toStrictEqual(fresh(npc.life.lust)); expect(npc.ntr.strayed).toBe(false); }

packages/persistence/src/__tests__/upgrade-v18.test.ts:118 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:119 after
- 121:   expect(persistence.deserializeCharacterLifeSave(encode(current, 19))).toStrictEqual(INVALID);
+ 122:   expect(persistence.deserializeCharacterLifeSave(encode(current, 20))).toStrictEqual(INVALID);

packages/persistence/src/__tests__/upgrade-v18.test.ts:153 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:154 after
- 156: it('D306 round trips the exact U011 100-NPC workload with maximal condition below 1 MiB', () => {
+ 157: it('D306 round trips the exact U011 100-NPC workload with maximal condition and fourteen worn pieces below 1 MiB', () => {

packages/persistence/src/__tests__/upgrade-v18.test.ts:176 before → packages/persistence/src/__tests__/upgrade-v18.test.ts:177 after
+ 180:     Object.assign(npc.condition, { lustOpen: 100, pheromoneUntil: 42, berserkUntil: 42, bookWeek: 40, loveGain: 10, doses: { lust: 40, love: 40, berserker: 40, mindbreak: 40 } });
+ 181:     const { items } = state.city.society!;
+ 182:     items.equipped[npc.character.id] = Object.fromEntries(['common-weapon-npc', 'common-earrings-npc', 'common-necklace-npc', 'common-ring-npc', 'common-hand-npc', 'common-top-npc',
+ 183:       'common-bottom-npc', 'common-shoes-npc', 'nipple-barbell', 'bullet-vibrator', 'gem-buttplug', 'mouth-gag', 'satin-panties', 'satin-bra'].map(defId => [core.ITEM_CATALOG[defId].slot!, { id: items.nextItemId++, defId }]));
+ 184:     const gear = (slot: core.GearSlot) => ({ itemId: items.equipped[npc.character.id][slot]!.id, weeks: 1000 });
+ 185:     npc.condition.gear = { nipple: gear('nipple'), vagina: gear('vagina'), anus: gear('anus'), mouth: gear('mouth') };

## packages/persistence/src/__tests__/upgrade-v19.test.ts

New C1 test/fixture (not an existing assertion).


packages/persistence/src/__tests__/upgrade-v19.test.ts:0 before → packages/persistence/src/__tests__/upgrade-v19.test.ts:1 after
+ 1: import { readFileSync, readdirSync } from 'node:fs';
+ 2: import { expect, it } from 'vitest';
+ 3: import * as core from '@haven/core';
+ 4: import { v20Condition, withV20 } from '@haven/core/testing/npcs';
+ 5: import { executeCharacterLifeCommand } from '@haven/simulation';
+ 6: import * as persistence from '../index.js';
+ 7: 
+ 8: // Catches an upgrade that changes more than the new fields, repairs a broken save, or loses what is open in the week.
+ 9: type Session = core.CharacterLifeSessionState;
+ 10: type Old = Omit<Session, 'city'> & { city: Omit<Session['city'], 'society'> & { society: Omit<core.SocietyState, 'rulesetId'> & { rulesetId: string } } };
+ 11: const OLD = { success: false, error: { code: 'INCOMPATIBLE_SAVE', message: 'This checkpoint is from an older version of Haven and can no longer be played. Start a New Game.' } };
+ 12: const NEW_KEYS = ['lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek'];
+ 13: const encode = (state: unknown, version: number) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-' + version, state });
+ 14: function required<T>(name: string): T {
+ 15:   const fn: unknown = Reflect.get(persistence, name); expect(fn, 'P6-C missing feature: ' + name).toBeTypeOf('function'); return fn as T;
+ 16: }
+ 17: const upgradeSession = (raw: unknown, week = 7) => required<(raw: unknown, week: number) => Session | null>('upgradeV19Session')(raw, week);
+ 18: // An open refusal, a planned encounter, a raised lot, two NPCs with a used body, and a brew in the Hospital.
+ 19: function source(): Old {
+ 20:   const state = (JSON.parse(readFileSync(new URL('../../../core/src/condition/__tests__/fixtures/generator-v18.json', import.meta.url), 'utf8')) as { occupiedV18: { midweek: Old } }).occupiedV18.midweek;
+ 21:   state.city.society.rulesetId = 'tile-society-19';
+ 22:   const part = { wear: 0, worn: 0, permanent: false, load: 0, careWeek: null };
+ 23:   for (const [index, npc] of state.npcs.entries()) {
+ 24:     npc.ntr.strayed = false;
+ 25:     Object.assign(npc, { condition: { parts: { hand: { ...part, wear: 30 + index }, mouth: { ...part }, breast: { ...part }, vagina: { ...part }, ass: { ...part } },
+ 26:       marks: [], perfume: { kind: 'rose', untilWeek: 8 }, surgeryWeek: null, basics: { rags: true, bra: false, panties: true } } });
+ 27:   }
+ 28:   state.city.tiles.find(tile => tile.id === 'service-1')!.building = { typeId: 'hospital', level: 1, workers: 0, enabled: true };
+ 29:   Object.assign(state.city.society.items, { nextItemId: 2, workshops: { 'service-1': { orders: [{ recipeId: 'brew-heal-potion-1', items: [], materials: { 'green-leaf': 2 }, feeMilli: core.RECIPES['brew-heal-potion-1'].feeMilli }], ready: [] } } });
+ 30:   state.city.society.items.inventory = [{ id: 1, defId: 'common-top' }];
+ 31:   return state;
+ 32: }
+ 33: const expected = (old: Old) => { const next = structuredClone(old); next.city.society.rulesetId = 'tile-society-20'; return withV20(next) as unknown as Session; };
+ 34: const rowsOf = (state: Old) => persistence.sessionToRecords('c1', state as unknown as Session);
+ 35: it('C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf', () => {
+ 36:   const root = new URL('./fixtures/', import.meta.url), names = readdirSync(new URL('society-v19/', root)).sort();
+ 37:   expect(Reflect.get(persistence, 'V19_RULESET')).toBe('tile-society-19'); expect(names).toHaveLength(10); expect(readdirSync(new URL('society-v20/', root)).sort()).toStrictEqual(names);
+ 38:   for (const name of names) {
+ 39:     const before = readFileSync(new URL('society-v19/' + name, root), 'utf8'), after = readFileSync(new URL('society-v20/' + name, root), 'utf8');
+ 40:     const old = JSON.parse(before), next = JSON.parse(after), life = name !== 'new-game.json', city = life ? next.state.city : next.state, { items } = city.society;
+ 41:     if (life) { const loaded = persistence.deserializeCharacterLifeSave(before); if (!loaded.success) throw Error(name + loaded.error.message); expect(encode(loaded.state, 20)).toBe(after); }
+ 42:     else expect(JSON.stringify(required<(raw: unknown) => unknown>('upgradeV19City')(old.state))).toBe(JSON.stringify(next.state));
+ 43:     expect(items.drugShelf).toStrictEqual(core.drawDrugShelf(city.world.worldMetadata.worldSeed, city.world.week));
+ 44:     delete items.drugShelf; city.society.rulesetId = next[life ? 'cityRulesetId' : 'rulesetId'] = 'tile-society-19';
+ 45:     expect(JSON.stringify(next)).toBe(before);
+ 46:   }
+ 47: });
+ 48: it('C1_P02 adds exactly the new fields for owned NPCs through every format and leaves the source alone', () => {
+ 49:   const old = source(), before = JSON.stringify(old), wanted = expected(old), next = upgradeSession(old)!;
+ 50:   expect(JSON.stringify(next)).toBe(JSON.stringify(wanted)); expect(Object.keys(next.city.society!.items).slice(-2)).toStrictEqual(['drugShelf', 'workshops']);
+ 51:   for (const [index, npc] of next.npcs.entries()) {
+ 52:     expect(npc.condition).toStrictEqual({ ...old.npcs[index].condition, ...v20Condition(npc.life.lust) });
+ 53:     expect(Object.keys(npc.condition).slice(-7)).toStrictEqual(NEW_KEYS); expect(npc.condition.lustOpen).toBeGreaterThan(0);
+ 54:   }
+ 55:   expect(next.npcs[0].condition.gear).not.toBe(next.npcs[1].condition.gear);
+ 56:   const { city, outside, npcs, bonds } = old, world = required<(raw: unknown) => unknown>('upgradeV19WorldSession'), roster = required<(raw: unknown) => unknown>('upgradeV19NpcWorldSession');
+ 57:   expect(required<(raw: unknown) => unknown>('upgradeV19City')(city)).toStrictEqual(wanted.city);
+ 58:   expect(world({ city, outside })).toStrictEqual({ city: wanted.city, outside }); expect(world(old)).toBeNull();
+ 59:   expect(roster({ city, outside, npcs, bonds })).toStrictEqual({ city: wanted.city, outside, npcs: wanted.npcs, bonds }); expect(roster({ city, outside, npcs })).toBeNull();
+ 60:   expect(persistence.deserializeWorldSessionSave(JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state: { city, outside } })))
+ 61:     .toStrictEqual({ success: true, state: { city: wanted.city, outside } });
+ 62:   expect(persistence.deserializeCharacterLifeSave(encode(old, 19))).toStrictEqual({ success: true, state: wanted });
+ 63:   const rows = rowsOf(old), stored = JSON.stringify(rows);
+ 64:   expect(persistence.recordsToSession(rows)).toStrictEqual(wanted); expect(JSON.stringify(rows)).toBe(stored); expect(JSON.stringify(old)).toBe(before);
+ 65:   expect(persistence.recordsToSession(persistence.sessionToRecords('c1', next))).toStrictEqual(next);
+ 66: });
+ 67: it.each<[string, (state: Old) => void]>([
+ 68:   ['a shelf from nowhere', s => { Object.assign(s.city.society.items, { drugShelf: [] }); }],
+ 69:   ['one new condition field', s => { Object.assign(s.npcs[0].condition, { lustOpen: 0 }); }],
+ 70:   ['no condition', s => { Reflect.deleteProperty(s.npcs[0], 'condition'); }],
+ 71:   ['wear above 100', s => { s.npcs[0].condition.parts.hand.wear = 101; }],
+ 72:   ['text for Lust', s => { Reflect.set(s.npcs[0].life, 'lust', '20'); }],
+ 73:   ['no items', s => { Reflect.deleteProperty(s.city.society, 'items'); }],
+ 74:   ['a negative week', s => { s.city.world.week = -7; }],
+ 75: ])('C1_P03 refuses a v19 save with %s and repairs nothing', (_name, damage) => {
+ 76:   expect(upgradeSession(source())).not.toBeNull();
+ 77:   const old = source(); damage(old); const before = JSON.stringify(old);
+ 78:   expect(upgradeSession(old)).toBeNull(); expect(persistence.deserializeCharacterLifeSave(encode(old, 19))).toStrictEqual(OLD); expect(JSON.stringify(old)).toBe(before);
+ 79: });
+ 80: it('C1_P04 refuses a v19 save for another week or with a getter, without running it', () => {
+ 81:   const old = source(); expect(upgradeSession(old, 8)).toBeNull(); expect(upgradeSession(old, 0)).toBeNull();
+ 82:   let reads = 0; Object.defineProperty(old.npcs[0], 'condition', { enumerable: true, get() { reads++; throw Error('getter'); } });
+ 83:   expect(upgradeSession(old)).toBeNull(); expect(reads).toBe(0);
+ 84: });
+ 85: it('C1_P05 keeps the refusal, the plan, the lot and the brew, and plays the week on', () => {
+ 86:   const old = source(), play = () => {
+ 87:     let state = upgradeSession(old)!;
+ 88:     expect(state.player.actions).toStrictEqual(old.player.actions); expect(state.npcs[1].ntr.planned).toStrictEqual(old.npcs[1].ntr.planned);
+ 89:     expect(state.city.society!.acquisition).toStrictEqual(old.city.society.acquisition); expect(state.city.society!.items.workshops).toStrictEqual(old.city.society.items.workshops);
+ 90:     for (const command of [{ type: 'ANSWER_REFUSAL', choice: 'accept' }, { type: 'WITHDRAW_BID', source: 'auction-house' }, { type: 'END_WEEK', expectedWeek: 7 }]) {
+ 91:       const result = executeCharacterLifeCommand(state, { ...command, expectedRevision: state.city.revision });
+ 92:       if (!result.success) throw Error(command.type + ': ' + result.error.message); state = result.next;
+ 93:     }
+ 94:     return state;
+ 95:   };
+ 96:   const played = play(); expect(play()).toStrictEqual(played); expect(played.city.world.week).toBe(8); expect(played.player.actions.pending).toBeNull();
+ 97:   expect(played.city.society!.items.drugShelf).toStrictEqual(core.drawDrugShelf(played.city.world.worldMetadata.worldSeed, 8));
+ 98: });

## packages/simulation/src/__tests__/craft-week-replay.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R10: Historical digests project away new fields, retaining original digest constants.


packages/simulation/src/__tests__/craft-week-replay.test.ts:1 before → packages/simulation/src/__tests__/craft-week-replay.test.ts:1 after
- 3: import { createSocietyState, isItemsState } from '@haven/core';
+ 3: import { createSocietyState, isItemsState, type ItemsState } from '@haven/core';

packages/simulation/src/__tests__/craft-week-replay.test.ts:15 before → packages/simulation/src/__tests__/craft-week-replay.test.ts:15 after
+ 18: // The digests predate the Drug Store shelf of ruleset 20, the only key it adds here.
+ 19: const noShelf = ({ drugShelf: _shelf, ...items }: ItemsState) => items;

packages/simulation/src/__tests__/craft-week-replay.test.ts:28 before → packages/simulation/src/__tests__/craft-week-replay.test.ts:30 after
- 31:   const reports = [], itemStates = [];
+ 33:   const reports = [], itemStates: ItemsState[] = [];
- 37:   expect(city.society!.rulesetId).toBe('tile-society-19');
+ 39:   expect(city.society!.rulesetId).toBe('tile-society-20');
- 39:   expect({ reports:hash(reports),items:hash(itemStates),city:hash({ ...city, society: { ...city.society, rulesetId: 'tile-society-15' } }) }).toEqual(expected);
+ 41:   expect({ reports:hash(reports),items:hash(itemStates.map(noShelf)),city:hash({ ...city, society: { ...city.society, rulesetId: 'tile-society-15', items: noShelf(city.society!.items) } }) }).toEqual(expected);
- 42:   expect(hash({ ...city, society: { ...v12Society, rulesetId: 'tile-society-12' } })).toBe(priorCity);
+ 44:   expect(hash({ ...city, society: { ...v12Society, rulesetId: 'tile-society-12', items: noShelf(city.society!.items) } })).toBe(priorCity);

## packages/simulation/src/__tests__/craft-week.test.ts

R3: Storage 10 → 20 and consequent item ids and counts.


packages/simulation/src/__tests__/craft-week.test.ts:107 before → packages/simulation/src/__tests__/craft-week.test.ts:107 after
- 110:     for(let i=0;i<10;i++)items.storage.push({item:{id:items.nextItemId++,defId:'common-ring'},expiresWeek:2000});
+ 110:     for(let i=0;i<20;i++)items.storage.push({item:{id:items.nextItemId++,defId:'common-ring'},expiresWeek:2000});

## packages/simulation/src/__tests__/crisis-fixtures.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/crisis-fixtures.test.ts:4 before → packages/simulation/src/__tests__/crisis-fixtures.test.ts:4 after
- 7:  const url=new URL(`../../../persistence/src/__tests__/fixtures/society-v19/${name}.json`,import.meta.url);
+ 7:  const url=new URL(`../../../persistence/src/__tests__/fixtures/society-v20/${name}.json`,import.meta.url);

## packages/simulation/src/__tests__/fixtures/catalog-golden.json

R7: SOCIETY_TRIAL hash and catalog-golden rows include changed ruleset/data.

{"path":"$.0.session","nested":[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"mouth-gag","priceMilli":5000},{"defId":"lace-bra","priceMilli":5000},{"defId":"satin-panties","priceMilli":15000},{"defId":"silk-bra","priceMilli":40000}]}]}
{"path":"$.1.session","nested":[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"mouth-gag","priceMilli":5000},{"defId":"mouth-gag","priceMilli":5000},{"defId":"satin-bra","priceMilli":15000},{"defId":"silk-panties","priceMilli":40000}]}]}
{"path":"$.2.session","nested":[{"path":"$.cityRulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.rulesetId","before":"tile-society-19","after":"tile-society-20"},{"path":"$.state.city.society.items.drugShelf","after":[{"defId":"lace-bra","priceMilli":5000},{"defId":"bullet-vibrator","priceMilli":5000},{"defId":"rose-quartz","priceMilli":15000},{"defId":"silk-panties","priceMilli":40000}]}]}

## packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts

R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.
R10: Historical digests project away new fields, retaining original digest constants.


packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:5 before → packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:5 after
+ 8: import { v20Condition, withoutV20 } from '@haven/core/testing/npcs';

packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:102 before → packages/simulation/src/__tests__/fixtures/p7e-e2-path-diff.ts:103 after
- 105:       basics: { rags: true, bra: true, panties: true } });
+ 106:       basics: { rags: true, bra: true, panties: true }, ...v20Condition(npc.condition.lustOpen) });
+ 109:   withoutV20(state);

## packages/simulation/src/__tests__/guard-bot/properties.ts

R11: Guard bot condition property gains checks for new fields; no previous check removed.


packages/simulation/src/__tests__/guard-bot/properties.ts:97 before → packages/simulation/src/__tests__/guard-bot/properties.ts:97 after
- 100:     if (!integer(week, 1) || !keys(raw, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics']) ||
+ 100:     if (!integer(week, 1) || !keys(raw, ['parts', 'marks', 'perfume', 'surgeryWeek', 'basics',
+ 101:       'lustOpen', 'pheromoneUntil', 'gear', 'doses', 'loveGain', 'berserkUntil', 'bookWeek']) ||
+ 104:     if (!keys(raw.gear, ['nipple', 'vagina', 'anus', 'mouth']) || !keys(raw.doses, ['lust', 'love', 'berserker', 'mindbreak']) ||
+ 105:         !integer(raw.lustOpen, 0, 100) || !integer(raw.loveGain, 0, 10) || raw.loveGain > 0 && raw.doses.love !== week ||
+ 106:         !Object.values(raw.doses).every(previous) || !previous(raw.bookWeek) ||
+ 107:         ![raw.pheromoneUntil, raw.berserkUntil].every(v => v === null || integer(v, week)) ||
+ 108:         !Object.values(raw.gear).every(v => v === null || keys(v, ['itemId', 'weeks']) && integer(v.itemId, 1) && integer(v.weeks, 1))) return false;

## packages/simulation/src/__tests__/household-week.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/household-week.test.ts:28 before → packages/simulation/src/__tests__/household-week.test.ts:28 after
- 31:   expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-19');
+ 31:   expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-20');

## packages/simulation/src/__tests__/items-week.test.ts

R3: Storage 10 → 20 and consequent item ids and counts.


packages/simulation/src/__tests__/items-week.test.ts:104 before → packages/simulation/src/__tests__/items-week.test.ts:104 after
- 107:   expect(r.items.expired).toEqual(Array(10).fill('common-ring'));
+ 107:   expect(r.items.expired).toEqual(Array(20).fill('common-ring'));

## packages/simulation/src/__tests__/law-fixture.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/law-fixture.test.ts:24 before → packages/simulation/src/__tests__/law-fixture.test.ts:24 after
- 27: const url=new URL('../../../persistence/src/__tests__/fixtures/society-v19/life-laws.json',import.meta.url);
+ 27: const url=new URL('../../../persistence/src/__tests__/fixtures/society-v20/life-laws.json',import.meta.url);

## packages/simulation/src/__tests__/law-week.test.ts

R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/simulation/src/__tests__/law-week.test.ts:1 before → packages/simulation/src/__tests__/law-week.test.ts:1 after
- 2: import { createSocietyState, LAW_IDS, lawTerms, type LawId } from '@haven/core';
+ 2: import { createSocietyState, drawDrugShelf, LAW_IDS, lawTerms, type LawId } from '@haven/core';

packages/simulation/src/__tests__/law-week.test.ts:154 before → packages/simulation/src/__tests__/law-week.test.ts:154 after
- 157:   }
+ 157:   },
+ 158:   "drugShelf": drawDrugShelf(s.city.world.worldMetadata.worldSeed, 6)

## packages/simulation/src/__tests__/legendary-pending.test.ts

R3: Storage 10 → 20 and consequent item ids and counts.


packages/simulation/src/__tests__/legendary-pending.test.ts:7 before → packages/simulation/src/__tests__/legendary-pending.test.ts:7 after
- 10: function life(inventory = 50, storage = 10) {
+ 10: function life(inventory = 50, storage = 20) {

packages/simulation/src/__tests__/legendary-pending.test.ts:25 before → packages/simulation/src/__tests__/legendary-pending.test.ts:25 after
- 28: it('keeps a reached reward pending at 50/10, then delivers it exactly once after space is freed', () => {
+ 28: it('keeps a reached reward pending at 50/20, then delivers it exactly once after space is freed', () => {
- 31:   expect(items.inventory).toHaveLength(50); expect(items.storage).toHaveLength(10); expect(items.nextItemId).toBe(61);
+ 31:   expect(items.inventory).toHaveLength(50); expect(items.storage).toHaveLength(20); expect(items.nextItemId).toBe(71);

packages/simulation/src/__tests__/legendary-pending.test.ts:36 before → packages/simulation/src/__tests__/legendary-pending.test.ts:36 after
- 39:   expect(second.next.city.society!.items.inventory.at(-1)).toEqual({id:61,defId:delivered.defId});
+ 39:   expect(second.next.city.society!.items.inventory.at(-1)).toEqual({id:71,defId:delivered.defId});

packages/simulation/src/__tests__/legendary-pending.test.ts:60 before → packages/simulation/src/__tests__/legendary-pending.test.ts:60 after
- 63:   const s = life(50,9); Object.assign(s.city.society!.items.goals,{calm:true,pending:['calm']});
+ 63:   const s = life(50,19); Object.assign(s.city.society!.items.goals,{calm:true,pending:['calm']});
- 65:   expect(last).toEqual({item:{id:60,defId:r.report!.items.legendary!.defId},expiresWeek:1+ITEM_TRIAL.storageWeeks});
+ 65:   expect(last).toEqual({item:{id:70,defId:r.report!.items.legendary!.defId},expiresWeek:1+ITEM_TRIAL.storageWeeks});

packages/simulation/src/__tests__/legendary-pending.test.ts:77 before → packages/simulation/src/__tests__/legendary-pending.test.ts:77 after
- 80:   expect(legendary(r.next)).toHaveLength(1); expect(r.next.city.society!.items.storage).toHaveLength(10);
+ 80:   expect(legendary(r.next)).toHaveLength(1); expect(r.next.city.society!.items.storage).toHaveLength(20);

## packages/simulation/src/__tests__/npc-acquisition.test.ts

R3: Storage 10 → 20 and consequent item ids and counts.
R4: Returned gear fills inventory first, then storage.


packages/simulation/src/__tests__/npc-acquisition.test.ts:70 before → packages/simulation/src/__tests__/npc-acquisition.test.ts:70 after
- 73:   it('refuses a posted slave with two items and storage at 9/10, then sells with one item at 60 percent of her value, less her condition', () => {
+ 73:   it('refuses a posted slave with two items, a full inventory and storage at 19/20, then sells with one item at 60 percent of her value, less her condition', () => {
- 78:     items.storage = Array.from({ length: 9 }, (_, index) => ({ item: { id: index + 1, defId: 'common-ring-npc' }, expiresWeek: 2 }));
- 79:     items.equipped[npcId] = { ring: { id: 10, defId: 'common-ring-npc' }, necklace: { id: 11, defId: 'common-necklace-npc' } };
- 80:     items.nextItemId = 12;
+ 78:     items.storage = Array.from({ length: 19 }, (_, index) => ({ item: { id: index + 1, defId: 'common-ring-npc' }, expiresWeek: 2 }));
+ 79:     items.equipped[npcId] = { ring: { id: 20, defId: 'common-ring-npc' }, necklace: { id: 21, defId: 'common-necklace-npc' } };
+ 80:     items.inventory = Array.from({ length: 50 }, (_, index) => ({ id: index + 22, defId: 'common-ring' }));
+ 81:     items.nextItemId = 72;

packages/simulation/src/__tests__/npc-acquisition.test.ts:86 before → packages/simulation/src/__tests__/npc-acquisition.test.ts:87 after
- 89:       item: { id: 10, defId: 'common-ring-npc' }, expiresWeek: 1 + ITEM_TRIAL.storageWeeks,
+ 90:       item: { id: 20, defId: 'common-ring-npc' }, expiresWeek: 1 + ITEM_TRIAL.storageWeeks,

## packages/simulation/src/__tests__/npc-bonds-imports.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/npc-bonds-imports.test.ts:9 before → packages/simulation/src/__tests__/npc-bonds-imports.test.ts:9 after
- 12:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-19');
+ 12:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-20');

packages/simulation/src/__tests__/npc-bonds-imports.test.ts:21 before → packages/simulation/src/__tests__/npc-bonds-imports.test.ts:21 after
- 24: const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state });
+ 24: const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-20', state });

## packages/simulation/src/__tests__/npc-care-command.test.ts

R4: Returned gear fills inventory first, then storage.


packages/simulation/src/__tests__/npc-care-command.test.ts:168 before → packages/simulation/src/__tests__/npc-care-command.test.ts:168 after
- 171:   expect(items(sold).equipped).toStrictEqual({}); expect(items(sold).storage.map(row => row.item.defId)).toStrictEqual(['common-ring-npc']);
+ 171:   expect(items(sold).equipped).toStrictEqual({}); expect(items(sold).inventory.map(row => row.defId)).toStrictEqual(['common-ring-npc']); expect(items(sold).storage).toStrictEqual([]);

packages/simulation/src/__tests__/npc-care-command.test.ts:209 before → packages/simulation/src/__tests__/npc-care-command.test.ts:209 after
- 212:   expect(items(released).storage.map(row => row.item.defId)).toStrictEqual(['common-ring-npc']);
+ 212:   expect(items(released).inventory.map(row => row.defId)).toStrictEqual(['common-ring-npc']); expect(items(released).storage).toStrictEqual([]);

## packages/simulation/src/__tests__/npc-homes.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/npc-homes.test.ts:115 before → packages/simulation/src/__tests__/npc-homes.test.ts:115 after
- 118:     expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-19', 'tile-society-19']);
+ 118:     expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-20', 'tile-society-20']);

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/simulation/src/__tests__/npc-interaction-imports.test.ts:1 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:1 after
- 4: import { withNpcs } from '@haven/core/testing/npcs';
+ 4: import { withNpcs, withV20, withoutV20 } from '@haven/core/testing/npcs';

packages/simulation/src/__tests__/npc-interaction-imports.test.ts:30 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:30 after
- 33:   const old = structuredClone(state) as Session;
+ 33:   const old = withoutV20(structuredClone(state)) as Session;

packages/simulation/src/__tests__/npc-interaction-imports.test.ts:38 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:38 after
- 41:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 41:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');
- 44:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session;
+ 44:   return withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session);

packages/simulation/src/__tests__/npc-interaction-imports.test.ts:117 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:117 after
- 120:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-19');
+ 120:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-20');

packages/simulation/src/__tests__/npc-interaction-imports.test.ts:128 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:128 after
- 131:     expect(actual.city.society!.rulesetId).toBe('tile-society-19');
+ 131:     expect(actual.city.society!.rulesetId).toBe('tile-society-20');

packages/simulation/src/__tests__/npc-interaction-imports.test.ts:157 before → packages/simulation/src/__tests__/npc-interaction-imports.test.ts:157 after
- 160:     const bytes = envelope(candidate, 19), before = JSON.stringify(candidate);
+ 160:     const bytes = envelope(candidate, 20), before = JSON.stringify(candidate);

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/npc-interaction-simple.test.ts:71 before → packages/simulation/src/__tests__/npc-interaction-simple.test.ts:71 after
- 74:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state });
+ 74:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-20', state });

packages/simulation/src/__tests__/npc-interaction-simple.test.ts:80 before → packages/simulation/src/__tests__/npc-interaction-simple.test.ts:80 after
- 83:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 83:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');

## packages/simulation/src/__tests__/smithy-data.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/simulation/src/__tests__/smithy-data.test.ts:19 before → packages/simulation/src/__tests__/smithy-data.test.ts:19 after
- 22:   expect(createSocietyState().society!.rulesetId).toBe('tile-society-19');
+ 22:   expect(createSocietyState().society!.rulesetId).toBe('tile-society-20');

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/ui/src/__tests__/npc-interaction-forecast.test.ts:54 before → packages/ui/src/__tests__/npc-interaction-forecast.test.ts:54 after
- 57:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state });
+ 57:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-20', state });

packages/ui/src/__tests__/npc-interaction-forecast.test.ts:64 before → packages/ui/src/__tests__/npc-interaction-forecast.test.ts:64 after
- 67:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 67:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');

## packages/ui/src/__tests__/v14-load.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/ui/src/__tests__/v14-load.test.ts:18 before → packages/ui/src/__tests__/v14-load.test.ts:18 after
- 21:   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-19');
+ 21:   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-20');

packages/ui/src/__tests__/v14-load.test.ts:62 before → packages/ui/src/__tests__/v14-load.test.ts:62 after
- 65:   expect(meta?.rulesetId).toBe('tile-society-19');
+ 65:   expect(meta?.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v14-load.test.ts:80 before → packages/ui/src/__tests__/v14-load.test.ts:80 after
- 83:   else envelope.cityRulesetId = 'tile-society-19';
+ 83:   else envelope.cityRulesetId = 'tile-society-20';

packages/ui/src/__tests__/v14-load.test.ts:90 before → packages/ui/src/__tests__/v14-load.test.ts:90 after
- 93:   const text = readFileSync(new URL('society-v19/life-new-game.json', fixtures), 'utf8');
+ 93:   const text = readFileSync(new URL('society-v20/life-new-game.json', fixtures), 'utf8');

packages/ui/src/__tests__/v14-load.test.ts:107 before → packages/ui/src/__tests__/v14-load.test.ts:107 after
- 110:   const backup = readFileSync(new URL('society-v19/life-new-game.json', fixtures), 'utf8');
+ 110:   const backup = readFileSync(new URL('society-v20/life-new-game.json', fixtures), 'utf8');

packages/ui/src/__tests__/v14-load.test.ts:124 before → packages/ui/src/__tests__/v14-load.test.ts:124 after
- 127:     const backup = readFileSync(new URL('society-v19/life-new-game.json', fixtures), 'utf8');
+ 127:     const backup = readFileSync(new URL('society-v20/life-new-game.json', fixtures), 'utf8');
- 130:       : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-19'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state;
+ 130:       : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-20'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state;

## packages/ui/src/__tests__/v16-load.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/ui/src/__tests__/v16-load.test.ts:1 before → packages/ui/src/__tests__/v16-load.test.ts:1 after
+ 4: import { withV20 } from '@haven/core/testing/npcs';

packages/ui/src/__tests__/v16-load.test.ts:51 before → packages/ui/src/__tests__/v16-load.test.ts:52 after
- 54:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 55:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');

packages/ui/src/__tests__/v16-load.test.ts:61 before → packages/ui/src/__tests__/v16-load.test.ts:62 after
- 64:   return { city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles };
+ 65:   return withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles });

packages/ui/src/__tests__/v16-load.test.ts:71 before → packages/ui/src/__tests__/v16-load.test.ts:72 after
- 74:     expect(result.next.city.society!.rulesetId).toBe('tile-society-19');
+ 75:     expect(result.next.city.society!.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v16-load.test.ts:84 before → packages/ui/src/__tests__/v16-load.test.ts:85 after
- 87:   expect(npc.next.city.society!.rulesetId).toBe('tile-society-19');
+ 88:   expect(npc.next.city.society!.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v16-load.test.ts:101 before → packages/ui/src/__tests__/v16-load.test.ts:102 after
- 104:     expect(result.state.city.society!.rulesetId).toBe('tile-society-19');
+ 105:     expect(result.state.city.society!.rulesetId).toBe('tile-society-20');

## packages/ui/src/__tests__/v17-load.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/ui/src/__tests__/v17-load.test.ts:1 before → packages/ui/src/__tests__/v17-load.test.ts:1 after
- 3: import { NPC_TEST_KEYS, withNpcs } from '@haven/core/testing/npcs';
+ 3: import { NPC_TEST_KEYS, withNpcs, withoutV20, withV20 } from '@haven/core/testing/npcs';

packages/ui/src/__tests__/v17-load.test.ts:16 before → packages/ui/src/__tests__/v17-load.test.ts:16 after
- 19:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-17');
+ 19:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-17'); withoutV20(state);

packages/ui/src/__tests__/v17-load.test.ts:26 before → packages/ui/src/__tests__/v17-load.test.ts:26 after
- 29:   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-19');
+ 29:   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-20');
- 35:   return next;
+ 35:   return withV20(next);
- 42:   expect(result.next.city.society!.rulesetId).toBe('tile-society-19');
+ 42:   expect(result.next.city.society!.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v17-load.test.ts:49 before → packages/ui/src/__tests__/v17-load.test.ts:49 after
- 52:   expect(result.next.city.society!.rulesetId).toBe('tile-society-19');
+ 52:   expect(result.next.city.society!.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v17-load.test.ts:59 before → packages/ui/src/__tests__/v17-load.test.ts:59 after
- 62:   expect(result.next.city.society!.rulesetId).toBe('tile-society-19');
+ 62:   expect(result.next.city.society!.rulesetId).toBe('tile-society-20');

packages/ui/src/__tests__/v17-load.test.ts:71 before → packages/ui/src/__tests__/v17-load.test.ts:71 after
- 74:   expect(result.state.city.society!.rulesetId).toBe('tile-society-19');
+ 74:   expect(result.state.city.society!.rulesetId).toBe('tile-society-20');

## packages/ui/src/__tests__/v18-load.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


packages/ui/src/__tests__/v18-load.test.ts:1 before → packages/ui/src/__tests__/v18-load.test.ts:1 after
+ 4: import { withoutV20 } from '@haven/core/testing/npcs';

packages/ui/src/__tests__/v18-load.test.ts:15 before → packages/ui/src/__tests__/v18-load.test.ts:16 after
- 18: function feature() { expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18'); expect(core.SOCIETY_RULESET).toBe('tile-society-19'); }
+ 19: function feature() { expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18'); expect(core.SOCIETY_RULESET).toBe('tile-society-20'); }

packages/ui/src/__tests__/v18-load.test.ts:27 before → packages/ui/src/__tests__/v18-load.test.ts:28 after
- 30:   expect(result.next.city.society!.rulesetId).toBe('tile-society-19'); expect(result.next.city.revision).toBe(1);
+ 31:   expect(result.next.city.society!.rulesetId).toBe('tile-society-20'); expect(result.next.city.revision).toBe(1);

packages/ui/src/__tests__/v18-load.test.ts:40 before → packages/ui/src/__tests__/v18-load.test.ts:41 after
- 43:   expect(result.state.city.society!.rulesetId).toBe('tile-society-19'); expect(result.state.bonds).toStrictEqual(old.bonds);
+ 44:   expect(result.state.city.society!.rulesetId).toBe('tile-society-20'); expect(result.state.bonds).toStrictEqual(old.bonds);

packages/ui/src/__tests__/v18-load.test.ts:50 before → packages/ui/src/__tests__/v18-load.test.ts:51 after
- 53:   const original = text(old, kind === 'current outer' ? 19 : kind === 'missing outer' ? null : 18), store = persistence.createMemoryGameStore(); let removals = 0;
+ 54:   const original = text(old, kind === 'current outer' ? 20 : kind === 'missing outer' ? null : 18), store = persistence.createMemoryGameStore(); let removals = 0;
- 55:   if (kind === 'valid') { expect(result.success).toBe(true); if (!result.success) throw Error(result.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-19'); expect(result.state.profiles).toStrictEqual(old.profiles); }
+ 56:   if (kind === 'valid') { expect(result.success).toBe(true); if (!result.success) throw Error(result.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-20'); expect(result.state.profiles).toStrictEqual(old.profiles); }
- 57:   expect(text(old, kind === 'current outer' ? 19 : kind === 'missing outer' ? null : 18)).toBe(original);
+ 58:   expect(text(old, kind === 'current outer' ? 20 : kind === 'missing outer' ? null : 18)).toBe(original);

packages/ui/src/__tests__/v18-load.test.ts:67 before → packages/ui/src/__tests__/v18-load.test.ts:68 after
- 70:   expect(persistence.deserializeCharacterLifeSave(text(bad, 19))).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } });
+ 71:   expect(persistence.deserializeCharacterLifeSave(text(bad, 20))).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } });

packages/ui/src/__tests__/v18-load.test.ts:80 before → packages/ui/src/__tests__/v18-load.test.ts:81 after
- 83:   expect(upgradeNotice(opened, text({}, 19))).toBe('');
+ 84:   for (const version of [19, 20]) expect(upgradeNotice(opened, text({}, version))).toBe('');
+ 85: });
+ 86: it('C1_U01 every loader and the local slot accept v19, keep its bytes and show no Casual notice', async () => {
+ 87:   const current = live(), upgrade = Reflect.get(persistence, 'upgradeV18Session') as (raw: unknown, week: number) => core.CharacterLifeSessionState, wanted = upgrade(source(), 7);
+ 88:   const old = withoutV20(structuredClone(wanted)); Reflect.set(old.city.society!, 'rulesetId', 'tile-society-19'); const before = JSON.stringify(old);
+ 89:   const { city, outside, npcs, bonds } = old, next = structuredClone(wanted); next.city.revision = Math.max(current.city.revision, old.city.revision) + 1;
+ 90:   const life = prepareCharacterLifeLoad(current, old, 0); expect(life).toEqual({ success: true, next }); expect(JSON.stringify(life)).toBe(JSON.stringify({ success: true, next }));
+ 91:   expect(prepareWorldSessionLoad(current, { city, outside }, 0)).toEqual({ success: true, next: { city: next.city, outside } });
+ 92:   expect(prepareNpcWorldSessionLoad(current, { city, outside, npcs, bonds }, 0)).toEqual({ success: true, next: { city: next.city, outside, npcs: next.npcs, bonds } });
+ 93:   const store = persistence.createMemoryGameStore(); await store.replaceSlot('main', persistence.sessionToRecords('main', old)); const stored = JSON.stringify(await store.read('main'));
+ 94:   for (const legacy of [null, text(old, 19)]) {
+ 95:     const result = await readLocalCharacterLife({ store: legacy ? persistence.createMemoryGameStore() : store, legacy: { getItem: () => legacy, removeItem: () => {} } });
+ 96:     expect(result).toStrictEqual({ success: true, state: wanted }); if (result.success) expect(upgradeNotice(result.state)).toBe('');
+ 97:   }
+ 98:   expect(JSON.stringify(await store.read('main'))).toBe(stored); expect(JSON.stringify(old)).toBe(before);

## packages/ui/src/__tests__/world-session.test.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


packages/ui/src/__tests__/world-session.test.ts:92 before → packages/ui/src/__tests__/world-session.test.ts:92 after
- 95:   const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-19', state: loaded });
+ 95:   const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-20', state: loaded });

## tests/e2e/character-life-navigation.spec.ts

R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


tests/e2e/character-life-navigation.spec.ts:1469 before → tests/e2e/character-life-navigation.spec.ts:1469 after
- 1472:     market: itemState.market, goals: itemState.goals,
+ 1472:     market: itemState.market, goals: itemState.goals, drugShelf: itemState.drugShelf,

## tests/e2e/items.spec.ts

R3: Storage 10 → 20 and consequent item ids and counts.


tests/e2e/items.spec.ts:131 before → tests/e2e/items.spec.ts:131 after
- 134:   const i=s.city.society!.items;i.inventory=Array.from({length:50},(_,k)=>({id:k+1,defId:'common-ring'}));i.storage=Array.from({length:10},(_,k)=>({item:{id:k+51,defId:'rare-ring'},expiresWeek:k===0?1:99}));i.nextItemId=61;i.materials={iron:999,silver:999,gold:999,ruby:999};i.goals.rebellionSeen=true;i.goals.authorityStreak=3;s.city.society!.order.authority=100;return s;
+ 134:   const i=s.city.society!.items;i.inventory=Array.from({length:50},(_,k)=>({id:k+1,defId:'common-ring'}));i.storage=Array.from({length:20},(_,k)=>({item:{id:k+51,defId:'rare-ring'},expiresWeek:k===0?1:99}));i.nextItemId=71;i.materials={iron:999,silver:999,gold:999,ruby:999};i.goals.rebellionSeen=true;i.goals.authorityStreak=3;s.city.society!.order.authority=100;return s;

## tests/e2e/mansion-rooms.spec.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.
R2: drugShelf and the seven condition fields in exact state, keys, stored shapes; remove them for historical inputs.


tests/e2e/mansion-rooms.spec.ts:2 before → tests/e2e/mansion-rooms.spec.ts:2 after
+ 5: import { v20Condition } from '../../packages/core/src/__tests__/helpers/npcs.ts';

tests/e2e/mansion-rooms.spec.ts:71 before → tests/e2e/mansion-rooms.spec.ts:72 after
- 74:   expect((await exportLife(page)).city.society?.rulesetId).toBe('tile-society-19');
+ 75:   expect((await exportLife(page)).city.society?.rulesetId).toBe('tile-society-20');
- 80:   const current = JSON.parse((await file('society-v19/life-new-game.json')).toString('utf8'));
+ 81:   const current = JSON.parse((await file('society-v20/life-new-game.json')).toString('utf8'));

tests/e2e/mansion-rooms.spec.ts:141 before → tests/e2e/mansion-rooms.spec.ts:142 after
+ 145:       Reflect.deleteProperty(society.items as object, 'drugShelf');

tests/e2e/mansion-rooms.spec.ts:167 before → tests/e2e/mansion-rooms.spec.ts:169 after
- 170:   expect(loaded.city.society?.rulesetId).toBe('tile-society-19');
+ 172:   expect(loaded.city.society?.rulesetId).toBe('tile-society-20');
- 176:     marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true } } })));
+ 178:     marks: [], perfume: null, surgeryWeek: null, basics: { rags: true, bra: true, panties: true }, ...v20Condition(npc.life.lust) } })));

tests/e2e/mansion-rooms.spec.ts:193 before → tests/e2e/mansion-rooms.spec.ts:195 after
- 196:   expect(loaded.city.society?.rulesetId).toBe('tile-society-19');
+ 198:   expect(loaded.city.society?.rulesetId).toBe('tile-society-20');

tests/e2e/mansion-rooms.spec.ts:312 before → tests/e2e/mansion-rooms.spec.ts:314 after
- 315:     const backup = (await file('society-v19/life-new-game.json')).toString('utf8');
+ 317:     const backup = (await file('society-v20/life-new-game.json')).toString('utf8');

tests/e2e/mansion-rooms.spec.ts:349 before → tests/e2e/mansion-rooms.spec.ts:351 after
- 352:       expect(result.success ? result.state.city.society?.rulesetId : null).toBe('tile-society-19');
+ 354:       expect(result.success ? result.state.city.society?.rulesetId : null).toBe('tile-society-20');

## tests/e2e/society.spec.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


tests/e2e/society.spec.ts:14 before → tests/e2e/society.spec.ts:14 after
- 17:   const saved=await exportLife(page);expect(saved.city.society!.rulesetId).toBe('tile-society-19');
+ 17:   const saved=await exportLife(page);expect(saved.city.society!.rulesetId).toBe('tile-society-20');

## tests/e2e/tile-save.spec.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


tests/e2e/tile-save.spec.ts:9 before → tests/e2e/tile-save.spec.ts:9 after
- 12:  const text=await encoded(page),saved=JSON.parse(text);expect({format:saved.format,schemaVersion:saved.schemaVersion,cityRulesetId:saved.cityRulesetId,phase:saved.state.city.phase,week:saved.state.city.world.week}).toEqual({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-19',phase:'planning',week:3});
+ 12:  const text=await encoded(page),saved=JSON.parse(text);expect({format:saved.format,schemaVersion:saved.schemaVersion,cityRulesetId:saved.cityRulesetId,phase:saved.state.city.phase,week:saved.state.city.world.week}).toEqual({format:'haven.character-life-session.save',schemaVersion:1,cityRulesetId:'tile-society-20',phase:'planning',week:3});

## tests/e2e/world-session.spec.ts

R1: Ruleset 19 → 20 and society-v19 → society-v20 fixture references or synthetic envelopes.


tests/e2e/world-session.spec.ts:20 before → tests/e2e/world-session.spec.ts:20 after
- 23:  await page.addInitScript(()=>{Object.defineProperty(crypto,'getRandomValues',{value:(array:Uint32Array)=>{const draw=Number(sessionStorage.getItem('test-world-seed-draw')??'0');sessionStorage.setItem('test-world-seed-draw',String(draw+1));array[0]=draw===0?0:4294967295;return array;}});});await fresh(page);const region=page.getByRole('region',{name:'Outside world',exact:true});const disclosure=region.locator('summary');await disclosure.click();const summary=await region.innerText(),a=await exportLife(page);expect(summary).toContain('90');expect(summary).toContain('80');expect(summary).toContain('Exploration is not available yet.');expect(a.city.society!.rulesetId).toBe('tile-society-19');expect(a.city.goodsStock!.amountMilli).toBe(30000);expect(a.outside.tiles.filter(t=>t.owner!==null)).toHaveLength(10);await go(page,'city');const metadata=await region.evaluate(root=>[root,...root.querySelectorAll('*')].flatMap(el=>[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='title').map(a=>a.value)));expect(metadata.join(' ')).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);expect(metadata).not.toContain(String(a.outside.seed));expect(summary).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);await page.reload();await fresh(page);await page.getByRole('region',{name:'Outside world',exact:true}).locator('summary').click();expect(await region.innerText()).toBe(summary);const b=await exportLife(page);expect(b.outside.seed).not.toBe(a.outside.seed);
+ 23:  await page.addInitScript(()=>{Object.defineProperty(crypto,'getRandomValues',{value:(array:Uint32Array)=>{const draw=Number(sessionStorage.getItem('test-world-seed-draw')??'0');sessionStorage.setItem('test-world-seed-draw',String(draw+1));array[0]=draw===0?0:4294967295;return array;}});});await fresh(page);const region=page.getByRole('region',{name:'Outside world',exact:true});const disclosure=region.locator('summary');await disclosure.click();const summary=await region.innerText(),a=await exportLife(page);expect(summary).toContain('90');expect(summary).toContain('80');expect(summary).toContain('Exploration is not available yet.');expect(a.city.society!.rulesetId).toBe('tile-society-20');expect(a.city.goodsStock!.amountMilli).toBe(30000);expect(a.outside.tiles.filter(t=>t.owner!==null)).toHaveLength(10);await go(page,'city');const metadata=await region.evaluate(root=>[root,...root.querySelectorAll('*')].flatMap(el=>[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='title').map(a=>a.value)));expect(metadata.join(' ')).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);expect(metadata).not.toContain(String(a.outside.seed));expect(summary).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);await page.reload();await fresh(page);await page.getByRole('region',{name:'Outside world',exact:true}).locator('summary').click();expect(await region.innerText()).toBe(summary);const b=await exportLife(page);expect(b.outside.seed).not.toBe(a.outside.seed);
