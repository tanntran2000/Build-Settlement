const { run, npm, git, header, hold, dir } = require('./run.cjs');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const expectedHead = '34db76e2e20773d311e8976fbf29a429a62159d4';
const expectedTree = '2445212c0a56a456802535ad4970924eebe7891d';
const results = [];
let attempt = 0;
let lastQuiet = 0;
function verifyHead() {
  assert.equal(git('rev-parse', 'HEAD'), expectedHead);
  assert.equal(git('rev-parse', 'HEAD^{tree}'), expectedTree);
  assert.equal(git('status', '--porcelain=v1'), '');
}
async function quiet() {
  const start = Date.now();
  for (;;) {
    attempt++;
    const output = run(`quiet-${String(attempt).padStart(2, '0')}`, 'powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(dir, 'quiet-machine.ps1')]);
    const data = JSON.parse(output.slice(output.indexOf('\n{') + 1, output.lastIndexOf('\nUTC END:')));
    fs.appendFileSync(path.join(dir, 'quiet-machine.ndjson'), JSON.stringify(data) + '\n', 'utf8');
    if (data.ready) { lastQuiet = Date.now(); return; }
    if (Date.now() - start >= 60 * 60 * 1000) throw new Error('Quiet-machine unavailable after 60 minutes');
    console.log('Quiet-machine unavailable; next 5-sample record in five minutes.');
    for (let tick = 0; tick < 10; tick++) {
      await new Promise(resolve => setTimeout(resolve, 30000));
      console.log('Waiting for scheduled quiet-machine recheck.');
    }
  }
}
function record(index, command) {
  verifyHead();
  const output = index === 1 ? run('gate-1-diff', 'git', ['diff', '--check', 'origin/main...HEAD']) : npm(`gate-${index}-${['','','lint','typecheck','architecture','architecture-tests','unit','build'][index]}`, command);
  results.push({ gate: index, command, exit: 0 });
  fs.writeFileSync(path.join(dir, 'gate-summary.json'), JSON.stringify({ head: expectedHead, tree: expectedTree, results }, null, 2) + '\n');
  return output;
}
(async () => {
  verifyHead();
  await quiet();
  record(1, 'git diff --check origin/main...HEAD');
  record(2, 'npm run lint');
  record(3, 'npm run typecheck');
  record(4, 'npm run check:architecture');
  record(5, 'npm run test:architecture');
  record(6, 'npm test');
  record(7, 'npm run build');
  verifyHead();
  // Availability is sampled before work; smoke itself owns the two preview ports.
  if (Date.now() - lastQuiet >= 5 * 60 * 1000) await quiet();
  const smoke = npm('smoke', 'npm run test:smoke', { CI: '1' });
  results.push({ gate: 'smoke', command: 'CI=1 npm run test:smoke', exit: 0 });
  verifyHead();
  fs.writeFileSync(path.join(dir, 'gate-summary.json'), JSON.stringify({ head: expectedHead, tree: expectedTree, results }, null, 2) + '\n');
  fs.writeFileSync(path.join(dir, 'gates-and-smoke.txt'), header() + '\n' + results.map(row => `${row.command}: exit ${row.exit}`).join('\n') + '\nFull individual command outputs are in gate-*.txt and smoke.txt.\n', 'utf8');
})().catch(hold);
