import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { cwd, out } from './edit.mjs';
const label = process.argv[2] ?? 'unit-green-first';
const report = JSON.parse(readFileSync(out + label + '.json','utf8'));
const allowed = new Set(JSON.parse(readFileSync(out + 'approved-existing-tests.json','utf8')));
const rows = report.testResults.flatMap(suite => suite.assertionResults.filter(test=>test.status==='failed').map(test=>({
  file: path.relative(cwd,suite.name).replaceAll('\\','/'),test:test.fullName,details:test.failureMessages.join('\n'),
})));
const unapproved = rows.filter(row=>!allowed.has(row.file) && !['packages/persistence/src/__tests__/upgrade-v20.test.ts', 'packages/simulation/src/__tests__/baseline.test.ts'].includes(row.file));
writeFileSync(out + label + '-failures.json',JSON.stringify(rows,null,2)+'\n');
console.log(JSON.stringify({total:report.numTotalTests,passed:report.numPassedTests,failed:report.numFailedTests,unapproved:unapproved.map(row=>({file:row.file,test:row.test}))},null,2));
for(const row of rows) console.log(row.file+' | '+row.test+' | '+row.details.split('\n')[0].slice(0,190));
if(unapproved.length)process.exitCode=2;
