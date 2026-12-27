const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const [root, kind] = process.argv.slice(2), out = __dirname;
assert(['fuzz', 'court'].includes(kind));
const env = { ...process.env, C_FIRST: '1', C_MS: '60000', C_N: '40', C_WEEKS: '104', C_MODE: 'chaos', C_CHAOS: '0.35', C_OUT: path.join(out, 'probe-' + kind + '.json') };
const r = spawnSync(process.execPath, [path.join(out, 'run.cjs'), root, 'probe-' + kind, 'npm', 'test', '--',
  'packages/simulation/src/__tests__/p7h-h1-' + kind + '.test.ts', '--maxWorkers=4'], { cwd: root, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, env });
process.stdout.write(r.stdout); process.stderr.write(r.stderr); assert.equal(r.status, 0);
const data = JSON.parse(fs.readFileSync(env.C_OUT, 'utf8'));
assert.equal(kind === 'fuzz' ? Object.keys(data.found).length : data.bad.length, 0, JSON.stringify(data));
console.log(JSON.stringify({ kind, first: 1, ...(kind === 'fuzz' ? { ms: 60000, tried: data.tried, valid: data.valid, commands: data.cmds, found: data.found } :
  { games: data.n, weeks: data.weeks, mode: data.mode, chaos: data.chaos, bad: data.bad, maxKnown: data.maxKnown }) }));
