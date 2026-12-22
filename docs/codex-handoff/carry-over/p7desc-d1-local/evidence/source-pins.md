# Pinned current source

Base: `2d9baa377966e9c58cd86803076b909b25f4686d`. Exact source lines; no product code executed. Large historical JSON has a separate manifest.

## packages/core/src/__tests__/helpers/npcs.ts

Blob `3acc544126033fca9c044af758454cdf39fba924`.

```text
4: import { generateNpc, marketNpcName, P7B_TRIAL, type AcquisitionSource } from '../../world/npc-generator.js';
54:     const draw = (salt: number) => generateNpc(next.outside.seed, week, source, slot, salt);
```

## packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

Blob `18602efb07657db178b30aac1616a2423420480c`.

```text
13: const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body'];
43: const roster = () => Array.from({ length: 7 }, (_, i) => core.generateNpc(42, i + 1, 'guild', 0).npc)
58:   type Row = { seed: number; week: number; source: core.AcquisitionSource; slot: number; nameSalt: number; result: ReturnType<typeof core.generateNpc> };
59:   const rows = JSON.parse(readFileSync(new URL('./fixtures/generator-v16.json', import.meta.url), 'utf8')) as Row[];
65:     const made = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
66:     expect(Object.keys(made.npc)).toStrictEqual(NPC_KEYS);
73:     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body']) Reflect.deleteProperty(legacy.npc, key);
77:     const again = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
```

## packages/core/src/character/__tests__/session.test.ts

Blob `6bf3ed8e09e38adc768b0cf6ef5b26ba133e37f6`.

```text
14:   appearance: { ...structuredClone(DEFAULT_PLAYER_DRAFT.appearance), measurements: { chestCm: '86', waistCm: '68', hipsCm: '92' } },
43:     const a = (over: Partial<PlayerDraft['appearance']>) => draft({ appearance: { ...structuredClone(DEFAULT_PLAYER_DRAFT.appearance), ...over } });
65:     const app = DEFAULT_PLAYER_DRAFT.appearance;
70:       [{ appearance: { ...structuredClone(app), skinTone: 'green' } }, 'skinTone'],
71:       [{ appearance: { ...structuredClone(app), hair: { ...app.hair, texture: 'spiky' } } }, 'hairTexture'],
72:       [{ appearance: { ...structuredClone(app), face: { shape: 'oval', features: ['freckles', 'glasses', 'scar'] } } }, 'faceFeatures'],
73:       [{ appearance: { ...structuredClone(app), face: { shape: 'oval', features: ['scar', 'scar'] } } }, 'faceFeatures'],
74:       [{ appearance: { ...structuredClone(app), outfit: 'armour' } }, 'outfit'],
84:       const d = draft({ appearance: { ...structuredClone(DEFAULT_PLAYER_DRAFT.appearance), face: { shape: 'oval', features } } });
102:     expect(p.profile.appearance.measurements).toEqual({ chestCm: 86, waistCm: 68, hipsCm: 92, disclosure: 'known' });
114:     expect(Object.hasOwn(none.profile.appearance, 'measurements')).toBe(false);
122:     d.appearance.face.features.push('scar'); d.appearance.hair.color = 'white'; d.traits.warmth = '99';
123:     expect(p.profile.appearance.face.features).toEqual(DEFAULT_PLAYER_DRAFT.appearance.face.features);
124:     expect(p.profile.appearance.hair.color).toBe(DEFAULT_PLAYER_DRAFT.appearance.hair.color);
139:   it('every preset is a valid draft appearance with its own id', () => {
141:     for (const p of PLAYER_APPEARANCE_PRESETS) expect(validatePlayerDraft(draft({ appearance: structuredClone(p.appearance) as PlayerDraft['appearance'] }))).toEqual({});
142:     expect(DEFAULT_PLAYER_DRAFT.appearance).toEqual(PLAYER_APPEARANCE_PRESETS[0].appearance);
143:     expect(DEFAULT_PLAYER_DRAFT).toMatchObject({ currentName: '', age: '25', pronouns: 'they', gender: 'other', appearance: { presentation: 'androgynous' } });
148:     expect(() => { (DEFAULT_PLAYER_DRAFT.appearance.face.features as string[]).push('scar'); }).toThrow();
175:     first.profiles[0].traits.warmth = 1; first.profiles[0].appearance.face.features.push('scar');
176:     first.player.profile.appearance.face.features.push('scar'); first.npcs[0].character.name = 'Changed';
177:     d.appearance.hair.color = 'white';
```

## packages/core/src/character/session.ts

Blob `2c3b5b40f13bf90175d50287b54cb2406d9ae0de`.

```text
22:   appearance: Omit<CharacterAppearance, 'heightCm' | 'weightKg' | 'measurements'> & {
27: // PROVISIONAL trial content (plan Global Constraints): appearance values are not balance, the UI says so.
28: export const PLAYER_APPEARANCE_PRESETS: readonly { id: 'practical' | 'scholarly' | 'rugged'; label: string; appearance: PlayerDraft['appearance'] }[] = deepFreeze([
29:   { id: 'practical', label: 'Practical', appearance: { presentation: 'androgynous', skinTone: 'olive', eyeColor: 'brown',
32:   { id: 'scholarly', label: 'Scholarly', appearance: { presentation: 'androgynous', skinTone: 'fair', eyeColor: 'blue',
35:   { id: 'rugged', label: 'Rugged', appearance: { presentation: 'androgynous', skinTone: 'tan', eyeColor: 'hazel',
44:   appearance: structuredClone(PLAYER_APPEARANCE_PRESETS[0].appearance), intimateHistory: null,
63:   const errors: DraftErrors = {}, { traits: t, appearance: a } = draft;
107:   const { traits: t, appearance: a } = draft, m = a.measurements;
118:     appearance: { presentation: a.presentation, skinTone: a.skinTone, eyeColor: a.eyeColor,
```

## packages/core/src/data/npc-generator.json

Blob `bead2a298756e9a5263ae44c1e050506e45571c6`.

```text
320:   "appearance": {
```

## packages/core/src/interaction/__tests__/npc-interaction-data.test.ts

Blob `f24cdb584e29ff285d7317b76f513e9ee1ac36e6`.

```text
155:     const first = core.generateNpc(42, 1, source, 0).npc, second = core.generateNpc(42, 1, source, 0).npc;
156:     expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']);
```

## packages/core/src/ntr/__tests__/npc-ntr-state.test.ts

Blob `a5f7f460195dc8e208925fc431da03be08380848`.

```text
26:   confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure',
28: const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body'];
48:   expect(Object.keys(first)).toStrictEqual(Object.keys(ZERO));
54:   type Row = { seed: number; week: number; source: core.AcquisitionSource; slot: number; nameSalt: number; result: ReturnType<typeof core.generateNpc> };
55:   const rows = JSON.parse(readFileSync(new URL('./fixtures/generator-v17.json', import.meta.url), 'utf8')) as Row[];
58:     const made = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt);
59:     expect(Object.keys(made.npc)).toStrictEqual(NPC_KEYS);
68:     const { ntr, body, ...oldNpc } = augmented;
71:     const again = core.generateNpc(row.seed, row.week, row.source, row.slot, row.nameSalt).npc as typeof augmented;
```

## packages/core/src/trial/__tests__/society-p7b.test.ts

Blob `345c44e5b91179ab0f654e003f9888ebc05c4ba5`.

```text
92:   expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-18', 'tile-society-18']);
```

## packages/core/src/trial/__tests__/society.test.ts

Blob `8ce51c495a5cd1acf7365f9b3dd8948743b07385`.

```text
8:     rulesetId: 'tile-society-18', difficulty: 'normal', standing:50,
```

## packages/core/src/trial/society.ts

Blob `d8db8c24db9108cd6ef8a65150a19baec9f8f256`.

```text
20: export const SOCIETY_RULESET = 'tile-society-18';
```

## packages/core/src/world/__tests__/npc-generator.test.ts

Blob `f58c5406297f53145e96ddd286e46991cbb65630`.

```text
8:   'generateNpc' | 'isNpcHousehold' | 'npcValueMilli' | 'npcSellMilli' | 'validateNpcGenerator' | 'NPC_GENERATOR_CATALOG' | 'P7B_TRIAL'>;
19:   expect(api.generateNpc).toBeTypeOf('function');
20:   return api.generateNpc;
50:     expect(again.profile.appearance.hair).not.toBe(first.profile.appearance.hair);
61:     const { interaction, intent, arc, secret, ntr, body, ...npc } = generated.npc as core.WorldNpc & { intent?: unknown; arc?: unknown; secret?: unknown };
105:     const { cultures, originCulture, appearance } = api.NPC_GENERATOR_CATALOG;
123:       expect(appearance.hair.color).toContain(profile.appearance.hair.color);
124:       expect(appearance.heightCm).toContain(profile.appearance.heightCm);
125:       if (profile.appearance.measurements) {
126:         expect(profile.appearance.measurements.disclosure).toBe('unknown');
175:     for (const key of Object.keys(npc.life.sexExp) as (keyof typeof npc.life.sexExp)[]) {
237:     [['appearance'], [], 'catalog.appearance'],
251:     [['appearance', 'presentation'], ['other'], 'appearance.presentation.0: expected feminine'],
252:     [['appearance', 'measurements', '1', 'chestCm'], 0, 'appearance.measurements.1.chestCm: expected integer in [60, 160]'],
```

## packages/core/src/world/__tests__/npc-life.test.ts

Blob `706af999894aa205de5b4cc4ac4c6cce590a8e0e`.

```text
94:       expect(Object.keys(npc)).toEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']);
```

## packages/core/src/world/__tests__/session.test.ts

Blob `e6a07f55f698c7b26bd39b86d0e365723c54b686`.

```text
32:   ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-18');
```

## packages/core/src/world/npc-generator.ts

Blob `7e39adf18276a83446ab66225f8fa3a758a45a4d`.

```text
53: function drawAppearance(random: Random): CharacterProfile['appearance'] {
54:   const a = NPC_GENERATOR_CATALOG.appearance;
55:   const result: CharacterProfile['appearance'] = {
85: export function generateNpc(seed: number, week: number, source: AcquisitionSource, slot: number | 'lot', nameSalt = 0):
121:   const appearance = drawAppearance(random);
141:     appearance,
```

## packages/persistence/src/__tests__/npc-life-records.test.ts

Blob `360e1444beda0af08e7c4d7c32de71bda6694cd7`.

```text
65:   const current = new URL('./fixtures/society-v18/', import.meta.url), historical = new URL('./fixtures/society-v16/', import.meta.url);
70:     expect(decoded.state.city.society!.rulesetId).toBe('tile-society-18');
81:   expect(state.city.society!.rulesetId).toBe('tile-society-18');
```

## packages/persistence/src/__tests__/session-records.test.ts

Blob `8b05568f91c27d24d066c721bb23eecf6ac1c664`.

```text
27:       if (version === 'society-v18') {
81:   const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, ntr, body, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; });
```

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

Blob `b9e45eb115e996bad216bdff9c48d7c7a012943e`.

```text
8:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v18/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-18',state}),'utf8');
9:  const bytes = readFileSync(new URL('./fixtures/society-v18/new-game.json', import.meta.url), 'utf8');
12:  const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-18', state }) });
25:  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v18/life-new-game.json',import.meta.url),encoded.text,'utf8');
26:  const bytes = readFileSync(new URL('./fixtures/society-v18/life-new-game.json', import.meta.url), 'utf8');
31:  const bytes=readFileSync(new URL('./fixtures/society-v18/life-new-game.json',import.meta.url),'utf8');
38:  const bytes = readFileSync(new URL('./fixtures/society-v18/life-new-game.json',import.meta.url),'utf8');
```

## packages/persistence/src/__tests__/society-only-save.test.ts

Blob `38579805ef5eeef65c4bb00ae18bf30ff9db8013`.

```text
977:             "appearance": {
1018:             "appearance": {
1059:             "appearance": {
1100:             "appearance": {
2841:             "appearance": {
2882:             "appearance": {
2923:             "appearance": {
2964:             "appearance": {
```

## packages/persistence/src/__tests__/society-v9-fixture.test.ts

Blob `94bbdbff7220965e17169ab25f17040541414429`.

```text
7: it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-18'));
```

## packages/persistence/src/__tests__/upgrade-v14.test.ts

Blob `7f7caeffef4907adf1bf1a019857ef12b2bc5820`.

```text
18:   expect(loaded.state.city.society?.rulesetId).toBe('tile-society-18');
29:   expect(city?.society?.rulesetId).toBe('tile-society-18');
47:     delete npc.interaction; delete npc.intent; delete npc.arc; delete npc.secret; delete npc.ntr; delete npc.body;
78:     delete npc.interaction; delete npc.intent; delete npc.arc; delete npc.secret; delete npc.ntr; delete npc.body;
108:   const current = JSON.parse(readFileSync(new URL('./fixtures/society-v18/life-new-game.json', import.meta.url), 'utf8'));
```

## packages/persistence/src/__tests__/upgrade-v15.test.ts

Blob `763d5006ffb47d1fbaa5654d05200bbf151028c2`.

```text
18:   letGo: false, boundaries: {}, lastTier: 'pure' };
44:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body']) Reflect.deleteProperty(npc, key); }
49:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
71:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-18');
75:     const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-18', state: expected });
89:   expect(world.state).toStrictEqual({ ...oldWorld, city: { ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-18' } } });
```

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Blob `ffd139ec00cc8b6be09821485763be56a10f0199`.

```text
12:   letGo: false, boundaries: {}, lastTier: 'pure' };
37:     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body']) Reflect.deleteProperty(npc, key);
46:   const draws: ReturnType<typeof core.generateNpc>[] = [];
48:     for (let slot = 0; slot < 4; slot++) draws.push(core.generateNpc(20261028, week, source, slot));
71:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
95:   for (const npc of next.npcs) expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']);
113:     expect(next?.city.society!.rulesetId).toBe('tile-society-18');
132:   expect(decoded.state.city.society!.rulesetId).toBe('tile-society-18');
```

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Blob `c9c94cb3a50bfe1479dc20cdd38cc972a753d02b`.

```text
17:   confrontations: [], letGo: false, boundaries: {}, lastTier: 'pure',
31:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); }
42:   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
55:   for (const npc of result.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); }
59:   expect(Reflect.get(persistence, 'V17_RULESET')).toBe('tile-society-17');
62:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source(), before = JSON.stringify(old), next = get(upgrade, old);
64:   expect(Object.keys(next.npcs[0])).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']);
69:   const city = required<(raw: unknown) => core.TileTrialState | null>('upgradeV17City');
70:   const world = required<(raw: unknown) => core.WorldSessionState | null>('upgradeV17WorldSession');
71:   const npcs = required<(raw: unknown) => core.NpcWorldSessionState | null>('upgradeV17NpcWorldSession');
83:   const upgrade = required<Upgrade>('upgradeV17Session');
98:   expect(loaded.state.city.society!.rulesetId).toBe('tile-society-18');
106:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source(), bytes = encode(old), want = expected(old);
115:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source(); get(upgrade, old);
155:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
167:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
178:   const upgrade = required<Upgrade>('upgradeV17Session'), next = get(upgrade, source());
181:   if (kind === 'missing body') Reflect.deleteProperty(next.npcs[0], 'body');
189:   const upgrade = required<Upgrade>('upgradeV17Session'), old = source();
203:   const upgrade = required<Upgrade>('upgradeV17Session');
212:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'ntr'); Reflect.deleteProperty(npc, 'body'); }
267:   const state = get(required<Upgrade>('upgradeV17Session'), source());
```

## packages/persistence/src/session-records.ts

Blob `aed78fe7f0ea46b4e6300e99a84d0085b6b12466`.

```text
2: import { CHARACTER_LIFE_SAVE_FORMAT, recoverV18NtrPlans } from './character-life-save.js';
9: import { upgradeV17City, upgradeV17NpcWorldSession, upgradeV17Session, V17_RULESET } from './upgrade-v17.js';
29:     if (ruleset === V17_RULESET) return upgradeV17City(raw) !== null;
78: const usesDetachedItems = (ruleset: string) => ruleset === SOCIETY_RULESET || ruleset === V14_RULESET || ruleset === V15_RULESET || ruleset === V16_RULESET || ruleset === V17_RULESET;
103:     ...(session.city.society?.rulesetId === SOCIETY_RULESET || session.city.society?.rulesetId === V17_RULESET ? [record('world','bonds',session.bonds)] : []),
183:   const v17 = meta.rulesetId === V17_RULESET;
199:       const validNpcList = current ? recoverV18NtrPlans(candidate, (raw): raw is WorldNpc[] => isWorldNpcList(raw, city))
200:         : v17 ? upgradeV17NpcWorldSession({ city, outside, npcs: candidate, bonds: [] }) !== null
232:     const upgraded = v14 ? upgradeV14Session(state, city.world.week) : v15 ? upgradeV15Session(state, city.world.week) : v16 ? upgradeV16Session(state, city.world.week) : upgradeV17Session(state, city.world.week);
```

## packages/persistence/src/upgrade-v16.ts

Blob `f7d88ca71d112685bf5f202e5d87c65ce87c3218`.

```text
6: import { V17_RULESET, upgradeV17City, upgradeV17WorldSession, upgradeV17NpcWorldSession, upgradeV17Session } from './upgrade-v17.js';
19:   raw.society.rulesetId = V17_RULESET;
20:   return upgradeV17City(raw) !== null;
46:   return convert(raw, snapshot => cityToV17(snapshot) ? snapshot : null, upgradeV17City);
49:   return convert(raw, snapshot => hasWeeklyKeys(snapshot, ['city', 'outside']) && cityToV17(snapshot.city) ? snapshot : null, upgradeV17WorldSession);
55:   }, upgradeV17NpcWorldSession);
65:   }, next => upgradeV17Session(next, week));
```

## packages/persistence/src/upgrade-v17.ts

Blob `2dbe9f8844c62999dbacc7a334c1ca9b5fca99f0`.

```text
8: export const V17_RULESET = 'tile-society-17';
13:   if (!record(raw) || !record(raw.society) || raw.society.rulesetId !== V17_RULESET) return false;
37: export function upgradeV17City(raw: unknown): TileTrialState | null {
40: export function upgradeV17WorldSession(raw: unknown): WorldSessionState | null {
43: export function upgradeV17NpcWorldSession(raw: unknown): NpcWorldSessionState | null {
49: export function upgradeV17Session(raw: unknown, week: number): CharacterLifeSessionState | null {
```

## packages/persistence/src/world-session-save.ts

Blob `4bef09d1208a56f6848528aa7b6cf734d5ba9caa`.

```text
6: import { upgradeV17WorldSession, V17_RULESET } from './upgrade-v17.js';
66:     if (!hasWeeklyKeys(value, ['format', 'schemaVersion', 'cityRulesetId', 'state']) || value.format !== WORLD_SESSION_SAVE_FORMAT || value.schemaVersion !== 1 || (value.cityRulesetId !== SOCIETY_RULESET && value.cityRulesetId !== V14_RULESET && value.cityRulesetId !== V15_RULESET && value.cityRulesetId !== V16_RULESET && value.cityRulesetId !== V17_RULESET)) {
70:     if (value.cityRulesetId === V14_RULESET || value.cityRulesetId === V15_RULESET || value.cityRulesetId === V16_RULESET || value.cityRulesetId === V17_RULESET) {
71:       const upgraded = value.cityRulesetId === V14_RULESET ? upgradeV14WorldSession(state) : value.cityRulesetId === V15_RULESET ? upgradeV15WorldSession(state) : value.cityRulesetId === V16_RULESET ? upgradeV16WorldSession(state) : upgradeV17WorldSession(state);
```

## packages/simulation/src/__tests__/craft-week.test.ts

Blob `4ebd86ff63f2c8a097ae2981f04ebb302fed8b6c`.

```text
40:   expect(city.society!.rulesetId).toBe('tile-society-18');
```

## packages/simulation/src/__tests__/crisis-fixtures.test.ts

Blob `69b8560633f4ac30638c1dedf7ee05914b69492d`.

```text
7:  const url=new URL(`../../../persistence/src/__tests__/fixtures/society-v18/${name}.json`,import.meta.url);
```

## packages/simulation/src/__tests__/household-week.test.ts

Blob `068302b84f47160668d894ba0e83af0b817d2877`.

```text
31:   expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-18');
```

## packages/simulation/src/__tests__/law-fixture.test.ts

Blob `dd488e35ca181ad9f52316b6c80a3527a354c422`.

```text
27: const url=new URL('../../../persistence/src/__tests__/fixtures/society-v18/life-laws.json',import.meta.url);
```

## packages/simulation/src/__tests__/npc-arcs.test.ts

Blob `578cf232491117378c4a869746ee9a16a4e1b8e1`.

```text
29:   if (status === 'slave') { const generated = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = generated.npc; s.profiles[0] = generated.profile; }
290:   const preview = () => ({ generated: core.generateNpc(42, 1, 'guild', 0), rivals: core.auctionRivals(42, 1, 'auction-house'), price: core.npcValueMilli(core.generateNpc(42, 1, 'guild', 0).npc, 'guild', false) });
```

## packages/simulation/src/__tests__/npc-auction.test.ts

Blob `d6fd6ae6dc2bc7a91cc75670871ff5745faf4d4f`.

```text
2: import { auctionOpeningMilli, auctionRivals, generateNpc, npcValueMilli, type AuctionRival } from '@haven/core';
32:     const { npc } = generateNpc(seed, 1, market, 'lot');
54:     const value = npcValueMilli(generateNpc(candidate, 1, source, 'lot').npc, source, true);
72:   const opening = auctionOpeningMilli(npcValueMilli(generateNpc(seed, 1, source, 'lot').npc, source, true));
```

## packages/simulation/src/__tests__/npc-bonds-imports.test.ts

Blob `156837bc66242249973e760b394c5adffad8035d`.

```text
12:   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-18');
24: const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state });
```

## packages/simulation/src/__tests__/npc-bonds-week.test.ts

Blob `2d3e899d22591bda317a80f58a0c91efc185ceb6`.

```text
110: function slave(s:S){const used=new Set(s.npcs.slice(1).map(n=>n.character.name));let salt=0,g=core.generateNpc(s.city.world.worldMetadata.worldSeed,1,'slave-market',0,salt);while(used.has(g.npc.character.name))g=core.generateNpc(s.city.world.worldMetadata.worldSeed,1,'slave-market',0,++salt);neutral(g.npc);s.npcs[0]=g.npc;s.profiles[0]=g.profile;return s;}
```

## packages/simulation/src/__tests__/npc-homes.test.ts

Blob `5fc9fb6d84ca74d6de03ba5959983f456f63f290`.

```text
4:   createCharacterLifeSession, createNpcWorldSession, DEFAULT_PLAYER_DRAFT, generateNpc,
57:     let draw = generateNpc(session.city.world.worldMetadata.worldSeed, key.week, key.source, key.slot, salt);
60:       draw = generateNpc(session.city.world.worldMetadata.worldSeed, key.week, key.source, key.slot, salt);
118:     expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-18', 'tile-society-18']);
225:       for (const key of Object.keys(npc.life.history.counters)) npc.life.history.counters[key] = 1000;
```

## packages/simulation/src/__tests__/npc-intents.test.ts

Blob `68665ef490d0bbba3a494cb30711b303265fcb5a`.

```text
139:     const stream=()=>['consent','force','sexExp'].map(kind=>core.npcLifeRandom(seed,`act:${s.city.world.week}:0:${kind}`)());const draws=stream(),generated=JSON.stringify(core.generateNpc(seed,7,'guild',0)),secret=core.secretFor(seed,id);const r=run(s),again=run(imported(s));const choice=(['rest','hobby'] as const)[Math.floor(core.npcLifeRandom(seed,`intent:${w}:${id}`)()*2)];
140:     expect(r.next.npcs[0].intent).toStrictEqual({id:choice,week:w,hobby:choice==='hobby'?s.npcs[0].life.hobbies[w%2]:null,factors:choice==='rest'?['high Stress','sad','high Arousal']:['low Stress','a venue is open','high Arousal']});expect(JSON.stringify(again)).toBe(JSON.stringify(r));expect(stream()).toStrictEqual(draws);expect(JSON.stringify(core.generateNpc(seed,7,'guild',0))).toBe(generated);expect(core.secretFor(seed,id)).toBe(secret);
```

## packages/simulation/src/__tests__/npc-interaction-consent.test.ts

Blob `0f9a23c81f7c79a264cb6805f3bf96d3bef89eab`.

```text
28:   if (status === 'slave') { const g = core.generateNpc(seed, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; }
86:   const snapshot=()=>({npc:core.generateNpc(42,1,'guild',0),rivals:core.auctionRivals(42,1,'auction-house'),item:core.itemRandom(42,2,'find')(),crime:core.crimeRandom(42,2)(),home:core.homeRobberyRoll(42,2,'home-robbery')});
201:   const seed=Array.from({length:256},(_,value)=>value).find(value=>{const rivals=core.auctionRivals(value,2,'auction-house'),price=core.auctionOpeningMilli(core.npcValueMilli(core.generateNpc(value,2,'auction-house','lot').npc,'auction-house',true));return core.auctionRound(price,5000,rivals.map(()=>false),rivals).leader!=='player';});
```

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Blob `89b7e9c035e59bc588bc60bb5da06780bfbfa46a`.

```text
36:   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body']) Reflect.deleteProperty(npc, key); }
41:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
78:   const slave = core.generateNpc(42, 1, 'slave-market', 0).npc.household;
120:     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-18');
131:     expect(actual.city.society!.rulesetId).toBe('tile-society-18');
136:       expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body']);
203:       for (const key of Object.keys(npc.life.history.counters)) npc.life.history.counters[key] = 1000;
```

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Blob `cda7fef137c395289bb78a4c926df7293bb855f3`.

```text
74:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state });
83:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
478:       const generated = core.generateNpc(candidate.outside.seed, 1, 'slave-market', 0);
```

## packages/simulation/src/__tests__/npc-interaction-week.test.ts

Blob `278df5f177b92046884c5df2449eea5a34358845`.

```text
15:   if(status==='slave'){const g=core.generateNpc(42,1,'slave-market',0);s.npcs[0]=g.npc;s.profiles[0]=g.profile;}else if(status==='lifelong')npc(s).household.status='lifelong';
```

## packages/simulation/src/__tests__/npc-ntr-command.test.ts

Blob `def3596fe8ba5dcdc1de6dfd45ce73a6ce79b77e`.

```text
29:   if (slave) { const g = core.generateNpc(s.outside.seed, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; }
```

## packages/simulation/src/__tests__/npc-ntr-imports.test.ts

Blob `866c0fb676a6fbf9c71f10ea432c9351a8cc34a2`.

```text
11:   letGo: false, boundaries: {}, lastTier: 'pure' };
```

## packages/simulation/src/__tests__/npc-ntr-week.test.ts

Blob `a3c211910e6dba344e9234d3ebe635991903c92c`.

```text
231:   const generatedBefore = core.generateNpc(42, 2, 'guild', 0);
236:   expect(core.generateNpc(42, 2, 'guild', 0)).toStrictEqual(generatedBefore);
```

## packages/simulation/src/__tests__/npc-secrets.test.ts

Blob `dfb696a4e31ca6d35a6902256bfdf30c72e2dde4`.

```text
111:   const snapshot = () => ({ generated: [0, 42, 2026].map(seed => core.generateNpc(seed, 7, 'guild', 0)), rivals: core.auctionRivals(42, 12, 'auction-house'), item: core.itemRandom(42, 12, 'find')(), crime: core.crimeRandom(42, 12)(), robbery: core.homeRobberyRoll(42, 12, 'home-robbery'), consent: core.actionRoll(42, 12, 0, 'consent'), force: core.actionRoll(42, 12, 0, 'force'), experience: random.original!(42, 'act:12:0:sexExp')() });
```

## packages/simulation/src/__tests__/smithy-data.test.ts

Blob `6121bf6ad58103f2088cac76431778a756b02021`.

```text
22:   expect(createSocietyState().society!.rulesetId).toBe('tile-society-18');
```

## packages/simulation/src/npc-acquisition.ts

Blob `bd4de81872c574c7df6aad7ef0da8e93d95203f4`.

```text
3:   emptyHouseholdReport, generateNpc, hasWeeklyKeys, homeBeds, homeResidents, mansionRecruitment, MANSION_TILE_ID, isAcquisitionSource, isAuctionSource,
62:     const value = npcValueMilli(generateNpc(seed, week, source, 'lot').npc, source, true);
```

## packages/ui/src/__tests__/character-life-session.test.ts

Blob `9b719ef834be8b5937760a3f931e1e6461b93c36`.

```text
89:   result.next.player.profile.traits.warmth = 0; result.next.profiles[0].appearance.face.features.push('freckles');
```

## packages/ui/src/__tests__/npc-actions-view.test.ts

Blob `d057f2324658263026ce9aad27da1c5222185c27`.

```text
46: function slave(s = fixture()): S { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; normalize(npc(s), 'Rhea'); npc(s).postTileId = 'field-1'; return imported(s); }
147:   const snapshot = () => ({ npc: core.generateNpc(42, 1, 'guild', 0), roll: core.actionRoll(42, state.player.actions.week, 0, 'consent') }); const random = snapshot();
```

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

Blob `96b10b0982a3e5bff48e635377a86beba98f9fb7`.

```text
57:   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state });
67:   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-18');
```

## packages/ui/src/__tests__/world-session.test.ts

Blob `ce4eec4f3c894ff56c3fb60a0a374424a819ab3f`.

```text
95:   const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-18', state: loaded });
```

## packages/ui/src/character-life-session.ts

Blob `ecc9c6ce7386b9a2ad06e14390fd1a0a51537794`.

```text
2: import { captureSaveData, deserializeCharacterLifeSave, serializeCharacterLifeSave, createMemoryGameStore, sessionToRecords, recordsToSession, savedCityRuleset, savedSessionWeek, upgradeV14Session, upgradeV15Session, upgradeV16Session, upgradeV17Session, V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET, type GameStore, type StoredRecord } from '@haven/persistence';
50:       : version === V17_RULESET ? upgradeV17Session(snapshot, savedSessionWeek(snapshot)) : snapshot;
98:     if (!marker && (!records || (loaded.success && !identifiesRuleset(records, V14_RULESET) && !identifiesRuleset(records, V15_RULESET) && !identifiesRuleset(records, V16_RULESET) && !identifiesRuleset(records, V17_RULESET)))) {
109:           if ([V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET].includes(raw?.cityRulesetId) || [V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET].includes(savedCityRuleset(raw?.state) as string)) {
```

## packages/ui/src/world-npc-session.ts

Blob `d0c87bd6a0513dee99e1dc790a753509b9b4a1a4`.

```text
2: import { captureSaveData, savedCityRuleset, upgradeV14NpcWorldSession, upgradeV15NpcWorldSession, upgradeV16NpcWorldSession, upgradeV17NpcWorldSession, V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET } from '@haven/persistence';
13:     const captured = version === V14_RULESET ? upgradeV14NpcWorldSession(snapshot) : version === V15_RULESET ? upgradeV15NpcWorldSession(snapshot) : version === V16_RULESET ? upgradeV16NpcWorldSession(snapshot) : version === V17_RULESET ? upgradeV17NpcWorldSession(snapshot) : snapshot;
```

## packages/ui/src/world-session.ts

Blob `7a99fbb5cb2399f7e01d8088a0c986a01c9b84ec`.

```text
2: import { captureSaveData, savedCityRuleset, upgradeV14WorldSession, upgradeV15WorldSession, upgradeV16WorldSession, upgradeV17WorldSession, V14_RULESET, V15_RULESET, V16_RULESET, V17_RULESET } from '@haven/persistence';
12:     const captured = version === V14_RULESET ? upgradeV14WorldSession(snapshot) : version === V15_RULESET ? upgradeV15WorldSession(snapshot) : version === V16_RULESET ? upgradeV16WorldSession(snapshot) : version === V17_RULESET ? upgradeV17WorldSession(snapshot) : snapshot;
```

## tests/e2e/npc-actions.spec.ts

Blob `82c212f7d3c725738847f8e60b09865ee585fa6a`.

```text
20:   if (status === 'slave') { const g = core.generateNpc(42, 1, 'slave-market', 0); s.npcs[0] = g.npc; s.profiles[0] = g.profile; } else if (status === 'lifelong') s.npcs[0].household.status = 'lifelong';
```

## tests/e2e/npc-homes.spec.ts

Blob `41729a625765f07aaa3e61e05f159fb2515fdb33`.

```text
4: import { BROWSER_NPC_KEYS, characterWindow, exportLife, go, importLife, keyActivate, keyPost, makeLife, selectArea, selectPerson } from './character-life-navigation.helpers.ts';
8:   const initial = withNpcs(makeLife(), [BROWSER_NPC_KEYS[0]]);
```

## tests/e2e/society.spec.ts

Blob `404570bc93c0d974eb94bbafc582b69fd17dbca5`.

```text
17:   const saved=await exportLife(page);expect(saved.city.society!.rulesetId).toBe('tile-society-18');
```

## tests/e2e/world-session.spec.ts

Blob `6f86488aab8958f52d6abf5f83a32cbbd7f0ec2c`.

```text
23:  await page.addInitScript(()=>{Object.defineProperty(crypto,'getRandomValues',{value:(array:Uint32Array)=>{const draw=Number(sessionStorage.getItem('test-world-seed-draw')??'0');sessionStorage.setItem('test-world-seed-draw',String(draw+1));array[0]=draw===0?0:4294967295;return array;}});});await fresh(page);const region=page.getByRole('region',{name:'Outside world',exact:true});const disclosure=region.locator('summary');await disclosure.click();const summary=await region.innerText(),a=await exportLife(page);expect(summary).toContain('90');expect(summary).toContain('80');expect(summary).toContain('Exploration is not available yet.');expect(a.city.society!.rulesetId).toBe('tile-society-18');expect(a.city.goodsStock!.amountMilli).toBe(30000);expect(a.outside.tiles.filter(t=>t.owner!==null)).toHaveLength(10);await go(page,'city');const metadata=await region.evaluate(root=>[root,...root.querySelectorAll('*')].flatMap(el=>[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name.startsWith('aria-')||a.name==='title').map(a=>a.value)));expect(metadata.join(' ')).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);expect(metadata).not.toContain(String(a.outside.seed));expect(summary).not.toMatch(/o\d{2}|seed|loot|deposit|wheat|wood|iron/i);await page.reload();await fresh(page);await page.getByRole('region',{name:'Outside world',exact:true}).locator('summary').click();expect(await region.innerText()).toBe(summary);const b=await exportLife(page);expect(b.outside.seed).not.toBe(a.outside.seed);
```