const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { createHash } = require('node:crypto');
const root = process.argv[2], protocol = JSON.parse(fs.readFileSync(path.join(__dirname, 'probe-protocol.json'), 'utf8'));
for (const [name, expected] of Object.entries(protocol.hashes)) {
  const file = path.resolve(root, 'packages/simulation/src/__tests__', name);
  assert.equal(createHash('sha256').update(fs.readFileSync(file)).digest('hex'), expected); fs.unlinkSync(file);
}
const fuzz = JSON.parse(fs.readFileSync(path.join(__dirname, 'probe-fuzz.json'), 'utf8'));
const court = JSON.parse(fs.readFileSync(path.join(__dirname, 'probe-court.json'), 'utf8'));
assert.deepEqual(fuzz.found, {}); assert.deepEqual(court.bad, []);
const summary = { head: protocol.head, copiesRemoved: Object.keys(protocol.hashes), fuzz: { tried: fuzz.tried, valid: fuzz.valid, commands: fuzz.cmds, found: fuzz.found, exit: 0 },
  court: { first: court.first, games: court.n, targetWeeks: court.weeks, mode: court.mode, chaos: court.chaos, bad: court.bad, maxKnown: court.maxKnown,
    attemptedCommands: Object.values(court.count).reduce((n, v) => n + v[0], 0), acceptedCommands: Object.values(court.count).reduce((n, v) => n + v[1], 0),
    endWeeks: court.count.END_WEEK, errors: court.errors, lines: court.lines, exit: 0 } };
fs.writeFileSync(path.join(__dirname, 'probe-summary.json'), JSON.stringify(summary, null, 2) + '\n'); console.log(JSON.stringify(summary));
