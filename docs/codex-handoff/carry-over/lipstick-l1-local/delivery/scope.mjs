import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { cwd, out, base, trial, git } from './edit.mjs';
const oldTests = new Set(JSON.parse(readFileSync(out + 'approved-existing-tests.json', 'utf8')));
const trialFiles = git(['diff','--name-only','5d60c358b847333ffe2fbc00851ba5b1e6974f41',trial]).trim().split('\n');
const allowed = new Set([...trialFiles.filter(file => !file.includes('/__tests__/')), ...oldTests,
  'packages/ui/src/report-labels.ts', 'packages/core/src/lipstick/__tests__/catalog.test.ts','packages/core/src/lipstick/__tests__/invariants.test.ts',
  'packages/core/src/lipstick/__tests__/fixtures/occupied-v20.json','packages/persistence/src/__tests__/upgrade-v20.test.ts',
  'packages/simulation/src/__tests__/baseline.test.ts','packages/simulation/src/__tests__/fixtures/base-v20.json',
  'packages/simulation/src/__tests__/fixtures/catalog-golden.json']);
const changed = [...new Set([...git(['diff','--name-only',base]).trim().split('\n'), ...git(['ls-files','--others','--exclude-standard']).trim().split('\n')].filter(Boolean))];
const violations = [], eof = [], bom = [];
for (const file of changed) {
  if (!allowed.has(file) && !/^packages\/persistence\/src\/__tests__\/fixtures\/society-v21\/[^/]+\.json$/.test(file)) violations.push(file);
  const current = readFileSync(cwd + '/' + file);
  const old = spawnSync('git',['show',base + ':' + file],{cwd,shell:false});
  const next = current.toString('utf8').replaceAll('\r\n','\n');
  if (old.status === 0) {
    const prior = old.stdout.toString('utf8').replaceAll('\r\n','\n');
    if (prior.endsWith('\n') !== next.endsWith('\n')) eof.push(file);
    if (prior.charCodeAt(0) !== 0xfeff && next.includes('\uFEFF') || prior.charCodeAt(0) === 0xfeff && (next.charCodeAt(0) !== 0xfeff || next.slice(1).includes('\uFEFF'))) bom.push(file);
  } else if (next.includes('\uFEFF')) bom.push(file);
}
const summary = { changedFiles: changed.length, approvedExistingTests: oldTests.size, outsideAllowlist: violations, eofDeltas: eof, bomDeltas: bom,
  archivedSavesChanged: changed.filter(file => /\/fixtures\/society-v(?:[1-9]|1\d|20)\//.test(file)) };
writeFileSync(out + 'scope-audit.json', JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
if (violations.length || eof.length || bom.length || summary.archivedSavesChanged.length) process.exitCode = 1;
