// Node 24. --generate writes the approved fixtures, frozen main baseline and golden once.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const base = 'd363679afe914a08464c1214e66b434e7e607432';
const root = 'packages/persistence/src/__tests__/fixtures/';
const previous = root + 'society-v17/', current = root + 'society-v18/';
const golden = 'packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const baseline = 'packages/core/src/ntr/__tests__/fixtures/generator-v17.json';
const proofPath = 'packages/simulation/src/__tests__/fixtures/p7e-e1-path-diff.txt';
const readBase = (file: string) => execFileSync('git', ['show', base + ':' + file]).toString('utf8');
const sha = (value: string) => createHash('sha256').update(value).digest('hex');
const lines = ['Base: ' + base, 'Allowed paths: ruleset ids, npcs[*].ntr, npcs[*].body, brothel catalog entry.'];
interface Envelope { format: string; rulesetId?: string; cityRulesetId?: string; state: Record<string, any> }

function convert(text: string): string {
  const value: Envelope = JSON.parse(text), life = value.format === 'haven.character-life-session.save';
  const version = life ? 'cityRulesetId' : 'rulesetId', city = life ? value.state.city : value.state;
  assert.equal(value[version], 'tile-society-17'); assert.equal(city.society.rulesetId, 'tile-society-17');
  if (life) assert.deepEqual(value.state.npcs, [], 'Frozen current fixtures and golden contain no NPCs');
  value[version] = city.society.rulesetId = 'tile-society-18';
  const after = JSON.stringify(value);
  value[version] = city.society.rulesetId = 'tile-society-17';
  assert.equal(JSON.stringify(value), text, 'No bytes may change outside the two ruleset ids');
  return after;
}
function compare(before: string, after: string, label: string): void {
  assert.equal(after, convert(before));
  const life = (JSON.parse(before) as Envelope).format === 'haven.character-life-session.save';
  lines.push(label + ': ' + (life ? 'cityRulesetId, state.city.society.rulesetId' : 'rulesetId, state.society.rulesetId'));
  lines.push('SHA-256: ' + sha(before) + ' -> ' + sha(after));
  lines.push('UTF-8 bytes: ' + Buffer.byteLength(before) + ' -> ' + Buffer.byteLength(after));
}

const names = ['life-5-weeks.json', 'life-crime-death.json', 'life-crime-raid.json', 'life-crime-robbery.json', 'life-crime-wound.json',
  'life-demand-card.json', 'life-laws.json', 'life-new-game.json', 'life-rebellion-last-week.json', 'new-game.json'];
assert.deepEqual(readdirSync(previous).sort(), names);
const fixtures = names.map(name => ({ name, before: readBase(previous + name) })).map(row => ({ ...row, after: convert(row.before) }));
for (const row of fixtures) compare(row.before, row.after, row.name);
const oldGolden = readBase(golden);
assert.equal(sha(oldGolden), 'b05f9c46dbd2882e84e828a9f4cf6d94e4c36485f9042139c3218bd2909daafd');
const rows: { seed: number; session: string }[] = JSON.parse(oldGolden);
const nextRows = rows.map(row => ({ ...row, session: convert(row.session) }));
for (const [index, row] of rows.entries()) {
  const { session, ...beforeSummary } = row, { session: after, ...afterSummary } = nextRows[index];
  assert.deepEqual(beforeSummary, afterSummary); compare(session, after, 'Golden seed ' + row.seed);
}
assert.equal(JSON.stringify(rows, null, 2) + '\n', oldGolden);
const nextGolden = JSON.stringify(nextRows, null, 2) + '\n';
lines.push(golden + ' SHA-256: ' + sha(oldGolden) + ' -> ' + sha(nextGolden));

const buildings = 'packages/core/src/data/buildings.json';
const beforeBuildings = JSON.parse(readBase(buildings)), afterBuildings = JSON.parse(readFileSync(buildings, 'utf8'));
const expectedBuildings = structuredClone(beforeBuildings);
expectedBuildings.trial.brothel = { name: 'Brothel', operation: 'society', terrain: ['town'], maxLevel: 1, maxWorkers: 0,
  cost: { gold: 8000, wood: 4000, iron: 2000 }, upkeepMilli: 1500 };
expectedBuildings.society.brothel.reserved = false;
assert.deepEqual(afterBuildings, expectedBuildings);
lines.push('Catalog paths: trial.brothel (new full definition), society.brothel.reserved (true -> false).');
const tuning = 'packages/core/src/data/tuning.json', beforeTuning = JSON.parse(readBase(tuning));
beforeTuning.SOCIETY_TRIAL.rulesetId = 'tile-society-18';
assert.deepEqual(JSON.parse(readFileSync(tuning, 'utf8')), beforeTuning);
lines.push('Tuning path: SOCIETY_TRIAL.rulesetId. Every other catalog/tuning value is unchanged.');

// Freeze main's nine-key records independently from the old six-key baseline and unchanged D1 salt.
function secret(seed: number, id: string): string | null {
  let hash = 2166136261;
  const salt = id + ':secret';
  for (let i = 0; i < salt.length; i++) hash = Math.imul(hash ^ salt.charCodeAt(i), 16777619) >>> 0;
  let state = (seed ^ hash ^ 0x4e504c31) >>> 0;
  const draw = () => {
    state = (state + 0x6d2b79f5) | 0;
    let word = Math.imul(state ^ (state >>> 15), state | 1);
    word ^= word + Math.imul(word ^ (word >>> 7), word | 61);
    return ((word ^ (word >>> 14)) >>> 0) / 4294967296;
  };
  return draw() < 15 / 100 ? ['spy', 'debtor', 'noble', 'thief'][Math.floor(draw() * 4)] : null;
}
const oldBaseline = 'packages/core/src/bonds/__tests__/fixtures/generator-v16.json';
const oldDraws = readBase(oldBaseline);
assert.equal(sha(oldDraws), '259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe');
const draws = JSON.parse(oldDraws);
assert.equal(draws.length, 150);
for (const row of draws) {
  const npc = row.result.npc, id = secret(row.seed, npc.character.id);
  npc.interaction.lastRefusedWeek = null;
  Object.assign(npc, { intent: null, arc: { stage: 0, stageWeek: row.week, road: null },
    secret: id === null ? null : { id, sinceWeek: row.week, revealed: false, answer: null } });
  assert.deepEqual(Object.keys(npc), ['character', 'traits', 'postTileId', 'life', 'household', 'interaction', 'intent', 'arc', 'secret']);
}
const mainBaseline = JSON.stringify(draws, null, 2) + '\n';
lines.push('Frozen main nine-key generator baseline: ' + sha(mainBaseline) + '; 50 seeds x 3 sources, no NPC draw changed.');
const historical = Array.from({ length: 17 }, (_, i) => root + 'society-v' + (i + 1) + '/');
assert.equal(execFileSync('git', ['diff', '--name-only', base, '--', ...historical, oldBaseline,
  'packages/core/src/bonds/secrets.ts', 'packages/core/src/world/random.ts', 'packages/core/src/world/npc-life.ts']).toString('utf8'), '');
lines.push('Protected v1..v17 fixtures, prior generator baseline and random/secret streams: git diff is empty.');

if (process.argv.includes('--generate')) {
  assert.equal(existsSync(current), false, 'v18 fixtures may only be generated once');
  assert.equal(existsSync(baseline), false, 'main baseline may only be generated once');
  assert.equal(sha(readFileSync(golden, 'utf8')), sha(oldGolden), 'golden may only be regenerated once');
  mkdirSync(current);
  for (const row of fixtures) writeFileSync(current + row.name, row.after, { encoding: 'utf8', flag: 'wx' });
  mkdirSync('packages/core/src/ntr/__tests__/fixtures', { recursive: true });
  writeFileSync(baseline, mainBaseline, { encoding: 'utf8', flag: 'wx' });
  writeFileSync(golden, nextGolden, 'utf8');
}
assert.equal(readFileSync(golden, 'utf8'), nextGolden);
assert.equal(readFileSync(baseline, 'utf8'), mainBaseline);
assert.deepEqual(readdirSync(current).sort(), names);
for (const row of fixtures) assert.equal(readFileSync(current + row.name, 'utf8'), row.after);
lines.push('Ten v18 fixtures and three golden scenarios verified; zero changes outside approved paths.');
const proof = lines.join('\n') + '\n';
writeFileSync(proofPath, proof, 'utf8');
process.stdout.write(proof);
