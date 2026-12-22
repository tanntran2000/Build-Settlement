'use strict';
const fs = require('node:fs');
const r = JSON.parse(fs.readFileSync(__dirname + '/delivery/RED-results.json', 'utf8'));
console.log(JSON.stringify({ tests: r.numTotalTests, passed: r.numPassedTests, failed: r.numFailedTests }));
for (const file of r.testResults) for (const test of file.assertionResults) {
  if (test.status === 'failed') console.log(file.name.split(/[\\/]/).pop() + ' :: ' + test.fullName + '\n' + test.failureMessages.join('\n'));
  else if (/D2_Y|D2_B/.test(test.fullName)) console.log('ALREADY PASSES: ' + test.fullName);
}
