'use strict';
// E2b.2 RED r3 editor (Claude, Orchestrator). One input line of a protected control; no assertion changes.
// C16_DATA_DIVISOR "accepts the valid boundary" clones currentData() (the catalog JSON of the build under test)
// instead of EXPECTED, which now carries the two new text keys that the base validator's closed schema rejects.
// Line endings are kept as found (LF or CRLF); hashes are checked on the LF-normalised text.
// Usage: node redfix-r3.cjs <worktree>
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
const rel = 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts';
const PRE = '0acc9b0f4a9a6a9e3b277530574af5e51bb8385b91564bca2558a4cb0e3bf7f4'; // = r2 post-edit
const POST = 'b911cc596852b234555fe1905801c50d61e40a843d8479bd5d1b94205c29f911';
const tail = "\n  put(raw, 'regulars.familiarFace.liveDivisor', value);\n  let actual";
const from = '  const raw = structuredClone(EXPECTED);' + tail;
const to = '  const raw = structuredClone(currentData());' + tail;
const file = path.join(process.argv[2], rel);
const raw = fs.readFileSync(file, 'utf8');
const crlf = raw.includes('\r\n');
const lf = raw.replace(/\r\n/g, '\n');
assert.ok(!lf.includes('\r'), 'no lone CR');
if (crlf) assert.equal(raw.split('\r\n').length, raw.split('\n').length, 'uniform CRLF');
assert.equal(sha(lf), PRE, 'pre-edit SHA-256 (LF-normalised, r2 result)');
assert.equal(lf.split(from).length, 2, 'unique anchor');
const next = lf.replace(from, to);
assert.equal(sha(next), POST, 'post-edit SHA-256 (LF-normalised)');
const out = crlf ? next.replace(/\n/g, '\r\n') : next;
fs.writeFileSync(file, out, 'utf8');
assert.equal(fs.readFileSync(file, 'utf8'), out, 'written bytes');
console.log(JSON.stringify({ file: rel, eol: crlf ? 'crlf' : 'lf', pre: PRE, post: POST, bytes: Buffer.byteLength(out) }));
