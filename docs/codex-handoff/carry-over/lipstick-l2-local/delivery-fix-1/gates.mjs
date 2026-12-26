import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const out = dirname(fileURLToPath(import.meta.url)), repo = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1';
const gates = [
  ['gate-1-diff', 'git', 'diff', '--check', 'origin/main...HEAD'],
  ['gate-2-lint', 'npm', 'run', 'lint'],
  ['gate-3-typecheck', 'npm', 'run', 'typecheck'],
  ['gate-4-architecture', 'npm', 'run', 'check:architecture'],
  ['gate-5-architecture-tests', 'npm', 'run', 'test:architecture'],
  ['gate-6-unit', 'npm', 'test', '--', '--reporter=json', '--outputFile=' + out.replaceAll('\\', '/') + '/gate-6-unit.json'],
  ['gate-7-build', 'npm', 'run', 'build'],
];
const results = [];
for (const gate of gates) {
  const r = spawnSync(process.execPath, [join(out, 'run.mjs'), ...gate], { cwd: repo, shell: false, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  process.stdout.write(r.stdout ?? ''); process.stderr.write(r.stderr ?? '');
  results.push({ gate: gate[0], exit: r.status });
  writeFileSync(join(out, 'gates-summary.json'), JSON.stringify(results, null, 2));
  if (r.status !== 0) { process.exitCode = r.status ?? 1; break; }
}
