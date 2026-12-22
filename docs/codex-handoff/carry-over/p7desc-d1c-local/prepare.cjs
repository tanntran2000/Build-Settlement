'use strict';
const fs = require('node:fs');
const path = require('node:path');
const dir = __dirname;
for (const [label, target] of [['tests', 'd1c-tests.patch'], ['product', 'd1c-product.patch'], ['plan', 'binding-plan.md']]) {
  const log = fs.readFileSync(path.join(dir, 'delivery/runner/d1c-fetch-' + label + '.txt'), 'utf8');
  const start = log.indexOf('STDOUT:\n') + 'STDOUT:\n'.length;
  const end = log.indexOf('\nSTDERR:\n', start);
  if (start < 8 || end <= start) throw new Error('Missing logged blob: ' + label);
  fs.writeFileSync(path.join(dir, target), log.slice(start, end), 'utf8');
  console.log(target + ': ' + fs.statSync(path.join(dir, target)).size + ' bytes recovered from runner stdout');
}
fs.writeFileSync(path.join(dir, 'commit-message.txt'), 'feat(core): npc figure follows her build\n', 'utf8');
