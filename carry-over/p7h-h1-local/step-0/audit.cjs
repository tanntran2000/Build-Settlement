const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const out = __dirname;
const plan = fs.readFileSync(path.join(out, 'approved-plan.md'), 'utf8');
const text = JSON.parse(fs.readFileSync(path.join(out, 'data', 'npc-wander-text.json'), 'utf8'));
const flatten = value => typeof value === 'string' ? [value] : Object.values(value).flatMap(flatten);
const actual = flatten(text);
const table = plan.slice(plan.indexOf('## Text ('), plan.indexOf('## Not in this plan'));
const expected = table.split('\n').filter(line => line.startsWith('| ')).flatMap(line => {
  const cell = line.split('|')[2] || '';
  return [...cell.matchAll(/"(?:\\.|[^"\\])*"/g)].map(match => JSON.parse(match[0]));
});
const missing = expected.filter(line => !actual.includes(line));
const added = actual.filter(line => !expected.includes(line));
fs.writeFileSync(path.join(out, 'text-audit.json'), JSON.stringify({planCommit: '43da815647106b6353bc34624023ee5ad24b1a2b',
  expectedLines: expected.length, copiedLines: actual.length, byteExactStringMatches: expected.length - missing.length, missing, added,
  note: 'Compares the exact UTF-8 string values after decoding the plan table quote escapes. JSON whitespace/escaping need not match Markdown syntax.'}, null, 2) + '\n');
if (missing.length || added.length || expected.length !== actual.length) throw Error('Copy differs from approved plan');
const data = JSON.parse(fs.readFileSync(path.join(process.argv[2], 'packages/core/src/data/npc-generator.json'), 'utf8'));
const { figure, ...old } = data, { outfit, ...looks } = data.appearance;
const before = {...old, appearance: {...looks, skinTone: ['light_olive', 'deep_brown', 'fair'], eyeColor: ['grey', 'brown', 'green'],
  hair: {...data.appearance.hair, color: ['brown', 'black', 'red'], length: ['shoulder_length', 'short', 'long'], texture: ['straight', 'wavy'], style: ['tied_back', 'loose', 'braided']},
  face: {...data.appearance.face, shape: ['oval', 'heart_shaped', 'round'], features: [['freckles'], ['glasses'], ['high_cheekbones']]}, build: ['slim', 'average'],
  heightCm: [168, 174, 162], weightKg: [58, 70, 55], measurements: [null, {chestCm: 88, waistCm: 67, hipsCm: 96, disclosure: 'unknown'}, {chestCm: 92, waistCm: 72, hipsCm: 99, disclosure: 'unknown'}], outfit}};
const sha = v => createHash('sha256').update(JSON.stringify(v)).digest('hex');
fs.writeFileSync(path.join(out, 'catalog-pin-values.json'), JSON.stringify({test: 'NPC generator catalog > pins the complete frozen data including all 80 globally distinct given names',
  oldBefore: 'ad57befafbe267dd2d858310d530ac670c5eef8c4d90432be2f750803b37ca14', newBefore: sha(before),
  oldData: '3af3c659608cd51b0d2881fdc6a352aaf98dbfe2a57c98c98ec03e1645bc1616', newData: sha(data),
  reason: 'Adding sources.city changes the catalog only. Existing test has not been edited; both new values require Step 0 review.'}, null, 2) + '\n');
console.log(JSON.stringify({copyLines: actual.length, unchanged: missing.length === 0 && added.length === 0, catalogBefore: sha(before), catalogData: sha(data)}));
