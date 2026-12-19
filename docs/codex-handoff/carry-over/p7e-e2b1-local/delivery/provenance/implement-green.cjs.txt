'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = process.argv[2];
const delivery = path.join(__dirname, 'delivery');
const red = JSON.parse(fs.readFileSync(path.join(delivery, 'RED-RESULTS.json'), 'utf8'));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
for (const pin of red.sourcePins) assert.equal(sha(fs.readFileSync(path.join(root, pin.file))), pin.sha256, pin.file);
const updates = [];
function edit(file, transform) {
  const bytes = fs.readFileSync(path.join(root, file));
  assert(!bytes.subarray(0, 3).equals(Buffer.from([239, 187, 191])), file + ': unexpected BOM');
  const text = bytes.toString('utf8');
  assert(!/(?<!\r)\n/.test(text), file + ': expected CRLF');
  const replace = (source, from, to) => {
    assert.equal(source.split(from).length, 2, file + ': unique anchor ' + from);
    return source.replace(from, to);
  };
  const after = transform(text.replace(/\r\n/g, '\n'), replace).replace(/\n*$/, '\n');
  assert.notEqual(after, text.replace(/\r\n/g, '\n'), file + ': changed');
  updates.push({ file, before: sha(bytes), bytes: Buffer.from(after.replace(/\n/g, '\r\n')) });
}
edit('packages/core/src/ntr/catalog.ts', (text, replace) => {
  return replace(text,
    "  regulars: { max: number; familiarFacePercent: number;\n    classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;\n    names: string[] };",
    "  regulars: { max: number; familiarFace: { basePercent: number; liveDivisor: number; postBonusPercent: number; capPercent: number };\n    classWeights: Record<'tavern' | 'brothel' | 'slum', Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;\n    postClassWeights: Record<string, Record<'merchants' | 'luminaries' | 'free' | 'makers' | 'bound', number>>;\n    names: string[] };");
});
edit('packages/core/src/data/npc-ntr.json', text => {
  const data = JSON.parse(text), old = data.regulars;
  assert.equal(old.familiarFacePercent, 30);
  const buildings = ['farm', 'processor', 'logging', 'mine', 'workshop', 'town-hall', 'town-market', 'quarry', 'sheep-pasture', 'herb-garden', 'weaver', 'watch-house', 'military-barracks', 'smithy', 'hospital', 'drug-store'];
  const makers = ['processor', 'workshop', 'weaver', 'smithy'];
  const merchants = ['town-hall', 'town-market'];
  const postClassWeights = Object.fromEntries(buildings.map(id => {
    const row = { merchants: 0, luminaries: 0, free: 0, makers: 0, bound: 0 };
    if (makers.includes(id)) row.makers = 1;
    else if (merchants.includes(id)) row.merchants = 1;
    else if (id === 'hospital') row.luminaries = 1;
    else if (id === 'drug-store') Object.assign(row, { merchants: 1, luminaries: 1, free: 1, makers: 3, bound: 3 });
    else Object.assign(row, { free: 1, bound: 1 });
    return [id, row];
  }));
  data.regulars = { max: old.max, familiarFace: { basePercent: 10, liveDivisor: 4, postBonusPercent: 15, capPercent: 60 },
    classWeights: old.classWeights, postClassWeights, names: old.names };
  return JSON.stringify(data, null, 2) + '\n';
});
edit('packages/core/src/data/validate.ts', (text, replace) => {
  text = replace(text, "import { WORLD_TRAITS } from '../world/npc-content.js';", "import { NPC_MANAGER_BUILDING_TYPES, WORLD_TRAITS } from '../world/npc-content.js';");
  text = replace(text, "    const views: Rule = (raw, file, field) => {", "    const postClassWeights: Rule = (raw, file, field) => {\n        fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], nonnegative)(raw, file, field);\n        if (Object.values(raw as Record<string, number>).reduce((sum, weight) => sum + weight, 0) <= 0)\n            fail(file, field, 'expected positive row sum');\n    };\n    const views: Rule = (raw, file, field) => {");
  return replace(text,
    "            regulars: ntrObject({ max: integerInRange(1, 3), familiarFacePercent: stat,\n                classWeights: fields(venues, fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], positive)), names: ntrNames }),",
    "            regulars: ntrObject({ max: integerInRange(1, 3),\n                familiarFace: ntrObject({ basePercent: stat, liveDivisor: integerInRange(1, 100), postBonusPercent: stat, capPercent: stat }),\n                classWeights: fields(venues, fields(['merchants', 'luminaries', 'free', 'makers', 'bound'], positive)),\n                postClassWeights: fields([...NPC_MANAGER_BUILDING_TYPES], postClassWeights), names: ntrNames }),");
});
edit('packages/core/src/ntr/rules.ts', (text, replace) => replace(text,
  "  const weights = NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];",
  "  const post = venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;\n  const weights = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post)\n    ? NPC_NTR.regulars.postClassWeights[post] : NPC_NTR.regulars.classWeights[venue === 'post' ? 'slum' : venue];"));
edit('packages/simulation/src/npc-ntr-week.ts', (text, replace) => replace(text,
  "  if (face >= NPC_NTR.regulars.familiarFacePercent / 100) return event.laneId;",
  "  const rules = NPC_NTR.regulars.familiarFace;\n  const post = event.venue === 'post' ? session.city.tiles.find(tile => tile.id === npc.postTileId)?.building?.typeId : undefined;\n  const bonus = post !== undefined && Object.hasOwn(NPC_NTR.regulars.postClassWeights, post) ? rules.postBonusPercent : 0;\n  // Read Strangers Live before this event's gain or rerouting to a new regular.\n  const live = npc.ntr.lanes.find(lane => lane.id === 'strangers')!.live;\n  const percent = Math.min(rules.capPercent, rules.basePercent + live / rules.liveDivisor + bonus);\n  if (face >= percent / 100) return event.laneId;"));
for (const update of updates) fs.writeFileSync(path.join(root, update.file), update.bytes);
for (const pin of red.sourcePins) assert.equal(sha(fs.readFileSync(path.join(root, pin.file))), pin.sha256, pin.file);
const oracle = cp.execFileSync('git', ['hash-object', '--path=packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json', 'packages/simulation/src/__tests__/fixtures/p7e-e2-main-baseline.json'], { cwd: root, encoding: 'utf8' }).trim();
assert.equal(oracle, 'ae891b43371614e912e3f4bac7454bff5266feb3');
const manifest = { utc: new Date().toISOString(), testsUnchanged: red.sourcePins, oracle,
  product: updates.map(update => ({ file: update.file, before: update.before, after: sha(update.bytes), bytes: update.bytes.length, bom: false, eol: 'CRLF' })) };
fs.writeFileSync(path.join(delivery, 'green-edit.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write(JSON.stringify(manifest, null, 2) + '\n');
