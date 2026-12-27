const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const out = __dirname, root = process.argv[2];
const baseline = JSON.parse(fs.readFileSync(path.join(out, 'baseline-tests.json'), 'utf8'));
const trial = JSON.parse(fs.readFileSync(path.join(out, 'stopped-trial-tests.json'), 'utf8'));
const relative = name => { const p = name.replaceAll('\\', '/'); return p.slice(p.indexOf('/packages/') + 1); };
const collect = report => report.testResults.flatMap(file => file.assertionResults.map(test => ({file: relative(file.name), test: test.fullName,
  status: test.status, failureMessages: test.failureMessages || []})));
const oldRows = collect(baseline), rows = collect(trial);
const old = new Set(oldRows.map(row => row.file + '\0' + row.test));
const failures = rows.filter(row => row.status === 'failed').map(row => ({...row, existing: old.has(row.file + '\0' + row.test)}));
const suiteErrors = trial.testResults.filter(file => file.status === 'failed' && !file.assertionResults.some(test => test.status === 'failed'))
  .map(file => ({file: relative(file.name), message: file.message}));
const summary = {
  baseline: {tests: baseline.numTotalTests, passed: baseline.numPassedTests, failed: baseline.numFailedTests, files: baseline.testResults.length, exit: 0},
  trial: {tests: trial.numTotalTests, passed: trial.numPassedTests, failed: trial.numFailedTests, pending: trial.numPendingTests,
    files: trial.testResults.length, failedFiles: trial.testResults.filter(file => file.status === 'failed').length, exit: 1},
  existingFailedTests: failures.filter(row => row.existing).length, newFailedTests: failures.filter(row => !row.existing).length,
  existingStatuses: Object.fromEntries(['passed', 'failed', 'pending', 'skipped', 'todo'].map(status => [status, rows.filter(row => old.has(row.file + '\0' + row.test) && row.status === status).length])),
  newStatuses: Object.fromEntries(['passed', 'failed', 'pending', 'skipped', 'todo'].map(status => [status, rows.filter(row => !old.has(row.file + '\0' + row.test) && row.status === status).length])),
  suiteErrors, completeFailureAccounting: failures.length === trial.numFailedTests && suiteErrors.length === 0,
};
const files = new Map();
for (const row of failures.filter(row => row.existing)) files.set(row.file, (files.get(row.file) || 0) + 1);
summary.existingFailureFiles = Object.fromEntries(files);
fs.writeFileSync(path.join(out, 'test-summary.json'), JSON.stringify(summary, null, 2) + '\n');
fs.writeFileSync(path.join(out, 'trial-failures.json'), JSON.stringify(failures, null, 2) + '\n');
const escape = s => s.replaceAll('|', '\\|').replaceAll('\n', ' ');
let md = '# Full failure census of the stopped partial trial\n\nNo existing assertion was changed. This is not an acceptance result for complete H1. Exact expected/received diffs are in `trial-failures.json`.\n\n| Existing test file | Test name | Old → proposed new | Reason |\n|---|---|---|---|\n';
for (const row of failures.filter(row => row.existing)) {
  const pin = row.failureMessages.some(message => message.includes('tile-society-21'));
  md += `| ${row.file} | ${escape(row.test)} | ${pin ? 'Current ruleset 21 → 22; historical inputs require review' : 'Unchanged; see exact assertion diff in trial-failures.json'} | ${pin ? 'Ruleset/shape transition; owner review pending' : 'Partial trial impact; not silently accepted or fixed'} |\n`;
}
md += '\n| New test file | Test name | Reason still RED |\n|---|---|---|\n';
for (const row of failures.filter(row => !row.existing)) md += `| ${row.file} | ${escape(row.test)} | ${row.file.includes('npc-city-source') ? 'City valuation not decided in plan' : 'Commands not implemented: mandatory STOP-001'} |\n`;
fs.writeFileSync(path.join(out, 'failing-tests.md'), md);
const ts = require(path.join(root, 'node_modules/typescript'));
const refs = [];
for (const file of baseline.testResults) {
  const name = relative(file.name);
  const result = spawnSync('git', ['show', 'b8a2b5a38ed1a0c9625798bfe205a02992ff04a3:' + name], {cwd: root, shell: false, encoding: 'utf8'});
  if (result.status !== 0) throw Error('Could not read baseline test: ' + name);
  if (!result.stdout.includes('tile-society-21')) continue;
  const source = ts.createSourceFile(name, result.stdout, ts.ScriptTarget.Latest, true);
  function walk(node) {
    if (ts.isStringLiteralLike(node) && node.text === 'tile-society-21') {
      let current = node.parent, test = '<module fixture/helper>', expected = false;
      while (current) {
        if (ts.isCallExpression(current)) {
          const expression = current.expression.getText(source);
          if (expression.startsWith('expect(')) expected = true;
          if (/^(it|test)(\.|$)/.test(expression) && current.arguments[0] && ts.isStringLiteralLike(current.arguments[0])) test = current.arguments[0].text;
        }
        current = current.parent;
      }
      refs.push({file: name, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1, test,
        oldValue: 'tile-society-21', proposedValue: expected ? 'tile-society-22' : 'review input semantics; historical v21 input stays v21', pureExpectedPin: expected});
    }
    ts.forEachChild(node, walk);
  }
  walk(source);
}
fs.writeFileSync(path.join(out, 'ruleset-literals.json'), JSON.stringify(refs, null, 2) + '\n');
let pins = '# Pure current-ruleset expectation candidates\n\nProposals only; no existing test was edited. All other ruleset literals and their test context are in `ruleset-literals.json`; historical v21 inputs must stay v21. This census covers unit files run in the baseline, not unexecuted smoke or complete H1.\n\n| File:line | Test name | Old | Proposed new | Reason |\n|---|---|---|---|---|\n';
for (const row of refs.filter(row => row.pureExpectedPin)) pins += `| ${row.file}:${row.line} | ${escape(row.test)} | tile-society-21 | tile-society-22 | Current upgrade/metadata target changes; owner review pending |\n`;
fs.writeFileSync(path.join(out, 'ruleset-pins.md'), pins);
console.log(JSON.stringify(summary));
