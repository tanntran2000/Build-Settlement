// Node 24. The repository's version-only fixture generator pattern (p7e-e1-path-diff.ts).
// --generate creates v19 once; --verify proves the separately regenerated production golden.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const base = '118ab4ff6ac91b7fc6c10ddea3069debed41632e';
const root = 'packages/persistence/src/__tests__/fixtures/';
const previous = root + 'society-v18/', current = root + 'society-v19/';
const golden = 'packages/simulation/src/__tests__/fixtures/catalog-golden.json';
const proof = 'packages/simulation/src/__tests__/fixtures/p7desc-d1-path-diff.txt';
const manifest = 'packages/simulation/src/__tests__/fixtures/p7desc-d1-manifest.json';
const lf = (text: string) => text.replace(/\r\n/g, '\n');
const sha = (text: string) => createHash('sha256').update(text, 'utf8').digest('hex');
const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', windowsHide: true, maxBuffer: 5_000_000 });
const original = (file: string) => lf(git('show', base + ':' + file));
const read = (file: string) => lf(readFileSync(file, 'utf8'));
const expectedFile = process.argv.find(arg => arg.startsWith('--expected='))?.slice(11);
assert(expectedFile, 'Supply the released expected-fixture-sha256.txt');
const expected = new Map(read(expectedFile).trim().split('\n').map(line => {
  const match = /^([a-f0-9]{64})\s+(.+)$/.exec(line); assert(match); return [match[2], match[1]];
}));
assert.equal(expected.size, 11);
type City = { society?: { rulesetId: string } };
type Envelope = { format: string; rulesetId?: string; cityRulesetId?: string; state: City & { city?: City; npcs?: unknown[] } };
function convert(text: string): string {
  const envelope = JSON.parse(text) as Envelope, life = envelope.format === 'haven.character-life-session.save';
  const key = life ? 'cityRulesetId' : 'rulesetId', city = life ? envelope.state.city : envelope.state;
  assert(city?.society); assert.equal(envelope[key], 'tile-society-18'); assert.equal(city.society.rulesetId, 'tile-society-18');
  if (life) assert.deepEqual(envelope.state.npcs, [], 'Frozen fixture/golden NPC precondition');
  envelope[key] = city.society.rulesetId = 'tile-society-19'; const next = JSON.stringify(envelope);
  envelope[key] = city.society.rulesetId = 'tile-society-18';
  assert.equal(JSON.stringify(envelope), text, 'Restoring the two version paths restores every input byte');
  return next;
}
const names = ['life-5-weeks.json', 'life-crime-death.json', 'life-crime-raid.json', 'life-crime-robbery.json', 'life-crime-wound.json',
  'life-demand-card.json', 'life-laws.json', 'life-new-game.json', 'life-rebellion-last-week.json', 'new-game.json'];
assert.deepEqual(readdirSync(previous).sort(), names);
const rows = names.map(name => {
  const before = original(previous + name); assert.equal(read(previous + name), before);
  return { name, before, after: convert(before) };
});
if (process.argv.includes('--generate')) {
  assert(!existsSync(current), 'v19 fixtures may be generated only once'); mkdirSync(current);
  for (const row of rows) {
    assert.equal(sha(row.after), expected.get(current + row.name), 'Released fixture hash: ' + row.name);
    assert(Buffer.byteLength(row.after) < 5000000); writeFileSync(current + row.name, row.after, { encoding: 'utf8', flag: 'wx' });
  }
  console.info('Generated ten society-v19 fixtures with the repository version-only generator; all ten released hashes match.');
} else {
  assert(process.argv.includes('--verify'), 'Use --generate or --verify');
  assert.deepEqual(readdirSync(current).sort(), names);
  const lines = ['Base: ' + base, 'Source tree: ' + git('rev-parse', base + '^{tree}').trim(),
    'Allowed fixture paths: envelope version and state society.rulesetId only; every owned NPC list is empty.'];
  const files = rows.map(row => {
    const file = current + row.name, actual = read(file); assert.equal(actual, row.after); assert.equal(sha(actual), expected.get(file));
    const life = row.name !== 'new-game.json';
    lines.push(row.name + ': ' + (life ? 'cityRulesetId, state.city.society.rulesetId' : 'rulesetId, state.society.rulesetId'));
    lines.push('SHA-256 LF: ' + sha(row.before) + ' -> ' + sha(actual));
    return { path: file, beforeSha256: sha(row.before), sha256: sha(actual), bytes: Buffer.byteLength(actual) };
  });
  const oldGolden = original(golden), beforeRows = JSON.parse(oldGolden) as { seed: number; session: string }[];
  assert.equal(beforeRows.length, 3); assert.equal(JSON.stringify(beforeRows, null, 2) + '\n', oldGolden);
  const wantedRows = beforeRows.map(row => ({ ...row, session: convert(row.session) }));
  const actualGolden = read(golden), wantedGolden = JSON.stringify(wantedRows, null, 2) + '\n';
  assert.equal(actualGolden, wantedGolden, 'Production golden changed only its six version paths');
  assert.equal(sha(actualGolden), expected.get(golden));
  for (const row of beforeRows) lines.push('Golden seed ' + row.seed + ': session.cityRulesetId, session.state.city.society.rulesetId; summaries and every other byte unchanged.');
  files.push({ path: golden, beforeSha256: sha(oldGolden), sha256: sha(actualGolden), bytes: Buffer.byteLength(actualGolden) });
  const frozen = ['packages/core/src/bonds/__tests__/fixtures/generator-v16.json', 'packages/core/src/ntr/__tests__/fixtures/generator-v17.json',
    'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'];
  const protectedFiles = frozen.map(file => { const text = read(file); assert.equal(text, original(file)); return { path: file, sha256: sha(text) }; });
  assert.equal(protectedFiles[2].sha256, '010bb061277f8e605b58be59c5a67b2f909a307bbe10a7a092e4956382070834');
  const historical = Array.from({ length: 18 }, (_, i) => root + 'society-v' + (i + 1) + '/');
  assert.equal(git('diff', '--name-only', base, '--', ...historical, ...frozen), '');
  const snapshot = 'packages/core/src/condition/__tests__/fixtures/generator-v18.json';
  assert.equal(sha(read(snapshot)), '452bc0dd1a811f2d061ff299ede6000c62e4faaf8f41ee6c8ec30553e121b5ab');
  lines.push('All eleven released LF-normalized hashes match; v1..v18, both prior generator oracles, the E2 oracle and the captured v18 snapshot are unchanged.');
  writeFileSync(proof, lines.join('\n'), { encoding: 'utf8', flag: 'wx' });
  writeFileSync(manifest, JSON.stringify({ base, sourceTree: git('rev-parse', base + '^{tree}').trim(),
    release: 'e7941b65c441a88a338b275926cb85394432fcb4', utc: new Date().toISOString(), files, protectedFiles,
    snapshotSha256: sha(read(snapshot)) }, null, 2), { encoding: 'utf8', flag: 'wx' });
  console.info(lines.join('\n'));
}
