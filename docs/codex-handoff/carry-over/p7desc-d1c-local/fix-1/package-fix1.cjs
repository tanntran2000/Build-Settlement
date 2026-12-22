'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const task = __dirname;
const delivery = path.join(task, 'delivery-fix1');
const read = name => fs.readFileSync(path.join(delivery, name), 'utf8');
const write = (name, text) => fs.writeFileSync(path.join(delivery, name), text.replace(/\r\n/g, '\n').replace(/\n+$/, '') + '\n', 'utf8');
const tested = JSON.parse(read('runner/tested-head.json'));
function completed(phase, count) {
  const text = read('runner/d1c-fix1-' + phase + '.txt');
  assert(text.startsWith('HEAD: ' + tested.head + '\n'));
  assert(text.includes('\nPhase completed: d1c-fix1-' + phase + '\n'));
  assert.deepEqual([...text.matchAll(/^Exit code: (.*)$/gm)].map(row => row[1]), Array(count).fill('0'));
  return text.replace(/\u001b\[[0-9;]*m/g, '');
}
const gates = completed('gates', 7), smoke = completed('smoke', 1), size = completed('size', 1);
completed('push', 2);
const start = size.indexOf('STDOUT:\n') + 'STDOUT:\n'.length;
const end = size.indexOf('\nSTDERR:\n', start);
assert(start >= 8 && end > start);
const sizeReport = JSON.parse(size.slice(start, end));
write('first-download.json', JSON.stringify(sizeReport, null, 2));
let annotation;
function visit(value) {
  if (!value || typeof value !== 'object') return;
  if (value.type === 'first-download') annotation = value.description;
  for (const child of Object.values(value)) visit(child);
}
visit(sizeReport);
const bytes = Number(/^(\d+) B gzip:/.exec(annotation || '')?.[1]);
assert(Number.isFinite(bytes) && bytes < 250000);
const unit = /Tests\s+([\d,]+) passed\s+\(([\d,]+)\)/.exec(gates);
const files = /Test Files\s+(\d+) passed\s+\((\d+)\)/.exec(gates);
const browser = /^\s+(\d+) passed \(([^)\r\n]+)\)\s*$/m.exec(smoke);
assert(unit && files && browser);
const red = JSON.parse(read('red-results.json')), green = JSON.parse(read('green-results.json'));
assert.equal(red.numFailedTests, 38);
assert.equal(red.numPassedTests, 28);
assert.equal(red.numTotalTests, 66);
assert.equal(green.numFailedTests, 0);
const figure = green.testResults.find(suite => suite.name.replace(/\\/g, '/').endsWith('/npc-figure.test.ts'));
assert.equal(figure.assertionResults.length, 66);
assert(figure.assertionResults.every(test => test.status === 'passed'));
const remote = 'refs/heads/' + tested.branch;
write('REPORT.md', `# P7-DESC D1c fix-1 Builder report

Status: PUSHED. Date: ${new Date().toISOString()}.
PR: https://github.com/tanntran2000/Build-Settlement/pull/154 (existing PR updated; no new PR).
Head: ${tested.head}
Tree: ${tested.tree}
Fix base and parent: ${tested.base}
Original feature base: 3bd5b84cf37014a1f41f80f71c6d64d154655430.
Remote: origin ${remote}; the runner verified that its head equals the tested head.
New commit, no amend: fix(core): figure catalog accepts plain data only.
Builder: Codex in T3 Code, gpt-6.1-sol, xhigh reasoning effort, TUF.
Fix-1 brief and patches: 2c6b287c7524c33ee44027b0bc7facf1f96f5d53; TASK-24 report c06fb11f.
Standing approval (Tân): "Sau này nếu như ko có gì nghiêm trọng cần tôi duyệt thì bạn cứ triển khai với tác vụ kia. Kêu với tác vụ kia cũng vậy".

## Results at the committed head

| Step | Result | Evidence |
| --- | --- | --- |
| RED before product edit | Exactly 38 failures and 28 passes; test exit 1, shared runner exit 0 | runner/d1c-fix1-red.txt; red-results.json; RED.patch |
| Focused GREEN | ${green.numPassedTests}/${green.numTotalTests} across three files; figure file 66/66 | runner/d1c-fix1-green.txt; green-results.json |
| Gates 1-7 | All seven commands exit 0; ${unit[1]}/${unit[2]} unit tests in ${files[1]} files; architecture tests 154/154 | runner/d1c-fix1-gates.txt |
| Full CI=1 smoke | ${browser[1]}/${browser[1]} passed (${browser[2]}), exit 0 | runner/d1c-fix1-smoke.txt |
| First-download file | ${sizeReport.stats.expected} passed, ${sizeReport.stats.unexpected} unexpected, exit 0; ${bytes.toLocaleString('en-US')} B gzip < 250,000 B | runner/d1c-fix1-size.txt; first-download.json |
| Push | Regular push, remote equals tested head, exit 0 | runner/d1c-fix1-push.txt |

First-download raw annotation: ${annotation}.
D1c reference: 213,344 B; difference: ${bytes - 213344} B; remaining headroom: ${250000 - bytes} B.

## Fix and scope review

The catalog root now verifies plain data descriptors before reading any field. figure objects use existing ntrMap/ntrObject helpers, whose hasWeeklyKeys guard rejects accessors, non-enumerable fields and symbols before their values can be read. Figure range validation first calls readDenseArray, which reads own enumerable data descriptors into a fresh array and rejects inherited slots, getters, symbols and extra fields. The original ascending/range checks and all D1C06 exact error messages remain in place.

D1C07-D1C10 add 38 cases covering every nested figure object and range, an accessor on the root figure field, and hidden builds that previously escaped aggregate validation. All 28 original figure cases still pass, including the D1C04 output pins. No released assertion was removed or changed.

Only packages/core/src/data/validate.ts and packages/core/src/world/__tests__/npc-figure.test.ts changed: 70 insertions and 6 deletions. FINAL.patch is the complete committed fix delta from ${tested.base}. Released product patch deviations: none. Generated values, data tables, snapshots, save format, ruleset, dependencies, timeouts and caps were unchanged. Existing worktree line endings were retained.

Fix attempt: 1 of 2. No unexpected failure, test/build retry, script correction or HOLD occurred. The original D1c delivery remains intact. Patches were extracted from exact git-show stdout saved by the shared runner; prepare-fix1.cjs and package-fix1.cjs are included as source artifacts.

## Environment and handoff

Retained C:/Users/ADMIN/.t3/worktrees/Build-Settlement/p7e-e4b on ${tested.branch}; the runner confirmed a clean worktree at the tested head. All prior branches and environments remain. No worktree creation, dependency installation or cleanup; storage reclaimed: 0 B.

Relay delivery-fix1 under carry-over/p7desc-d1c-local/fix-1/ using add/overwrite only. Independent review of this new head remains with the Orchestrator and Codex Cloud.
`);
write('README.md', `# P7-DESC D1c fix-1 delivery

Head ${tested.head}; tree ${tested.tree}; fix base ${tested.base}.
Remote: origin ${remote}.
Existing PR: https://github.com/tanntran2000/Build-Settlement/pull/154.

1. Read REPORT.md for the two validation fixes, exact-head results, scope and handoff.
2. RED.patch and red-results.json show the released tests-only delta and the expected 38 failures / 28 passes before the product edit.
3. FINAL.patch contains only the two approved paths. The runner logs preserve commands, full output, exit codes, UTC times and tested hashes. first-download.json is the raw size-run JSON stdout.
4. SHA256SUMS.txt hashes every other delivery file after the final runner command. Delivery contains no email addresses or trace.zip; each file is below 5 MB.
5. Relay this folder under carry-over/p7desc-d1c-local/fix-1/ using add/overwrite only. PR #154 updates on the same branch.
`);
for (const name of ['prepare-fix1.cjs', 'package-fix1.cjs', 'p7desc-d1c-fix1-run.json', 'commit-message-fix1.txt'])
  fs.copyFileSync(path.join(task, name), path.join(delivery, name));
const inventory = [];
function collect(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(file); else inventory.push(file);
  }
}
collect(delivery);
const email = /[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)*\.[A-Z]{2,63}\b/i;
for (const file of inventory) {
  const data = fs.readFileSync(file);
  assert(data.length < 5000000, 'Delivery file reaches 5 MB: ' + file);
  assert(path.basename(file).toLowerCase() !== 'trace.zip', 'Trace in delivery: ' + file);
  assert(!email.test(data.toString('utf8')), 'Email address in delivery file: ' + file);
}
console.log(JSON.stringify({ head: tested.head, tree: tested.tree, remote, unit: unit[1], smoke: browser[1], bytes, deliveryFiles: inventory.length, largestFileBytes: Math.max(...inventory.map(file => fs.statSync(file).size)), productDeviations: 0, scriptCorrections: 0, forbiddenFiles: 0 }, null, 2));
