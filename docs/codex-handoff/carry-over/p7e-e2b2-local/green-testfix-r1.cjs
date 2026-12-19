'use strict';
// E2b.2 GREEN r1 test fix (Claude, Orchestrator). Arithmetic in hand-authored expected values only.
// Ledger of Plenty is legendary: secondary bonus +4 (items.json bonuses.legendary.secondary), so management 81 -> 85, not 87;
// distracted 70 %: floor(85 * 0.7) = 59, not 60; the workshop wheat gain follows: 2120, not 2140.
// No assertion, mode or input changes. Line endings kept as found; hashes on LF-normalised text.
// Usage: node green-testfix-r1.cjs <worktree>
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const rel = 'packages/simulation/src/__tests__/npc-ntr-behaviour.test.ts';
const PRE = '204ad35746fd86eef1f5c8b996c602790849024cb79821505b1f314b8d31316a'; // accepted RED (r2 result)
const POST = 'edb8123a4148eb6ad877de4dc99fa68c46a61ea4341ff8a45beda44cbff664d4';
const edits = [
  ['management: 87, technical: 91', 'management: 85, technical: 91', 1],
  ['management: 60, technical: 63', 'management: 59, technical: 63', 2],
  ['expect(actual).toStrictEqual([2000, 2140]);', 'expect(actual).toStrictEqual([2000, 2120]);', 1],
];
const file = path.join(process.argv[2], rel);
const raw = fs.readFileSync(file, 'utf8');
const crlf = raw.includes('\r\n');
let text = raw.replace(/\r\n/g, '\n');
assert.ok(!text.includes('\r'), 'no lone CR');
if (crlf) assert.equal(raw.split('\r\n').length, raw.split('\n').length, 'uniform CRLF');
assert.equal(sha(text), PRE, 'pre-edit SHA-256 (LF-normalised accepted RED)');
for (const [from, to, count] of edits) {
  assert.equal(text.split(from).length - 1, count, 'occurrences of ' + from);
  text = text.split(from).join(to);
}
assert.equal(sha(text), POST, 'post-edit SHA-256 (LF-normalised)');
const out = crlf ? text.replace(/\n/g, '\r\n') : text;
fs.writeFileSync(file, out, 'utf8');
assert.equal(fs.readFileSync(file, 'utf8'), out, 'written bytes');
console.log(JSON.stringify({ file: rel, eol: crlf ? 'crlf' : 'lf', pre: PRE, post: POST, bytes: Buffer.byteLength(out) }));
