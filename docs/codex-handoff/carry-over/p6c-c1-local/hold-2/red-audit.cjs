const fs = require('node:fs');
const path = require('node:path');
const log = fs.readFileSync(path.join(__dirname, 'red-r1.log'), 'utf8');
const lines = log.split(/\r?\n/);
const failures = lines.filter(s => /^\s*FAIL\s+packages\//.test(s));
const result = {
  totals: lines.filter(s => /Test Files|^\s+Tests\s+\d/.test(s)),
  newFiles: lines.filter(s => /(?:adult-items|npc-gear-state|upgrade-v19)\.test\.ts \(/.test(s)),
  timeouts: lines.filter(s => /Test timed out|Hook timed out|Unhandled Rejection|Unhandled Errors/.test(s)),
  failureFiles: [...new Set(failures.map(s => s.trim().split(/\s+/)[1]))],
  cloudReference: { failed: 430, passed: 5047, total: 5477, failedFiles: 60 },
  measured: { failed: 428, passed: 5049, total: 5477, failedFiles: 57 },
  note: 'Measured TUF totals differ from the cloud reference by two outcomes and three failing files; no timeout or unhandled-error marker. All three new-file failure counts match the release. The full TUF log is preserved, without manufacturing the cloud count or rerunning RED.'
};
fs.writeFileSync(path.join(__dirname, 'part-1/red-audit.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
fs.appendFileSync(path.join(__dirname, 'progress.md'), '\nRED measured: 428 failed, 5049 passed (5477), 57 failing files; new files 17/18, 22/33, 11/11 failed. Typecheck exit 2, missing C1 API/types. Cloud reference differs; TUF totals retained.\n', 'utf8');
console.log(JSON.stringify({totals:result.totals,newFiles:result.newFiles,timeouts:result.timeouts}));
