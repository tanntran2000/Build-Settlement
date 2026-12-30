# Các assertion/expected hiện hữu thay đổi

Không đổi timeout, ngưỡng hay bỏ assertion. Các hunk bên dưới giữ nguyên old/new để Reviewer so trực tiếp. Tên mọi ca từng lỗi nằm trong hai danh sách suite kèm theo.

## packages/core/src/__tests__/catalog-data.test.ts

Ca/context:  -138,9 +138,9 @@ const pinnedCatalogs = [

| Old | New | Rule |
|---|---|---|
|   { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: 'd3bd47649966e75c13ce4f8625c8f8ca8dc1cc807e0501db212d4931d6df8618' }, |   { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: 'b076b2630d3b8aa7c50b655f2cf2b729cd9fad4c7cc5a1bd3d2e88a662368136' }, | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/core/src/__tests__/helpers/npcs.ts

Ca/context:  -1,4 +1,5 @@

| Old | New | Rule |
|---|---|---|
| (none) | import { emptyCamp } from '../../camp/catalog.js'; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/__tests__/helpers/npcs.ts

Ca/context:  -135,9 +136,9 @@ export function withV21<T extends LipstickState>(state: T): T {

| Old | New | Rule |
|---|---|---|
|     ...(['tile-society-22', 'tile-society-23'].includes((state.city.society as {rulesetId?: string})?.rulesetId ?? '') ? {wander: {bonus: 0, meeting: null, known: []}} : {}) }); |     ...(['tile-society-22', 'tile-society-23', 'tile-society-24'].includes((state.city.society as {rulesetId?: string})?.rulesetId ?? '') ? {wander: {bonus: 0, meeting: null, known: []}} : {}) }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/__tests__/helpers/npcs.ts

Ca/context:  -150,14 +151,29 @@ export function withoutV21<T extends { npcs?: unknown[]; player?: object }>(stat

| Old | New | Rule |
|---|---|---|
| export function withV23<T extends { city: { society?: unknown }; npcs?: unknown[] }>(state: T): T { withV23City(state.city); for (const npc of state.npcs ?? []) Reflect.set(npc as object, 'postLead', Reflect.get(npc as object, 'postTileId') !== null); return state; } | export function withV23<T extends { city: { society?: unknown }; npcs?: unknown[] }>(state: T): T { withV23City(state.city); for (const npc of state.npcs ?? []) Reflect.set(npc as object, 'postLead', Reflect.get(npc as object, 'postTileId') !== null); return withV24(state); }<br>  withoutV24(state);<br><br>// Current additions projected explicitly; frozen older checkpoints are never rewritten.<br>export function withV24<T extends object>(state: T): T {<br>  const owned = state as { npcs?: object[]; player?: object };<br>  for (const npc of owned.npcs ?? []) if (!Object.hasOwn(npc, 'raiders')) Reflect.set(npc, 'raiders', null);<br>  if (owned.player && !Object.hasOwn(state, 'camp')) Reflect.set(state, 'camp', emptyCamp());<br>  return state;<br>}<br>export function withoutV24<T extends object>(state: T): T {<br>  Reflect.deleteProperty(state, 'camp');<br>  const owned = state as { npcs?: object[]; npc?: object };<br>  for (const npc of owned.npcs ?? (owned.npc ? [owned.npc] : [])) Reflect.deleteProperty(npc, 'raiders');<br>  return state;<br>} | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

Ca/context:  -11,9 +11,9 @@ type Secret = 'spy' | 'debtor' | 'noble' | 'thief';

| Old | New | Rule |
|---|---|---|
| const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']; | const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

Ca/context: it('appends empty bonds and the zero road to new games', () => { // S001

| Old | New | Rule |
|---|---|---|
|   expect(Object.keys(state)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']); |   expect(Object.keys(state)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/bonds/__tests__/npc-bonds-state.test.ts

Ca/context: -71,9 +71,9 @@ it('preserves all v16 generator fields for fifty seeds and three sources', () =>

| Old | New | Rule |
|---|---|---|
|     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']) Reflect.deleteProperty(legacy.npc, key); |     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(legacy.npc, key); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/character/__tests__/session.test.ts

Ca/context:  -1,4 +1,5 @@

| Old | New | Rule |
|---|---|---|
| (none) | import { emptyCamp } from '../../camp/catalog.js'; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/character/__tests__/session.test.ts

Ca/context: it('createCharacterLifeSession(0, valid) equals createNpcWorldSession(0) plus player and empty profiles, passes isCharacterLifeSessionState', () => {

| Old | New | Rule |
|---|---|---|
|     expect(s).toEqual({ ...npc.value, player: player(full()), profiles: [] }); |     expect(s).toEqual({ ...npc.value, player: player(full()), profiles: [], camp: emptyCamp() }); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/character/__tests__/validate.test.ts

Ca/context:  -1,8 +1,9 @@

| Old | New | Rule |
|---|---|---|
| (none) | import { emptyCamp } from '../../camp/catalog.js'; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/character/__tests__/validate.test.ts

Ca/context:  -24,9 +25,9 @@ const player = () => {

| Old | New | Rule |
|---|---|---|
| const lifeSession = () => { const r = createNpcWorldSession(0); if (!r.success) throw Error(r.error.message); return withNpcs({ ...r.value, player: player(), profiles: [] as CharacterProfile[] }, NPC_TEST_KEYS); }; | const lifeSession = () => { const r = createNpcWorldSession(0); if (!r.success) throw Error(r.error.message); return withNpcs({ ...r.value, player: player(), profiles: [] as CharacterProfile[], camp: emptyCamp() }, NPC_TEST_KEYS); }; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/character/__tests__/validate.test.ts

Ca/context:  -212,9 +213,9 @@ describe('live Character Life validation', () => {

| Old | New | Rule |
|---|---|---|
|       ...['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'].map(key => |       ...['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp'].map(key => | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/condition/__tests__/npc-condition-state.test.ts

Ca/context: -110,9 +110,9 @@ it('D205 never runs an own or inherited getter and never throws on hostile input

| Old | New | Rule |
|---|---|---|
|     expect(Object.keys(next.npc)).toStrictEqual([...Object.keys(row.result.npc), 'condition', 'postLead']); |     expect(Object.keys(next.npc)).toStrictEqual([...Object.keys(row.result.npc), 'condition', 'postLead', 'raiders']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/condition/__tests__/npc-condition-state.test.ts

Ca/context: -142,9 +142,9 @@ it('D207 reaches every catalog skin hair and build while keeping the default out

| Old | New | Rule |
|---|---|---|
|   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-23'); |   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/interaction/__tests__/npc-interaction-data.test.ts

Ca/context: -152,9 +152,9 @@ it('new game appends the Player road and generated NPC intent arc and secret', (

| Old | New | Rule |
|---|---|---|
|     expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']); |     expect(Object.keys(first)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/mansion/__tests__/shape.test.ts

Ca/context: it('starts v16 with two empty rooms and eight weeks of grace', () => {

| Old | New | Rule |
|---|---|---|
|   expect(state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/mansion/__tests__/shape.test.ts

Ca/context: -23,9 +23,9 @@ it('starts v16 with two empty rooms and eight weeks of grace', () => {

| Old | New | Rule |
|---|---|---|
|   expect(state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/mansion/__tests__/shape.test.ts

Ca/context: it('rejects five Concubines in a valid Maids’ Quarters placement', () => {

| Old | New | Rule |
|---|---|---|
|   expect(state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/ntr/__tests__/npc-ntr-state.test.ts

Ca/context:  -26,9 +26,9 @@ const ZERO: Ntr = {

| Old | New | Rule |
|---|---|---|
| const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']; | const NPC_KEYS = ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/trial/__tests__/crime.test.ts

Ca/context: it('replays seeded streams',()=>{const draws=(seed:number)=>{const r=crimeRandom(seed,1);return Array.from({length:20},()=>r());};expect(draws(1)).toEqual(draws(1));expect(draws(1)).not.toEqual(draws(2));});

| Old | New | Rule |
|---|---|---|
| it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-23',50,null]);}); | it('starts v6 with neutral standing and no fall cause',()=>{const s=createSocietyState().society!;expect([s.rulesetId,s.standing,s.crisis.fallCause]).toEqual(['tile-society-24',50,null]);}); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/crisis.test.ts

Ca/context: it('starts v4 calm with no card', () => {

| Old | New | Rule |
|---|---|---|
|  expect(s.rulesetId).toBe('tile-society-23'); |  expect(s.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/items.test.ts

Ca/context: it('starts society v9 with a deterministic 4/2/2 market and an empty inventory',()=>{

| Old | New | Rule |
|---|---|---|
|  expect(createSocietyState().society!.rulesetId).toBe('tile-society-23'); |  expect(createSocietyState().society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/law.test.ts

Ca/context: it('initializes v6 laws and refuses v5', () => {

| Old | New | Rule |
|---|---|---|
|   expect(society.rulesetId).toBe('tile-society-23'); |   expect(society.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/order.test.ts

Ca/context: it('creates isolated v3 order and three research topics', () => {

| Old | New | Rule |
|---|---|---|
|  expect(s.society!.rulesetId).toBe('tile-society-23'); |  expect(s.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/outside.test.ts

Ca/context: -17,9 +17,9 @@ it('pins thirty ordered outside plots and terrain totals', () => {

| Old | New | Rule |
|---|---|---|
|  expect(s.rulesetId).toBe('tile-society-23'); |  expect(s.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/society-p7b.test.ts

Ca/context:  -88,9 +88,9 @@ it.each([10, 11])('uses the v16 ruleset and refuses the v%i checkpoint unchanged

| Old | New | Rule |
|---|---|---|
|   expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-23', 'tile-society-23']); |   expect([envelope.cityRulesetId, envelope.state.city.society.rulesetId]).toStrictEqual(['tile-society-24', 'tile-society-24']); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/trial/__tests__/society.test.ts

Ca/context: it('creates the spec section 3 new game', () => {

| Old | New | Rule |
|---|---|---|
|     garrison: {}, rulesetId: 'tile-society-23', difficulty: 'normal', standing:50, |     garrison: {}, rulesetId: 'tile-society-24', difficulty: 'normal', standing:50, | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/core/src/world/__tests__/npc-generator.test.ts

Ca/context:  -60,11 +60,11 @@ describe('seeded NPC generation', () => {

| Old | New | Rule |
|---|---|---|
|     const { postLead, interaction, intent, arc, secret, ntr, body, condition, ...npc } = generated.npc as core.WorldNpc & { intent?: unknown; arc?: unknown; secret?: unknown };<br>    expect(postLead).toBe(false); expect(witness).toBeDefined(); expect(condition).toBeDefined(); |     const { raiders, postLead, interaction, intent, arc, secret, ntr, body, condition, ...npc } = generated.npc as core.WorldNpc & { intent?: unknown; arc?: unknown; secret?: unknown };<br>    expect(raiders).toBeNull(); expect(postLead).toBe(false); expect(witness).toBeDefined(); expect(condition).toBeDefined(); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/world/__tests__/npc-life.test.ts

Ca/context:  -90,9 +90,9 @@ describe('seeded life and ages', () => {

| Old | New | Rule |
|---|---|---|
|       expect(Object.keys(npc)).toEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']); |       expect(Object.keys(npc)).toEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/core/src/world/__tests__/session.test.ts

Ca/context:  -38,9 +38,9 @@ it.each([

| Old | New | Rule |
|---|---|---|
|   ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-23'); |   ] } } }); expect(WORLD_SESSION_CITY_RULESET).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/character-life-save.test.ts

Ca/context: -16,9 +16,9 @@ it('round-trips a valid session as detached data in its own format', () => {

| Old | New | Rule |
|---|---|---|
|   expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-23' }); |   expect({ format, schemaVersion, cityRulesetId }).toEqual({ format: CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-24' }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/character-life-save.test.ts

Ca/context: -90,7 +90,7 @@ it('gives identical results on repeated operations', () => {

| Old | New | Rule |
|---|---|---|
|  expect(value.cityRulesetId).toBe('tile-society-23'); |  expect(value.cityRulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/item-records.test.ts

Ca/context: -43,9 +43,9 @@ it('reads historical v7 records without changing bytes and refuses checkpoint im

| Old | New | Rule |
|---|---|---|
|  const root=new URL('./fixtures/society-v23/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-')); |  const root=new URL('./fixtures/society-v24/',import.meta.url),files=readdirSync(root).filter(f=>f.startsWith('life-')); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/items-rebuild-order.test.ts

Ca/context:  -55,9 +55,9 @@ it.each(mutations)('refuses byte-changing %s while its canonical counterpart rou

| Old | New | Rule |
|---|---|---|
|   const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state: s }); |   const checkpoint = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state: s }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/npc-life-records.test.ts

Ca/context: -61,14 +61,14 @@ it('pins the original bytes of all ten historical v12 checkpoints', () => {

| Old | New | Rule |
|---|---|---|
|   const current = new URL('./fixtures/society-v23/', import.meta.url), historical = new URL('./fixtures/society-v16/', import.meta.url);<br>    expect(decoded.state.city.society!.rulesetId).toBe('tile-society-23'); |   const current = new URL('./fixtures/society-v24/', import.meta.url), historical = new URL('./fixtures/society-v16/', import.meta.url);<br>    expect(decoded.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/npc-life-records.test.ts

Ca/context: -77,9 +77,9 @@ it('matches v16 and v17 checkpoint filenames and round-trips every current life

| Old | New | Rule |
|---|---|---|
|   expect(state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/session-records.test.ts

Ca/context:  -13,9 +13,9 @@ for (const version of readdirSync(root)) {

| Old | New | Rule |
|---|---|---|
|       if (version === 'society-v14' \|\| version === 'society-v15' \|\| version === 'society-v16' \|\| version === 'society-v17' \|\| version === 'society-v18' \|\| version === 'society-v19' \|\| version === 'society-v20' \|\| version === 'society-v21' \|\| version === 'society-v22') { |       if (version === 'society-v14' \|\| version === 'society-v15' \|\| version === 'society-v16' \|\| version === 'society-v17' \|\| version === 'society-v18' \|\| version === 'society-v19' \|\| version === 'society-v20' \|\| version === 'society-v21' \|\| version === 'society-v22' \|\| version === 'society-v23') { | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/session-records.test.ts

Ca/context:  -23,9 +23,9 @@ for (const version of readdirSync(root)) {

| Old | New | Rule |
|---|---|---|
|       if (version === 'society-v23') { |       if (version === 'society-v24') { | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/session-records.test.ts

Ca/context: -66,9 +66,9 @@ it('rebuilds v12 detached rows with household NPCs and refuses the checkpoint wi

| Old | New | Rule |
|---|---|---|
|   const rows = sessionToRecords('main', current).filter(row => !(row.table === 'world' && row.id === 'bonds')); |   const rows = sessionToRecords('main', current).filter(row => !(row.table === 'world' && (row.id === 'bonds' \|\| row.id === 'camp'))); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/persistence/src/__tests__/session-records.test.ts

Ca/context: -80,9 +80,9 @@ it('rebuilds v12 detached rows with household NPCs and refuses the checkpoint wi

| Old | New | Rule |
|---|---|---|
|   const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, ntr, body, condition, postLead, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; }); |   const historicalNpcs = current.npcs.map(value => { const { interaction, intent, arc, secret, ntr, body, condition, postLead, raiders, household: { room, role, training, ...household }, ...npc } = value as typeof value & { intent?: unknown; arc?: unknown; secret?: unknown }; return { ...npc, household }; }); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

Ca/context: it('pins the society new-game tile save bytes', () => {

| Old | New | Rule |
|---|---|---|
|  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v23/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-23',state}),'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v23/new-game.json', import.meta.url), 'utf8');<br> const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-23', state }) }); |  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v24/new-game.json',import.meta.url),JSON.stringify({format:'haven.tile-trial.save',schemaVersion:1,rulesetId:'tile-society-24',state}),'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v24/new-game.json', import.meta.url), 'utf8');<br> const encoded = ({ success: true, text: JSON.stringify({ format: 'haven.tile-trial.save', schemaVersion: 1, rulesetId: 'tile-society-24', state }) }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/society-new-game-fixture.test.ts

Ca/context: -21,22 +21,22 @@ it('pins the society new-game Character Life save bytes', () => {

| Old | New | Rule |
|---|---|---|
|  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v23/life-new-game.json',import.meta.url),encoded.text,'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v23/life-new-game.json', import.meta.url), 'utf8');<br> const bytes=readFileSync(new URL('./fixtures/society-v23/life-new-game.json',import.meta.url),'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v23/life-new-game.json',import.meta.url),'utf8'); |  if(process.env.GENERATE_SOCIETY_FIXTURES==='1')writeFileSync(new URL('./fixtures/society-v24/life-new-game.json',import.meta.url),encoded.text,'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v24/life-new-game.json', import.meta.url), 'utf8');<br> const bytes=readFileSync(new URL('./fixtures/society-v24/life-new-game.json',import.meta.url),'utf8');<br> const bytes = readFileSync(new URL('./fixtures/society-v24/life-new-game.json',import.meta.url),'utf8'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/society-v9-fixture.test.ts

Ca/context: -it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-23'));

| Old | New | Rule |
|---|---|---|
| it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-23')); | it('uses ruleset 17 for current factories', () => expect(SOCIETY_RULESET).toBe('tile-society-24')); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v14.test.ts

Ca/context:  -15,9 +15,9 @@ it.each(readdirSync(v14).filter(name => name.startsWith('life-')))('loads %s as

| Old | New | Rule |
|---|---|---|
|   expect(loaded.state.city.society?.rulesetId).toBe('tile-society-23'); |   expect(loaded.state.city.society?.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v14.test.ts

Ca/context: -26,9 +26,9 @@ it('converts the city-only fixture through its city reader', () => {

| Old | New | Rule |
|---|---|---|
|   expect(city?.society?.rulesetId).toBe('tile-society-23'); |   expect(city?.society?.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v14.test.ts

Ca/context: -105,9 +105,9 @@ it('keeps older and failed v14 files incompatible and categorizes damage in curr

| Old | New | Rule |
|---|---|---|
|   const current = JSON.parse(readFileSync(new URL('./fixtures/society-v23/life-new-game.json', import.meta.url), 'utf8')); |   const current = JSON.parse(readFileSync(new URL('./fixtures/society-v24/life-new-game.json', import.meta.url), 'utf8')); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v15.test.ts

Ca/context:  -43,18 +43,18 @@ function upgrader(): Upgrade {

| Old | New | Rule |
|---|---|---|
|   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']) Reflect.deleteProperty(npc, key); }<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23');<br>  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session))); |   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key); }<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');<br>  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() } as Session))); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v15.test.ts

Ca/context: -70,16 +70,16 @@ it('upgrades each v15 fixture to v17 with only version and appended interaction

| Old | New | Rule |
|---|---|---|
|     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-23');<br>    const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-23', state: expected });<br>    const oldFields = JSON.stringify({ ...old, cityRulesetId: 'tile-society-23', state: withoutV23(withoutV21(structuredClone(expected))) }); |     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-24');<br>    const wanted = JSON.stringify({ ...old, cityRulesetId: 'tile-society-24', state: expected });<br>    const oldFields = JSON.stringify({ ...old, cityRulesetId: 'tile-society-24', state: withoutV23(withoutV21(structuredClone(expected))) }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v15.test.ts

Ca/context: -90,9 +90,9 @@ it('upgrades each v15 fixture to v17 with only version and appended interaction

| Old | New | Rule |
|---|---|---|
|   expect(world.state).toStrictEqual({ ...oldWorld, city: withV23City(withV20City({ ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-23' } })) }); |   expect(world.state).toStrictEqual({ ...oldWorld, city: withV23City(withV20City({ ...oldWorld.city, society: { ...oldWorld.city.society, rulesetId: 'tile-society-24' } })) }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Ca/context:  -36,9 +36,9 @@ function secret(seed: number, id: string): Secret | null {

| Old | New | Rule |
|---|---|---|
|     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']) Reflect.deleteProperty(npc, key); |     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Ca/context:  -70,9 +70,9 @@ const envelope = (state: core.CharacterLifeSessionState, version: number) => JSO

| Old | New | Rule |
|---|---|---|
|   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Ca/context: it('upgrades a v16 life save with only the approved v17 paths', () => { // U001

| Old | New | Rule |
|---|---|---|
|   expect(Object.keys(next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles']);<br>  for (const npc of next.npcs) expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']); |   expect(Object.keys(next)).toStrictEqual(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp']);<br>  for (const npc of next.npcs) expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Ca/context: -112,9 +112,9 @@ it('upgrades v16 City World and NPC World without crossing formats', () => { //

| Old | New | Rule |
|---|---|---|
|     expect(next?.city.society!.rulesetId).toBe('tile-society-23'); |     expect(next?.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v16.test.ts

Ca/context: -131,9 +131,9 @@ it('carries v14 and v15 owned NPCs through the complete v17 chain', () => { // U

| Old | New | Rule |
|---|---|---|
|   expect(decoded.state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(decoded.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Ca/context:  -40,9 +40,9 @@ function source(): Session {

| Old | New | Rule |
|---|---|---|
|   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Ca/context: -62,9 +62,9 @@ it('U001 exports the historical version constant', () => {

| Old | New | Rule |
|---|---|---|
|   expect(Object.keys(next.npcs[0])).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']); |   expect(Object.keys(next.npcs[0])).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Ca/context:  -96,9 +96,9 @@ it.each([14, 15, 16])('U004 chains occupied v%s input all the way to v18', versi

| Old | New | Rule |
|---|---|---|
|   expect(loaded.state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(loaded.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Ca/context: it('U010 owns new records independently even when old NPC counters share an object', () => {

| Old | New | Rule |
|---|---|---|
|   expect(persistence.deserializeCharacterLifeSave(encode(next, 23))).toStrictEqual(INVALID); |   expect(persistence.deserializeCharacterLifeSave(encode(next, 24))).toStrictEqual(INVALID); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v17.test.ts

Ca/context:  -270,13 +270,13 @@ it.each(['choice', 'confrontation'] as const)('C9F3 rejects letGo with a pending

| Old | New | Rule |
|---|---|---|
|   const control = encode(state, 23);<br>  const invalid = encode(state, 23);<br>  ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 23))).toStrictEqual({ success: true, state }); |   const control = encode(state, 24);<br>  const invalid = encode(state, 24);<br>  ntr.letGo = false; expect(persistence.deserializeCharacterLifeSave(encode(state, 24))).toStrictEqual({ success: true, state }); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v18.test.ts

Ca/context:  -29,9 +29,9 @@ function upgrade(source: Old): Session {

| Old | New | Rule |
|---|---|---|
|   const result = structuredClone(source); result.city.society.rulesetId = 'tile-society-23'; |   const result = structuredClone(source); result.city.society.rulesetId = 'tile-society-24'; | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v18.test.ts

Ca/context: -41,17 +41,17 @@ it('D301 upgrades all ten frozen v18 saves with exactly the version paths and th

| Old | New | Rule |
|---|---|---|
|       wanted.rulesetId = 'tile-society-23'; wanted.state.society.rulesetId = 'tile-society-23'; withV23City(withV20City(wanted.state));<br>      expect(JSON.stringify({ ...input, rulesetId: 'tile-society-23', state })).toBe(JSON.stringify(wanted));<br>      wanted.cityRulesetId = 'tile-society-23'; wanted.state.city.society.rulesetId = 'tile-society-23'; withV23City(withV20City(wanted.state.city)); withV23(withV21(wanted.state));<br>      expect(encode(loaded.state, 23)).toBe(JSON.stringify(wanted)); |       wanted.rulesetId = 'tile-society-24'; wanted.state.society.rulesetId = 'tile-society-24'; withV23City(withV20City(wanted.state));<br>      expect(JSON.stringify({ ...input, rulesetId: 'tile-society-24', state })).toBe(JSON.stringify(wanted));<br>      wanted.cityRulesetId = 'tile-society-24'; wanted.state.city.society.rulesetId = 'tile-society-24'; withV23City(withV20City(wanted.state.city)); withV23(withV21(wanted.state));<br>      expect(encode(loaded.state, 24)).toBe(JSON.stringify(wanted)); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v18.test.ts

Ca/context:  -82,12 +82,12 @@ it.each([14, 15, 16, 17])('D303 reaches v19 from all frozen and occupied v%i sav

| Old | New | Rule |
|---|---|---|
|       expect(result?.society?.rulesetId).toBe('tile-society-23');<br>      if (!result.success) throw Error(result.error.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); |       expect(result?.society?.rulesetId).toBe('tile-society-24');<br>      if (!result.success) throw Error(result.error.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v18.test.ts

Ca/context: it('D304 refuses corrupt portable v18 and keeps original text, descriptors and stored rows', () => {

| Old | New | Rule |
|---|---|---|
|   expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); expect(result.state.profiles).toStrictEqual(source.profiles); |   expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); expect(result.state.profiles).toStrictEqual(source.profiles); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v18.test.ts

Ca/context: -119,9 +119,9 @@ it('D304 refuses corrupt portable v18 and keeps original text, descriptors and s

| Old | New | Rule |
|---|---|---|
|   expect(persistence.deserializeCharacterLifeSave(encode(current, 23))).toStrictEqual(INVALID); |   expect(persistence.deserializeCharacterLifeSave(encode(current, 24))).toStrictEqual(INVALID); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v19.test.ts

Ca/context: it('C1_P01 upgrades all ten frozen v19 saves to the frozen v20 saves, adding only the shelf', () => {

| Old | New | Rule |
|---|---|---|
| const expected = (old: Old) => { const next = structuredClone(old); next.city.society.rulesetId = 'tile-society-23'; return withV23(withV21(withV20(next))) as unknown as Session; };<br>  expect(Reflect.get(persistence, 'V19_RULESET')).toBe('tile-society-19'); expect(names).toHaveLength(10); expect(readdirSync(new URL('society-v23/', root)).sort()).toStrictEqual(names);<br>    const before = readFileSync(new URL('society-v19/' + name, root), 'utf8'), after = readFileSync(new URL('society-v23/' + name, root), 'utf8');<br>    if (life) { const loaded = persistence.deserializeCharacterLifeSave(before); if (!loaded.success) throw Error(name + loaded.error.message); expect(encode(loaded.state, 23)).toBe(after); } | const expected = (old: Old) => { const next = structuredClone(old); next.city.society.rulesetId = 'tile-society-24'; return withV23(withV21(withV20(next))) as unknown as Session; };<br>  expect(Reflect.get(persistence, 'V19_RULESET')).toBe('tile-society-19'); expect(names).toHaveLength(10); expect(readdirSync(new URL('society-v24/', root)).sort()).toStrictEqual(names);<br>    const before = readFileSync(new URL('society-v19/' + name, root), 'utf8'), after = readFileSync(new URL('society-v24/' + name, root), 'utf8');<br>    if (life) { const loaded = persistence.deserializeCharacterLifeSave(before); if (!loaded.success) throw Error(name + loaded.error.message); expect(encode(loaded.state, 24)).toBe(after); } | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v19.test.ts

Ca/context: -119,18 +119,18 @@ it('C1_P08 still upgrades a v19 save with a full storage of ten', () => {

| Old | New | Rule |
|---|---|---|
|     const state = structuredClone(next); state.npcs[0].condition.gear.mouth = { itemId, weeks: 9 }; return persistence.deserializeCharacterLifeSave(encode(state, 23)).success; };<br>  const loaded = persistence.deserializeCharacterLifeSave(encode(start, 23)); if (!loaded.success) throw Error(loaded.error.message); |     const state = structuredClone(next); state.npcs[0].condition.gear.mouth = { itemId, weeks: 9 }; return persistence.deserializeCharacterLifeSave(encode(state, 24)).success; };<br>  const loaded = persistence.deserializeCharacterLifeSave(encode(start, 24)); if (!loaded.success) throw Error(loaded.error.message); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v20.test.ts

Ca/context: -44,14 +44,14 @@ it('L1.2 supplies the city, world and NPC-world upgrade siblings and world reade

| Old | New | Rule |
|---|---|---|
|     if (name === 'new-game.json') expect(feature<(raw: unknown) => core.TileTrialState>('upgradeV20City')(old.state).society!.rulesetId).toBe('tile-society-23');<br>  if (loaded.success) expect(loaded.state).toMatchObject({ city: { society: { rulesetId: 'tile-society-23' } }, player: { prints: [], scene: null } }); |     if (name === 'new-game.json') expect(feature<(raw: unknown) => core.TileTrialState>('upgradeV20City')(old.state).society!.rulesetId).toBe('tile-society-24');<br>  if (loaded.success) expect(loaded.state).toMatchObject({ city: { society: { rulesetId: 'tile-society-24' } }, player: { prints: [], scene: null } }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v20.test.ts

Ca/context: -144,9 +144,9 @@ it('L1.2 builds the four crime fixtures through production commands and preserve

| Old | New | Rule |
|---|---|---|
|     const file = new URL('society-v23/life-crime-' + name + '.json', folder); |     const file = new URL('society-v24/life-crime-' + name + '.json', folder); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v20.test.ts

Ca/context:  -186,12 +186,12 @@ it.each(expiryEdges.flatMap(row => ['Import', 'detached rows'].map(route => ({ .

| Old | New | Rule |
|---|---|---|
|       const text = encode(s, 23), loaded = persistence.deserializeCharacterLifeSave(text);<br>      expect(encode(s, 23)).toBe(text); |       const text = encode(s, 24), loaded = persistence.deserializeCharacterLifeSave(text);<br>      expect(encode(s, 24)).toBe(text); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v20.test.ts

Ca/context: -205,9 +205,9 @@ it('TASK-54 refuses an expired Lord print by city week when the action clock is

| Old | New | Rule |
|---|---|---|
|   expect(persistence.deserializeCharacterLifeSave(encode(s, 23)).success).toBe(false); |   expect(persistence.deserializeCharacterLifeSave(encode(s, 24)).success).toBe(false); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/persistence/src/__tests__/upgrade-v21.test.ts

Ca/context:  -35,9 +35,9 @@ it.each(limitCases)('checks %s in the core guard, Import and detached rows witho

| Old | New | Rule |
|---|---|---|
|   const text = JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-23', state }); |   const text = JSON.stringify({ format: persistence.CHARACTER_LIFE_SAVE_FORMAT, schemaVersion: 1, cityRulesetId: 'tile-society-24', state }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v21.test.ts

Ca/context:  -111,9 +111,9 @@ function clockState(kind: 'known' | 'meeting' | 'goOut' | 'visit' | 'persuade' |

| Old | New | Rule |
|---|---|---|
|     cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-23', state: v21 ? withoutV23(structuredClone(s)) : s }); |     cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-24', state: v21 ? withoutV23(structuredClone(s)) : s }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v22.test.ts

Ca/context:  -1,4 +1,5 @@

| Old | New | Rule |
|---|---|---|
| (none) | import { withoutV24 } from '@haven/core/testing/npcs'; | Adapter fixture lịch sử: chỉ loại field mà phiên bản cũ chưa có. |

## packages/persistence/src/__tests__/upgrade-v22.test.ts

Ca/context: -16,9 +17,9 @@ it('upgrades every frozen v22 life checkpoint, preserving every old field and so

| Old | New | Rule |
|---|---|---|
|     expect(next.city.society!.rulesetId).toBe('tile-society-23'); |     expect(next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/persistence/src/__tests__/upgrade-v22.test.ts

Ca/context: it('promotes each old posted NPC, adds no trained people, and appends keys', () => {

| Old | New | Rule |
|---|---|---|
|   return s;<br>  expect(Object.keys(next.npcs[0]).at(-1)).toBe('postLead'); |   return withoutV24(s);<br>  expect(Object.keys(next.npcs[0]).slice(-2)).toEqual(['postLead', 'raiders']);<br>  expect(next.npcs.every((n: object) => Reflect.get(n, 'raiders') === null)).toBe(true); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/baseline.test.ts

Ca/context:  -7,9 +7,9 @@ import { runTileTrialWeek } from '../tile-trial-week.js';

| Old | New | Rule |
|---|---|---|
|   const copy = structuredClone(value); expect(Reflect.get(copy.npc, 'postLead')).toBe(false); Reflect.deleteProperty(copy.npc, 'postLead'); |   const copy = structuredClone(value); expect(Reflect.get(copy.npc, 'postLead')).toBe(false); Reflect.deleteProperty(copy.npc, 'postLead'); Reflect.deleteProperty(copy.npc, 'raiders'); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/catalog-golden.test.ts

Ca/context:  -1,4 +1,5 @@

| Old | New | Rule |
|---|---|---|
| (none) | import { withV24 } from '@haven/core/testing/npcs'; | Adapter fixture lịch sử: chỉ loại field mà phiên bản cũ chưa có. |

## packages/simulation/src/__tests__/catalog-golden.test.ts

Ca/context:  -8,9 +9,15 @@ vi.mock('../../../core/src/data/recipes.json', async load => (await import('./fi

| Old | New | Rule |
|---|---|---|
|   expect(actual).toEqual(golden.find(entry => entry.seed === seed)); |   const expected = structuredClone(golden.find(entry => entry.seed === seed)!);<br>  const envelope = JSON.parse(expected.session);<br>  expect(envelope.cityRulesetId).toBe('tile-society-23');<br>  envelope.cityRulesetId = envelope.state.city.society.rulesetId = 'tile-society-24';<br>  withV24(envelope.state);<br>  expected.session = JSON.stringify(envelope);<br>  expect(actual).toEqual(expected); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/character-life-command.test.ts

Ca/context:  -29,9 +29,9 @@ function legacy(s: CharacterLifeSessionState, raw: Record<string, unknown>): Cha

| Old | New | Rule |
|---|---|---|
|   const next = { ...r.next, player: structuredClone(s.player), profiles: structuredClone(s.profiles) }; |   const next = { ...r.next, player: structuredClone(s.player), profiles: structuredClone(s.profiles), camp: structuredClone(s.camp) }; | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/character-life-command.test.ts

Ca/context: -122,9 +122,9 @@ it('full-session parity through two week cycles', () => {

| Old | New | Rule |
|---|---|---|
|     expect(Object.keys(r.next).sort()).toEqual(['bonds', 'city', 'npcs', 'outside', 'player', 'profiles']); |     expect(Object.keys(r.next).sort()).toEqual(['bonds', 'camp', 'city', 'npcs', 'outside', 'player', 'profiles']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/character-life-command.test.ts

Ca/context:  -256,9 +256,9 @@ describe('own data and prototype taxonomy precedes session and revision', () =>

| Old | New | Rule |
|---|---|---|
|   it.each(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles'] as const)('rejects invalid %s before supported command fields/revision', key => { |   it.each(['city', 'outside', 'npcs', 'bonds', 'player', 'profiles', 'camp'] as const)('rejects invalid %s before supported command fields/revision', key => { | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/craft-week-replay.test.ts

Ca/context:  -35,9 +35,9 @@ it.each([0, 42, 20261028])('preserves all no-order reports and item states for s

| Old | New | Rule |
|---|---|---|
|   expect(city.society!.rulesetId).toBe('tile-society-23'); |   expect(city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/crisis-fixtures.test.ts

Ca/context:  -3,9 +3,9 @@ import { expect, it } from 'vitest';

| Old | New | Rule |
|---|---|---|
|  const url=new URL(&#96;../../../persistence/src/__tests__/fixtures/society-v23/${name}.json&#96;,import.meta.url); |  const url=new URL(&#96;../../../persistence/src/__tests__/fixtures/society-v24/${name}.json&#96;,import.meta.url); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.ts

Ca/context:  -21,9 +21,9 @@ function convert(text: string): string {

| Old | New | Rule |
|---|---|---|
|     assert.deepEqual(Object.keys(value.state), ['city', 'outside', 'npcs', 'player', 'profiles']); |     assert.deepEqual(Object.keys(value.state), ['city', 'outside', 'npcs', 'player', 'profiles', 'camp']); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/household-week.test.ts

Ca/context: it('pays in NPC order before tile operations and home upkeep, clamps unpaid stats, and preserves input', () => {

| Old | New | Rule |
|---|---|---|
|   expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-23'); |   expect(JSON.parse(encoded.text).cityRulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/law-fixture.test.ts

Ca/context: it('pins the production-command Week 4 laws checkpoint and round-trips it',()=>{

| Old | New | Rule |
|---|---|---|
| const url=new URL('../../../persistence/src/__tests__/fixtures/society-v23/life-laws.json',import.meta.url); | const url=new URL('../../../persistence/src/__tests__/fixtures/society-v24/life-laws.json',import.meta.url); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-bonds-imports.test.ts

Ca/context:  -8,9 +8,9 @@ type Bond = { a: string; b: string; closeness: number; rivalry: number; lovers:

| Old | New | Rule |
|---|---|---|
|   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-23'); |   Reflect.set(state.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-bonds-imports.test.ts

Ca/context:  -18,11 +18,11 @@ function raw(count = 2) {

| Old | New | Rule |
|---|---|---|
|   return { city: state.city, outside: state.outside, npcs: state.npcs, bonds, player: state.player, profiles: state.profiles };<br>const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state }); |   return { city: state.city, outside: state.outside, npcs: state.npcs, bonds, player: state.player, profiles: state.profiles, camp: state.camp };<br>const envelope = (state: unknown) => JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-homes.test.ts

Ca/context: it('rejects 45000 in generator data once the live tuning is 120000', () => {

| Old | New | Rule |
|---|---|---|
|     expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-23', 'tile-society-23']); |     expect([JSON.parse(loaded.text).cityRulesetId, loaded.state.city.society!.rulesetId]).toStrictEqual(['tile-society-24', 'tile-society-24']); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Ca/context:  -33,17 +33,17 @@ function upgrader(): Upgrade {

| Old | New | Rule |
|---|---|---|
|   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']) Reflect.deleteProperty(npc, key); }<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23');<br>  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles } as Session))); |   for (const npc of old.npcs) { Reflect.deleteProperty(npc, 'interaction'); for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key); }<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24');<br>  return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() } as Session))); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Ca/context: -117,9 +117,9 @@ it('chains v14 Mansion conversion into v15 interaction conversion for portable a

| Old | New | Rule |
|---|---|---|
|     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-23'); |     expect(decoded.state.city.society!.rulesetId, name).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Ca/context: -128,14 +128,14 @@ it('chains v14 Mansion conversion into v15 interaction conversion for portable a

| Old | New | Rule |
|---|---|---|
|     expect(actual.city.society!.rulesetId).toBe('tile-society-23');<br>      expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']); |     expect(actual.city.society!.rulesetId).toBe('tile-society-24');<br>      expect(Object.keys(npc)).toStrictEqual(['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-interaction-imports.test.ts

Ca/context: -157,9 +157,9 @@ it('refuses forged v15 fields and invalid current logs without repairing or refi

| Old | New | Rule |
|---|---|---|
|     const bytes = envelope(candidate, 23), before = JSON.stringify(candidate); |     const bytes = envelope(candidate, 24), before = JSON.stringify(candidate); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/simulation/src/__tests__/npc-interaction-simple.test.ts

Ca/context:  -70,18 +70,18 @@ function bytes(state: Session): string {

| Old | New | Rule |
|---|---|---|
|   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state });<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state });<br>  Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/npc-life-week.test.ts

Ca/context:  -244,9 +244,9 @@ describe('item context and Character Life integration', () => {

| Old | New | Rule |
|---|---|---|
|     const expected = { ...old, next: { ...old.next, player, profiles: [] }, |     const expected = { ...old, next: { ...old.next, player, profiles: [], camp: structuredClone(s.camp) }, | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/simulation/src/__tests__/smithy-data.test.ts

Ca/context: it('starts ruleset 09 with the exact active Specialist Smithy staffed by Makers',()=>{

| Old | New | Rule |
|---|---|---|
|   expect(createSocietyState().society!.rulesetId).toBe('tile-society-23'); |   expect(createSocietyState().society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/simulation/src/__tests__/wander-visits.test.ts

Ca/context:  -145,9 +145,9 @@ function legacyClock(seed: number, offset: number, talk = false, v21 = false) {

| Old | New | Rule |
|---|---|---|
|     cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-23', state: s }); |     cityRulesetId: v21 ? 'tile-society-21' : 'tile-society-24', state: s }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/character-life-session.test.ts

Ca/context:  -304,9 +304,9 @@ it.each(['readable','still blocked'] as const)('fix2 F1: pending migration keeps

| Old | New | Rule |
|---|---|---|
|  const before=await d.store.read('main');expect(before).toHaveLength(8);const replace=vi.spyOn(d.store,'replaceSlot'); |  const before=await d.store.read('main');expect(before).toHaveLength(9);const replace=vi.spyOn(d.store,'replaceSlot'); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

Ca/context:  -53,9 +53,9 @@ function bytes(state: Session): string {

| Old | New | Rule |
|---|---|---|
|   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state }); |   const text = JSON.stringify({ format: 'haven.character-life-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/npc-interaction-forecast.test.ts

Ca/context:  -63,9 +63,9 @@ function imported(state: Session): Session {

| Old | New | Rule |
|---|---|---|
|   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context: -17,9 +17,9 @@ it('prepares decoded World and NPC World v14 states with their own shapes', () =

| Old | New | Rule |
|---|---|---|
|   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-23'); |   expect(prepared.success ? prepared.next.city.society?.rulesetId : null).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context:  -61,9 +61,9 @@ it.each(['legacy', 'rows', 'detached rows'] as const)('loads v14 %s without writ

| Old | New | Rule |
|---|---|---|
|   expect(meta?.rulesetId).toBe('tile-society-23'); |   expect(meta?.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context:  -79,9 +79,9 @@ it.each(['legacy', 'rows'] as const)('rejects damaged v14 %s without adding a mi

| Old | New | Rule |
|---|---|---|
|   else envelope.cityRulesetId = 'tile-society-23'; |   else envelope.cityRulesetId = 'tile-society-24'; | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context: it('preserves an unreadable current slot without treating it as empty', async () => {

| Old | New | Rule |
|---|---|---|
|   const text = readFileSync(new URL('society-v23/life-new-game.json', fixtures), 'utf8'); |   const text = readFileSync(new URL('society-v24/life-new-game.json', fixtures), 'utf8'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context: -106,9 +106,9 @@ it('preserves an unreadable current slot without treating it as empty', async ()

| Old | New | Rule |
|---|---|---|
|   const backup = readFileSync(new URL('society-v23/life-new-game.json', fixtures), 'utf8'); |   const backup = readFileSync(new URL('society-v24/life-new-game.json', fixtures), 'utf8'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v14-load.test.ts

Ca/context: -123,12 +123,12 @@ it('preserves a damaged v14 slot installed after the preliminary read', async ()

| Old | New | Rule |
|---|---|---|
|     const backup = readFileSync(new URL('society-v23/life-new-game.json', fixtures), 'utf8');<br>      : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-23'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state; |     const backup = readFileSync(new URL('society-v24/life-new-game.json', fixtures), 'utf8');<br>      : incoming === 'v16 missing city' ? JSON.parse(readFileSync(new URL('society-v16/life-new-game.json', fixtures), 'utf8')).state : incoming === 'v17 missing city' ? (() => { const current = JSON.parse(backup).state; current.city.society.rulesetId = 'tile-society-24'; current.bonds = []; current.player.road = { light: 0, dark: 0, trait: null }; return current; })() : parsed().state; | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context:  -32,9 +32,9 @@ function source(version: number) {

| Old | New | Rule |
|---|---|---|
|     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead']) Reflect.deleteProperty(npc, key); |     for (const key of ['intent', 'arc', 'secret', 'ntr', 'body', 'condition', 'postLead', 'raiders']) Reflect.deleteProperty(npc, key); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context:  -52,9 +52,9 @@ function expected(old: core.CharacterLifeSessionState, version: number) {

| Old | New | Rule |
|---|---|---|
|   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context:  -62,9 +62,9 @@ function expected(old: core.CharacterLifeSessionState, version: number) {

| Old | New | Rule |
|---|---|---|
|   return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles }))); |   return withV23(withV21(withV20({ city: next.city, outside: next.outside, npcs: next.npcs, bonds: [], player: next.player, profiles: next.profiles, camp: core.emptyCamp() }))); | Decision 2/16: hai field bắt buộc mới ở cuối record. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context: -72,9 +72,9 @@ it('prepares occupied v14 v15 and v16 life loads at the saved week', () => { //

| Old | New | Rule |
|---|---|---|
|     expect(result.next.city.society!.rulesetId).toBe('tile-society-23'); |     expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context: -85,9 +85,9 @@ it('prepares occupied v16 NPC World and plain World with exact shapes', () => {

| Old | New | Rule |
|---|---|---|
|   expect(npc.next.city.society!.rulesetId).toBe('tile-society-23'); |   expect(npc.next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v16-load.test.ts

Ca/context: -102,9 +102,9 @@ it('reads supported historical local rows and backups without rewriting them', a

| Old | New | Rule |
|---|---|---|
|     expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); |     expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v17-load.test.ts

Ca/context:  -26,9 +26,9 @@ function source() {

| Old | New | Rule |
|---|---|---|
|   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-23'); |   const next = structuredClone(old); Reflect.set(next.city.society!, 'rulesetId', 'tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v17-load.test.ts

Ca/context: -39,9 +39,9 @@ it('L001 prepares a v17 life load with complete values and exact ordered bytes',

| Old | New | Rule |
|---|---|---|
|   expect(result.next.city.society!.rulesetId).toBe('tile-society-23'); |   expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v17-load.test.ts

Ca/context: -49,9 +49,9 @@ it('L002 prepares a v17 NPC World load while preserving bonds and body counts',

| Old | New | Rule |
|---|---|---|
|   expect(result.next.city.society!.rulesetId).toBe('tile-society-23'); |   expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v17-load.test.ts

Ca/context: -59,9 +59,9 @@ it('L002 prepares a v17 NPC World load while preserving bonds and body counts',

| Old | New | Rule |
|---|---|---|
|   expect(result.next.city.society!.rulesetId).toBe('tile-society-23'); |   expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v17-load.test.ts

Ca/context:  -71,9 +71,9 @@ it.each(['rows', 'legacy'] as const)('L004 upgrades v17 %s without rewriting eit

| Old | New | Rule |
|---|---|---|
|   expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); |   expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v18-load.test.ts

Ca/context:  -16,9 +16,9 @@ const source = () => structuredClone(data.occupiedV18.owned);

| Old | New | Rule |
|---|---|---|
| function feature() { expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18'); expect(core.SOCIETY_RULESET).toBe('tile-society-23'); } | function feature() { expect(Reflect.get(persistence, 'V18_RULESET')).toBe('tile-society-18'); expect(core.SOCIETY_RULESET).toBe('tile-society-24'); } | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v18-load.test.ts

Ca/context: it('D308 reads detached v18 item and bonds rows without writing a slot or marker', async () => {

| Old | New | Rule |
|---|---|---|
|   expect(result.next.city.society!.rulesetId).toBe('tile-society-23'); expect(result.next.city.revision).toBe(1);<br>  expect(Object.keys(result.next)).toStrictEqual(Object.keys(input)); expect(JSON.stringify([current, input])).toBe(before); |   expect(result.next.city.society!.rulesetId).toBe('tile-society-24'); expect(result.next.city.revision).toBe(1);<br>  expect(Object.keys(result.next)).toStrictEqual([...Object.keys(input), ...(kind === 'life' ? ['camp'] : [])]); expect(JSON.stringify([current, input])).toBe(before); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v18-load.test.ts

Ca/context: -41,9 +41,9 @@ it('D308 reads detached v18 item and bonds rows without writing a slot or marker

| Old | New | Rule |
|---|---|---|
|   expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); expect(result.state.bonds).toStrictEqual(old.bonds); |   expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); expect(result.state.bonds).toStrictEqual(old.bonds); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v18-load.test.ts

Ca/context: -53,9 +53,9 @@ it('D308 reads detached v18 item and bonds rows without writing a slot or marker

| Old | New | Rule |
|---|---|---|
|   if (kind === 'valid') { expect(result.success).toBe(true); if (!result.success) throw Error(result.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-23'); expect(result.state.profiles).toStrictEqual(old.profiles); } |   if (kind === 'valid') { expect(result.success).toBe(true); if (!result.success) throw Error(result.message); expect(result.state.city.society!.rulesetId).toBe('tile-society-24'); expect(result.state.profiles).toStrictEqual(old.profiles); } | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

## packages/ui/src/__tests__/v18-load.test.ts

Ca/context: -68,9 +68,9 @@ it('D310 revision conflict and corrupt current condition preserve live state and

| Old | New | Rule |
|---|---|---|
|   expect(persistence.deserializeCharacterLifeSave(text(bad, 23))).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } }); |   expect(persistence.deserializeCharacterLifeSave(text(bad, 24))).toStrictEqual({ success: false, error: { code: 'INVALID_SAVE_STATE', message: 'Checkpoint must contain a valid complete Character Life session in Planning.' } }); | Giữ golden/shape của phiên bản cũ khi session hiện tại có schema 24; xem diff và tên ca. |

## packages/ui/src/__tests__/world-session.test.ts

Ca/context: it('T-4: keeps preparing a valid decoded checkpoint at the byte cap even when canonical encoding expands', () => {

| Old | New | Rule |
|---|---|---|
|   const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-23', state: loaded }); |   const text = () => JSON.stringify({ format: 'haven.world-session.save', schemaVersion: 1, cityRulesetId: 'tile-society-24', state: loaded }); | Decision 16: schema 24; các archive cũ vẫn giữ nguyên. |

