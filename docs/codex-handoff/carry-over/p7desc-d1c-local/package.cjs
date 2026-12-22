'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const task = __dirname;
const delivery = path.join(task, 'delivery');
const read = name => fs.readFileSync(path.join(delivery, name), 'utf8');
const write = (name, value) => fs.writeFileSync(path.join(delivery, name), value.replace(/\r\n/g, '\n').replace(/\n+$/, '') + '\n', 'utf8');
const head = JSON.parse(read('runner/tested-head.json'));
const completed = (label, exits) => {
  const log = read('runner/' + label + '.txt');
  assert(log.startsWith('HEAD: ' + head.head + '\n'), label + ': wrong head');
  assert(log.includes('\nPhase completed: ' + label + '\n'), label + ': incomplete');
  assert.deepEqual([...log.matchAll(/^Exit code: (.*)$/gm)].map(m => m[1]), Array(exits).fill('0'));
  return log.replace(/\u001b\[[0-9;]*m/g, '');
};
const gates = completed('d1c-gates', 7);
const smoke = completed('d1c-smoke', 1);
const size = completed('d1c-size', 1);
completed('d1c-push', 2);
const outputStart = size.indexOf('STDOUT:\n') + 'STDOUT:\n'.length;
const outputEnd = size.indexOf('\nSTDERR:\n', outputStart);
assert(outputStart >= 8 && outputEnd > outputStart, 'size reporter stdout missing');
const sizeReport = JSON.parse(size.slice(outputStart, outputEnd));
write('first-download.json', JSON.stringify(sizeReport, null, 2));
let measurement;
function findMeasurement(value) {
  if (!value || typeof value !== 'object') return;
  if (value.type === 'first-download') measurement = value.description;
  for (const child of Object.values(value)) findMeasurement(child);
}
findMeasurement(sizeReport);
const bytes = Number(/^(\d+) B gzip:/.exec(measurement || '')?.[1]);
assert(Number.isFinite(bytes) && bytes < 250000, 'first-download annotation missing or over cap');
const unit = /Tests\s+([\d,]+) passed\s+\(([\d,]+)\)/.exec(gates);
const unitFiles = /Test Files\s+(\d+) passed\s+\((\d+)\)/.exec(gates);
const browser = /^\s+(\d+) passed \(([^)\r\n]+)\)\s*$/m.exec(smoke);
assert(unit && unitFiles && browser, 'gate totals missing');
const red = JSON.parse(read('red-results.json'));
const green = JSON.parse(read('green-results.json'));
const assertions = result => result.testResults.flatMap(suite => suite.assertionResults);
const redPins = assertions(red).filter(test => test.fullName.includes('D1C04'));
const greenPins = assertions(green).filter(test => test.fullName.includes('D1C04'));
assert.equal(redPins.length, 3);
assert(redPins.every(test => test.status === 'passed'));
assert.equal(greenPins.length, 3);
assert(greenPins.every(test => test.status === 'passed'));
assert.equal(green.numFailedTests, 0);
const briefCommit = '6751e34674c550830462f67bbd3882964d479270';
const remote = 'refs/heads/' + head.branch;
write('REPORT.md', `# P7-DESC D1c Builder report

Status: PUSHED. Date: ${new Date().toISOString()}.

Head: ${head.head}
Tree: ${head.tree}
Base: ${head.base} (origin/main at fetch; unchanged from the brief).
Remote: origin ${remote}, verified by the shared runner at the same head.
One commit: feat(core): npc figure follows her build.
Builder: Codex in T3 Code, gpt-6.1-sol, xhigh reasoning effort, on TUF.
Brief and released patches: ${briefCommit}.
Approval: plan Correction 2 at b5529139, owner: "Thêm PR vóc dáng" and "Duyệt số vóc dáng".

## Executed results

| Step | Result | Evidence |
| --- | --- | --- |
| RED, before product edit | ${red.numPassedTests} passed, ${red.numFailedTests} expected failures; underlying test exit 1, runner exit 0 | runner/d1c-red.txt; red-results.json; RED.patch |
| D1C04 before product edit | 3/3 passed across 2,800 NPCs | red-results.json |
| Focused GREEN | ${green.numPassedTests}/${green.numTotalTests}; 28/28 figure cases, including D1C04 3/3 | runner/d1c-green.txt; green-results.json |
| Committed gates 1-7 | All seven commands exit 0; ${unit[1]}/${unit[2]} unit cases in ${unitFiles[1]} files; 154/154 architecture tests | runner/d1c-gates.txt |
| Full smoke at committed head | ${browser[1]}/${browser[1]} passed (${browser[2]}), CI=1, exit 0 | runner/d1c-smoke.txt |
| First-download file at committed head | ${sizeReport.stats.expected} passed, ${sizeReport.stats.unexpected} unexpected; ${bytes.toLocaleString('en-US')} B gzip < 250,000 B; exit 0 | runner/d1c-size.txt; first-download.json |
| Push | Regular push, remote head equals tested head, exit 0 | runner/d1c-push.txt |

First-download raw annotation: ${measurement}.
D1b reference: 212,760 B; difference: ${bytes - 212760} B; headroom: ${250000 - bytes} B.

## Acceptance and review

Height, weight and waist now follow the approved build table. Bust and hips use independent weighted draws on npcLifeRandom(seed, id + ':figure'). Every generated NPC has unknown-disclosure measurements. The three main-stream figure draws retain their old positions around the unchanged outfit draw (height, BMI, outfit, waist), preserving all other generated values; all three released D1C04 hashes pass before and after the product edit.

The validator uses the existing closed object rule: own enumerable keys are inspected with Object.keys and required fields use Object.hasOwn. Nested figure shapes reject missing, extra, invalid and reversed fields; all released D1C06 exact error assertions pass. Range-derived minimum and maximum weights and chest/hip totals stay within CharacterProfile limits.

Production source inspection used rg over packages/**/*.ts excluding __tests__. No product reader outside world/npc-generator.ts uses the removed catalog appearance fields. Character profile measurements remain available. The current worktree has no codebase-memory index; source inspection was used after listing indexed projects.

Only the six released paths changed. FINAL.patch contains the complete committed delta, including the new test file. No change against the released product patch or released test assertions. Existing worktree files retained CRLF; the new test uses LF. No save key, migration, ruleset, UI, description, dependency or timeout/cap change.

## One permitted packaging correction

git show --output=<file> commit:path returned blob content on stdout but left the three output files empty. prepare.cjs recovered the original stdout from the shared runner logs into d1c-tests.patch, d1c-product.patch and binding-plan.md before either patch was applied. This was the one allowed evidence/packaging correction. Product, assertions, fixtures, timeouts and caps were unchanged. No test/build retry or HOLD occurred.

## Retained environment and handoff

Reused C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on ${head.branch}. Worktree is clean. All old branches and other environments were retained; no new worktree or dependency installation; storage reclaimed: 0 B. No PR opened. Relay this delivery under carry-over/p7desc-d1c-local/ using add/overwrite only.
`);
write('README.md', `# P7-DESC D1c delivery

Pushed head ${head.head}; tree ${head.tree}; base ${head.base}.
Remote: origin ${remote}.

1. Read REPORT.md for the result, exact-head totals, acceptance mapping and the single packaging correction.
2. Read runner/d1c-red.txt and red-results.json for the three passing D1C04 cases before the product edit; RED.patch is the exact released tests-only patch.
3. Read runner/d1c-gates.txt, runner/d1c-smoke.txt and runner/d1c-size.txt for commands, full stdout/stderr, exit codes, UTC times and tested hashes. first-download.json is the raw JSON reporter stdout with the gzip annotation.
4. FINAL.patch contains all six committed paths. SHA256SUMS.txt hashes every other delivery file after the final runner command. No file may reach 5 MB, contain an email address or be trace.zip.
5. Relay this folder under carry-over/p7desc-d1c-local/ with add/overwrite only. The Builder opened no PR.
`);
fs.copyFileSync(path.join(task, 'p7desc-d1c-run.json'), path.join(delivery, 'p7desc-d1c-run.json'));
fs.copyFileSync(path.join(task, 'prepare.cjs'), path.join(delivery, 'prepare.cjs'));
fs.copyFileSync(path.join(task, 'package.cjs'), path.join(delivery, 'package.cjs'));
const files = [];
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file);
    else files.push(file);
  }
}
collect(delivery);
const email = /[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)*\.[A-Z]{2,63}\b/i;
for (const file of files) {
  const data = fs.readFileSync(file);
  assert(data.length < 5000000, 'Delivery file reaches 5 MB: ' + file);
  assert(path.basename(file).toLowerCase() !== 'trace.zip', 'Trace file in delivery: ' + file);
  assert(!email.test(data.toString('utf8')), 'Email address in delivery file: ' + file);
}
console.log(JSON.stringify({ head: head.head, tree: head.tree, remote, unit: unit[1], smoke: browser[1], bytes, deliveryFiles: files.length, largestFileBytes: Math.max(...files.map(file => fs.statSync(file).size)), productDeviations: 0, packagingCorrections: 1, forbiddenFiles: 0 }, null, 2));
