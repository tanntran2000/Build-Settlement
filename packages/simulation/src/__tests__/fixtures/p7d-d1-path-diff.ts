// Node 24; --generate writes the approved v17 fixtures and golden exactly once.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const base = 'c0061fe55cccb49171a696103fa358d15d30fe69';
const golden = 'packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const root = 'packages/persistence/src/__tests__/fixtures/';
const previous = root + 'society-v16/', current = root + 'society-v17/';
const proofPath = 'packages/simulation/src/__tests__/fixtures/p7d-d1-path-diff.txt';
const sha = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const readBase = (path: string) => execFileSync('git', ['show', base + ':' + path]);
interface Envelope { format: string; cityRulesetId?: string; rulesetId?: string; state: Record<string, any> }
interface GoldenRow { seed: number; session: string }
const lines = ['Base: ' + base];

function convert(text: string): string {
  const value: Envelope = JSON.parse(text), life = value.format === 'haven.character-life-session.save';
  const version = life ? 'cityRulesetId' : 'rulesetId', city = life ? value.state.city : value.state;
  assert.equal(value[version], 'tile-society-16');
  assert.equal(city.society.rulesetId, 'tile-society-16');
  value[version] = city.society.rulesetId = 'tile-society-17';
  if (life) {
    assert.deepEqual(Object.keys(value.state), ['city', 'outside', 'npcs', 'player', 'profiles', 'camp']);
    assert.deepEqual(value.state.npcs, []);
    assert.equal(Object.hasOwn(value.state.player, 'road'), false);
    const { city: savedCity, outside, npcs, player, profiles } = value.state;
    value.state = { city: savedCity, outside, npcs, bonds: [], player: { ...player, road: { light: 0, dark: 0, trait: null } }, profiles };
  }
  return JSON.stringify(value);
}

function compare(before: string, after: string, label: string): void {
  const old: Envelope = JSON.parse(before), next: Envelope = JSON.parse(after);
  const life = old.format === 'haven.character-life-session.save', version = life ? 'cityRulesetId' : 'rulesetId';
  const oldCity = life ? old.state.city : old.state, nextCity = life ? next.state.city : next.state;
  assert.equal(old[version], 'tile-society-16'); assert.equal(next[version], 'tile-society-17');
  assert.equal(oldCity.society.rulesetId, 'tile-society-16'); assert.equal(nextCity.society.rulesetId, 'tile-society-17');
  next[version] = old[version]; nextCity.society.rulesetId = oldCity.society.rulesetId;
  const paths = [version, life ? 'state.city.society.rulesetId' : 'state.society.rulesetId'];
  if (life) {
    assert.deepEqual(next.state.bonds, []); delete next.state.bonds;
    assert.deepEqual(next.state.player.road, { light: 0, dark: 0, trait: null }); delete next.state.player.road;
    assert.deepEqual(next.state.npcs, []);
    paths.push('state.bonds', 'state.player.road');
  }
  assert.equal(JSON.stringify(next), before, label + ': bytes outside approved paths');
  lines.push(label + ': ' + paths.join(', '));
  lines.push('SHA-256: ' + sha(before) + ' -> ' + sha(after));
  lines.push('UTF-8 bytes: ' + Buffer.byteLength(before) + ' -> ' + Buffer.byteLength(after));
}

const oldGolden = readBase(golden).toString('utf8');
assert.equal(sha(oldGolden), '49497882e5d14dbe1bd4390570f9609fa8bdfd7db1376a11fd420ea544d1187d');
const beforeRows: GoldenRow[] = JSON.parse(oldGolden);
const generatedRows = beforeRows.map(row => ({ ...row, session: convert(row.session) }));
const newGolden = JSON.stringify(generatedRows, null, 2) + '\n';
lines.push(golden + ': ' + sha(oldGolden) + ' -> ' + sha(newGolden));
for (const [index, row] of beforeRows.entries()) {
  const { session, ...summary } = row, { session: after, ...nextSummary } = generatedRows[index];
  assert.deepEqual(nextSummary, summary); compare(session, after, 'Golden seed ' + row.seed);
}
const names = ['life-5-weeks.json', 'life-crime-death.json', 'life-crime-raid.json', 'life-crime-robbery.json', 'life-crime-wound.json',
  'life-demand-card.json', 'life-laws.json', 'life-new-game.json', 'life-rebellion-last-week.json', 'new-game.json'];
assert.deepEqual(readdirSync(previous).sort(), names);
const generated = names.map(name => ({ name, before: readBase(previous + name).toString('utf8') }))
  .map(row => ({ ...row, after: convert(row.before) }));
for (const row of generated) compare(row.before, row.after, row.name);

assert.equal(JSON.stringify(beforeRows, null, 2) + '\n', oldGolden);
const historical = Array.from({ length: 16 }, (_, i) => root + 'society-v' + (i + 1) + '/');
const oldTools = ['p7c-path-diff.ts', 'p7c-path-diff.txt', 'mansion-r1-path-diff.ts', 'mansion-r1-path-diff.txt']
  .map(name => 'packages/simulation/src/__tests__/fixtures/' + name);
assert.equal(execFileSync('git', ['diff', '--stat', base, '--', ...historical, ...oldTools]).toString('utf8'), '');
lines.push('society-v1..v16 and historical tools/proofs: git diff --stat is empty.');
const baseline = 'packages/core/src/bonds/__tests__/fixtures/generator-v16.json';
assert.equal(sha(readFileSync(baseline)), '259bacf455ae0ea82bff710f40edcf9381826d380e59c7680e78e84e60672ebe');
lines.push('Frozen 150-result generator baseline: ' + sha(readFileSync(baseline)));

const tuning = 'packages/core/src/data/tuning.json';
const oldTuning = JSON.parse(readBase(tuning).toString('utf8')), currentTuning = JSON.parse(readFileSync(tuning, 'utf8'));
assert.equal(sha(JSON.stringify(oldTuning.SOCIETY_TRIAL)), 'c66f3286d7e8b72f242028bf2d0bce990c52874ae3f137e8a3bc3faf2ef7d3a7');
oldTuning.SOCIETY_TRIAL.rulesetId = 'tile-society-17';
assert.deepEqual(currentTuning, oldTuning);
lines.push('SOCIETY_TRIAL SHA-256: ' + sha(JSON.stringify(currentTuning.SOCIETY_TRIAL)));

if (process.argv.includes('--generate')) {
  assert.equal(existsSync(current), false, 'v17 fixtures may only be generated once');
  assert.equal(sha(readFileSync(golden)), sha(oldGolden), 'golden may only be generated once');
  mkdirSync(current);
  for (const row of generated) writeFileSync(current + row.name, row.after, { encoding: 'utf8', flag: 'wx' });
  writeFileSync(golden, newGolden, 'utf8');
}
assert.equal(readFileSync(golden, 'utf8'), newGolden);
assert.deepEqual(readdirSync(current).sort(), names);
for (const row of generated) assert.equal(readFileSync(current + row.name, 'utf8'), row.after);
lines.push('Nine current life fixtures and three golden scenarios contain no NPCs; each gains only empty bonds and zero road.');
lines.push('Plain new-game fixture changes only the two ruleset ids. All summaries and every other session byte are unchanged.');
const proof = lines.join('\n') + '\n';
writeFileSync(proofPath, proof, 'utf8');
const destination = process.argv.find(argument => argument.startsWith('--destination='))?.slice('--destination='.length);
if (destination) writeFileSync(destination, proof, 'utf8');
process.stdout.write(proof);
