'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const worktree = process.argv[2];
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const plan = [
  ['packages/ui/src/NpcActionsPanel.svelte',
    "    dateVenue = 'tavern'; mode = null;\n",
    "    dateVenue = 'tavern'; mode = null; part = 'hand';\n    itemId = String(session.city.society!.items.storage[0]?.item.id ?? '');\n"],
  ['packages/ui/src/NpcBodyHistory.svelte',
    '  th:nth-child(2), td:nth-child(2) { width: 3rem; }\n',
    '  th:nth-child(2), td:nth-child(2) { width: calc(5ch + 16px); white-space: nowrap; }\n'],
];
const changes = plan.map(([rel, before, after]) => {
  const file = path.join(worktree, rel), raw = fs.readFileSync(file);
  const bom = raw.subarray(0, 3).equals(Buffer.from([239, 187, 191]));
  const original = raw.subarray(bom ? 3 : 0).toString('utf8'), crlf = original.includes('\r\n');
  let text = original.replace(/\r\n/g, '\n');
  const committed = cp.execFileSync('git', ['show', 'fd2034bbf6144edf4d00ba9134ca13f3ca3e9eee:' + rel], { cwd: worktree, encoding: 'utf8', windowsHide: true }).replace(/^\ufeff/, '').replace(/\r\n/g, '\n');
  assert.equal(sha(text), sha(committed), rel + ': unchanged reviewed product; refuse a second run');
  assert(!text.includes('\r'), rel + ': no lone CR');
  assert.equal(text.split(before).length, 2, rel + ': unique fix anchor');
  text = text.replace(before, after);
  assert(text.endsWith('\n') && !text.endsWith('\n\n'), rel + ': one final newline');
  return { file, rel, pre: sha(committed), post: sha(text), bom, eol: crlf ? 'crlf' : 'lf', data: (bom ? '\ufeff' : '') + (crlf ? text.replace(/\n/g, '\r\n') : text) };
});
for (const change of changes) {
  fs.writeFileSync(change.file, change.data, 'utf8');
  assert.equal(fs.readFileSync(change.file, 'utf8'), change.data, change.rel + ': exact write');
}
console.log(JSON.stringify(changes.map(({ rel, pre, post, bom, eol }) => ({ file: rel, pre, post, bom, eol }))));
