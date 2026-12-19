'use strict';
// E2b.1 r5 editor (Claude, Orchestrator). One line of the accepted RED test, typing only:
// D001 reads NPC_NTR through `unknown` before the cast, as D003 already does, so tsc (gate 3) accepts it.
// The assertion is unchanged. Usage: node typefix-r5.cjs <worktree>
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const file = path.join(process.argv[2], 'packages/core/src/ntr/__tests__/npc-ntr-data.test.ts');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const before = fs.readFileSync(file);
assert.equal(sha(before), '89742763afd54b8e8bbfb091f2843097c538f87a369ef46e200236ce7800372e', 'pre-edit SHA-256 (accepted RED, CRLF)');
const text = before.toString('utf8');
const from = "  const catalog = Reflect.get(core, 'NPC_NTR') as typeof EXPECTED;\r\n";
const to = "  const value: unknown = Reflect.get(core, 'NPC_NTR');\r\n  const catalog = value as typeof EXPECTED;\r\n";
assert.equal(text.split(from).length, 2, 'unique anchor');
const after = Buffer.from(text.replace(from, to), 'utf8');
assert.equal(sha(after), '378467736f9389e811725508cf28586426c037411da2786b301f29a84ae246d5', 'post-edit SHA-256 (CRLF)');
fs.writeFileSync(file, after);
assert.equal(sha(fs.readFileSync(file)), '378467736f9389e811725508cf28586426c037411da2786b301f29a84ae246d5', 'written bytes');
console.log(JSON.stringify({ file: path.relative(process.argv[2], file), before: sha(before), after: sha(after), bytes: after.length }));
