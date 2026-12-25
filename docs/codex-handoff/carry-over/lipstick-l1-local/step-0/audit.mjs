import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
const root = 'C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p6c-c1/';
const out = 'C:/Users/ADMIN/.t3/local-drafts/lipstick-l1/step-0/';
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
const browser = [];
for (const file of walk(root + 'tests/e2e').filter(file => file.endsWith('.ts'))) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/), matches = [];
  let test = '';
  for (const [i, line] of lines.entries()) {
    if (/\btest\(/.test(line)) test = line.trim().slice(0, 220);
    if (/tile-society-20|society-v20|delete value.player|Object\.keys\([^)]*(?:condition|interaction|ntr|player)|v20Condition/.test(line))
      matches.push({ line: i + 1, test, text: line.trim() });
  }
  if (matches.length) browser.push({ file: path.relative(root, file).replaceAll('\\', '/'), matches });
}
writeFileSync(out + 'browser-read-audit.json', JSON.stringify(browser, null, 2) + '\n');
const baseline = JSON.parse(readFileSync(out + 'baseline-unit.json', 'utf8'));
const summary = report => ({ total: report.numTotalTests, passed: report.numPassedTests, failed: report.numFailedTests, pending: report.numPendingTests });
console.log('Baseline: ' + JSON.stringify(summary(baseline)));
if (process.argv.includes('--unit')) {
  const trial = JSON.parse(readFileSync(out + 'trial-unit.json', 'utf8'));
  const oldNames = new Set(baseline.testResults.flatMap(suite => suite.assertionResults.map(test => suite.name + '::' + test.fullName)));
  const failures = trial.testResults.flatMap(suite => suite.assertionResults.filter(test => test.status === 'failed').map(test => ({
    file: path.relative(root, suite.name).replaceAll('\\', '/'), test: test.fullName,
    existing: oldNames.has(suite.name + '::' + test.fullName), failure: test.failureMessages.join('\n'),
  })));
  writeFileSync(out + 'unit-failures.json', JSON.stringify(failures, null, 2) + '\n');
  writeFileSync(out + 'unit-summary.json', JSON.stringify({ baseline: summary(baseline), trial: summary(trial), failures: failures.length,
    existingFailures: failures.filter(test => test.existing).length }, null, 2) + '\n');
  console.log('Trial: ' + JSON.stringify(summary(trial)));
  const files = [...new Set(failures.map(test => test.file))];
  for (const file of files) console.log(file + ': ' + failures.filter(test => test.file === file).length);
}
console.log('Browser candidate files: ' + browser.length);
for (const file of browser) console.log(file.file + ': ' + file.matches.map(match => match.line).join(', '));
console.log('Delivery largest: ' + Math.max(...walk(out).map(file => statSync(file).size)) + ' B');
