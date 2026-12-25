import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { cwd, out } from './edit.mjs';
const hash = text => createHash('sha256').update(text).digest('hex');
function oldState(state) {
  const copy = structuredClone(state);
  copy.city.society.rulesetId = 'tile-society-20';
  for (const key of ['prints','scene']) delete copy.player[key];
  for (const npc of copy.npcs) {
    for (const key of ['lipstick','prints','smearWeek']) delete npc.condition[key];
    for (const key of ['tsundere','noticed']) delete npc.interaction[key];
    for (const key of ['lastSceneWeek','doorstep']) delete npc.ntr[key];
  }
  return copy;
}
const folder = cwd + '/packages/persistence/src/__tests__/fixtures/';
const rows = readdirSync(folder + 'society-v20').sort().map(name => {
  const old = readFileSync(folder + 'society-v20/' + name, 'utf8'), current = readFileSync(folder + 'society-v21/' + name, 'utf8');
  const normalized = JSON.parse(current);
  if (name === 'new-game.json') normalized.rulesetId = normalized.state.society.rulesetId = 'tile-society-20';
  else { normalized.cityRulesetId = 'tile-society-20'; normalized.state = oldState(normalized.state); }
  const text = JSON.stringify(normalized);
  return { name, oldSha256: hash(old), newSha256: hash(current), normalizedSha256: hash(text), equal: text === old };
});
const oldGolden = JSON.parse(readFileSync(out + 'catalog-golden-before.json','utf8'));
const newGolden = JSON.parse(readFileSync(cwd + '/packages/simulation/src/__tests__/fixtures/catalog-golden.json','utf8'));
const golden = newGolden.map(row => {
  const previous = oldGolden.find(old => old.seed === row.seed), normalized = structuredClone(row);
  const saved = JSON.parse(normalized.session); saved.cityRulesetId = 'tile-society-20'; saved.state = oldState(saved.state); normalized.session = JSON.stringify(saved);
  return { seed: row.seed, oldSha256: hash(JSON.stringify(previous)), newSha256: hash(JSON.stringify(row)), normalizedSha256: hash(JSON.stringify(normalized)), equal: JSON.stringify(previous) === JSON.stringify(normalized) };
});
writeFileSync(out + 'fixture-comparison.json', JSON.stringify({ fixtures: rows, golden },null,2)+'\n');
console.log(JSON.stringify({ fixtures: rows.length, fixturesEqual: rows.filter(row=>row.equal).length, golden: golden.length, goldenEqual: golden.filter(row=>row.equal).length },null,2));
if (rows.some(row=>!row.equal) || golden.some(row=>!row.equal)) process.exitCode=1;
