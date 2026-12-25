import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { expect, expectTypeOf, it } from 'vitest';
import {
  TRIAL_BUILDINGS, SOCIETY_BUILDINGS, LAW_CATALOG, LAW_TRIAL, LAW_MESSAGES, RESEARCH_TOPICS,
  OUTSIDE_PLOTS, ORDER_TRIAL, GARRISON_TRIAL, CRIME_TRIAL, CRISIS_TRIAL, SOCIETY_TRIAL, DIFFICULTY_TRIAL, PURSE_TRIAL,
  GOODS_STOCK_TRIAL, TILE_TRIAL_BALANCE, IMMIGRATION_TRIAL_DEFAULTS, OUTSIDE_TRIAL,
  RING4_TRIAL, RETAINERS_HALL_TRIAL, SOCIETY_RING4_PLOTS,
  NPC_ORIGINS, NPC_HOBBIES, P7A_TRIAL,
} from '../index.js';

const cases = [
  { file: 'buildings.json', validator: 'validateBuildings', view: () => ({ trial: TRIAL_BUILDINGS, society: SOCIETY_BUILDINGS }),
    path: ['trial', 'hospital', 'upkeepMilli'], wrong: -1, message: 'buildings.json#hospital.upkeepMilli: expected integer >= 0' },
  { file: 'laws.json', validator: 'validateLaws', view: () => ({ catalog: LAW_CATALOG, trial: LAW_TRIAL, messages: LAW_MESSAGES }),
    path: ['catalog', 'curfew', 'name'], wrong: 7, message: 'laws.json#curfew.name: expected nonempty string' },
  { file: 'research.json', validator: 'validateResearch', view: () => RESEARCH_TOPICS,
    path: ['0', 'id'], wrong: 'unknown', message: 'research.json#unknown.id: expected deep-mining' },
  { file: 'outside-plots.json', validator: 'validateOutsidePlots', view: () => OUTSIDE_PLOTS,
    path: ['0', 'ring'], wrong: 0, message: 'outside-plots.json#field-1.ring: expected 1 | 2 | 3' },
  { file: 'tuning.json', validator: 'validateTuning', view: () => ({
      ORDER_TRIAL, GARRISON_TRIAL, CRIME_TRIAL, CRISIS_TRIAL, SOCIETY_TRIAL, GOODS_STOCK_TRIAL, TILE_TRIAL_BALANCE,
      IMMIGRATION_TRIAL_DEFAULTS, OUTSIDE_TRIAL, RING4_TRIAL, RETAINERS_HALL_TRIAL, SOCIETY_RING4_PLOTS,
      DIFFICULTY_TRIAL, PURSE_TRIAL: {
        marker: PURSE_TRIAL.marker,
        levyMaxPercent: PURSE_TRIAL.levyMaxPercent,
        levyFreePercent: PURSE_TRIAL.levyFreePercent,
        levySatisfactionBpsPerPoint: PURSE_TRIAL.levySatisfactionBpsPerPoint,
        donateSatisfactionPerGoldMilli: PURSE_TRIAL.donateSatisfactionPerGoldMilli,
        donateSatisfactionCapPerWeek: PURSE_TRIAL.donateSatisfactionCapPerWeek,
        robberySafeBaseMilli: PURSE_TRIAL.robberySafeBaseMilli,
        robberySafePerSecurityMilli: PURSE_TRIAL.robberySafePerSecurityMilli,
        robberyChanceBpsPerGold: PURSE_TRIAL.robberyChanceBpsPerGold,
        robberyChanceCapBps: PURSE_TRIAL.robberyChanceCapBps,
        robberyRansomBps: PURSE_TRIAL.robberyRansomBps,
        robberyLossBps: PURSE_TRIAL.robberyLossBps,
        robberyChaseSecurityMin: PURSE_TRIAL.robberyChaseSecurityMin,
        robberyChaseSuccessBpsPerSecurity: PURSE_TRIAL.robberyChaseSuccessBpsPerSecurity,
      },
    }),
    path: ['ORDER_TRIAL', 'newGame', 'security'], wrong: -1, message: 'tuning.json#ORDER_TRIAL.newGame.security: expected integer >= 0' },
  { file: 'npc-life.json', validator: 'validateNpcLife', view: () => ({ origins: NPC_ORIGINS, hobbies: NPC_HOBBIES, P7A_TRIAL }),
    path: ['origins', 'frontier', 'name'], wrong: 7, message: 'npc-life.json#frontier.name: expected nonempty string' },
] as const;

function data(file: string): unknown {
  return JSON.parse(readFileSync(new URL(`../data/${file}`, import.meta.url), 'utf8'));
}
async function validators() {
  const path = '../data/validate.js';
  return await import(path) as typeof import('../data/validate.js');
}

it.each(cases)('$file validates to the unchanged typed views', async entry => {
  const api = await validators();
  expect(api[entry.validator](data(entry.file))).toEqual(entry.view());
});

it.each(cases)('$file rejects one wrong field with the exact CatalogError message', async entry => {
  const api = await validators();
  const copy = data(entry.file) as Record<string, unknown>;
  let target = copy;
  for (const key of entry.path.slice(0, -1)) target = target[key] as Record<string, unknown>;
  target[entry.path[entry.path.length - 1]] = entry.wrong;
  let thrown: unknown;
  try { api[entry.validator](copy); } catch (error) { thrown = error; }
  expect(thrown).toBeInstanceOf(api.CatalogError);
  expect((thrown as Error).message).toBe(entry.message);
});

it.each(cases)('$file rejects a missing root entry', async entry => {
  const api = await validators();
  const copy = data(entry.file) as Record<string, unknown>;
  delete copy[Object.keys(copy)[0]];
  expect(() => api[entry.validator](copy)).toThrow(api.CatalogError);
});

it.each(cases)('$file has recursively frozen typed views', entry => {
  function frozen(value: unknown) {
    if (value && typeof value === 'object') {
      expect(Object.isFrozen(value)).toBe(true);
      Object.values(value).forEach(frozen);
    }
  }
  // Wrapper objects belong to the test; the public constants themselves are frozen.
  const view = entry.view();
  if (Array.isArray(view)) frozen(view);
  else for (const [key, value] of Object.entries(view)) {
    frozen(entry.file === 'tuning.json' && key === 'PURSE_TRIAL' ? PURSE_TRIAL : value);
  }
});

it('validates the acquisition TRIAL data and pins malformed bands with a named error', async () => {
  const api = await validators();
  const source = data('npc-acquisition.json');
  expect(api.validateNpcAcquisition(source)).toStrictEqual(source);
  const bad = structuredClone(source) as { AUCTION_TRIAL: { steadyBps: number } };
  bad.AUCTION_TRIAL.steadyBps = 12_000;
  let thrown: unknown;
  try { api.validateNpcAcquisition(bad); } catch (error) { thrown = error; }
  expect(thrown).toBeInstanceOf(api.CatalogError);
  expect((thrown as Error).message).toBe('npc-acquisition.json#AUCTION_TRIAL.ceilingBps: expected opening <= floor < steady < keen <= ceiling');
});

it.each([
  ['openingStepMilli', 0],
  ['rivalStepMilli', 0],
  ['playerRaisesMilli', 0],
  ['playerRaisesMilli', 1],
] as const)('names the malformed whole-Gold step %s at index %i', async (field, index) => {
  const api = await validators();
  const bad = data('npc-acquisition.json') as {
    AUCTION_TRIAL: Record<'openingStepMilli' | 'rivalStepMilli', number> & { playerRaisesMilli: number[] };
  };
  if (field === 'playerRaisesMilli') bad.AUCTION_TRIAL[field][index] += 1;
  else bad.AUCTION_TRIAL[field] += 1;
  let thrown: unknown;
  try { api.validateNpcAcquisition(bad); } catch (error) { thrown = error; }
  const path = field === 'playerRaisesMilli' ? field + '[' + index + ']' : field;
  expect(thrown).toBeInstanceOf(api.CatalogError);
  expect((thrown as Error).message).toBe('npc-acquisition.json#AUCTION_TRIAL.' + path + ': expected whole Gold steps');
});

it('preserves the original vote message literal type', () => {
  expectTypeOf(LAW_MESSAGES.VOTE_SHORT).toEqualTypeOf<'The vote would fail: For {F} · Against {A}.'>();
});

// SHA-256 of JSON.stringify for each approved catalog value.
// Unchanged catalog entries keep their hashes from 5cc2522f27e01b49baaa6e44bba01904edcea5c0.
const pinnedCatalogs = [
  { name: 'TRIAL_BUILDINGS', value: TRIAL_BUILDINGS, hash: 'd6daa77836beda8aedafe54d96ae50d4f9be54964fcd73cb728b6d34814f79f6' },
  { name: 'SOCIETY_BUILDINGS', value: SOCIETY_BUILDINGS, hash: 'f1860d9ab2015a56c48053abef2b97ddc12f452bed7d1e1f0b0bdf183471dc43' },
  { name: 'LAW_CATALOG', value: LAW_CATALOG, hash: '349c5a8109867abfd74ca3a7f2eddfedfe1ea3383744609a30e7d81b98a42783' },
  { name: 'LAW_TRIAL', value: LAW_TRIAL, hash: 'eb531c3aa1fad89b2d4c918b13a040f4c6940f48295bccda8feb01b5b76ad5d9' },
  { name: 'LAW_MESSAGES', value: LAW_MESSAGES, hash: 'b1604af8f5ef88797692d5889c97e05683d90c5e40ae73be5194fe2d4359d35d' },
  { name: 'RESEARCH_TOPICS', value: RESEARCH_TOPICS, hash: '385099be87e4298a2e5b5bc941fd2998bf938212f3d194b0a5b96f784c17e249' },
  { name: 'OUTSIDE_PLOTS', value: OUTSIDE_PLOTS, hash: '362281328564816894d00020e1c6bc07079fe3c53441d6295280af1aef6b6030' },
  { name: 'ORDER_TRIAL', value: ORDER_TRIAL, hash: 'b984a299a145cf032cd3781d2e5f91acf04a68f445a21624004c50cab36b2c97' },
  { name: 'GARRISON_TRIAL', value: GARRISON_TRIAL, hash: '4143c1462f581114f45b89afa976c6917d984ea1550601205c4eb7655602c5ef' },
  { name: 'CRIME_TRIAL', value: CRIME_TRIAL, hash: 'f0870b86f87072a009bef7a53511704f6b0ddb5b2e5d9c1de6a7b6dbb44ce1d1' },
  { name: 'CRISIS_TRIAL', value: CRISIS_TRIAL, hash: 'e84e3064f8941cfbf4187fb6708577d62ada085696047d19dc52d62e16e528d6' },
  { name: 'SOCIETY_TRIAL', value: SOCIETY_TRIAL, hash: '35a66a6edfcfefda220595104d352406842383abb3507ff976c3453b7dd82780' },
  { name: 'GOODS_STOCK_TRIAL', value: GOODS_STOCK_TRIAL, hash: '778e8fc5f1ae28e6235478a5102a71f1b082172b19a4c0d9ea4052a8979f7609' },
  { name: 'TILE_TRIAL_BALANCE', value: TILE_TRIAL_BALANCE, hash: 'fc58f55091b8c4f436192371dd8af078b95ecfbdd11ef59343267075ed5ecca0' },
  { name: 'IMMIGRATION_TRIAL_DEFAULTS', value: IMMIGRATION_TRIAL_DEFAULTS, hash: '9a3a102558fc1ac452d330d72d162a21793b674002acf3026b9f2b5a6e9bdcef' },
  { name: 'OUTSIDE_TRIAL', value: OUTSIDE_TRIAL, hash: 'e4d5ed7cc9056c8ec0e89263f7633c0d6d262feba89afb3a88484a312417e5db' },
] as const;
const catalogHash = (value: object): string => createHash('sha256').update(JSON.stringify(value), 'utf8').digest('hex');

it.each(pinnedCatalogs)('$name keeps its approved canonical JSON hash', ({ value, hash }) => {
  expect(catalogHash(value)).toBe(hash);
});

it('detects a changed value in a cloned catalog using the pinned catalog hash', () => {
  const changed = structuredClone(TRIAL_BUILDINGS);
  changed.hospital.upkeepMilli += 1;
  expect(catalogHash(changed)).not.toBe(pinnedCatalogs[0].hash);
});

it('pins ITEM_CATALOG for P6-A', async () => {
  const { ITEM_CATALOG }=await import('../trial/items.js');
  // P6-C adds 33 definitions; everything before them keeps its old hash.
  const { NPC_CONDITION }=await import('../condition/catalog.js');
  const added=new Set([...Object.keys(ITEM_CATALOG).filter(id=>ITEM_CATALOG[id].intimate||ITEM_CATALOG[id].category==='material'&&!ITEM_CATALOG[id].building),
    ...Object.keys(NPC_CONDITION.potions),...Object.keys(NPC_CONDITION.books).filter(id=>id!=='lightStress'),...Object.keys(NPC_CONDITION.stones),'condom','magic-condom']);
  expect(added.size).toBe(33);
  expect(catalogHash(Object.fromEntries(Object.entries(ITEM_CATALOG).filter(([id])=>!added.has(id)&&!NPC_CONDITION.drugStore.lipsticks.includes(id))))).toBe('007d918a7f46a0d962125f015a2770d7b8144ccab026634ee92e0f88f64dc35b');
  expect(catalogHash(ITEM_CATALOG)).toBe('aef93b4d6238632a4e6e8803f54c63e98c5e2b0426995feafc0522df3ea6038d');
});
it('pins ITEM_TRIAL for P6-A', async () => {
  const { ITEM_TRIAL }=await import('../trial/items.js');
  // P6-C: the temporary storage grows from 10 to 20 places.
  expect(ITEM_TRIAL.storageCap).toBe(20);
  expect(catalogHash({...ITEM_TRIAL,storageCap:10})).toBe('fcdbbc87ed52f6df25246e044b25e3c6acbd56de98360f31b7a16ec4a3b5e198');
});
it.each([
  { name: 'NPC_ORIGINS', value: NPC_ORIGINS, hash: 'c252b2c5d31d302c307df967c94b43714f4e3debd527299819f60117f0378f09' },
  { name: 'NPC_HOBBIES', value: NPC_HOBBIES, hash: '8a4c0e75fca9aa9b8fd5e26a5bfac38aa161864e02b97832c77955089d7205c2' },
  { name: 'P7A_TRIAL', value: P7A_TRIAL, hash: 'b1429bf557d9a96e825a2d9a6d788524ee1e57db1572d35a6c405f2924797013' },
])('$name keeps the P7-A canonical JSON hash', ({ value, hash }) => {
  expect(catalogHash(value)).toBe(hash);
});
