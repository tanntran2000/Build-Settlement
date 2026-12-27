const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), out = __dirname;
const meta = JSON.parse(fs.readFileSync(path.join(out, 'head.json'), 'utf8'));
const chunks = [1000, 1010, 1020, 1030].map(n => JSON.parse(fs.readFileSync(path.join(out, 'guard-' + n + '.json'), 'utf8')));
const rows = chunks.flatMap(c => c.rows), coverage = {};
for (const chunk of chunks) { assert.equal(chunk.head, meta.head); assert.equal(chunk.tree, meta.tree); for (const [type, value] of Object.entries(chunk.coverage)) {
  coverage[type] ??= { tried: 0, accepted: 0 }; coverage[type].tried += value.tried; coverage[type].accepted += value.accepted;
} }
assert.equal(rows.length, 40); assert.deepEqual(rows.map(r => r.seed).sort((a, b) => a - b), Array.from({ length: 40 }, (_, i) => 1000 + i));
const data = { head: meta.head, tree: meta.tree, games: 40, processes: 4, targetWeeks: 104, difficulty: 'normal', completedWeeks: rows.reduce((n, r) => n + r.weeks, 0),
  fallen: rows.filter(r => r.fallen).length, violations: chunks.reduce((n, c) => n + c.violations, 0), failures: chunks.map(c => c.failure).filter(Boolean), coverage };
fs.writeFileSync(path.join(out, 'guard.json'), JSON.stringify(data, null, 2) + '\n'); console.log(JSON.stringify({ ...data, coverage: undefined })); assert.equal(data.violations, 0);
