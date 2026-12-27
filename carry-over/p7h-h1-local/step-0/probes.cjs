const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = fs.realpathSync(process.argv[2]), variant = process.argv[3], out = __dirname;
if (!['trial', 'main'].includes(variant)) throw Error('Variant must be trial or main');
const names = variant === 'trial' ? ['market-sameness.test.ts'] : ['market-sameness.test.ts', 'main-name-space-proof.test.ts'];
const created = [];
try {
  for (const name of names) {
    const file = path.join(root, 'packages/simulation/src/__tests__', 'p7h-step0-' + name);
    if (fs.existsSync(file)) throw Error('Probe target exists: ' + name);
    fs.copyFileSync(path.join(out, name), file); created.push(file);
  }
  const result = spawnSync(process.execPath, [path.join(out, 'run.cjs'), root, variant + '-probes', 'npm', 'test', '--',
    ...names.map(name => 'packages/simulation/src/__tests__/p7h-step0-' + name)], {cwd: root, shell: false, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024});
  process.stdout.write(result.stdout); process.stderr.write(result.stderr);
  process.exitCode = result.status ?? 1;
} finally {
  for (const file of created) {
    if (!file.startsWith(root + path.sep)) throw Error('Probe removal escaped workspace');
    fs.unlinkSync(file);
  }
}
