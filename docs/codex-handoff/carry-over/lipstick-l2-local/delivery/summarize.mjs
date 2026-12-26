import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
for (const name of readdirSync(dir).filter(n => n.endsWith('.json') && /red-main|green-tests|gate-6-unit/.test(n))) {
  const r = JSON.parse(readFileSync(join(dir, name), 'utf8'));
  console.log(JSON.stringify({ file: name, total: r.numTotalTests, passed: r.numPassedTests, failed: r.numFailedTests,
    prepared: r.testResults?.flatMap(f => f.assertionResults.filter(t => t.fullName.includes('prepared-start')).map(t => ({ name: t.fullName, status: t.status, durationMs: t.duration }))),
    failures: name.includes('red-main') ? undefined : r.testResults?.flatMap(f => f.assertionResults.filter(t => t.status === 'failed').map(t => ({ file: f.name, name: t.fullName, messages: t.failureMessages }))) }));
}
