// Run with Node 24 from the repository root. --generate writes the approved v16 fixtures once.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const base = '4f31c51572b889b0630cf0df0eef57ce7ff08d65';
const golden = 'packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const fixtureRoot = 'packages/persistence/src/__tests__/fixtures/';
const previousRoot = fixtureRoot + 'society-v15/';
const currentRoot = fixtureRoot + 'society-v16/';
const sha = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');
const readBase = (file: string) => execFileSync('git', ['show', base + ':' + file]);
const emptyInteraction = () => ({ weeksNeglected: 0, consentLocked: false, forcedThisTerm: 0, orderedRest: false, lastActionWeek: {} });
interface Envelope {
  format: string; cityRulesetId?: string; rulesetId?: string; state: Record<string, any>;
}
interface GoldenRow { seed: number; session: string }

function convert(text: string): string {
  const envelope: Envelope = JSON.parse(text);
  const life = envelope.format === 'haven.character-life-session.save';
  const version = life ? 'cityRulesetId' : 'rulesetId';
  const city = life ? envelope.state.city : envelope.state;
  assert.equal(envelope[version], 'tile-society-15');
  assert.equal(city.society.rulesetId, 'tile-society-15');
  envelope[version] = city.society.rulesetId = 'tile-society-16';
  if (life) {
    assert.equal(envelope.state.player.needs.trainingSkill, null);
    assert.equal(Object.hasOwn(envelope.state.player, 'actions'), false);
    envelope.state.player.actions = { week: city.world.week, entries: [], pending: null };
    for (const npc of envelope.state.npcs) {
      assert.equal(Object.hasOwn(npc, 'interaction'), false);
      npc.interaction = emptyInteraction();
    }
  }
  return JSON.stringify(envelope);
}

const lines: string[] = ['Base: ' + base];
function compare(before: string, after: string, label: string) {
  const previous: Envelope = JSON.parse(before), next: Envelope = JSON.parse(after);
  const life = previous.format === 'haven.character-life-session.save';
  const version = life ? 'cityRulesetId' : 'rulesetId';
  const previousCity = life ? previous.state.city : previous.state;
  const nextCity = life ? next.state.city : next.state;
  assert.equal(previous[version], 'tile-society-15');
  assert.equal(next[version], 'tile-society-16');
  assert.equal(previousCity.society.rulesetId, 'tile-society-15');
  assert.equal(nextCity.society.rulesetId, 'tile-society-16');
  next[version] = previous[version];
  nextCity.society.rulesetId = previousCity.society.rulesetId;
  const paths = [version, life ? 'state.city.society.rulesetId' : 'state.society.rulesetId'];
  if (life) {
    assert.deepEqual(next.state.player.actions, { week: nextCity.world.week, entries: [], pending: null });
    delete next.state.player.actions;
    paths.push('state.player.actions');
    assert.equal(next.state.npcs.length, previous.state.npcs.length);
    for (const [index, npc] of next.state.npcs.entries()) {
      assert.deepEqual(npc.interaction, emptyInteraction());
      delete npc.interaction;
      paths.push('state.npcs[' + index + '].interaction');
    }
  }
  assert.equal(JSON.stringify(next), before, label + ': unexpected bytes outside allowed paths');
  lines.push(label + ': ' + paths.join(', '));
  lines.push('SHA-256: ' + sha(before) + ' -> ' + sha(after));
  lines.push('UTF-8 bytes: ' + Buffer.byteLength(before) + ' -> ' + Buffer.byteLength(after));
}

const oldGolden = readBase(golden).toString('utf8');
assert.equal(sha(oldGolden), '2c3283692ee64aa66910c6687050f24e6fa5dc7c9b7e30b1f33069f83d42fbf1');
const beforeRows: GoldenRow[] = JSON.parse(oldGolden);
const names = readdirSync(previousRoot).sort();
if (process.argv.includes('--generate')) {
  const generated = beforeRows.map(row => ({ ...row, session: convert(row.session) }));
  writeFileSync(golden, JSON.stringify(generated, null, 2) + '\n', 'utf8');
  mkdirSync(currentRoot);
  for (const name of names) writeFileSync(currentRoot + name, convert(readBase(previousRoot + name).toString('utf8')), { encoding: 'utf8', flag: 'wx' });
}
const newGolden = readFileSync(golden, 'utf8');
lines.push(golden + ': ' + sha(oldGolden) + ' -> ' + sha(newGolden));
const afterRows: GoldenRow[] = JSON.parse(newGolden);
assert.equal(afterRows.length, beforeRows.length);
for (const [index, { session: before, ...summary }] of beforeRows.entries()) {
  const { session: after, ...nextSummary } = afterRows[index];
  assert.deepEqual(nextSummary, summary);
  compare(before, after, 'Golden seed ' + summary.seed);
  afterRows[index].session = before;
}
assert.equal(JSON.stringify(afterRows, null, 2) + '\n', oldGolden);
assert.deepEqual(readdirSync(currentRoot).sort(), names);
for (const name of names) compare(readBase(previousRoot + name).toString('utf8'), readFileSync(currentRoot + name, 'utf8'), name);
let historicalFiles = 0;
for (let version = 1; version <= 15; version++) {
  const folder = fixtureRoot + 'society-v' + version + '/';
  for (const name of readdirSync(folder)) {
    assert.deepEqual(readFileSync(folder + name), readBase(folder + name));
    historicalFiles++;
  }
}
lines.push('Historical fixture files byte-identical: ' + historicalFiles);
lines.push('Only ruleset id, player.actions and npcs[*].interaction paths changed.');
const proof = lines.join('\n') + '\n';
writeFileSync('packages/simulation/src/__tests__/fixtures/p7c-path-diff.txt', proof, 'utf8');
writeFileSync('C:/Users/Admin/.t3/local-drafts/p7c-prC1/delivery/golden-path-diff.txt', proof, 'utf8');
process.stdout.write(proof);
