import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
for (const name of readdirSync(dir).filter(name => name.endsWith('-suite.json'))) {
  const r = JSON.parse(readFileSync(join(dir, name), 'utf8'));
  console.log(JSON.stringify({ file: name, bytes: statSync(join(dir, name)).size, tests: r.numTotalTests, passed: r.numPassedTests, failed: r.numFailedTests, suites: r.numTotalTestSuites,
    failures: r.testResults.flatMap(file => file.assertionResults.filter(test => test.status === 'failed').map(test => ({ file: file.name, test: test.fullName, messages: test.failureMessages }))) }));
}
for (const name of ['base-timing.json', 'trial-timing.json']) {
  try { const r = JSON.parse(readFileSync(join(dir, name), 'utf8')); console.log(JSON.stringify({ name, times: Object.fromEntries(Object.entries(r).map(([key, row]) => [key, { ...row, rawMs: undefined, samples: row.rawMs.length }])) })); } catch (e) { if (e.code !== 'ENOENT') throw e; }
}
try {
  const rows = JSON.parse(readFileSync(join(dir, 'bot-results.json'), 'utf8'));
  const coverage = {};
  for (const row of rows) for (const [type, counts] of Object.entries(row.coverage)) {
    const total = coverage[type] ??= { tried: 0, accepted: 0 }; total.tried += counts.tried; total.accepted += counts.accepted;
  }
  console.log(JSON.stringify({ bot: { seedsCompleted: rows.length, requestedWeeks: rows.length * 104, weeksPlayed: rows.reduce((sum, row) => sum + row.weeksPlayed, 0), fallen: rows.filter(row => row.fallen).length, failures: rows.filter(row => row.failure), lipstick: Object.fromEntries(['APPLY_LIPSTICK', 'BATHE', 'ANSWER_SCENE'].map(type => [type, coverage[type]])) } }));
} catch (e) { if (e.code !== 'ENOENT') throw e; }
