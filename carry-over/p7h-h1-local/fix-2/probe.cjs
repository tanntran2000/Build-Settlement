const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), { createHash } = require('node:crypto'), { spawnSync } = require('node:child_process');
const root = process.argv[2], out = __dirname, name = 'p7h-h1-fuzz-2.test.ts';
const input = path.join(out, '..', 'inputs', name + '.txt'), file = path.join(root, 'packages/simulation/src/__tests__', name);
const meta = JSON.parse(fs.readFileSync(path.join(out, 'green-commit.json'), 'utf8'));
assert(!fs.existsSync(file)); const bytes = fs.readFileSync(input); fs.writeFileSync(file, bytes);
const hash = createHash('sha256').update(bytes).digest('hex');
fs.writeFileSync(path.join(out, 'probe-protocol.json'), JSON.stringify({ head: meta.commit, tree: meta.tree, input: name + '.txt', sha256: hash, first: 1, ms: 60000, runs: 1, maxWorkers: 4 }, null, 2) + '\n');
let result;
try {
  result = spawnSync(process.execPath, [path.join(out, 'run.cjs'), root, 'fuzz', 'npm', 'test', '--', 'packages/simulation/src/__tests__/' + name, '--maxWorkers=4'],
    { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, env: { ...process.env, C_FIRST: '1', C_MS: '60000', C_OUT: path.join(out, 'fuzz.json') } });
  process.stdout.write(result.stdout); process.stderr.write(result.stderr);
} finally {
  assert.equal(createHash('sha256').update(fs.readFileSync(file)).digest('hex'), hash); fs.unlinkSync(file);
}
assert.equal(result.status, 0);
const data = JSON.parse(fs.readFileSync(path.join(out, 'fuzz.json'), 'utf8'));
const allowed = /^NPC_ACTION (date|intimacy) EXECUTION_ERROR$/;
const unexpected = Object.fromEntries(Object.entries(data.found).filter(([key]) => !allowed.test(key)));
const summary = { head: meta.commit, tree: meta.tree, tried: data.tried, valid: data.valid, commands: data.cmds, found: Object.fromEntries(Object.entries(data.found).map(([key, value]) => [key, value.n])),
  unexpected, acceptedByBrief: Object.keys(unexpected).length === 0, temporaryCopyRemoved: true, exit: result.status };
fs.writeFileSync(path.join(out, 'fuzz-summary.json'), JSON.stringify(summary, null, 2) + '\n'); console.log(JSON.stringify(summary));
assert.equal(Object.keys(unexpected).length, 0, JSON.stringify(unexpected));
