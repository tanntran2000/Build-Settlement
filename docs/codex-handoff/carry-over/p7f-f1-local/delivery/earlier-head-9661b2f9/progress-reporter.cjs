const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
class ProgressReporter {
  constructor() {
    this.head = spawnSync('git', ['rev-parse', 'HEAD'], {shell:false, encoding:'utf8'}).stdout.trim();
    this.state = {head:this.head, total:0, completed:0, passed:0, failed:0, skipped:0, last:null, failures:[]};
  }
  write() {
    fs.writeFileSync(path.join(__dirname, 'browser-progress.txt'), JSON.stringify(this.state, null, 2) + '\n');
  }
  onBegin(_config, suite) { this.state.total = suite.allTests().length; this.write(); }
  onTestEnd(test, result) {
    this.state.completed++;
    if (result.status === 'passed') this.state.passed++;
    else if (result.status === 'skipped') this.state.skipped++;
    else if (result.status !== test.expectedStatus) {
      this.state.failed++;
      const error = (result.error?.message ?? result.status).replace(/(?<![A-Za-z0-9])[A-Z]:[\\/][^\s"'<>]+/gi, '<local-path>');
      this.state.failures.push({title:test.titlePath().join(' > '), error});
    }
    this.state.last = test.title;
    this.write();
  }
  onEnd(result) { this.state.status = result.status; this.write(); }
}
module.exports = ProgressReporter;
